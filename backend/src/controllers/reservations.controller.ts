import { Request, Response } from 'express';
import Reservation from '../models/Reservation';
import Customer from '../models/Customer';
import Vehicle from '../models/Vehicle';
import Payment from '../models/Payment';
import { AuthRequest } from '../middleware/auth';

const mapRes = (doc: any) => ({
  id: doc._id,
  customerId: doc.customerId,
  vehicleId: doc.vehicleId,
  startDate: doc.startDate,
  endDate: doc.endDate,
  insuranceAdded: doc.insuranceAdded,
  totalAmount: doc.totalAmount,
  status: doc.status,
  rateType: doc.rateType,
  createdAt: doc.createdAt,
  customerName: doc.customerId?.name,
  vehicleName: doc.vehicleId?.name,
});

// GET /api/reservations  (admin: all | customer: own)
export const getReservations = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const filter: any = {};
    if (req.user!.role !== 'admin') {
      const customer = await Customer.findOne({ userId: req.user!.id });
      if (!customer) {
        res.json([]);
        return;
      }
      filter.customerId = customer._id;
    }
    const reservations = await Reservation.find(filter)
      .populate('customerId', 'name')
      .populate('vehicleId', 'name')
      .sort({ createdAt: -1 });
    res.json(reservations.map(mapRes));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/reservations/:id
export const getReservation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('customerId', 'name')
      .populate('vehicleId', 'name');
    if (!reservation) {
      res.status(404).json({ message: 'Not found' });
      return;
    }
    res.json(mapRes(reservation));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/reservations
export const createReservation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { vehicleId, startDate, endDate, insuranceAdded, totalAmount, rateType } = req.body;

    // Resolve customer id
    let customerId = req.body.customerId;
    if (!customerId) {
      const customer = await Customer.findOne({ userId: req.user!.id });
      if (!customer) {
        res.status(400).json({ message: 'Customer profile not found' });
        return;
      }
      customerId = customer._id;
    }

    // Check vehicle exists
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      res.status(404).json({ message: 'Vehicle not found' });
      return;
    }

    // Check vehicle availability
    const overlap = await Reservation.findOne({
      vehicleId,
      status: { $nin: ['cancelled', 'completed'] },
      $expr: {
        $not: [
          {
            $or: [
              { $lte: ['$endDate', new Date(endDate)] },
              { $gte: ['$startDate', new Date(startDate)] },
            ],
          },
        ],
      },
    });

    if (overlap) {
      res.status(409).json({ message: 'Vehicle is not available for these dates' });
      return;
    }

    const reservation = await Reservation.create({
      customerId,
      vehicleId,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      insuranceAdded,
      totalAmount,
      status: 'pending',
      rateType,
    });

    // Create pending payment record
    await Payment.create({
      reservationId: reservation._id,
      amount: totalAmount,
      method: req.body.paymentMethod || 'cash',
      status: 'pending',
    });

    const populated = await Reservation.findById(reservation._id)
      .populate('customerId', 'name')
      .populate('vehicleId', 'name');
    res.status(201).json(mapRes(populated));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/reservations/:id  (admin)
export const updateReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, insuranceAdded, totalAmount, startDate, endDate, rateType } = req.body;
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      {
        status,
        insuranceAdded,
        totalAmount,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        rateType,
      },
      { new: true }
    )
      .populate('customerId', 'name')
      .populate('vehicleId', 'name');

    if (!reservation) {
      res.status(404).json({ message: 'Not found' });
      return;
    }
    res.json(mapRes(reservation));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PATCH /api/reservations/:id/cancel
export const cancelReservation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );

    if (!reservation || !['pending', 'confirmed'].includes(reservation.status)) {
      res.status(404).json({ message: 'Reservation not found or cannot be cancelled' });
      return;
    }

    const populated = await Reservation.findById(reservation._id)
      .populate('customerId', 'name')
      .populate('vehicleId', 'name');
    res.json(mapRes(populated));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

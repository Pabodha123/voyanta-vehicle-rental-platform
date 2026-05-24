import { Request, Response } from 'express';
import Rental from '../models/Rental';
import Payment from '../models/Payment';
import MaintenanceRecord from '../models/MaintenanceRecord';
import Feedback from '../models/Feedback';
import Reservation from '../models/Reservation';
import Vehicle from '../models/Vehicle';
import Customer from '../models/Customer';
import { AuthRequest } from '../middleware/auth';

// ── RENTALS ────────────────────────────────────────────────────────────────
const mapRental = (doc: any) => ({
  id: doc._id,
  reservationId: doc.reservationId,
  startMileage: doc.startMileage,
  endMileage: doc.endMileage,
  totalMileage: doc.totalMileage,
  startedAt: doc.startedAt,
  returnedAt: doc.returnedAt,
  status: doc.status,
});

export const getRentals = async (_req: Request, res: Response): Promise<void> => {
  try {
    const rentals = await Rental.find()
      .populate('reservationId')
      .sort({ startedAt: -1 });
    res.json(rentals.map(mapRental));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createRental = async (req: Request, res: Response): Promise<void> => {
  try {
    const { reservationId, startMileage } = req.body;

    // Mark reservation active
    await Reservation.findByIdAndUpdate(reservationId, { status: 'active' });

    // Get vehicle id and mark rented
    const reservation = await Reservation.findById(reservationId);
    if (reservation) {
      await Vehicle.findByIdAndUpdate(reservation.vehicleId, { status: 'rented' });
    }

    const rental = await Rental.create({
      reservationId,
      startMileage,
      startedAt: new Date(),
      status: 'active',
    });

    res.status(201).json(mapRental(rental));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const completeRental = async (req: Request, res: Response): Promise<void> => {
  try {
    const { endMileage } = req.body;
    const rental = await Rental.findById(req.params.id);
    if (!rental) {
      res.status(404).json({ message: 'Rental not found' });
      return;
    }

    const totalMileage = endMileage - rental.startMileage;
    rental.endMileage = endMileage;
    rental.totalMileage = totalMileage;
    rental.returnedAt = new Date();
    rental.status = 'returned';
    await rental.save();

    // Mark reservation completed, vehicle available
    const reservation = await Reservation.findById(rental.reservationId);
    if (reservation) {
      await Reservation.findByIdAndUpdate(rental.reservationId, { status: 'completed' });
      await Vehicle.findByIdAndUpdate(reservation.vehicleId, { status: 'available' });
    }

    res.json(mapRental(rental));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ── PAYMENTS ───────────────────────────────────────────────────────────────
const mapPayment = (doc: any) => ({
  id: doc._id,
  rentalId: doc.rentalId,
  reservationId: doc.reservationId,
  amount: doc.amount,
  method: doc.method,
  paidAt: doc.paidAt,
  status: doc.status === 'paid' ? 'completed' : doc.status,
  createdAt: doc.createdAt,
});

export const getPayments = async (_req: Request, res: Response): Promise<void> => {
  try {
    const payments = await Payment.find()
      .populate('reservationId')
      .sort({ createdAt: -1 });
    res.json(payments.map(mapPayment));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updatePayment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, method, paidAt } = req.body;
    const normalizedStatus = status === 'paid' ? 'completed' : status;
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      {
        status: normalizedStatus,
        method,
        paidAt: paidAt || null,
      },
      { new: true }
    );

    if (!payment) {
      res.status(404).json({ message: 'Payment not found' });
      return;
    }
    res.json(mapPayment(payment));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ── MAINTENANCE ────────────────────────────────────────────────────────────
const mapMaint = (doc: any) => ({
  id: doc._id,
  vehicleId: doc.vehicleId,
  description: doc.description,
  startDate: doc.startDate,
  endDate: doc.endDate,
  cost: doc.cost || null,
  status: doc.status,
});

export const getMaintenance = async (_req: Request, res: Response): Promise<void> => {
  try {
    const records = await MaintenanceRecord.find()
      .populate('vehicleId', 'name')
      .sort({ startDate: -1 });
    res.json(records.map(mapMaint));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createMaintenance = async (req: Request, res: Response): Promise<void> => {
  try {
    const { vehicleId, description, startDate } = req.body;
    await Vehicle.findByIdAndUpdate(vehicleId, { status: 'maintenance' });

    const record = await MaintenanceRecord.create({
      vehicleId,
      description,
      startDate: startDate || new Date(),
      status: 'pending',
    });

    res.status(201).json(mapMaint(record));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const completeMaintenance = async (req: Request, res: Response): Promise<void> => {
  try {
    const { endDate, cost } = req.body;
    const record = await MaintenanceRecord.findByIdAndUpdate(
      req.params.id,
      {
        endDate: endDate || new Date(),
        cost,
        status: 'completed',
      },
      { new: true }
    );

    if (!record) {
      res.status(404).json({ message: 'Record not found' });
      return;
    }

    await Vehicle.findByIdAndUpdate(record.vehicleId, { status: 'available' });
    res.json(mapMaint(record));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ── FEEDBACK ───────────────────────────────────────────────────────────────
const mapFeedback = (doc: any) => ({
  id: doc._id,
  customerId: doc.customerId,
  vehicleId: doc.vehicleId,
  rating: doc.rating,
  comment: doc.comment,
  createdAt: doc.createdAt,
});

export const getFeedback = async (_req: Request, res: Response): Promise<void> => {
  try {
    const feedback = await Feedback.find()
      .populate('customerId', 'name')
      .populate('vehicleId', 'name')
      .sort({ createdAt: -1 });
    res.json(feedback.map(mapFeedback));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createFeedback = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { vehicleId, rating, comment } = req.body;
    const customer = await Customer.findOne({ userId: req.user!.id });
    if (!customer) {
      res.status(400).json({ message: 'Customer profile not found' });
      return;
    }

    const existing = await Feedback.findOne({
      customerId: customer._id,
      vehicleId,
    });
    if (existing) {
      res.status(409).json({ message: 'Feedback already submitted' });
      return;
    }

    const feedback = await Feedback.create({
      customerId: customer._id,
      vehicleId,
      rating,
      comment,
    });

    res.status(201).json(mapFeedback(feedback));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ── REPORTS ─────────────────────────────────────────────────────────────────
export const getReports = async (_req: Request, res: Response): Promise<void> => {
  try {
    // Total revenue
    const revenueResult = await Payment.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const totalRevenue = revenueResult[0]?.total || 0;

    // Revenue by category
    const byCategory = await Reservation.aggregate([
      { $lookup: { from: 'vehicles', localField: 'vehicleId', foreignField: '_id', as: 'vehicle' } },
      { $unwind: '$vehicle' },
      { $lookup: { from: 'payments', localField: '_id', foreignField: 'reservationId', as: 'payments' } },
      { $match: { 'payments.status': 'paid' } },
      {
        $group: {
          _id: '$vehicle.category',
          rentals: { $sum: 1 },
          revenue: { $sum: { $arrayElemAt: ['$payments.amount', 0] } },
        },
      },
      { $sort: { revenue: -1 } },
    ]);

    // Top customers
    const topCustomers = await Reservation.aggregate([
      { $lookup: { from: 'customers', localField: 'customerId', foreignField: '_id', as: 'customer' } },
      { $unwind: '$customer' },
      { $lookup: { from: 'payments', localField: '_id', foreignField: 'reservationId', as: 'payments' } },
      { $match: { 'payments.status': 'paid' } },
      {
        $group: {
          _id: '$customer._id',
          name: { $first: '$customer.name' },
          total_rentals: { $sum: 1 },
          total_spent: { $sum: { $arrayElemAt: ['$payments.amount', 0] } },
        },
      },
      { $sort: { total_spent: -1 } },
      { $limit: 5 },
    ]);

    // Monthly revenue
    const monthlyRevenue = await Payment.aggregate([
      { $match: { status: 'paid' } },
      {
        $group: {
          _id: {
            $dateToString: { format: '%b %Y', date: '$createdAt' },
          },
          revenue: { $sum: '$amount' },
        },
      },
      { $sort: { _id: 1 } },
      { $limit: 12 },
    ]);

    res.json({
      totalRevenue,
      revenueByCategory: byCategory.map(item => ({
        category: item._id,
        rentals: item.rentals,
        revenue: item.revenue,
      })),
      topCustomers: topCustomers.map(item => ({
        name: item.name,
        total_rentals: item.total_rentals,
        total_spent: item.total_spent,
      })),
      monthlyRevenue: monthlyRevenue.map(item => ({
        month: item._id,
        revenue: item.revenue,
      })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

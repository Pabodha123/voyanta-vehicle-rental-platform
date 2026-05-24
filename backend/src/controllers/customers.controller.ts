import { Request, Response } from 'express';
import Customer from '../models/Customer';
import { AuthRequest } from '../middleware/auth';

const mapCustomer = (doc: any) => ({
  id: doc._id,
  userId: doc.userId,
  name: doc.name,
  email: doc.email,
  phone: doc.phone,
  address: doc.address,
  drivingLicenseNo: doc.drivingLicenseNo,
  registeredDate: doc.registeredDate,
});

// GET /api/customers  (admin)
export const getCustomers = async (_req: Request, res: Response): Promise<void> => {
  try {
    const customers = await Customer.find().sort({ registeredDate: -1 });
    res.json(customers.map(mapCustomer));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/customers/:id  (admin)
export const getCustomer = async (req: Request, res: Response): Promise<void> => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      res.status(404).json({ message: 'Customer not found' });
      return;
    }
    res.json(mapCustomer(customer));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/customers/:id  (admin or own profile)
export const updateCustomer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, phone, address, drivingLicenseNo } = req.body;
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      { name, phone, address, drivingLicenseNo },
      { new: true }
    );
    if (!customer) {
      res.status(404).json({ message: 'Customer not found' });
      return;
    }
    res.json(mapCustomer(customer));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/customers/:id  (admin)
export const deleteCustomer = async (_req: Request, res: Response): Promise<void> => {
  try {
    const customer = await Customer.findByIdAndDelete(_req.params.id);
    if (!customer) {
      res.status(404).json({ message: 'Customer not found' });
      return;
    }
    res.json({ message: 'Customer deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/customers/me  (current customer profile)
export const getMyProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const customer = await Customer.findOne({ userId: req.user!.id });
    if (!customer) {
      res.status(404).json({ message: 'Profile not found' });
      return;
    }
    res.json(mapCustomer(customer));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/customers/me  (current customer updates their own profile)
export const updateMyProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { phone, address, drivingLicenseNo } = req.body;
    const customer = await Customer.findOneAndUpdate(
      { userId: req.user!.id },
      { phone, address, drivingLicenseNo },
      { new: true }
    );
    if (!customer) {
      res.status(404).json({ message: 'Profile not found' });
      return;
    }
    res.json(mapCustomer(customer));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

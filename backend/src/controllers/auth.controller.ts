import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import User from '../models/User';
import Customer from '../models/Customer';

const signToken = (id: string, email: string, role: string) => {
  const secret = process.env.JWT_SECRET || 'voyanta-dev-secret-change-this';
  const options: SignOptions = { expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as SignOptions['expiresIn'] };
  return jwt.sign({ id, email, role }, secret, options);
};

// POST /api/auth/register
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, phone, address, drivingLicenseNo } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      res.status(409).json({ message: 'Email already registered' });
      return;
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: 'customer',
    });

    const customer = await Customer.create({
      userId: user._id,
      name,
      email,
      phone: phone || null,
      address: address || null,
      drivingLicenseNo: drivingLicenseNo || null,
    });

    const token = signToken(user._id.toString(), user.email, user.role);
    res.status(201).json({ token, user, customer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/auth/login
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      res.status(401).json({ message: 'Invalid email or password' });
      return;
    }

    // Get customer profile if exists
    const customer = await Customer.findOne({ userId: user._id });

    const token = signToken(user._id.toString(), user.email, user.role);
    const { password: _pw, ...safeUser } = user.toObject();
    res.json({ token, user: safeUser, customer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/auth/me
export const getMe = async (req: Request & { user?: any }, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user!.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    const customer = await Customer.findOne({ userId: user._id });
    res.json({ user, customer: customer || null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

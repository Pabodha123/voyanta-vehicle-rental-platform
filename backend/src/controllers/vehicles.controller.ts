import { Request, Response } from 'express';
import Vehicle from '../models/Vehicle';
import { AuthRequest } from '../middleware/auth';
import path from 'path';
import fs from 'fs';

const mapVehicle = (doc: any) => ({
  id: doc._id,
  name: doc.name,
  category: doc.category,
  dailyRate: doc.dailyRate,
  weeklyRate: doc.weeklyRate,
  monthlyRate: doc.monthlyRate,
  image: doc.image,
  status: doc.status,
  year: doc.year,
  seats: doc.seats,
  transmission: doc.transmission,
  fuelType: doc.fuelType,
  isPremium: doc.isPremium,
  features: doc.features || [],
  createdAt: doc.createdAt,
});

// GET /api/vehicles
export const getVehicles = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, status, search } = req.query;
    const filter: any = {};
    
    if (category && category !== 'All') filter.category = category;
    if (status && status !== 'All') filter.status = status;
    if (search) filter.name = { $regex: search, $options: 'i' };

    const vehicles = await Vehicle.find(filter).sort({ isPremium: -1, name: 1 });
    res.json(vehicles.map(mapVehicle));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/vehicles/:id
export const getVehicle = async (req: Request, res: Response): Promise<void> => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      res.status(404).json({ message: 'Vehicle not found' });
      return;
    }
    res.json(mapVehicle(vehicle));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/vehicles  (admin)
export const createVehicle = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, category, weeklyRate, monthlyRate, status, year, seats, transmission, fuelType, isPremium } = req.body;
    const features = Array.isArray(req.body.features)
      ? req.body.features
      : String(req.body.features || '')
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean);
    const dailyRate = Math.round(Number(weeklyRate) / 7);

    let image = req.body.image || null;
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    }

    const vehicle = await Vehicle.create({
      name,
      category,
      dailyRate,
      weeklyRate,
      monthlyRate,
      image,
      status: status || 'available',
      year,
      seats,
      transmission,
      fuelType,
      isPremium: isPremium === true || isPremium === 'true',
      features,
    });

    res.status(201).json(mapVehicle(vehicle));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/vehicles/:id  (admin)
export const updateVehicle = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, category, weeklyRate, monthlyRate, status, year, seats, transmission, fuelType, isPremium } = req.body;
    const features = Array.isArray(req.body.features)
      ? req.body.features
      : String(req.body.features || '')
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean);
    const dailyRate = Math.round(Number(weeklyRate) / 7);

    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      res.status(404).json({ message: 'Vehicle not found' });
      return;
    }

    let image = req.body.image;
    if (req.file) {
      const oldImg = vehicle.image;
      if (oldImg?.startsWith('/uploads/')) {
        const p = path.join(process.cwd(), oldImg);
        if (fs.existsSync(p)) fs.unlinkSync(p);
      }
      image = `/uploads/${req.file.filename}`;
    }

    vehicle.name = name;
    vehicle.category = category;
    vehicle.dailyRate = dailyRate;
    vehicle.weeklyRate = weeklyRate;
    vehicle.monthlyRate = monthlyRate;
    vehicle.status = status;
    vehicle.year = year;
    vehicle.seats = seats;
    vehicle.transmission = transmission;
    vehicle.fuelType = fuelType;
    vehicle.isPremium = isPremium === true || isPremium === 'true';
    vehicle.features = features;
    if (image !== undefined) vehicle.image = image;

    await vehicle.save();
    res.json(mapVehicle(vehicle));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PATCH /api/vehicles/:id/status  (admin)
export const updateVehicleStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status } = req.body;
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!vehicle) {
      res.status(404).json({ message: 'Vehicle not found' });
      return;
    }
    res.json(mapVehicle(vehicle));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/vehicles/:id  (admin)
export const deleteVehicle = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!vehicle) {
      res.status(404).json({ message: 'Vehicle not found' });
      return;
    }
    
    const oldImg = vehicle.image;
    if (oldImg?.startsWith('/uploads/')) {
      const p = path.join(process.cwd(), oldImg);
      if (fs.existsSync(p)) fs.unlinkSync(p);
    }
    
    res.json({ message: 'Vehicle deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/vehicles/:id/upload  (admin) – standalone image upload
export const uploadVehicleImage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: 'No file uploaded' });
      return;
    }
    const imageUrl = `/uploads/${req.file.filename}`;
    await Vehicle.findByIdAndUpdate(req.params.id, { image: imageUrl });
    res.json({ imageUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

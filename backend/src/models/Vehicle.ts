import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicle extends Document {
  name: string;
  category: 'Car' | 'SUV' | 'Truck' | 'Van' | 'Bus' | 'Jeep' | 'Bike';
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  image?: string;
  status: 'available' | 'rented' | 'maintenance';
  year: number;
  seats: number;
  transmission: 'Auto' | 'Manual';
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  isPremium: boolean;
  features: string[];
  createdAt: Date;
  updatedAt: Date;
}

const vehicleSchema = new Schema<IVehicle>(
  {
    name: { type: String, required: true },
    category: { type: String, enum: ['Car', 'SUV', 'Truck', 'Van', 'Bus', 'Jeep', 'Bike'], required: true },
    dailyRate: { type: Number, required: true },
    weeklyRate: { type: Number, required: true },
    monthlyRate: { type: Number, required: true },
    image: { type: String },
    status: { type: String, enum: ['available', 'rented', 'maintenance'], default: 'available' },
    year: { type: Number, required: true },
    seats: { type: Number, required: true },
    transmission: { type: String, enum: ['Auto', 'Manual'], required: true },
    fuelType: { type: String, enum: ['Petrol', 'Diesel', 'Hybrid', 'Electric'], required: true },
    isPremium: { type: Boolean, default: false },
    features: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

export default mongoose.model<IVehicle>('Vehicle', vehicleSchema);

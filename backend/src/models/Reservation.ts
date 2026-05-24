import mongoose, { Schema, Document } from 'mongoose';

export interface IReservation extends Document {
  customerId: mongoose.Types.ObjectId;
  vehicleId: mongoose.Types.ObjectId;
  startDate: Date;
  endDate: Date;
  insuranceAdded: boolean;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  rateType: 'daily' | 'weekly' | 'monthly';
  createdAt: Date;
  updatedAt: Date;
}

const reservationSchema = new Schema<IReservation>(
  {
    customerId: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    insuranceAdded: { type: Boolean, default: false },
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'active', 'completed', 'cancelled'], default: 'pending' },
    rateType: { type: String, enum: ['daily', 'weekly', 'monthly'], required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IReservation>('Reservation', reservationSchema);

import mongoose, { Schema, Document } from 'mongoose';

export interface IRental extends Document {
  reservationId: mongoose.Types.ObjectId;
  startMileage: number;
  endMileage?: number;
  totalMileage?: number;
  startedAt: Date;
  returnedAt?: Date;
  status: 'active' | 'returned';
  createdAt: Date;
}

const rentalSchema = new Schema<IRental>(
  {
    reservationId: { type: Schema.Types.ObjectId, ref: 'Reservation', required: true },
    startMileage: { type: Number, required: true },
    endMileage: { type: Number },
    totalMileage: { type: Number },
    startedAt: { type: Date, default: Date.now },
    returnedAt: { type: Date },
    status: { type: String, enum: ['active', 'returned'], default: 'active' },
  },
  { timestamps: false }
);

export default mongoose.model<IRental>('Rental', rentalSchema);

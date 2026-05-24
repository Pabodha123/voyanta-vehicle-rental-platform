import mongoose, { Schema, Document } from 'mongoose';

export interface IPayment extends Document {
  rentalId?: mongoose.Types.ObjectId;
  reservationId: mongoose.Types.ObjectId;
  amount: number;
  method: string;
  paidAt?: Date;
  status: 'pending' | 'completed' | 'paid' | 'failed';
  createdAt: Date;
}

const paymentSchema = new Schema<IPayment>(
  {
    rentalId: { type: Schema.Types.ObjectId, ref: 'Rental' },
    reservationId: { type: Schema.Types.ObjectId, ref: 'Reservation', required: true },
    amount: { type: Number, required: true },
    method: { type: String, required: true },
    paidAt: { type: Date },
    status: { type: String, enum: ['pending', 'completed', 'paid', 'failed'], default: 'pending' },
  },
  { timestamps: true }
);

export default mongoose.model<IPayment>('Payment', paymentSchema);

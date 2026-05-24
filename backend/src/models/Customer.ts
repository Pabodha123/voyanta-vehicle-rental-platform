import mongoose, { Schema, Document } from 'mongoose';

export interface ICustomer extends Document {
  userId?: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  drivingLicenseNo?: string;
  registeredDate: Date;
}

const customerSchema = new Schema<ICustomer>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', unique: true, sparse: true },
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String },
    address: { type: String },
    drivingLicenseNo: { type: String },
    registeredDate: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

export default mongoose.model<ICustomer>('Customer', customerSchema);

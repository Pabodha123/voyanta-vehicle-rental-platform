import mongoose, { Schema, Document } from 'mongoose';

export interface IMaintenanceRecord extends Document {
  vehicleId: mongoose.Types.ObjectId;
  description: string;
  startDate: Date;
  endDate?: Date;
  cost?: number;
  status: 'pending' | 'completed';
  createdAt: Date;
}

const maintenanceSchema = new Schema<IMaintenanceRecord>(
  {
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    description: { type: String, required: true },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date },
    cost: { type: Number },
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  },
  { timestamps: false }
);

export default mongoose.model<IMaintenanceRecord>('MaintenanceRecord', maintenanceSchema);

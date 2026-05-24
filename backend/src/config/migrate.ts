import mongoose from 'mongoose';
import User from '../models/User';
import Customer from '../models/Customer';
import Vehicle from '../models/Vehicle';
import Reservation from '../models/Reservation';
import Rental from '../models/Rental';
import Payment from '../models/Payment';
import MaintenanceRecord from '../models/MaintenanceRecord';
import Feedback from '../models/Feedback';
import dotenv from 'dotenv';

dotenv.config();

const migrate = async () => {
  try {
    console.log('🚀 Running database migrations...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/voyanta_db');

    // Create indexes for all collections
    await User.collection.createIndex({ email: 1 });
    console.log('✅ User indexes created');

    await Customer.collection.createIndex({ email: 1 });
    await Customer.collection.createIndex({ userId: 1 });
    console.log('✅ Customer indexes created');

    await Vehicle.collection.createIndex({ status: 1 });
    await Vehicle.collection.createIndex({ category: 1 });
    console.log('✅ Vehicle indexes created');

    await Reservation.collection.createIndex({ customerId: 1 });
    await Reservation.collection.createIndex({ vehicleId: 1 });
    await Reservation.collection.createIndex({ status: 1 });
    console.log('✅ Reservation indexes created');

    await Rental.collection.createIndex({ reservationId: 1 });
    console.log('✅ Rental indexes created');

    await Payment.collection.createIndex({ rentalId: 1 });
    await Payment.collection.createIndex({ reservationId: 1 });
    await Payment.collection.createIndex({ status: 1 });
    console.log('✅ Payment indexes created');

    await MaintenanceRecord.collection.createIndex({ vehicleId: 1 });
    await MaintenanceRecord.collection.createIndex({ status: 1 });
    console.log('✅ MaintenanceRecord indexes created');

    await Feedback.collection.createIndex({ customerId: 1 });
    await Feedback.collection.createIndex({ vehicleId: 1 });
    console.log('✅ Feedback indexes created');

    console.log('✅ All migrations complete!');
  } catch (err) {
    console.error('❌ Migration failed:', err);
    throw err;
  } finally {
    await mongoose.disconnect();
  }
};

migrate();

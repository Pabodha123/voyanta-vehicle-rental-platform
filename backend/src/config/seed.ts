import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User';
import Customer from '../models/Customer';
import Vehicle from '../models/Vehicle';
import Reservation from '../models/Reservation';
import Rental from '../models/Rental';
import Payment from '../models/Payment';
import MaintenanceRecord from '../models/MaintenanceRecord';
import Feedback from '../models/Feedback';

dotenv.config();

const vehicles = [
  { name: 'BMW 5 Series', category: 'Car', weeklyRate: 120000, monthlyRate: 400000, dailyRate: 17143, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&auto=format&fit=crop', status: 'available', year: 2023, seats: 5, transmission: 'Auto', fuelType: 'Petrol', isPremium: true },
  { name: 'Mercedes-Benz C-Class', category: 'Car', weeklyRate: 130000, monthlyRate: 420000, dailyRate: 18571, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&auto=format&fit=crop', status: 'available', year: 2023, seats: 5, transmission: 'Auto', fuelType: 'Petrol', isPremium: true },
  { name: 'Tesla Model 3', category: 'Car', weeklyRate: 150000, monthlyRate: 480000, dailyRate: 21429, image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&auto=format&fit=crop', status: 'available', year: 2024, seats: 5, transmission: 'Auto', fuelType: 'Electric', isPremium: true },
  { name: 'Toyota Land Cruiser Prado', category: 'SUV', weeklyRate: 145000, monthlyRate: 455000, dailyRate: 20714, image: 'https://source.unsplash.com/900x600/?toyota%20land%20cruiser%20prado', status: 'available', year: 2022, seats: 7, transmission: 'Auto', fuelType: 'Diesel', isPremium: true },
  { name: 'Jeep Wrangler', category: 'Jeep', weeklyRate: 135000, monthlyRate: 430000, dailyRate: 19286, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&auto=format&fit=crop', status: 'available', year: 2021, seats: 5, transmission: 'Auto', fuelType: 'Petrol', isPremium: true },
  { name: 'Toyota HiAce', category: 'Van', weeklyRate: 95000, monthlyRate: 310000, dailyRate: 13571, image: 'https://source.unsplash.com/900x600/?toyota%20hiace%20van', status: 'available', year: 2021, seats: 12, transmission: 'Manual', fuelType: 'Diesel', isPremium: false },
];

const seed = async () => {
  try {
    console.log('🌱 Seeding database...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/voyanta_db');
    await Promise.all([
      Feedback.deleteMany({}), MaintenanceRecord.deleteMany({}), Payment.deleteMany({}),
      Rental.deleteMany({}), Reservation.deleteMany({}), Customer.deleteMany({}),
      User.deleteMany({}), Vehicle.deleteMany({}),
    ]);

    const password = await bcrypt.hash('password123', 10);
    await User.create({ name: 'Admin User', email: 'admin@voyanta.com', password, role: 'admin' });
    const customerUser = await User.create({ name: 'John Doe', email: 'john@example.com', password, role: 'customer' });
    await Customer.create({ userId: customerUser._id, name: 'John Doe', email: 'john@example.com', phone: '+94 77 000 0001', address: '10 Sample Street, Colombo 01', drivingLicenseNo: 'B0000001', registeredDate: new Date() });
    await Vehicle.insertMany(vehicles);

    console.log('✅ Seed complete. Demo logins: admin@voyanta.com / password123 and john@example.com / password123');
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seed();

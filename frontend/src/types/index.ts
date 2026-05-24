export type VehicleCategory =
'Car' |
'SUV' |
'Truck' |
'Van' |
'Bus' |
'Jeep' |
'Bike';
export type VehicleStatus = 'available' | 'rented' | 'maintenance';
export type ReservationStatus =
'pending' |
'confirmed' |
'active' |
'completed' |
'cancelled';
export type RateType = 'daily' | 'weekly' | 'monthly';
export type RentalStatus = 'active' | 'returned';
export type PaymentMethod = 'cash' | 'card' | 'bank_transfer' | 'online';
export type PaymentStatus = 'pending' | 'completed' | 'failed';
export type MaintenanceStatus = 'in_progress' | 'completed';
export type UserRole = 'admin' | 'customer' | 'staff';

export interface Vehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  weeklyRate: number;
  monthlyRate: number;
  dailyRate: number;
  image: string;
  status: VehicleStatus;
  year: number;
  seats: number;
  transmission: 'Auto' | 'Manual';
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  isPremium?: boolean;
  features?: string[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  drivingLicenseNo: string;
  registeredDate: string;
}

export interface Reservation {
  id: string;
  customerId: string;
  vehicleId: string;
  startDate: string;
  endDate: string;
  insuranceAdded: boolean;
  totalAmount: number;
  status: ReservationStatus;
  rateType: RateType;
}

export interface Rental {
  id: string;
  reservationId: string;
  startMileage: number;
  endMileage?: number;
  totalMileage?: number;
  startedAt: string;
  returnedAt?: string;
  status: RentalStatus;
}

export interface Payment {
  id: string;
  rentalId?: string;
  reservationId?: string;
  amount: number;
  method: PaymentMethod;
  paidAt?: string;
  status: PaymentStatus;
}

export interface MaintenanceRecord {
  id: string;
  vehicleId: string;
  description: string;
  startDate: string;
  endDate?: string;
  cost?: number;
  status: MaintenanceStatus;
}

export interface Feedback {
  id: string;
  reservationId: string;
  customerId: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string; // Only for mock auth
}
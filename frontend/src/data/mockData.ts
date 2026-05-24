import {
  User,
  Customer,
  Reservation,
  Rental,
  Payment,
  MaintenanceRecord,
  Feedback } from
'../types';

export const mockUsers: User[] = [
{
  id: 'u-1',
  name: 'Admin User',
  email: 'admin@voyanta.com',
  role: 'admin',
  password: 'password123'
},
{
  id: 'u-2',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'customer',
  password: 'password123'
}];


export const mockCustomers: Customer[] = [
{
  id: 'c-1',
  name: 'Kamal Perera',
  email: 'kamal@example.com',
  phone: '+94 77 111 2222',
  address: '12 Temple Road, Colombo 05',
  drivingLicenseNo: 'B1112223',
  registeredDate: '2023-01-15T10:00:00Z'
},
{
  id: 'c-2',
  name: 'Nimal Fernando',
  email: 'nimal@example.com',
  phone: '+94 71 333 4444',
  address: '45 Beach Road, Negombo',
  drivingLicenseNo: 'B3334445',
  registeredDate: '2023-02-20T14:30:00Z'
},
{
  id: 'c-3',
  name: 'Saman Jayawardena',
  email: 'saman@example.com',
  phone: '+94 70 555 6666',
  address: '78 Hill Street, Kandy',
  drivingLicenseNo: 'B5556667',
  registeredDate: '2023-03-10T09:15:00Z'
},
{
  id: 'c-4',
  name: 'Dilini Wickramasinghe',
  email: 'dilini@example.com',
  phone: '+94 72 777 8888',
  address: '23 Lake View, Kurunegala',
  drivingLicenseNo: 'B7778889',
  registeredDate: '2023-04-05T11:45:00Z'
},
{
  id: 'c-5',
  name: 'Ruwan Silva',
  email: 'ruwan@example.com',
  phone: '+94 75 999 0000',
  address: '56 Main Street, Galle',
  drivingLicenseNo: 'B9990001',
  registeredDate: '2023-05-12T16:20:00Z'
},
{
  id: 'c-6',
  name: 'Chamari Bandara',
  email: 'chamari@example.com',
  phone: '+94 78 123 4567',
  address: '89 Forest Lane, Nuwara Eliya',
  drivingLicenseNo: 'B1234567',
  registeredDate: '2023-06-18T10:30:00Z'
},
{
  id: 'c-7',
  name: 'Ashan Rajapaksa',
  email: 'ashan@example.com',
  phone: '+94 76 234 5678',
  address: '34 River Side, Matara',
  drivingLicenseNo: 'B2345678',
  registeredDate: '2023-07-22T13:10:00Z'
},
{
  id: 'c-8',
  name: 'Malini Gunawardena',
  email: 'malini@example.com',
  phone: '+94 74 345 6789',
  address: '67 Park Avenue, Colombo 07',
  drivingLicenseNo: 'B3456789',
  registeredDate: '2023-08-30T15:50:00Z'
}];


export const mockReservations: Reservation[] = [
{
  id: 'res-1',
  customerId: 'c-1',
  vehicleId: 'v-car-5', // BMW
  startDate: '2023-11-01T10:00:00Z',
  endDate: '2023-11-05T10:00:00Z',
  insuranceAdded: true,
  totalAmount: 75428,
  status: 'completed',
  rateType: 'daily'
},
{
  id: 'res-2',
  customerId: 'c-2',
  vehicleId: 'v-suv-2', // X-Trail
  startDate: new Date(Date.now() - 86400000 * 5).toISOString(),
  endDate: new Date(Date.now() + 86400000 * 2).toISOString(),
  insuranceAdded: false,
  totalAmount: 105000,
  status: 'active',
  rateType: 'weekly'
},
{
  id: 'res-3',
  customerId: 'c-3',
  vehicleId: 'v-van-2', // Noah
  startDate: new Date(Date.now() + 86400000 * 2).toISOString(),
  endDate: new Date(Date.now() + 86400000 * 5).toISOString(),
  insuranceAdded: true,
  totalAmount: 30643,
  status: 'confirmed',
  rateType: 'daily'
},
{
  id: 'res-4',
  customerId: 'c-4',
  vehicleId: 'v-bike-5', // R15
  startDate: new Date(Date.now() + 86400000 * 10).toISOString(),
  endDate: new Date(Date.now() + 86400000 * 12).toISOString(),
  insuranceAdded: false,
  totalAmount: 5714,
  status: 'pending',
  rateType: 'daily'
},
{
  id: 'res-5',
  customerId: 'c-5',
  vehicleId: 'v-trk-1', // Hilux
  startDate: new Date(Date.now() - 86400000 * 20).toISOString(),
  endDate: new Date(Date.now() - 86400000 * 10).toISOString(),
  insuranceAdded: true,
  totalAmount: 104500,
  status: 'completed',
  rateType: 'weekly'
},
{
  id: 'res-6',
  customerId: 'c-6',
  vehicleId: 'v-jeep-3', // Wrangler
  startDate: new Date(Date.now() - 86400000 * 2).toISOString(),
  endDate: new Date(Date.now() + 86400000 * 5).toISOString(),
  insuranceAdded: true,
  totalAmount: 165000,
  status: 'active',
  rateType: 'weekly'
},
{
  id: 'res-7',
  customerId: 'c-7',
  vehicleId: 'v-car-2', // Vitz
  startDate: new Date(Date.now() - 86400000 * 40).toISOString(),
  endDate: new Date(Date.now() - 86400000 * 10).toISOString(),
  insuranceAdded: false,
  totalAmount: 140000,
  status: 'completed',
  rateType: 'monthly'
},
{
  id: 'res-8',
  customerId: 'c-8',
  vehicleId: 'v-bus-1', // Coaster
  startDate: new Date(Date.now() + 86400000 * 15).toISOString(),
  endDate: new Date(Date.now() + 86400000 * 18).toISOString(),
  insuranceAdded: false,
  totalAmount: 64286,
  status: 'cancelled',
  rateType: 'daily'
}];


export const mockRentals: Rental[] = [
{
  id: 'rnt-1',
  reservationId: 'res-1',
  startMileage: 45000,
  endMileage: 45320,
  totalMileage: 320,
  startedAt: '2023-11-01T10:15:00Z',
  returnedAt: '2023-11-05T09:45:00Z',
  status: 'returned'
},
{
  id: 'rnt-2',
  reservationId: 'res-2',
  startMileage: 12500,
  startedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  status: 'active'
},
{
  id: 'rnt-3',
  reservationId: 'res-5',
  startMileage: 85000,
  endMileage: 85800,
  totalMileage: 800,
  startedAt: new Date(Date.now() - 86400000 * 20).toISOString(),
  returnedAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  status: 'returned'
},
{
  id: 'rnt-4',
  reservationId: 'res-6',
  startMileage: 5200,
  startedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  status: 'active'
},
{
  id: 'rnt-5',
  reservationId: 'res-7',
  startMileage: 32000,
  endMileage: 34500,
  totalMileage: 2500,
  startedAt: new Date(Date.now() - 86400000 * 40).toISOString(),
  returnedAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  status: 'returned'
}];


export const mockPayments: Payment[] = [
{
  id: 'pay-1',
  rentalId: 'rnt-1',
  amount: 75428,
  method: 'card',
  paidAt: '2023-11-05T09:50:00Z',
  status: 'completed'
},
{
  id: 'pay-2',
  rentalId: 'rnt-3',
  amount: 104500,
  method: 'bank_transfer',
  paidAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  status: 'completed'
},
{
  id: 'pay-3',
  rentalId: 'rnt-5',
  amount: 140000,
  method: 'cash',
  paidAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  status: 'completed'
},
{
  id: 'pay-4',
  rentalId: 'rnt-2',
  amount: 105000,
  method: 'online',
  status: 'pending'
}];


export const mockMaintenance: MaintenanceRecord[] = [
{
  id: 'maint-1',
  vehicleId: 'v-car-1',
  description: 'Regular oil change and brake inspection',
  startDate: '2023-10-15T08:00:00Z',
  endDate: '2023-10-16T17:00:00Z',
  cost: 15000,
  status: 'completed'
},
{
  id: 'maint-2',
  vehicleId: 'v-suv-1',
  description: 'Tire replacement and alignment',
  startDate: new Date(Date.now() - 86400000 * 30).toISOString(),
  endDate: new Date(Date.now() - 86400000 * 28).toISOString(),
  cost: 85000,
  status: 'completed'
},
{
  id: 'maint-3',
  vehicleId: 'v-van-1',
  description: 'A/C repair',
  startDate: new Date(Date.now() - 86400000 * 2).toISOString(),
  status: 'in_progress'
}];


export const mockFeedback: Feedback[] = [
{
  id: 'fb-1',
  reservationId: 'res-1',
  customerId: 'c-1',
  rating: 5,
  comment:
  'Excellent service! The BMW was in perfect condition and the pickup process was seamless.',
  createdAt: '2023-11-06T10:00:00Z'
},
{
  id: 'fb-2',
  reservationId: 'res-5',
  customerId: 'c-5',
  rating: 4,
  comment: 'Great truck for our needs. Smooth rental process overall.',
  createdAt: new Date(Date.now() - 86400000 * 9).toISOString()
}];
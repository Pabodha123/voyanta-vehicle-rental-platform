import React, { useState, createContext, useContext, useEffect, ReactNode } from 'react';
import {
  authApi, vehiclesApi, customersApi, reservationsApi,
  rentalsApi, paymentsApi, maintenanceApi, feedbackApi,
} from '../services/api';
import {
  User, Vehicle, Customer, Reservation, Rental,
  Payment, MaintenanceRecord, Feedback, VehicleStatus,
} from '../types';
import { vehiclesData } from '../data/vehicles';
import { mockUsers, mockCustomers, mockReservations, mockRentals, mockPayments, mockMaintenance, mockFeedback } from '../data/mockData';

interface AppContextType {
  currentUser: User | null;
  vehicles: Vehicle[];
  customers: Customer[];
  reservations: Reservation[];
  rentals: Rental[];
  payments: Payment[];
  maintenanceRecords: MaintenanceRecord[];
  feedbacks: Feedback[];
  isLoading: boolean;
  authError: string | null;
  login: (email: string, password: string) => Promise<User>;
  register: (data: { name: string; email: string; password: string; phone?: string; address?: string; drivingLicenseNo?: string }) => Promise<User>;
  logout: () => void;
  clearAuthError: () => void;
  addVehicle: (data: FormData | Partial<Vehicle>) => Promise<void>;
  updateVehicle: (vehicle: Vehicle) => Promise<void>;
  deleteVehicle: (id: string) => Promise<void>;
  updateVehicleStatus: (id: string, status: VehicleStatus) => Promise<void>;
  getVehicleById: (id: string) => Vehicle | undefined;
  refreshVehicles: () => Promise<void>;
  addCustomer: (customer: Customer) => Promise<void>;
  updateCustomer: (customer: Customer) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;
  getCustomerById: (id: string) => Customer | undefined;
  addReservation: (data: Omit<Reservation, 'id'> & { paymentMethod?: string }) => Promise<void>;
  updateReservation: (reservation: Reservation) => Promise<void>;
  cancelReservation: (id: string) => Promise<void>;
  addRental: (data: { id?: string; reservationId: string; startMileage: number; startedAt?: string; status?: string }) => Promise<void>;
  completeRental: (id: string, endMileage: number, returnedAt: string) => Promise<void>;
  addPayment: (payment: Payment) => void;
  updatePayment: (payment: Payment) => Promise<void>;
  addMaintenance: (record: any) => Promise<void>;
  completeMaintenance: (id: string, endDate: string, cost: number) => Promise<void>;
  addFeedback: (feedback: { reservationId: string; rating: number; comment: string }) => Promise<void>;
  getFeedbackByReservation: (reservationId: string) => Feedback | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const nV = (v: any): Vehicle => ({
  id: v.id, name: v.name, category: v.category,
  dailyRate: parseFloat(v.dailyRate ?? v.daily_rate),
  weeklyRate: parseFloat(v.weeklyRate ?? v.weekly_rate),
  monthlyRate: parseFloat(v.monthlyRate ?? v.monthly_rate),
  image: v.image, status: v.status, year: v.year, seats: v.seats,
  transmission: v.transmission, fuelType: v.fuelType ?? v.fuel_type,
  isPremium: v.isPremium ?? v.is_premium ?? false,
  features: v.features ?? [],
});
const nC = (c: any): Customer => ({
  id: c.id, name: c.name, email: c.email, phone: c.phone ?? '',
  address: c.address ?? '', drivingLicenseNo: c.drivingLicenseNo ?? c.driving_license_no ?? '',
  registeredDate: c.registeredDate ?? c.registered_date ?? new Date().toISOString(),
});
const nR = (r: any): Reservation => ({
  id: r.id, customerId: r.customerId ?? r.customer_id,
  vehicleId: r.vehicleId ?? r.vehicle_id,
  startDate: r.startDate ?? r.start_date,
  endDate: r.endDate ?? r.end_date,
  insuranceAdded: r.insuranceAdded ?? r.insurance_added,
  totalAmount: parseFloat(r.totalAmount ?? r.total_amount),
  status: r.status, rateType: r.rateType ?? r.rate_type,
});
const nRental = (r: any): Rental => ({
  id: r.id, reservationId: r.reservationId ?? r.reservation_id,
  startMileage: r.startMileage ?? r.start_mileage,
  endMileage: r.endMileage ?? r.end_mileage,
  totalMileage: r.totalMileage ?? r.total_mileage,
  startedAt: r.startedAt ?? r.started_at,
  returnedAt: r.returnedAt ?? r.returned_at, status: r.status,
});
const nP = (p: any): Payment => ({
  id: p.id, rentalId: p.rentalId ?? p.rental_id ?? '',
  reservationId: p.reservationId ?? p.reservation_id ?? '',
  amount: parseFloat(p.amount), method: p.method,
  paidAt: p.paidAt ?? p.paid_at, status: p.status === 'paid' ? 'completed' : p.status,
});
const nM = (m: any): MaintenanceRecord => ({
  id: m.id, vehicleId: m.vehicleId ?? m.vehicle_id,
  description: m.description, startDate: m.startDate ?? m.start_date,
  endDate: m.endDate ?? m.end_date,
  cost: m.cost ? parseFloat(m.cost) : undefined, status: m.status,
});
const nF = (f: any): Feedback => ({
  id: f.id, reservationId: f.reservationId ?? f.reservation_id,
  customerId: f.customerId ?? f.customer_id,
  rating: f.rating, comment: f.comment,
  createdAt: f.createdAt ?? f.created_at,
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [vehicles,    setVehicles]    = useState<Vehicle[]>([]);
  const [customers,   setCustomers]   = useState<Customer[]>([]);
  const [reservations,setReservations]= useState<Reservation[]>([]);
  const [rentals,     setRentals]     = useState<Rental[]>([]);
  const [payments,    setPayments]    = useState<Payment[]>([]);
  const [maintenanceRecords, setMaintenance] = useState<MaintenanceRecord[]>([]);
  const [feedbacks,   setFeedbacks]   = useState<Feedback[]>([]);
  const [isLoading,   setIsLoading]   = useState(true);
  const [authError,   setAuthError]   = useState<string | null>(null);

  useEffect(() => {
    const restore = async () => {
      const token = localStorage.getItem('voyanta_token');
      if (token) {
        try {
          const { user } = await authApi.me();
          setCurrentUser(user);
        } catch {
          localStorage.removeItem('voyanta_token');
        }
      }
      setIsLoading(false);
    };
    restore();
  }, []);

  useEffect(() => {
    vehiclesApi.getAll()
      .then(d => setVehicles(d.map(nV)))
      .catch(() => setVehicles(vehiclesData));
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    if (currentUser.role === 'admin') {
      Promise.all([
        customersApi.getAll(), reservationsApi.getAll(), rentalsApi.getAll(),
        paymentsApi.getAll(), maintenanceApi.getAll(), feedbackApi.getAll(),
      ]).then(([c, r, rn, p, m, f]) => {
        setCustomers(c.map(nC)); setReservations(r.map(nR)); setRentals(rn.map(nRental));
        setPayments(p.map(nP)); setMaintenance(m.map(nM)); setFeedbacks(f.map(nF));
      }).catch(() => {
        setCustomers(mockCustomers);
        setReservations(mockReservations);
        setRentals(mockRentals);
        setPayments(mockPayments);
        setMaintenance(mockMaintenance);
        setFeedbacks(mockFeedback);
      });
    } else {
      reservationsApi.getAll().then(r => setReservations(r.map(nR))).catch(() => setReservations(mockReservations));
      feedbackApi.getAll().then(f => setFeedbacks(f.map(nF))).catch(() => setFeedbacks(mockFeedback));
    }
  }, [currentUser?.role, currentUser?.id]);

  const login = async (email: string, password: string) => {
    setAuthError(null);
    try {
      const { token, user, customer } = await authApi.login(email, password);
      const safeUser = { id: user.id || user._id, name: user.name, email: user.email, role: user.role } as User;
      localStorage.setItem('voyanta_token', token);
      setCurrentUser(safeUser);
      if (customer) setCustomers([nC(customer)]);
      return safeUser;
    } catch (err: any) {
      const savedUsers = JSON.parse(localStorage.getItem('voyanta_users') || '[]');
      const savedCustomers = JSON.parse(localStorage.getItem('voyanta_customers') || '[]');
      const found = [...mockUsers, ...savedUsers].find((u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (found) {
        const safeUser = { id: found.id, name: found.name, email: found.email, role: found.role };
        localStorage.setItem('voyanta_token', `demo-${found.id}`);
        setCurrentUser(safeUser as User);
        const customer = [...mockCustomers, ...savedCustomers].find((c: any) => c.email.toLowerCase() === email.toLowerCase());
        if (customer) setCustomers(prev => [customer, ...prev.filter(c => c.id !== customer.id)]);
        return safeUser as User;
      }
      setAuthError('Invalid email or password. Try admin@voyanta.com / password123 or create a new account.');
      throw err;
    }
  };
  const register = async (data: any) => {
    setAuthError(null);
    try {
      const { token, user, customer } = await authApi.register(data);
      const safeUser = { id: user.id || user._id, name: user.name, email: user.email, role: user.role } as User;
      localStorage.setItem('voyanta_token', token);
      setCurrentUser(safeUser);
      if (customer) setCustomers([nC(customer)]);
      return safeUser;
    } catch (err: any) {
      const savedUsers = JSON.parse(localStorage.getItem('voyanta_users') || '[]');
      const allUsers = [...mockUsers, ...savedUsers];
      if (allUsers.some((u: any) => u.email.toLowerCase() === data.email.toLowerCase())) {
        setAuthError('This email is already registered. Please log in instead.');
        throw err;
      }
      const id = `u-${Date.now()}`;
      const customerId = `c-${Date.now()}`;
      const user = { id, name: data.name, email: data.email, role: 'customer', password: data.password };
      const customer = { id: customerId, name: data.name, email: data.email, phone: data.phone, address: data.address, drivingLicenseNo: data.drivingLicenseNo, registeredDate: new Date().toISOString() };
      localStorage.setItem('voyanta_users', JSON.stringify([...savedUsers, user]));
      localStorage.setItem('voyanta_customers', JSON.stringify([...JSON.parse(localStorage.getItem('voyanta_customers') || '[]'), customer]));
      localStorage.setItem('voyanta_token', `demo-${id}`);
      setCurrentUser({ id, name: data.name, email: data.email, role: 'customer' } as User);
      setCustomers(prev => [customer, ...prev]);
      return { id, name: data.name, email: data.email, role: 'customer' } as User;
    }
  };
  const logout = () => {
    localStorage.removeItem('voyanta_token');
    setCurrentUser(null);
    setCustomers([]); setReservations([]); setRentals([]);
    setPayments([]); setMaintenance([]); setFeedbacks([]);
  };
  const clearAuthError = () => setAuthError(null);

  const refreshVehicles = async () => {
    try {
      const data = await vehiclesApi.getAll();
      setVehicles(data.map(nV));
    } catch {
      setVehicles(prev => prev.length ? prev : vehiclesData);
    }
  };
  const addVehicle = async (data: FormData | Partial<Vehicle>) => {
    const created = await vehiclesApi.create(data as any);
    setVehicles(prev => [...prev, nV(created)]);
  };
  const updateVehicle = async (vehicle: Vehicle) => {
    const updated = await vehiclesApi.update(vehicle.id, {
      name: vehicle.name, category: vehicle.category,
      dailyRate: vehicle.dailyRate, weeklyRate: vehicle.weeklyRate, monthlyRate: vehicle.monthlyRate,
      status: vehicle.status, year: vehicle.year, seats: vehicle.seats,
      transmission: vehicle.transmission, fuelType: vehicle.fuelType,
      isPremium: vehicle.isPremium, image: vehicle.image, features: vehicle.features || [],
    });
    setVehicles(prev => prev.map(v => v.id === vehicle.id ? nV(updated) : v));
  };
  const deleteVehicle = async (id: string) => {
    await vehiclesApi.delete(id);
    setVehicles(prev => prev.filter(v => v.id !== id));
  };
  const updateVehicleStatus = async (id: string, status: VehicleStatus) => {
    const updated = await vehiclesApi.updateStatus(id, status);
    setVehicles(prev => prev.map(v => v.id === id ? nV(updated) : v));
  };
  const getVehicleById = (id: string) => vehicles.find(v => v.id === id);

  const addCustomer = async (customer: Customer) => {
    setCustomers(prev => [...prev, customer]);
  };
  const updateCustomer = async (customer: Customer) => {
    const updated = await customersApi.update(customer.id, {
      name: customer.name, phone: customer.phone,
      address: customer.address, drivingLicenseNo: customer.drivingLicenseNo,
    });
    setCustomers(prev => prev.map(c => c.id === customer.id ? nC(updated) : c));
  };
  const deleteCustomer = async (id: string) => {
    await customersApi.delete(id);
    setCustomers(prev => prev.filter(c => c.id !== id));
  };
  const getCustomerById = (id: string) => customers.find(c => c.id === id);

  const addReservation = async (data: Omit<Reservation, 'id'> & { paymentMethod?: string }) => {
    try {
      const created = await reservationsApi.create({
        vehicleId: data.vehicleId, startDate: data.startDate, endDate: data.endDate,
        insuranceAdded: data.insuranceAdded, totalAmount: data.totalAmount,
        rateType: data.rateType, paymentMethod: data.paymentMethod,
        customerId: data.customerId,
      });
      setReservations(prev => [...prev, nR(created)]);
      await refreshVehicles();
    } catch {
      const reservation: Reservation = { ...data, id: `res-${Date.now()}`, status: 'confirmed' };
      const payment: Payment = { id: `pay-${Date.now()}`, rentalId: reservation.id, amount: data.totalAmount, method: data.paymentMethod || 'card', paidAt: new Date().toISOString(), status: data.paymentMethod === 'cash' || data.paymentMethod === 'bank_transfer' ? 'pending' : 'completed' };
      setReservations(prev => [reservation, ...prev]);
      setPayments(prev => [payment, ...prev]);
    }
  };
  const updateReservation = async (reservation: Reservation) => {
    const updated = await reservationsApi.update(reservation.id, {
      status: reservation.status, insuranceAdded: reservation.insuranceAdded,
      totalAmount: reservation.totalAmount, startDate: reservation.startDate,
      endDate: reservation.endDate, rateType: reservation.rateType,
    });
    setReservations(prev => prev.map(r => r.id === reservation.id ? nR(updated) : r));
  };
  const cancelReservation = async (id: string) => {
    const updated = await reservationsApi.cancel(id);
    setReservations(prev => prev.map(r => r.id === id ? nR(updated) : r));
  };

  const addRental = async (data: any) => {
    const created = await rentalsApi.create({ reservationId: data.reservationId, startMileage: data.startMileage });
    setRentals(prev => [...prev, nRental(created)]);
    await refreshVehicles();
  };
  const completeRental = async (id: string, endMileage: number) => {
    const updated = await rentalsApi.complete(id, endMileage);
    setRentals(prev => prev.map(r => r.id === id ? nRental(updated) : r));
    await refreshVehicles();
  };

  const addPayment = (payment: Payment) => setPayments(prev => [...prev, payment]);
  const updatePayment = async (payment: Payment) => {
    const updated = await paymentsApi.update(payment.id, { status: payment.status, method: payment.method, paidAt: payment.paidAt });
    setPayments(prev => prev.map(p => p.id === payment.id ? nP(updated) : p));
  };

  const addMaintenance = async (record: any) => {
    const created = await maintenanceApi.create({ vehicleId: record.vehicleId, description: record.description, startDate: record.startDate });
    setMaintenance(prev => [...prev, nM(created)]);
    await refreshVehicles();
  };
  const completeMaintenance = async (id: string, endDate: string, cost: number) => {
    const updated = await maintenanceApi.complete(id, { endDate, cost });
    setMaintenance(prev => prev.map(m => m.id === id ? nM(updated) : m));
    await refreshVehicles();
  };

  const addFeedback = async (data: { reservationId: string; rating: number; comment: string }) => {
    const created = await feedbackApi.create(data);
    setFeedbacks(prev => [...prev, nF(created)]);
  };
  const getFeedbackByReservation = (reservationId: string) =>
    feedbacks.find(f => f.reservationId === reservationId);

  return (
    <AppContext.Provider value={{
      currentUser, vehicles, customers, reservations, rentals,
      payments, maintenanceRecords, feedbacks, isLoading, authError,
      login, register, logout, clearAuthError,
      addVehicle, updateVehicle, deleteVehicle, updateVehicleStatus, getVehicleById, refreshVehicles,
      addCustomer, updateCustomer, deleteCustomer, getCustomerById,
      addReservation, updateReservation, cancelReservation,
      addRental, completeRental, addPayment, updatePayment,
      addMaintenance, completeMaintenance, addFeedback, getFeedbackByReservation,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};

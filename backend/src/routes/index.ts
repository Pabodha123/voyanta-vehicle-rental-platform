import { Router } from 'express';
import { register, login, getMe } from '../controllers/auth.controller';
import {
  getVehicles, getVehicle, createVehicle, updateVehicle,
  deleteVehicle, updateVehicleStatus, uploadVehicleImage,
} from '../controllers/vehicles.controller';
import {
  getCustomers, getCustomer, updateCustomer, deleteCustomer,
  getMyProfile, updateMyProfile,
} from '../controllers/customers.controller';
import {
  getReservations, getReservation, createReservation,
  updateReservation, cancelReservation,
} from '../controllers/reservations.controller';
import {
  getRentals, createRental, completeRental,
  getPayments, updatePayment,
  getMaintenance, createMaintenance, completeMaintenance,
  getFeedback, createFeedback,
  getReports,
} from '../controllers/other.controller';
import { authenticate, requireAdmin } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

// ── AUTH ────────────────────────────────────────────────────────────────────
router.post('/auth/register', register);
router.post('/auth/login',    login);
router.get ('/auth/me',       authenticate, getMe);

// ── VEHICLES ────────────────────────────────────────────────────────────────
router.get   ('/vehicles',                getVehicles);
router.get   ('/vehicles/:id',            getVehicle);
router.post  ('/vehicles',                authenticate, requireAdmin, upload.single('image'), createVehicle);
router.put   ('/vehicles/:id',            authenticate, requireAdmin, upload.single('image'), updateVehicle);
router.patch ('/vehicles/:id/status',     authenticate, requireAdmin, updateVehicleStatus);
router.delete('/vehicles/:id',            authenticate, requireAdmin, deleteVehicle);
router.post  ('/vehicles/:id/upload',     authenticate, requireAdmin, upload.single('image'), uploadVehicleImage);

// ── CUSTOMERS ───────────────────────────────────────────────────────────────
router.get   ('/customers',               authenticate, requireAdmin, getCustomers);
router.get   ('/customers/me',            authenticate, getMyProfile);
router.put   ('/customers/me',            authenticate, updateMyProfile);
router.get   ('/customers/:id',           authenticate, requireAdmin, getCustomer);
router.put   ('/customers/:id',           authenticate, requireAdmin, updateCustomer);
router.delete('/customers/:id',           authenticate, requireAdmin, deleteCustomer);

// ── RESERVATIONS ────────────────────────────────────────────────────────────
router.get   ('/reservations',            authenticate, getReservations);
router.get   ('/reservations/:id',        authenticate, getReservation);
router.post  ('/reservations',            authenticate, createReservation);
router.put   ('/reservations/:id',        authenticate, requireAdmin, updateReservation);
router.patch ('/reservations/:id/cancel', authenticate, cancelReservation);

// ── RENTALS ─────────────────────────────────────────────────────────────────
router.get   ('/rentals',                 authenticate, requireAdmin, getRentals);
router.post  ('/rentals',                 authenticate, requireAdmin, createRental);
router.patch ('/rentals/:id/complete',    authenticate, requireAdmin, completeRental);

// ── PAYMENTS ────────────────────────────────────────────────────────────────
router.get   ('/payments',                authenticate, requireAdmin, getPayments);
router.put   ('/payments/:id',            authenticate, requireAdmin, updatePayment);

// ── MAINTENANCE ─────────────────────────────────────────────────────────────
router.get   ('/maintenance',             authenticate, requireAdmin, getMaintenance);
router.post  ('/maintenance',             authenticate, requireAdmin, createMaintenance);
router.patch ('/maintenance/:id/complete',authenticate, requireAdmin, completeMaintenance);

// ── FEEDBACK ────────────────────────────────────────────────────────────────
router.get   ('/feedback',                authenticate, requireAdmin, getFeedback);
router.post  ('/feedback',                authenticate, createFeedback);

// ── REPORTS ─────────────────────────────────────────────────────────────────
router.get   ('/reports',                 authenticate, requireAdmin, getReports);

export default router;

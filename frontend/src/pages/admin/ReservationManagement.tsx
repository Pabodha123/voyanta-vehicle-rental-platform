import React, { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  Check,
  X,
  Calendar as CalendarIcon,
  Car,
  User,
  AlertCircle } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { Reservation, ReservationStatus, RateType } from '../../types';
import { formatCurrency } from '../../utils/format';
export const ReservationManagement: React.FC = () => {
  const {
    reservations,
    customers,
    vehicles,
    addReservation,
    updateReservation,
    cancelReservation,
    addRental
  } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ReservationStatus | 'All'>(
    'All'
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isStartRentalModalOpen, setIsStartRentalModalOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] =
  useState<Reservation | null>(null);
  const [startMileage, setStartMileage] = useState<number>(0);
  // New Reservation Form State
  const [formData, setFormData] = useState({
    customerId: '',
    vehicleId: '',
    startDate: '',
    endDate: '',
    insuranceAdded: false
  });
  const filteredReservations = reservations.
  filter((r) => {
    const customer = customers.find((c) => c.id === r.customerId);
    const vehicle = vehicles.find((v) => v.id === r.vehicleId);
    const term = searchTerm.toLowerCase();
    const matchesSearch =
    r.id.toLowerCase().includes(term) ||
    customer && customer.name.toLowerCase().includes(term) ||
    vehicle && vehicle.name.toLowerCase().includes(term);
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).
  sort(
    (a, b) =>
    new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
  // Calculate rate dynamically based on form data
  const calculatedRate = useMemo(() => {
    if (!formData.vehicleId || !formData.startDate || !formData.endDate)
    return null;
    const vehicle = vehicles.find((v) => v.id === formData.vehicleId);
    if (!vehicle) return null;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    if (start >= end) return null;
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    let rateType: RateType = 'daily';
    let baseAmount = 0;
    if (diffDays < 7) {
      rateType = 'daily';
      baseAmount = vehicle.dailyRate * diffDays;
    } else if (diffDays < 30) {
      rateType = 'weekly';
      const weeks = diffDays / 7;
      baseAmount = vehicle.weeklyRate * weeks;
    } else {
      rateType = 'monthly';
      const months = diffDays / 30;
      baseAmount = vehicle.monthlyRate * months;
    }
    const insuranceAmount = formData.insuranceAdded ? baseAmount * 0.1 : 0;
    const totalAmount = Math.round(baseAmount + insuranceAmount);
    return {
      rateType,
      totalAmount,
      diffDays,
      baseAmount,
      insuranceAmount
    };
  }, [formData, vehicles]);
  const handleOpenModal = () => {
    setFormData({
      customerId: '',
      vehicleId: '',
      startDate: '',
      endDate: '',
      insuranceAdded: false
    });
    setIsModalOpen(true);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!calculatedRate) return;
    await addReservation({
      customerId: formData.customerId,
      vehicleId: formData.vehicleId,
      startDate: new Date(formData.startDate).toISOString(),
      endDate: new Date(formData.endDate).toISOString(),
      insuranceAdded: formData.insuranceAdded,
      totalAmount: calculatedRate.totalAmount,
      status: 'confirmed',
      rateType: calculatedRate.rateType,
    });
    setIsModalOpen(false);
  };
  const handleConfirm = (id: string) => {
    const res = reservations.find((r) => r.id === id);
    if (res) {
      updateReservation({
        ...res,
        status: 'confirmed'
      });
    }
  };
  const handleStartRentalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReservation) return;
    // Create rental record (backend handles status updates)
    await addRental({
      reservationId: selectedReservation.id,
      startMileage,
    });
    setIsStartRentalModalOpen(false);
    setSelectedReservation(null);
    setStartMileage(0);
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-success/20 text-status-success border border-status-success/30">
            Active
          </span>);

      case 'confirmed':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-accent-blue/20 text-accent-light border border-accent-blue/30">
            Confirmed
          </span>);

      case 'pending':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-warning/20 text-status-warning border border-status-warning/30">
            Pending
          </span>);

      case 'completed':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-white/10 text-silver border border-white/20">
            Completed
          </span>);

      case 'cancelled':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-error/20 text-status-error border border-status-error/30">
            Cancelled
          </span>);

      default:
        return null;
    }
  };
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Reservations</h1>
          <p className="text-silver">
            Manage vehicle bookings and start rentals.
          </p>
        </div>
        <button
          onClick={handleOpenModal}
          className="flex items-center gap-2 bg-accent-blue hover:bg-accent-light text-white px-4 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-accent-blue/20">
          
          <Plus className="w-5 h-5" />
          New Reservation
        </button>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
          <input
            type="text"
            placeholder="Search by ID, customer, or vehicle..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-sm" />
          
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="w-full md:w-48 bg-navy-dark border border-white/10 rounded-xl text-white px-4 py-2 text-sm focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all">
          
          <option value="All">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy-dark/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  ID / Customer
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Vehicle
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Dates
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredReservations.map((res) => {
                const customer = customers.find((c) => c.id === res.customerId);
                const vehicle = vehicles.find((v) => v.id === res.vehicleId);
                return (
                  <tr
                    key={res.id}
                    className="hover:bg-white/5 transition-colors">
                    
                    <td className="px-6 py-4">
                      <p className="text-xs font-mono text-silver mb-1">
                        {res.id}
                      </p>
                      <p className="text-sm font-bold text-white">
                        {customer?.name || 'Unknown'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {vehicle &&
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-navy-dark flex-shrink-0">
                            <img
                            src={vehicle.image}
                            alt={vehicle.name}
                            className="w-full h-full object-cover" />
                          
                          </div>
                        }
                        <div>
                          <p className="text-sm font-medium text-white">
                            {vehicle?.name || 'Unknown'}
                          </p>
                          <p className="text-xs text-silver">
                            {vehicle?.category || ''}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="text-white">
                          {new Date(res.startDate).toLocaleDateString()}
                        </p>
                        <p className="text-silver text-xs mt-0.5">
                          to {new Date(res.endDate).toLocaleDateString()}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-white">
                        {formatCurrency(res.totalAmount)}
                      </p>
                      <p className="text-xs text-silver mt-0.5 capitalize">
                        {res.rateType} rate
                      </p>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(res.status)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {res.status === 'pending' &&
                        <button
                          onClick={() => handleConfirm(res.id)}
                          className="p-2 text-accent-light hover:bg-accent-blue/10 rounded-lg transition-colors"
                          title="Confirm Reservation">
                          
                            <Check className="w-4 h-4" />
                          </button>
                        }
                        {res.status === 'confirmed' &&
                        <button
                          onClick={() => {
                            setSelectedReservation(res);
                            setIsStartRentalModalOpen(true);
                          }}
                          className="px-3 py-1.5 bg-accent-blue/20 text-accent-light hover:bg-accent-blue hover:text-white border border-accent-blue/30 rounded-lg transition-colors text-xs font-semibold">
                          
                            Start Rental
                          </button>
                        }
                        {(res.status === 'pending' ||
                        res.status === 'confirmed') &&
                        <button
                          onClick={() => cancelReservation(res.id)}
                          className="p-2 text-status-error hover:bg-status-error/10 rounded-lg transition-colors"
                          title="Cancel">
                          
                            <X className="w-4 h-4" />
                          </button>
                        }
                      </div>
                    </td>
                  </tr>);

              })}
            </tbody>
          </table>
          {filteredReservations.length === 0 &&
          <div className="p-12 text-center text-silver">
              No reservations found matching your criteria.
            </div>
          }
        </div>
      </div>

      {/* New Reservation Modal */}
      <AnimatePresence>
        {isModalOpen &&
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)} />
          
            <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            className="relative w-full max-w-2xl glass-panel rounded-3xl overflow-hidden flex flex-col max-h-[90vh]">
            
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-navy-dark/50">
                <h2 className="text-xl font-bold text-white">
                  New Reservation
                </h2>
                <button
                onClick={() => setIsModalOpen(false)}
                className="text-silver hover:text-white transition-colors">
                
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                <form
                id="reservation-form"
                onSubmit={handleSubmit}
                className="space-y-6">
                
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-silver mb-1.5">
                          Customer
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
                          <select
                          required
                          value={formData.customerId}
                          onChange={(e) =>
                          setFormData({
                            ...formData,
                            customerId: e.target.value
                          })
                          }
                          className="w-full pl-10 pr-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all appearance-none">
                          
                            <option value="" disabled>
                              Select a customer
                            </option>
                            {customers.map((c) =>
                          <option key={c.id} value={c.id}>
                                {c.name} ({c.drivingLicenseNo})
                              </option>
                          )}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-silver mb-1.5">
                          Vehicle
                        </label>
                        <div className="relative">
                          <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
                          <select
                          required
                          value={formData.vehicleId}
                          onChange={(e) =>
                          setFormData({
                            ...formData,
                            vehicleId: e.target.value
                          })
                          }
                          className="w-full pl-10 pr-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all appearance-none">
                          
                            <option value="" disabled>
                              Select a vehicle
                            </option>
                            {vehicles.
                          filter((v) => v.status === 'available').
                          map((v) =>
                          <option key={v.id} value={v.id}>
                                  {v.name} - {v.category}
                                </option>
                          )}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-silver mb-1.5">
                          Start Date
                        </label>
                        <div className="relative">
                          <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
                          <input
                          type="date"
                          required
                          min={new Date().toISOString().split('T')[0]}
                          value={formData.startDate}
                          onChange={(e) =>
                          setFormData({
                            ...formData,
                            startDate: e.target.value
                          })
                          }
                          className="w-full pl-10 pr-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all [color-scheme:dark]" />
                        
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-silver mb-1.5">
                          End Date
                        </label>
                        <div className="relative">
                          <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
                          <input
                          type="date"
                          required
                          min={
                          formData.startDate ||
                          new Date().toISOString().split('T')[0]
                          }
                          value={formData.endDate}
                          onChange={(e) =>
                          setFormData({
                            ...formData,
                            endDate: e.target.value
                          })
                          }
                          className="w-full pl-10 pr-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all [color-scheme:dark]" />
                        
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-navy-dark rounded-xl border border-white/5">
                    <input
                    type="checkbox"
                    id="insurance"
                    checked={formData.insuranceAdded}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      insuranceAdded: e.target.checked
                    })
                    }
                    className="w-5 h-5 rounded border-white/10 bg-navy-dark text-accent-blue focus:ring-accent-blue" />
                  
                    <label
                    htmlFor="insurance"
                    className="text-sm font-medium text-white cursor-pointer select-none">
                    
                      Add Comprehensive Insurance (+10% to total)
                    </label>
                  </div>

                  {/* Rate Calculation Display */}
                  {calculatedRate &&
                <div className="bg-accent-blue/10 border border-accent-blue/20 rounded-xl p-5">
                      <h4 className="text-sm font-bold text-accent-light mb-3 uppercase tracking-wider">
                        Rate Calculation
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-silver">
                          <span>Duration</span>
                          <span className="text-white">
                            {calculatedRate.diffDays} days
                          </span>
                        </div>
                        <div className="flex justify-between text-silver">
                          <span>Rate Type Applied</span>
                          <span className="text-white capitalize">
                            {calculatedRate.rateType}
                          </span>
                        </div>
                        <div className="flex justify-between text-silver">
                          <span>Base Amount</span>
                          <span className="text-white">
                            {formatCurrency(calculatedRate.baseAmount)}
                          </span>
                        </div>
                        {calculatedRate.insuranceAmount > 0 &&
                    <div className="flex justify-between text-silver">
                            <span>Insurance (10%)</span>
                            <span className="text-white">
                              {formatCurrency(calculatedRate.insuranceAmount)}
                            </span>
                          </div>
                    }
                        <div className="pt-2 mt-2 border-t border-accent-blue/20 flex justify-between items-center">
                          <span className="font-bold text-white">
                            Total Amount
                          </span>
                          <span className="text-xl font-bold text-accent-light">
                            {formatCurrency(calculatedRate.totalAmount)}
                          </span>
                        </div>
                      </div>
                    </div>
                }

                  {formData.startDate &&
                formData.endDate &&
                !calculatedRate &&
                <div className="flex items-center gap-2 text-status-warning text-sm p-3 bg-status-warning/10 rounded-lg border border-status-warning/20">
                        <AlertCircle className="w-4 h-4" />
                        End date must be after start date.
                      </div>
                }
                </form>
              </div>

              <div className="p-6 border-t border-white/5 bg-navy-dark/50 flex justify-end gap-4">
                <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-silver border border-white/10 rounded-xl font-medium transition-colors">
                
                  Cancel
                </button>
                <button
                type="submit"
                form="reservation-form"
                disabled={!calculatedRate}
                className="px-6 py-2.5 bg-accent-blue hover:bg-accent-light text-white rounded-xl font-semibold shadow-lg shadow-accent-blue/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                
                  Create Reservation
                </button>
              </div>
            </motion.div>
          </div>
        }
      </AnimatePresence>

      {/* Start Rental Modal */}
      <AnimatePresence>
        {isStartRentalModalOpen && selectedReservation &&
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsStartRentalModalOpen(false)} />
          
            <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0,
              scale: 0.95
            }}
            className="relative w-full max-w-md glass-panel rounded-3xl p-8">
            
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Start Rental
                </h3>
                <p className="text-silver text-sm">
                  Record the starting mileage before handing over the vehicle.
                </p>
              </div>

              <form onSubmit={handleStartRentalSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-silver mb-1.5">
                    Starting Mileage (km)
                  </label>
                  <input
                  type="number"
                  required
                  min="0"
                  value={startMileage}
                  onChange={(e) =>
                  setStartMileage(parseInt(e.target.value) || 0)
                  }
                  className="w-full px-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-lg font-mono"
                  placeholder="e.g. 45000" />
                
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                  type="button"
                  onClick={() => setIsStartRentalModalOpen(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-silver border border-white/10 rounded-xl font-medium transition-colors">
                  
                    Cancel
                  </button>
                  <button
                  type="submit"
                  className="flex-1 py-3 bg-status-success hover:bg-green-500 text-white rounded-xl font-semibold shadow-lg shadow-status-success/20 transition-colors">
                  
                    Start Rental
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </div>);

};
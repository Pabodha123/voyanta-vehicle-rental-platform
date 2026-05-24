import React, { useState } from 'react';
import { Search, Key, ArrowRightLeft, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { Rental, RentalStatus } from '../../types';
export const RentalManagement: React.FC = () => {
  const {
    rentals,
    reservations,
    customers,
    vehicles,
    completeRental
  } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<RentalStatus | 'All'>('All');
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [selectedRental, setSelectedRental] = useState<Rental | null>(null);
  const [endMileage, setEndMileage] = useState<number>(0);
  const filteredRentals = rentals.
  filter((r) => {
    const reservation = reservations.find((res) => res.id === r.reservationId);
    const customer = reservation ?
    customers.find((c) => c.id === reservation.customerId) :
    null;
    const vehicle = reservation ?
    vehicles.find((v) => v.id === reservation.vehicleId) :
    null;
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
    new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()
  );
  const handleOpenReturnModal = (rental: Rental) => {
    setSelectedRental(rental);
    setEndMileage(rental.startMileage);
    setIsReturnModalOpen(true);
  };
  const handleReturnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRental) return;
    await completeRental(selectedRental.id, endMileage, new Date().toISOString());
    setIsReturnModalOpen(false);
    setSelectedRental(null);
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-success/20 text-status-success border border-status-success/30 flex items-center gap-1 w-fit">
            <Key className="w-3 h-3" /> Active
          </span>);

      case 'returned':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-white/10 text-silver border border-white/20 flex items-center gap-1 w-fit">
            <CheckCircle2 className="w-3 h-3" /> Returned
          </span>);

      default:
        return null;
    }
  };
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Active Rentals</h1>
        <p className="text-silver">
          Track ongoing rentals and process vehicle returns.
        </p>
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
          <option value="active">Active</option>
          <option value="returned">Returned</option>
        </select>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy-dark/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Rental ID
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Customer / Vehicle
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Mileage
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Timeline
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
              {filteredRentals.map((rental) => {
                const reservation = reservations.find(
                  (r) => r.id === rental.reservationId
                );
                const customer = reservation ?
                customers.find((c) => c.id === reservation.customerId) :
                null;
                const vehicle = reservation ?
                vehicles.find((v) => v.id === reservation.vehicleId) :
                null;
                return (
                  <tr
                    key={rental.id}
                    className="hover:bg-white/5 transition-colors">
                    
                    <td className="px-6 py-4">
                      <p className="text-sm font-mono text-white">
                        {rental.id}
                      </p>
                      <p className="text-xs text-silver mt-1">
                        Res: {rental.reservationId}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-white">
                        {customer?.name || 'Unknown'}
                      </p>
                      <p className="text-xs text-silver mt-0.5">
                        {vehicle?.name || 'Unknown'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-mono">
                        <p className="text-silver">
                          Start:{' '}
                          <span className="text-white">
                            {rental.startMileage} km
                          </span>
                        </p>
                        {rental.endMileage ?
                        <>
                            <p className="text-silver mt-1">
                              End:{' '}
                              <span className="text-white">
                                {rental.endMileage} km
                              </span>
                            </p>
                            <p className="text-accent-light mt-1 text-xs font-sans font-semibold">
                              Total: {rental.totalMileage} km
                            </p>
                          </> :

                        <p className="text-silver mt-1">
                            End: <span className="text-white/30">--</span>
                          </p>
                        }
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="text-silver">
                          Out:{' '}
                          <span className="text-white">
                            {new Date(rental.startedAt).toLocaleDateString()}
                          </span>
                        </p>
                        {rental.returnedAt ?
                        <p className="text-silver mt-1">
                            In:{' '}
                            <span className="text-white">
                              {new Date(rental.returnedAt).toLocaleDateString()}
                            </span>
                          </p> :

                        <p className="text-silver mt-1">
                            Due:{' '}
                            <span className="text-white">
                              {reservation ?
                            new Date(
                              reservation.endDate
                            ).toLocaleDateString() :
                            '--'}
                            </span>
                          </p>
                        }
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(rental.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {rental.status === 'active' &&
                      <button
                        onClick={() => handleOpenReturnModal(rental)}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-xl transition-colors text-sm font-semibold flex items-center gap-2 ml-auto">
                        
                          <ArrowRightLeft className="w-4 h-4" />
                          Return
                        </button>
                      }
                    </td>
                  </tr>);

              })}
            </tbody>
          </table>
          {filteredRentals.length === 0 &&
          <div className="p-12 text-center text-silver">
              No rentals found matching your criteria.
            </div>
          }
        </div>
      </div>

      {/* Return Vehicle Modal */}
      <AnimatePresence>
        {isReturnModalOpen && selectedRental &&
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
            onClick={() => setIsReturnModalOpen(false)} />
          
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
                  Return Vehicle
                </h3>
                <p className="text-silver text-sm">
                  Record the ending mileage to complete this rental.
                </p>
              </div>

              <form onSubmit={handleReturnSubmit} className="space-y-6">
                <div className="bg-navy-dark p-4 rounded-xl border border-white/5 mb-4">
                  <p className="text-sm text-silver mb-1">Starting Mileage</p>
                  <p className="text-xl font-mono text-white">
                    {selectedRental.startMileage} km
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-silver mb-1.5">
                    Ending Mileage (km)
                  </label>
                  <input
                  type="number"
                  required
                  min={selectedRental.startMileage}
                  value={endMileage}
                  onChange={(e) =>
                  setEndMileage(parseInt(e.target.value) || 0)
                  }
                  className="w-full px-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-lg font-mono" />
                
                </div>

                {endMileage > selectedRental.startMileage &&
              <div className="flex justify-between items-center p-3 bg-accent-blue/10 rounded-lg border border-accent-blue/20">
                    <span className="text-sm text-silver">
                      Total Distance Driven:
                    </span>
                    <span className="font-bold text-accent-light">
                      {endMileage - selectedRental.startMileage} km
                    </span>
                  </div>
              }

                <div className="flex gap-4 pt-4">
                  <button
                  type="button"
                  onClick={() => setIsReturnModalOpen(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-silver border border-white/10 rounded-xl font-medium transition-colors">
                  
                    Cancel
                  </button>
                  <button
                  type="submit"
                  disabled={endMileage < selectedRental.startMileage}
                  className="flex-1 py-3 bg-accent-blue hover:bg-accent-light text-white rounded-xl font-semibold shadow-lg shadow-accent-blue/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  
                    Complete Return
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </div>);

};
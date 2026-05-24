import React, { useState } from 'react';
import {
  Plus,
  Search,
  DollarSign,
  CreditCard,
  Banknote,
  Globe,
  Building,
  X } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { PaymentMethod, PaymentStatus } from '../../types';
import { formatCurrency } from '../../utils/format';
export const PaymentsPage: React.FC = () => {
  const { payments, rentals, reservations, customers, vehicles, updatePayment } =
  useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | 'All'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  // New Payment Form State
  const [formData, setFormData] = useState({
    rentalId: '',
    amount: 0,
    method: 'cash' as PaymentMethod
  });
  // Calculate summaries
  const totalRevenue = payments.
  filter((p) => p.status === 'completed').
  reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments.
  filter((p) => p.status === 'pending').
  reduce((sum, p) => sum + p.amount, 0);
  const filteredPayments = payments.
  filter((p) => {
    const rental = rentals.find((r) => r.id === p.rentalId);
    const reservation = rental ?
    reservations.find((res) => res.id === rental.reservationId) :
    null;
    const customer = reservation ?
    customers.find((c) => c.id === reservation.customerId) :
    null;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
    p.id.toLowerCase().includes(term) ||
    p.rentalId.toLowerCase().includes(term) ||
    customer && customer.name.toLowerCase().includes(term);
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).
  sort((a, b) => {
    const dateA = a.paidAt ? new Date(a.paidAt).getTime() : 0;
    const dateB = b.paidAt ? new Date(b.paidAt).getTime() : 0;
    return dateB - dateA;
  });
  // Get rentals that don't have a completed payment yet
  const unpaidRentals = rentals.filter((r) => {
    const payment = payments.find((p) => p.rentalId === r.id);
    return !payment || payment.status === 'pending';
  });
  const handleRentalSelect = (rentalId: string) => {
    const rental = rentals.find((r) => r.id === rentalId);
    if (!rental) return;
    const reservation = reservations.find(
      (res) => res.id === rental.reservationId
    );
    if (!reservation) return;
    setFormData({
      ...formData,
      rentalId,
      amount: reservation.totalAmount
    });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Find existing pending payment for this rental and mark it completed
    const existingPayment = payments.find(p => p.rentalId === formData.rentalId || 
      (() => { const r = rentals.find(r => r.id === formData.rentalId); 
               return r && payments.find(p2 => p2.rentalId === r.id); })());
    if (existingPayment) {
      await updatePayment({
        ...existingPayment,
        method: formData.method,
        amount: formData.amount,
        paidAt: new Date().toISOString(),
        status: 'completed',
      });
    }
    setIsModalOpen(false);
  };
  const getMethodBadge = (method: string) => {
    switch (method) {
      case 'cash':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-success/20 text-status-success border border-status-success/30 flex items-center gap-1 w-fit">
            <Banknote className="w-3 h-3" /> Cash
          </span>);

      case 'card':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-accent-blue/20 text-accent-light border border-accent-blue/30 flex items-center gap-1 w-fit">
            <CreditCard className="w-3 h-3" /> Card
          </span>);

      case 'bank_transfer':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center gap-1 w-fit">
            <Building className="w-3 h-3" /> Bank Transfer
          </span>);

      case 'online':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center gap-1 w-fit">
            <Globe className="w-3 h-3" /> Online
          </span>);

      default:
        return null;
    }
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-white/10 text-silver border border-white/20">
            Completed
          </span>);

      case 'pending':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-warning/20 text-status-warning border border-status-warning/30">
            Pending
          </span>);

      default:
        return null;
    }
  };
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Payments</h1>
          <p className="text-silver">
            Manage transactions and record new payments.
          </p>
        </div>
        <button
          onClick={() => {
            setFormData({
              rentalId: '',
              amount: 0,
              method: 'cash'
            });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 bg-accent-blue hover:bg-accent-light text-white px-4 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-accent-blue/20">
          
          <Plus className="w-5 h-5" />
          Record Payment
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-status-success/20 flex items-center justify-center border border-status-success/30">
            <DollarSign className="w-6 h-6 text-status-success" />
          </div>
          <div>
            <p className="text-silver text-sm font-medium mb-1">
              Total Revenue
            </p>
            <h4 className="text-2xl font-bold text-white">
              {formatCurrency(totalRevenue)}
            </h4>
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-status-warning/20 flex items-center justify-center border border-status-warning/30">
            <DollarSign className="w-6 h-6 text-status-warning" />
          </div>
          <div>
            <p className="text-silver text-sm font-medium mb-1">
              Pending Payments
            </p>
            <h4 className="text-2xl font-bold text-white">
              {formatCurrency(pendingAmount)}
            </h4>
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-blue/20 flex items-center justify-center border border-accent-blue/30">
            <CreditCard className="w-6 h-6 text-accent-light" />
          </div>
          <div>
            <p className="text-silver text-sm font-medium mb-1">
              Total Transactions
            </p>
            <h4 className="text-2xl font-bold text-white">{payments.length}</h4>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
          <input
            type="text"
            placeholder="Search by ID, rental, or customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-sm" />
          
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="w-full md:w-48 bg-navy-dark border border-white/10 rounded-xl text-white px-4 py-2 text-sm focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all">
          
          <option value="All">All Statuses</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy-dark/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Payment ID
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Customer / Rental
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Method
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPayments.map((payment) => {
                const rental = rentals.find((r) => r.id === payment.rentalId);
                const reservation = rental ?
                reservations.find((res) => res.id === rental.reservationId) :
                null;
                const customer = reservation ?
                customers.find((c) => c.id === reservation.customerId) :
                null;
                const vehicle = reservation ?
                vehicles.find((v) => v.id === reservation.vehicleId) :
                null;
                return (
                  <tr
                    key={payment.id}
                    className="hover:bg-white/5 transition-colors">
                    
                    <td className="px-6 py-4">
                      <p className="text-sm font-mono text-white">
                        {payment.id}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-white">
                        {customer?.name || 'Unknown'}
                      </p>
                      <p className="text-xs text-silver mt-0.5">
                        {vehicle?.name || 'Unknown'} (Rental: {payment.rentalId}
                        )
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-white">
                        {formatCurrency(payment.amount)}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      {getMethodBadge(payment.method)}
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-silver">
                        {payment.paidAt ?
                        new Date(payment.paidAt).toLocaleDateString() :
                        '--'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(payment.status)}
                    </td>
                  </tr>);

              })}
            </tbody>
          </table>
          {filteredPayments.length === 0 &&
          <div className="p-12 text-center text-silver">
              No payments found matching your criteria.
            </div>
          }
        </div>
      </div>

      {/* Record Payment Modal */}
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
            className="relative w-full max-w-md glass-panel rounded-3xl overflow-hidden flex flex-col max-h-[90vh]">
            
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-navy-dark/50">
                <h2 className="text-xl font-bold text-white">Record Payment</h2>
                <button
                onClick={() => setIsModalOpen(false)}
                className="text-silver hover:text-white transition-colors">
                
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                <form
                id="payment-form"
                onSubmit={handleSubmit}
                className="space-y-6">
                
                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Select Rental
                    </label>
                    <select
                    required
                    value={formData.rentalId}
                    onChange={(e) => handleRentalSelect(e.target.value)}
                    className="w-full px-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all appearance-none">
                    
                      <option value="" disabled>
                        Select an unpaid rental
                      </option>
                      {unpaidRentals.map((r) => {
                      const res = reservations.find(
                        (res) => res.id === r.reservationId
                      );
                      const cust = res ?
                      customers.find((c) => c.id === res.customerId) :
                      null;
                      return (
                        <option key={r.id} value={r.id}>
                            {r.id} - {cust?.name} (
                            {res ? formatCurrency(res.totalAmount) : ''})
                          </option>);

                    })}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Amount (LKR)
                    </label>
                    <input
                    type="number"
                    required
                    min="0"
                    value={formData.amount}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      amount: parseInt(e.target.value) || 0
                    })
                    }
                    className="w-full px-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-lg font-mono" />
                  
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Payment Method
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <label
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${formData.method === 'cash' ? 'bg-status-success/10 border-status-success/30 text-status-success' : 'bg-navy-dark border-white/10 text-silver hover:bg-white/5'}`}>
                      
                        <input
                        type="radio"
                        name="method"
                        value="cash"
                        className="hidden"
                        checked={formData.method === 'cash'}
                        onChange={() =>
                        setFormData({
                          ...formData,
                          method: 'cash'
                        })
                        } />
                      
                        <Banknote className="w-4 h-4" /> Cash
                      </label>
                      <label
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${formData.method === 'card' ? 'bg-accent-blue/10 border-accent-blue/30 text-accent-light' : 'bg-navy-dark border-white/10 text-silver hover:bg-white/5'}`}>
                      
                        <input
                        type="radio"
                        name="method"
                        value="card"
                        className="hidden"
                        checked={formData.method === 'card'}
                        onChange={() =>
                        setFormData({
                          ...formData,
                          method: 'card'
                        })
                        } />
                      
                        <CreditCard className="w-4 h-4" /> Card
                      </label>
                      <label
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${formData.method === 'bank_transfer' ? 'bg-purple-500/10 border-purple-500/30 text-purple-400' : 'bg-navy-dark border-white/10 text-silver hover:bg-white/5'}`}>
                      
                        <input
                        type="radio"
                        name="method"
                        value="bank_transfer"
                        className="hidden"
                        checked={formData.method === 'bank_transfer'}
                        onChange={() =>
                        setFormData({
                          ...formData,
                          method: 'bank_transfer'
                        })
                        } />
                      
                        <Building className="w-4 h-4" /> Transfer
                      </label>
                      <label
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${formData.method === 'online' ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' : 'bg-navy-dark border-white/10 text-silver hover:bg-white/5'}`}>
                      
                        <input
                        type="radio"
                        name="method"
                        value="online"
                        className="hidden"
                        checked={formData.method === 'online'}
                        onChange={() =>
                        setFormData({
                          ...formData,
                          method: 'online'
                        })
                        } />
                      
                        <Globe className="w-4 h-4" /> Online
                      </label>
                    </div>
                  </div>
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
                form="payment-form"
                disabled={!formData.rentalId || formData.amount <= 0}
                className="px-6 py-2.5 bg-accent-blue hover:bg-accent-light text-white rounded-xl font-semibold shadow-lg shadow-accent-blue/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                
                  Record Payment
                </button>
              </div>
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </div>);

};
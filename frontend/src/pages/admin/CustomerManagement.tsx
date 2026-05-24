import React, { useState } from 'react';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Mail,
  Phone,
  MapPin,
  X } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { Customer } from '../../types';
export const CustomerManagement: React.FC = () => {
  const {
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    reservations
  } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Customer>>({
    name: '',
    email: '',
    phone: '',
    address: '',
    drivingLicenseNo: ''
  });
  const filteredCustomers = customers.filter((c) => {
    const term = searchTerm.toLowerCase();
    return (
      c.name.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.drivingLicenseNo.toLowerCase().includes(term));

  });
  const handleOpenModal = (customer?: Customer) => {
    if (customer) {
      setEditingCustomer(customer);
      setFormData(customer);
    } else {
      setEditingCustomer(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        drivingLicenseNo: ''
      });
    }
    setIsModalOpen(true);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCustomer) {
      await updateCustomer({
        ...formData,
        id: editingCustomer.id,
        registeredDate: editingCustomer.registeredDate
      } as Customer);
    } else {
      addCustomer({
        ...formData,
        id: `c-${Date.now()}`,
        registeredDate: new Date().toISOString()
      } as Customer);
    }
    setIsModalOpen(false);
  };
  const handleDelete = () => {
    if (customerToDelete) {
      deleteCustomer(customerToDelete);
      setIsDeleteModalOpen(false);
      setCustomerToDelete(null);
    }
  };
  const getCustomerReservationCount = (customerId: string) => {
    return reservations.filter((r) => r.customerId === customerId).length;
  };
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Customer Management
          </h1>
          <p className="text-silver">View and manage registered customers.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-accent-blue hover:bg-accent-light text-white px-4 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-accent-blue/20">
          
          <Plus className="w-5 h-5" />
          Add Customer
        </button>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
          <input
            type="text"
            placeholder="Search by name, email, or license..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-sm" />
          
        </div>
        <div className="text-sm text-silver">
          Showing {filteredCustomers.length} of {customers.length} customers
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy-dark/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Customer Details
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Contact Info
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  License No.
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Registered
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider text-center">
                  Rentals
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredCustomers.map((customer) =>
              <tr
                key={customer.id}
                className="hover:bg-white/5 transition-colors">
                
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent-blue/20 border border-accent-blue/30 flex items-center justify-center text-accent-light font-bold">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">
                          {customer.name}
                        </p>
                        <p className="text-xs text-silver mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />{' '}
                          {customer.address.split(',')[0]}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="text-sm text-silver flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5" /> {customer.email}
                      </p>
                      <p className="text-sm text-silver flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5" /> {customer.phone}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-mono text-white bg-navy-dark px-2 py-1 rounded inline-block border border-white/5">
                      {customer.drivingLicenseNo}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-silver">
                      {new Date(customer.registeredDate).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-xs font-medium">
                      {getCustomerReservationCount(customer.id)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                      onClick={() => handleOpenModal(customer)}
                      className="p-2 text-silver hover:text-accent-light hover:bg-accent-blue/10 rounded-lg transition-colors"
                      title="Edit">
                      
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                      onClick={() => {
                        setCustomerToDelete(customer.id);
                        setIsDeleteModalOpen(true);
                      }}
                      className="p-2 text-silver hover:text-status-error hover:bg-status-error/10 rounded-lg transition-colors"
                      title="Delete">
                      
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {filteredCustomers.length === 0 &&
          <div className="p-12 text-center text-silver">
              No customers found matching your search.
            </div>
          }
        </div>
      </div>

      {/* Add/Edit Modal */}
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
            className="relative w-full max-w-xl glass-panel rounded-3xl overflow-hidden flex flex-col max-h-[90vh]">
            
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-navy-dark/50">
                <h2 className="text-xl font-bold text-white">
                  {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
                </h2>
                <button
                onClick={() => setIsModalOpen(false)}
                className="text-silver hover:text-white transition-colors">
                
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                <form
                id="customer-form"
                onSubmit={handleSubmit}
                className="space-y-4">
                
                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Full Name
                    </label>
                    <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value
                    })
                    }
                    className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all"
                    placeholder="e.g. John Doe" />
                  
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-silver mb-1.5">
                        Email Address
                      </label>
                      <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value
                      })
                      }
                      className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all"
                      placeholder="john@example.com" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-silver mb-1.5">
                        Phone Number
                      </label>
                      <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value
                      })
                      }
                      className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all"
                      placeholder="+94 77 123 4567" />
                    
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Driving License Number
                    </label>
                    <input
                    type="text"
                    required
                    value={formData.drivingLicenseNo}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      drivingLicenseNo: e.target.value
                    })
                    }
                    className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all font-mono"
                    placeholder="B1234567" />
                  
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Address
                    </label>
                    <textarea
                    required
                    rows={3}
                    value={formData.address}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      address: e.target.value
                    })
                    }
                    className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all resize-none"
                    placeholder="Full residential address" />
                  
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
                form="customer-form"
                className="px-6 py-2.5 bg-accent-blue hover:bg-accent-light text-white rounded-xl font-semibold shadow-lg shadow-accent-blue/20 transition-colors">
                
                  {editingCustomer ? 'Save Changes' : 'Add Customer'}
                </button>
              </div>
            </motion.div>
          </div>
        }
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleteModalOpen &&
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
            onClick={() => setIsDeleteModalOpen(false)} />
          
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
            className="relative w-full max-w-md glass-panel rounded-3xl p-8 text-center">
            
              <div className="w-16 h-16 rounded-full bg-status-error/20 flex items-center justify-center mx-auto mb-6 border border-status-error/30">
                <Trash2 className="w-8 h-8 text-status-error" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Delete Customer?
              </h3>
              <p className="text-silver mb-8">
                Are you sure you want to delete this customer? This action
                cannot be undone.
              </p>
              <div className="flex gap-4">
                <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-silver border border-white/10 rounded-xl font-medium transition-colors">
                
                  Cancel
                </button>
                <button
                onClick={handleDelete}
                className="flex-1 py-3 bg-status-error hover:bg-red-500 text-white rounded-xl font-semibold shadow-lg shadow-status-error/20 transition-colors">
                
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </div>);

};
import React, { useState } from 'react';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  MoreVertical,
  Check,
  X,
  Filter } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { Vehicle, VehicleCategory, VehicleStatus } from '../../types';
import { formatCurrency, calculateDailyRate } from '../../utils/format';
export const VehicleManagement: React.FC = () => {
  const {
    vehicles,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    updateVehicleStatus
  } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<VehicleCategory | 'All'>(
    'All'
  );
  const [statusFilter, setStatusFilter] = useState<VehicleStatus | 'All'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [vehicleToDelete, setVehicleToDelete] = useState<string | null>(null);
  // Form State
  const [formData, setFormData] = useState<Partial<Vehicle>>({
    name: '',
    category: 'Car',
    weeklyRate: 0,
    monthlyRate: 0,
    image: '',
    status: 'available',
    year: new Date().getFullYear(),
    seats: 4,
    transmission: 'Auto',
    fuelType: 'Petrol',
    isPremium: false,
    features: []
  });
  const filteredVehicles = vehicles.filter((v) => {
    const matchesSearch = v.name.
    toLowerCase().
    includes(searchTerm.toLowerCase());
    const matchesCategory =
    categoryFilter === 'All' || v.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });
  const handleOpenModal = (vehicle?: Vehicle) => {
    if (vehicle) {
      setEditingVehicle(vehicle);
      setFormData(vehicle);
    } else {
      setEditingVehicle(null);
      setFormData({
        name: '',
        category: 'Car',
        weeklyRate: 0,
        monthlyRate: 0,
        image: '',
        status: 'available',
        year: new Date().getFullYear(),
        seats: 4,
        transmission: 'Auto',
        fuelType: 'Petrol',
        isPremium: false,
        features: []
      });
    }
    setIsModalOpen(true);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const dailyRate = calculateDailyRate(formData.weeklyRate || 0);
    if (editingVehicle) {
      await updateVehicle({
        ...formData,
        id: editingVehicle.id,
        dailyRate
      } as Vehicle);
    } else {
      await addVehicle({
        ...formData,
        id: `v-${Date.now()}`,
        dailyRate
      } as Vehicle);
    }
    setIsModalOpen(false);
  };
  const handleDelete = async () => {
    if (vehicleToDelete) {
      await deleteVehicle(vehicleToDelete);
      setIsDeleteModalOpen(false);
      setVehicleToDelete(null);
    }
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-success/20 text-status-success border border-status-success/30">
            Available
          </span>);

      case 'rented':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-error/20 text-status-error border border-status-error/30">
            Rented
          </span>);

      case 'maintenance':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-warning/20 text-status-warning border border-status-warning/30">
            Maintenance
          </span>);

      default:
        return null;
    }
  };
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Fleet Management
          </h1>
          <p className="text-silver">
            Manage your vehicles, pricing, and availability.
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-accent-blue hover:bg-accent-light text-white px-4 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-accent-blue/20">
          
          <Plus className="w-5 h-5" />
          Add Vehicle
        </button>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
            <input
              type="text"
              placeholder="Search vehicles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-sm" />
            
          </div>
          <div className="flex items-center gap-2 text-sm text-silver">
            <Filter className="w-4 h-4" />
            <span>{filteredVehicles.length} vehicles</span>
          </div>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as any)}
            className="flex-1 md:w-40 bg-navy-dark border border-white/10 rounded-xl text-white px-4 py-2 text-sm focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all">
            
            <option value="All">All Categories</option>
            <option value="Car">Cars</option>
            <option value="SUV">SUVs</option>
            <option value="Truck">Trucks</option>
            <option value="Van">Vans</option>
            <option value="Bus">Buses</option>
            <option value="Jeep">Jeeps</option>
            <option value="Bike">Bikes</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="flex-1 md:w-40 bg-navy-dark border border-white/10 rounded-xl text-white px-4 py-2 text-sm focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all">
            
            <option value="All">All Statuses</option>
            <option value="available">Available</option>
            <option value="rented">Rented</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy-dark/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Vehicle
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Rates (D/W/M)
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Specs
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredVehicles.map((vehicle) =>
              <tr
                key={vehicle.id}
                className="hover:bg-white/5 transition-colors">
                
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-navy-dark flex-shrink-0">
                        <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-full h-full object-cover" />
                      
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white flex items-center gap-2">
                          {vehicle.name}
                          {vehicle.isPremium &&
                        <span className="text-gold text-[10px] border border-gold/30 px-1.5 py-0.5 rounded-full bg-gold/10">
                              PRO
                            </span>
                        }
                        </p>
                        <p className="text-xs text-silver mt-0.5">
                          {vehicle.year}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-silver">{vehicle.category}</p>
                  </td>
                  <td className="px-6 py-4">
                    <select
                    value={vehicle.status}
                    onChange={(e) =>
                    updateVehicleStatus(
                      vehicle.id,
                      e.target.value as VehicleStatus
                    )
                    }
                    className={`text-xs font-semibold rounded-full px-2 py-1 border appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-blue
                        ${vehicle.status === 'available' ? 'bg-status-success/10 text-status-success border-status-success/30' : vehicle.status === 'rented' ? 'bg-status-error/10 text-status-error border-status-error/30' : 'bg-status-warning/10 text-status-warning border-status-warning/30'}`}>
                    
                      <option
                      value="available"
                      className="bg-navy-dark text-white">
                      
                        Available
                      </option>
                      <option
                      value="rented"
                      className="bg-navy-dark text-white">
                      
                        Rented
                      </option>
                      <option
                      value="maintenance"
                      className="bg-navy-dark text-white">
                      
                        Maintenance
                      </option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <p className="text-white font-medium">
                        {formatCurrency(vehicle.dailyRate)}{' '}
                        <span className="text-silver text-xs font-normal">
                          /d
                        </span>
                      </p>
                      <p className="text-silver text-xs mt-0.5">
                        {formatCurrency(vehicle.weeklyRate)} /w
                      </p>
                      <p className="text-silver text-xs">
                        {formatCurrency(vehicle.monthlyRate)} /m
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-silver space-y-1">
                      <p>
                        {vehicle.seats} Seats • {vehicle.transmission}
                      </p>
                      <p>{vehicle.fuelType}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                      onClick={() => handleOpenModal(vehicle)}
                      className="p-2 text-silver hover:text-accent-light hover:bg-accent-blue/10 rounded-lg transition-colors"
                      title="Edit">
                      
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                      onClick={() => {
                        setVehicleToDelete(vehicle.id);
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
          {filteredVehicles.length === 0 &&
          <div className="p-12 text-center text-silver">
              No vehicles found matching your criteria.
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
            className="relative w-full max-w-2xl glass-panel rounded-3xl overflow-hidden flex flex-col max-h-[90vh]">
            
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-navy-dark/50">
                <h2 className="text-xl font-bold text-white">
                  {editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
                </h2>
                <button
                onClick={() => setIsModalOpen(false)}
                className="text-silver hover:text-white transition-colors">
                
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                <form
                id="vehicle-form"
                onSubmit={handleSubmit}
                className="space-y-6">
                
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-silver mb-1.5">
                          Vehicle Name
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
                        placeholder="e.g. Toyota Vitz" />
                      
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-silver mb-1.5">
                          Category
                        </label>
                        <select
                        required
                        value={formData.category}
                        onChange={(e) =>
                        setFormData({
                          ...formData,
                          category: e.target.value as VehicleCategory
                        })
                        }
                        className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all">
                        
                          <option value="Car">Car</option>
                          <option value="SUV">SUV</option>
                          <option value="Truck">Truck</option>
                          <option value="Van">Van</option>
                          <option value="Bus">Bus</option>
                          <option value="Jeep">Jeep</option>
                          <option value="Bike">Bike</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-silver mb-1.5">
                            Year
                          </label>
                          <input
                          type="number"
                          required
                          min="2000"
                          max={new Date().getFullYear() + 1}
                          value={formData.year}
                          onChange={(e) =>
                          setFormData({
                            ...formData,
                            year: parseInt(e.target.value)
                          })
                          }
                          className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all" />
                        
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-silver mb-1.5">
                            Seats
                          </label>
                          <input
                          type="number"
                          required
                          min="1"
                          max="60"
                          value={formData.seats}
                          onChange={(e) =>
                          setFormData({
                            ...formData,
                            seats: parseInt(e.target.value)
                          })
                          }
                          className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all" />
                        
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-silver mb-1.5">
                          Weekly Rate (LKR)
                        </label>
                        <input
                        type="number"
                        required
                        min="0"
                        value={formData.weeklyRate}
                        onChange={(e) =>
                        setFormData({
                          ...formData,
                          weeklyRate: parseInt(e.target.value)
                        })
                        }
                        className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all" />
                      
                        <p className="text-xs text-silver mt-1">
                          Daily rate will be calculated automatically.
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-silver mb-1.5">
                          Monthly Rate (LKR)
                        </label>
                        <input
                        type="number"
                        required
                        min="0"
                        value={formData.monthlyRate}
                        onChange={(e) =>
                        setFormData({
                          ...formData,
                          monthlyRate: parseInt(e.target.value)
                        })
                        }
                        className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all" />
                      
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-silver mb-1.5">
                            Transmission
                          </label>
                          <select
                          required
                          value={formData.transmission}
                          onChange={(e) =>
                          setFormData({
                            ...formData,
                            transmission: e.target.value as any
                          })
                          }
                          className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all">
                          
                            <option value="Auto">Auto</option>
                            <option value="Manual">Manual</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-silver mb-1.5">
                            Fuel Type
                          </label>
                          <select
                          required
                          value={formData.fuelType}
                          onChange={(e) =>
                          setFormData({
                            ...formData,
                            fuelType: e.target.value as any
                          })
                          }
                          className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all">
                          
                            <option value="Petrol">Petrol</option>
                            <option value="Diesel">Diesel</option>
                            <option value="Hybrid">Hybrid</option>
                            <option value="Electric">Electric</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Image URL
                    </label>
                    <input
                    type="url"
                    required
                    value={formData.image}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      image: e.target.value
                    })
                    }
                    className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all"
                    placeholder="https://images.unsplash.com/..." />
                  
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Features / Included Items
                    </label>
                    <textarea
                      rows={3}
                      value={(formData.features || []).join(', ')}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          features: e.target.value
                            .split(',')
                            .map((item) => item.trim())
                            .filter(Boolean)
                        })
                      }
                      className="w-full px-4 py-2.5 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all"
                      placeholder="Air Conditioning, GPS Navigation, Bluetooth, Full Insurance"
                    />
                    <p className="text-xs text-silver mt-1">Separate each feature with a comma. These will show on the vehicle detail page.</p>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-navy-dark rounded-xl border border-white/5">
                    <input
                    type="checkbox"
                    id="isPremium"
                    checked={formData.isPremium}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      isPremium: e.target.checked
                    })
                    }
                    className="w-5 h-5 rounded border-white/10 bg-navy-dark text-accent-blue focus:ring-accent-blue" />
                  
                    <label
                    htmlFor="isPremium"
                    className="text-sm font-medium text-white cursor-pointer select-none">
                    
                      Mark as Premium Vehicle
                    </label>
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
                form="vehicle-form"
                className="px-6 py-2.5 bg-accent-blue hover:bg-accent-light text-white rounded-xl font-semibold shadow-lg shadow-accent-blue/20 transition-colors">
                
                  {editingVehicle ? 'Save Changes' : 'Add Vehicle'}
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
                Delete Vehicle?
              </h3>
              <p className="text-silver mb-8">
                Are you sure you want to delete this vehicle? This action cannot
                be undone.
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
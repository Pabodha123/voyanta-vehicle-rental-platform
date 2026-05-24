import React, { useState } from 'react';
import {
  Plus,
  Search,
  Wrench,
  CheckCircle2,
  X,
  Calendar as CalendarIcon } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { MaintenanceStatus } from '../../types';
import { formatCurrency } from '../../utils/format';
export const MaintenancePage: React.FC = () => {
  const {
    maintenanceRecords,
    vehicles,
    addMaintenance,
    completeMaintenance
  } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<MaintenanceStatus | 'All'>(
    'All'
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] =
  useState<MaintenanceRecord | null>(null);
  // New Maintenance Form State
  const [formData, setFormData] = useState({
    vehicleId: '',
    description: '',
    startDate: new Date().toISOString().split('T')[0],
    estimatedCost: 0
  });
  // Complete Maintenance Form State
  const [completeData, setCompleteData] = useState({
    endDate: new Date().toISOString().split('T')[0],
    finalCost: 0
  });
  const filteredRecords = maintenanceRecords.
  filter((m) => {
    const vehicle = vehicles.find((v) => v.id === m.vehicleId);
    const term = searchTerm.toLowerCase();
    const matchesSearch =
    m.id.toLowerCase().includes(term) ||
    m.description.toLowerCase().includes(term) ||
    vehicle && vehicle.name.toLowerCase().includes(term);
    const matchesStatus = statusFilter === 'All' || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).
  sort(
    (a, b) =>
    new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addMaintenance({
      vehicleId: formData.vehicleId,
      description: formData.description,
      startDate: new Date(formData.startDate).toISOString(),
    });
    setIsModalOpen(false);
  };
  const handleCompleteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecord) return;
    await completeMaintenance(
      selectedRecord.id,
      new Date(completeData.endDate).toISOString(),
      completeData.finalCost
    );
    setIsCompleteModalOpen(false);
    setSelectedRecord(null);
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_progress':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-status-warning/20 text-status-warning border border-status-warning/30 flex items-center gap-1 w-fit">
            <Wrench className="w-3 h-3" /> In Progress
          </span>);

      case 'completed':
        return (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-white/10 text-silver border border-white/20 flex items-center gap-1 w-fit">
            <CheckCircle2 className="w-3 h-3" /> Completed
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
            Vehicle Maintenance
          </h1>
          <p className="text-silver">
            Schedule and track fleet maintenance and repairs.
          </p>
        </div>
        <button
          onClick={() => {
            setFormData({
              vehicleId: '',
              description: '',
              startDate: new Date().toISOString().split('T')[0],
              estimatedCost: 0
            });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 bg-accent-blue hover:bg-accent-light text-white px-4 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-accent-blue/20">
          
          <Plus className="w-5 h-5" />
          Schedule Maintenance
        </button>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
          <input
            type="text"
            placeholder="Search by ID, vehicle, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-sm" />
          
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="w-full md:w-48 bg-navy-dark border border-white/10 rounded-xl text-white px-4 py-2 text-sm focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all">
          
          <option value="All">All Statuses</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy-dark/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  ID / Vehicle
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Dates
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                  Cost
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
              {filteredRecords.map((record) => {
                const vehicle = vehicles.find((v) => v.id === record.vehicleId);
                return (
                  <tr
                    key={record.id}
                    className="hover:bg-white/5 transition-colors">
                    
                    <td className="px-6 py-4">
                      <p className="text-xs font-mono text-silver mb-1">
                        {record.id}
                      </p>
                      <div className="flex items-center gap-3">
                        {vehicle &&
                        <div className="w-8 h-8 rounded-lg overflow-hidden bg-navy-dark flex-shrink-0">
                            <img
                            src={vehicle.image}
                            alt={vehicle.name}
                            className="w-full h-full object-cover" />
                          
                          </div>
                        }
                        <p className="text-sm font-bold text-white">
                          {vehicle?.name || 'Unknown'}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p
                        className="text-sm text-silver max-w-xs truncate"
                        title={record.description}>
                        
                        {record.description}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="text-silver">
                          Start:{' '}
                          <span className="text-white">
                            {new Date(record.startDate).toLocaleDateString()}
                          </span>
                        </p>
                        {record.endDate ?
                        <p className="text-silver mt-1">
                            End:{' '}
                            <span className="text-white">
                              {new Date(record.endDate).toLocaleDateString()}
                            </span>
                          </p> :

                        <p className="text-silver mt-1">
                            End: <span className="text-white/30">--</span>
                          </p>
                        }
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-white">
                        {record.cost ? formatCurrency(record.cost) : '--'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(record.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {record.status === 'in_progress' &&
                      <button
                        onClick={() => {
                          setSelectedRecord(record);
                          setCompleteData({
                            endDate: new Date().toISOString().split('T')[0],
                            finalCost: record.cost || 0
                          });
                          setIsCompleteModalOpen(true);
                        }}
                        className="px-3 py-1.5 bg-status-success/20 text-status-success hover:bg-status-success hover:text-white border border-status-success/30 rounded-lg transition-colors text-xs font-semibold">
                        
                          Mark Complete
                        </button>
                      }
                    </td>
                  </tr>);

              })}
            </tbody>
          </table>
          {filteredRecords.length === 0 &&
          <div className="p-12 text-center text-silver">
              No maintenance records found matching your criteria.
            </div>
          }
        </div>
      </div>

      {/* Schedule Maintenance Modal */}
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
                <h2 className="text-xl font-bold text-white">
                  Schedule Maintenance
                </h2>
                <button
                onClick={() => setIsModalOpen(false)}
                className="text-silver hover:text-white transition-colors">
                
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                <form
                id="maintenance-form"
                onSubmit={handleSubmit}
                className="space-y-6">
                
                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Select Vehicle
                    </label>
                    <select
                    required
                    value={formData.vehicleId}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      vehicleId: e.target.value
                    })
                    }
                    className="w-full px-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all appearance-none">
                    
                      <option value="" disabled>
                        Select an available vehicle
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

                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Description of Work
                    </label>
                    <textarea
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value
                    })
                    }
                    className="w-full px-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white placeholder-silver-light/50 focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all resize-none"
                    placeholder="e.g. Regular oil change, tire rotation..." />
                  
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Start Date
                    </label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
                      <input
                      type="date"
                      required
                      value={formData.startDate}
                      onChange={(e) =>
                      setFormData({
                        ...formData,
                        startDate: e.target.value
                      })
                      }
                      className="w-full pl-10 pr-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all [color-scheme:dark]" />
                    
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-silver mb-1.5">
                      Estimated Cost (LKR)
                    </label>
                    <input
                    type="number"
                    min="0"
                    value={formData.estimatedCost}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      estimatedCost: parseInt(e.target.value) || 0
                    })
                    }
                    className="w-full px-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-lg font-mono" />
                  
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
                form="maintenance-form"
                disabled={!formData.vehicleId || !formData.description}
                className="px-6 py-2.5 bg-accent-blue hover:bg-accent-light text-white rounded-xl font-semibold shadow-lg shadow-accent-blue/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                
                  Schedule
                </button>
              </div>
            </motion.div>
          </div>
        }
      </AnimatePresence>

      {/* Complete Maintenance Modal */}
      <AnimatePresence>
        {isCompleteModalOpen && selectedRecord &&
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
            onClick={() => setIsCompleteModalOpen(false)} />
          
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
                  Complete Maintenance
                </h3>
                <p className="text-silver text-sm">
                  Record the final cost and return the vehicle to the available
                  fleet.
                </p>
              </div>

              <form onSubmit={handleCompleteSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-silver mb-1.5">
                    Completion Date
                  </label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
                    <input
                    type="date"
                    required
                    min={selectedRecord.startDate.split('T')[0]}
                    value={completeData.endDate}
                    onChange={(e) =>
                    setCompleteData({
                      ...completeData,
                      endDate: e.target.value
                    })
                    }
                    className="w-full pl-10 pr-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all [color-scheme:dark]" />
                  
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-silver mb-1.5">
                    Final Cost (LKR)
                  </label>
                  <input
                  type="number"
                  required
                  min="0"
                  value={completeData.finalCost}
                  onChange={(e) =>
                  setCompleteData({
                    ...completeData,
                    finalCost: parseInt(e.target.value) || 0
                  })
                  }
                  className="w-full px-4 py-3 bg-navy-dark border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-lg font-mono" />
                
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                  type="button"
                  onClick={() => setIsCompleteModalOpen(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-silver border border-white/10 rounded-xl font-medium transition-colors">
                  
                    Cancel
                  </button>
                  <button
                  type="submit"
                  className="flex-1 py-3 bg-status-success hover:bg-green-500 text-white rounded-xl font-semibold shadow-lg shadow-status-success/20 transition-colors">
                  
                    Mark Complete
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </div>);

};
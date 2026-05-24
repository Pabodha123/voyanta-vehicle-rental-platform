import React from 'react';
import { motion } from 'framer-motion';
import { Users, Settings, Fuel, Star } from 'lucide-react';
import { Vehicle } from '../../types';
import { formatCurrency } from '../../utils/format';
interface VehicleCardProps {
  vehicle: Vehicle;
  onClick?: () => void;
}
export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onClick
}) => {
  return (
    <motion.div
      whileHover={{
        y: -5
      }}
      className="group relative bg-[#0a0a0a] rounded-xl overflow-hidden border border-white/10 shadow-2xl hover:shadow-[#d8b06a]/20 hover:border-[#d8b06a]/45 transition-all duration-300 cursor-pointer flex flex-col h-full"
      onClick={onClick}>
      
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent z-10" />
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
        
        {vehicle.isPremium &&
        <div className="absolute top-4 right-4 z-20 bg-navy-dark/80 backdrop-blur-md border border-[#d8b06a]/50 text-[#d8b06a] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
            <Star className="w-3 h-3 fill-[#d8b06a]" />
            PREMIUM
          </div>
        }
        <div className="absolute top-4 left-4 z-20">
          <span
            className={`px-2 py-1 rounded text-xs font-semibold backdrop-blur-md ${vehicle.status === 'available' ? 'bg-status-success/20 text-status-success border border-status-success/30' : vehicle.status === 'rented' ? 'bg-status-error/20 text-status-error border border-status-error/30' : 'bg-status-warning/20 text-status-warning border border-status-warning/30'}`}>
            
            {vehicle.status.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-silver-light text-xs font-medium uppercase tracking-wider mb-1">
              {vehicle.category}
            </p>
            <h3 className="text-lg font-bold text-white group-hover:text-[#d8b06a] transition-colors">
              {vehicle.name}
            </h3>
          </div>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 my-4 py-4 border-y border-white/5">
          <div className="flex flex-col items-center justify-center text-silver">
            <Users className="w-4 h-4 mb-1" />
            <span className="text-xs">{vehicle.seats} Seats</span>
          </div>
          <div className="flex flex-col items-center justify-center text-silver border-x border-white/5">
            <Settings className="w-4 h-4 mb-1" />
            <span className="text-xs">{vehicle.transmission}</span>
          </div>
          <div className="flex flex-col items-center justify-center text-silver">
            <Fuel className="w-4 h-4 mb-1" />
            <span className="text-xs">{vehicle.fuelType}</span>
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-auto">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-xs text-silver mb-1">Daily Rate</p>
              <p className="text-lg font-bold text-white">
                {formatCurrency(vehicle.dailyRate)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-silver mb-1">Weekly</p>
              <p className="text-sm font-semibold text-silver-light">
                {formatCurrency(vehicle.weeklyRate)}
              </p>
            </div>
          </div>

          <button className="w-full py-2.5 rounded-sm bg-transparent text-[#d8b06a] font-bold border border-[#d8b06a]/30 group-hover:bg-[#d8b06a] group-hover:text-black transition-all duration-300">
            View Details
          </button>
        </div>
      </div>
    </motion.div>);

};
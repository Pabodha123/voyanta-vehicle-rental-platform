import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  Settings,
  Fuel,
  Calendar,
  Star,
  ArrowLeft,
  CheckCircle2,
  Shield,
  Clock,
  MapPin } from
'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { formatCurrency } from '../../utils/format';
export const VehicleDetail: React.FC = () => {
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const { getVehicleById } = useAppContext();
  const vehicle = id ? getVehicleById(id) : undefined;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  if (!vehicle) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-white mb-4">
          Vehicle Not Found
        </h2>
        <p className="text-silver mb-8">
          The vehicle you're looking for doesn't exist or has been removed.
        </p>
        <Link
          to="/vehicles"
          className="bg-accent-blue hover:bg-accent-light text-white px-6 py-3 rounded-xl font-medium transition-colors">
          
          Back to Fleet
        </Link>
      </div>);

  }
  const featuresByCategory: Record<string, string[]> = {
    Bike: [
      'Helmet included',
      'Mobile holder',
      'Fuel efficient engine',
      'Disc brake / drum brake system',
      'Under-seat or small storage space',
      'Roadside assistance',
      'Basic safety inspection before pickup',
      'Third-party insurance option'
    ],
    Car: [
      'Air Conditioning',
      'Bluetooth Connectivity',
      'Power Steering',
      'Power Windows',
      'ABS Brakes',
      'Airbags',
      'USB Charging Ports',
      'Reverse Camera / parking support'
    ],
    SUV: [
      'Air Conditioning',
      'Spacious luggage capacity',
      'Power Steering',
      'ABS Brakes',
      'Airbags',
      'Bluetooth Connectivity',
      'High ground clearance',
      'Reverse Camera / parking support'
    ],
    Jeep: [
      '4x4 / off-road capability',
      'High ground clearance',
      'Air Conditioning',
      'Power Steering',
      'ABS Brakes',
      'Airbags',
      'Adventure-ready tyres',
      'Roadside assistance'
    ],
    Van: [
      'Large passenger space',
      'Air Conditioning',
      'Sliding doors',
      'Spacious luggage area',
      'Power Steering',
      'Comfortable group seating',
      'USB charging support',
      'Roadside assistance'
    ],
    Bus: [
      'Large seating capacity',
      'Air Conditioning',
      'Professional driver option',
      'Luggage compartment',
      'Group travel comfort',
      'Safety checked before pickup',
      'Roadside assistance',
      'Ideal for tours and events'
    ],
    Truck: [
      'Cargo loading space',
      'Diesel efficiency',
      'Strong towing capability',
      'Manual / automatic drive support',
      'Power Steering',
      'Heavy-duty suspension',
      'Safety inspection before pickup',
      'Roadside assistance'
    ]
  };

  const features = vehicle.features && vehicle.features.length > 0
    ? vehicle.features
    : featuresByCategory[vehicle.category] || [
      'Clean and well-maintained vehicle',
      'Safety checked before pickup',
      'Roadside assistance',
      'Flexible rental options',
      'Basic insurance option',
      'Fuel-efficient performance'
    ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-silver hover:text-white transition-colors mb-8 group">
        
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back to Fleet
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Left Column: Image & Specs */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main Image */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="relative rounded-3xl overflow-hidden glass-panel aspect-[16/9] md:aspect-[21/9] lg:aspect-[16/9]">
            
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="w-full h-full object-cover" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />

            {vehicle.isPremium &&
            <div className="absolute top-6 right-6 bg-navy-dark/80 backdrop-blur-md border border-gold/50 text-gold px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg">
                <Star className="w-4 h-4 fill-gold" />
                PREMIUM
              </div>
            }

            <div className="absolute bottom-6 left-6">
              <p className="text-silver-light text-sm font-medium uppercase tracking-wider mb-2">
                {vehicle.year} • {vehicle.category}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                {vehicle.name}
              </h1>
            </div>
          </motion.div>

          {/* Key Specs Grid */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.1
            }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center text-center">
              <Users className="w-6 h-6 text-accent-light mb-2" />
              <p className="text-silver text-xs mb-1">Seats</p>
              <p className="text-white font-semibold">
                {vehicle.seats} Passengers
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center text-center">
              <Settings className="w-6 h-6 text-accent-light mb-2" />
              <p className="text-silver text-xs mb-1">Transmission</p>
              <p className="text-white font-semibold">{vehicle.transmission}</p>
            </div>
            <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center text-center">
              <Fuel className="w-6 h-6 text-accent-light mb-2" />
              <p className="text-silver text-xs mb-1">Fuel Type</p>
              <p className="text-white font-semibold">{vehicle.fuelType}</p>
            </div>
            <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center text-center">
              <Calendar className="w-6 h-6 text-accent-light mb-2" />
              <p className="text-silver text-xs mb-1">Year</p>
              <p className="text-white font-semibold">{vehicle.year}</p>
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.2
            }}
            className="glass-panel rounded-2xl p-8">
            
            <h3 className="text-xl font-bold text-white mb-6">
              Features & Included
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              {features.map((feature, idx) =>
              <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-status-success" />
                  <span className="text-silver">{feature}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Pricing & CTA */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            className="glass-panel rounded-3xl p-8 sticky top-28">
            
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-6">
                Rental Rates
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 rounded-xl bg-navy-dark border border-white/5">
                  <div>
                    <p className="text-white font-medium">Daily Rate</p>
                    <p className="text-silver text-xs">1-6 days</p>
                  </div>
                  <p className="text-xl font-bold text-accent-light">
                    {formatCurrency(vehicle.dailyRate)}
                  </p>
                </div>

                <div className="flex justify-between items-center p-4 rounded-xl bg-navy-dark border border-white/5">
                  <div>
                    <p className="text-white font-medium">Weekly Rate</p>
                    <p className="text-silver text-xs">7-29 days</p>
                  </div>
                  <p className="text-xl font-bold text-white">
                    {formatCurrency(vehicle.weeklyRate)}
                  </p>
                </div>

                <div className="flex justify-between items-center p-4 rounded-xl bg-navy-dark border border-white/5">
                  <div>
                    <p className="text-white font-medium">Monthly Rate</p>
                    <p className="text-silver text-xs">30+ days</p>
                  </div>
                  <p className="text-xl font-bold text-white">
                    {formatCurrency(vehicle.monthlyRate)}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-accent-blue mt-0.5" />
                <div>
                  <p className="text-white text-sm font-medium">
                    Comprehensive Insurance
                  </p>
                  <p className="text-silver text-xs">
                    Available as an add-on during booking
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent-blue mt-0.5" />
                <div>
                  <p className="text-white text-sm font-medium">
                    24/7 Roadside Assistance
                  </p>
                  <p className="text-silver text-xs">
                    Included with all rentals
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent-blue mt-0.5" />
                <div>
                  <p className="text-white text-sm font-medium">
                    Unlimited Mileage
                  </p>
                  <p className="text-silver text-xs">For rentals over 3 days</p>
                </div>
              </div>
            </div>

            {vehicle.status === 'available' ?
            <button
              onClick={() => navigate(`/reserve/${vehicle.id}`)}
              className="w-full py-4 bg-accent-blue hover:bg-accent-light text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-accent-blue/20">
              
                Reserve This Vehicle
              </button> :

            <div className="w-full py-4 bg-navy-dark border border-white/10 text-silver rounded-xl font-bold text-lg text-center cursor-not-allowed">
                Currently Unavailable
              </div>
            }
          </motion.div>
        </div>
      </div>
    </div>);

};
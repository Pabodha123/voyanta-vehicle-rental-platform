import React from 'react';
import { Car, Users, CalendarCheck, DollarSign, Activity } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { StatsCard } from '../../components/ui/StatsCard';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell } from
'recharts';
import { formatCurrency } from '../../utils/format';
export const AdminDashboard: React.FC = () => {
  const {
    vehicles,
    customers,
    reservations,
    payments,
    getCustomerById,
    getVehicleById
  } = useAppContext();
  const totalRevenue = payments.
  filter((p) => p.status === 'completed').
  reduce((sum, p) => sum + p.amount, 0);
  const activeReservations = reservations.filter(
    (r) => r.status === 'active' || r.status === 'confirmed'
  ).length;
  // Mock revenue data for chart
  const revenueData = [
  {
    name: 'Jan',
    revenue: 400000
  },
  {
    name: 'Feb',
    revenue: 300000
  },
  {
    name: 'Mar',
    revenue: 550000
  },
  {
    name: 'Apr',
    revenue: 450000
  },
  {
    name: 'May',
    revenue: 600000
  },
  {
    name: 'Jun',
    revenue: totalRevenue
  }];

  // Vehicle status data for pie chart
  const availableCount = vehicles.filter((v) => v.status === 'available').length;
  const rentedCount = vehicles.filter((v) => v.status === 'rented').length;
  const maintenanceCount = vehicles.filter(
    (v) => v.status === 'maintenance'
  ).length;
  const statusData = [
  {
    name: 'Available',
    value: availableCount,
    color: '#10B981'
  },
  {
    name: 'Rented',
    value: rentedCount,
    color: '#2563EB'
  },
  {
    name: 'Maintenance',
    value: maintenanceCount,
    color: '#F59E0B'
  } // warning
  ];
  // Recent reservations (last 5)
  const recentReservations = [...reservations].
  sort(
    (a, b) =>
    new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  ).
  slice(0, 5);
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
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Dashboard Overview
        </h1>
        <p className="text-silver">Welcome back to Voyanta Admin Panel.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          icon={DollarSign}
          trend="12%"
          color="green" />
        
        <StatsCard
          title="Active Rentals"
          value={activeReservations}
          icon={CalendarCheck}
          trend="5%"
          color="blue" />
        
        <StatsCard
          title="Total Vehicles"
          value={vehicles.length}
          icon={Car}
          color="amber" />
        
        <StatsCard
          title="Total Customers"
          value={customers.length}
          icon={Users}
          trend="18%"
          color="blue" />
        
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6">
            Revenue Overview
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={revenueData}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0
                }}>
                
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.05)"
                  vertical={false} />
                
                <XAxis
                  dataKey="name"
                  stroke="#94A3B8"
                  tick={{
                    fill: '#94A3B8',
                    fontSize: 12
                  }}
                  tickLine={false}
                  axisLine={false} />
                
                <YAxis
                  stroke="#94A3B8"
                  tick={{
                    fill: '#94A3B8',
                    fontSize: 12
                  }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `LKR ${value / 1000}k`} />
                
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#162038',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '0.75rem',
                    color: '#fff'
                  }}
                  itemStyle={{
                    color: '#fff'
                  }}
                  formatter={(value: number) => [
                  formatCurrency(value),
                  'Revenue']
                  } />
                
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563EB"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)" />
                
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vehicle Status Chart */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Fleet Status</h3>
          <div className="flex-1 min-h-[200px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none">
                  
                  {statusData.map((entry, index) =>
                  <Cell key={`cell-${index}`} fill={entry.color} />
                  )}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#162038',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '0.75rem',
                    color: '#fff'
                  }}
                  itemStyle={{
                    color: '#fff'
                  }} />
                
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold text-white">
                {vehicles.length}
              </span>
              <span className="text-xs text-silver">Total</span>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {statusData.map((status) =>
            <div
              key={status.name}
              className="flex items-center justify-between text-sm">
              
                <div className="flex items-center gap-2">
                  <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: status.color
                  }}>
                </div>
                  <span className="text-silver">{status.name}</span>
                </div>
                <span className="text-white font-medium">{status.value}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Reservations */}
        <div className="lg:col-span-2 glass-panel rounded-2xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h3 className="text-lg font-bold text-white">
              Recent Reservations
            </h3>
            <button className="text-sm text-accent-light hover:text-white transition-colors">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-navy-dark/50">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                    Vehicle
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                    Dates
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-silver uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentReservations.map((res) => {
                  const customer = getCustomerById(res.customerId);
                  const vehicle = getVehicleById(res.vehicleId);
                  return (
                    <tr
                      key={res.id}
                      className="hover:bg-white/5 transition-colors">
                      
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-white">
                          {customer?.name || 'Unknown'}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-silver">
                          {vehicle?.name || 'Unknown'}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-silver">
                          {new Date(res.startDate).toLocaleDateString()} -{' '}
                          {new Date(res.endDate).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(res.status)}
                      </td>
                    </tr>);

                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Recent Activity</h3>
          <div className="space-y-6 flex-1 overflow-y-auto pr-2">
            {/* Mock Activity Items */}
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-status-success/20 flex items-center justify-center flex-shrink-0 mt-1 border border-status-success/30">
                <DollarSign className="w-4 h-4 text-status-success" />
              </div>
              <div>
                <p className="text-sm text-white">Payment received</p>
                <p className="text-xs text-silver mt-1">
                  LKR 75,428 from Kamal Perera
                </p>
                <p className="text-xs text-silver-light/50 mt-1">2 hours ago</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-accent-blue/20 flex items-center justify-center flex-shrink-0 mt-1 border border-accent-blue/30">
                <Car className="w-4 h-4 text-accent-light" />
              </div>
              <div>
                <p className="text-sm text-white">New Reservation</p>
                <p className="text-xs text-silver mt-1">
                  Nimal Fernando booked Toyota Vitz
                </p>
                <p className="text-xs text-silver-light/50 mt-1">5 hours ago</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-status-warning/20 flex items-center justify-center flex-shrink-0 mt-1 border border-status-warning/30">
                <Activity className="w-4 h-4 text-status-warning" />
              </div>
              <div>
                <p className="text-sm text-white">Vehicle Maintenance</p>
                <p className="text-xs text-silver mt-1">
                  Suzuki Alto sent for oil change
                </p>
                <p className="text-xs text-silver-light/50 mt-1">1 day ago</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-1 border border-white/20">
                <CalendarCheck className="w-4 h-4 text-silver" />
              </div>
              <div>
                <p className="text-sm text-white">Rental Completed</p>
                <p className="text-xs text-silver mt-1">
                  BMW 5 Series returned by Kamal Perera
                </p>
                <p className="text-xs text-silver-light/50 mt-1">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

};
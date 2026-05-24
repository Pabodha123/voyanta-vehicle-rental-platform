import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell } from
'recharts';
import { useAppContext } from '../../context/AppContext';
import { formatCurrency } from '../../utils/format';
export const ReportsPage: React.FC = () => {
  const { vehicles, payments, customers } = useAppContext();
  const totalRevenue = payments.
  filter((p) => p.status === 'completed').
  reduce((sum, p) => sum + p.amount, 0);
  // Mock category revenue data
  const categoryData = [
  {
    name: 'Cars',
    revenue: 1200000
  },
  {
    name: 'SUVs',
    revenue: 850000
  },
  {
    name: 'Trucks',
    revenue: 450000
  },
  {
    name: 'Vans',
    revenue: 600000
  },
  {
    name: 'Buses',
    revenue: 300000
  },
  {
    name: 'Jeeps',
    revenue: 500000
  },
  {
    name: 'Bikes',
    revenue: 150000
  }];

  // Payment method data
  const methodCounts = payments.reduce(
    (acc, p) => {
      acc[p.method] = (acc[p.method] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
  const methodData = [
  {
    name: 'Card',
    value: methodCounts['card'] || 0,
    color: '#2563EB'
  },
  {
    name: 'Cash',
    value: methodCounts['cash'] || 0,
    color: '#10B981'
  },
  {
    name: 'Bank Transfer',
    value: methodCounts['bank_transfer'] || 0,
    color: '#8B5CF6'
  },
  {
    name: 'Online',
    value: methodCounts['online'] || 0,
    color: '#06B6D4'
  }].
  filter((d) => d.value > 0);
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Reports & Analytics
        </h1>
        <p className="text-silver">
          Comprehensive overview of platform performance.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-silver text-sm font-medium mb-1">
            Total Revenue (YTD)
          </p>
          <h4 className="text-3xl font-bold text-white mb-2">
            {formatCurrency(totalRevenue)}
          </h4>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-status-success/10 text-status-success">
            +15.2% vs last year
          </span>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-silver text-sm font-medium mb-1">
            Fleet Utilization
          </p>
          <h4 className="text-3xl font-bold text-white mb-2">
            {Math.round(
              vehicles.filter((v) => v.status === 'rented').length /
              vehicles.length *
              100
            )}
            %
          </h4>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-status-success/10 text-status-success">
            +5% vs last month
          </span>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-silver text-sm font-medium mb-1">
            Total Customers
          </p>
          <h4 className="text-3xl font-bold text-white mb-2">
            {customers.length}
          </h4>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-status-success/10 text-status-success">
            +2 new this month
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Revenue Chart */}
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6">
            Revenue by Category
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 20
                }}>
                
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
                  tickFormatter={(value) => `${value / 1000}k`} />
                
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
                  }
                  cursor={{
                    fill: 'rgba(255,255,255,0.05)'
                  }} />
                
                <Bar dataKey="revenue" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Methods Pie Chart */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Payment Methods</h3>
          <div className="flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={methodData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none">
                  
                  {methodData.map((entry, index) =>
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
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {methodData.map((method) =>
            <div key={method.name} className="flex items-center gap-2">
                <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: method.color
                }}>
              </div>
                <span className="text-sm text-silver">{method.name}</span>
                <span className="text-sm text-white font-medium ml-auto">
                  {method.value}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>);

};
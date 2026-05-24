import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CarFront,
  Users,
  CalendarCheck,
  Key,
  CreditCard,
  Wrench,
  FileText } from
'lucide-react';
export const AdminSidebar: React.FC = () => {
  const navItems = [
  {
    name: 'Dashboard',
    path: '/admin/dashboard',
    icon: LayoutDashboard
  },
  {
    name: 'Vehicles',
    path: '/admin/vehicles',
    icon: CarFront
  },
  {
    name: 'Customers',
    path: '/admin/customers',
    icon: Users
  },
  {
    name: 'Reservations',
    path: '/admin/reservations',
    icon: CalendarCheck
  },
  {
    name: 'Rentals',
    path: '/admin/rentals',
    icon: Key
  },
  {
    name: 'Payments',
    path: '/admin/payments',
    icon: CreditCard
  },
  {
    name: 'Maintenance',
    path: '/admin/maintenance',
    icon: Wrench
  },
  {
    name: 'Reports',
    path: '/admin/reports',
    icon: FileText
  }];

  return (
    <aside className="w-64 bg-navy-card border-r border-white/5 hidden lg:flex flex-col h-[calc(100vh-5rem)] sticky top-20">
      <div className="p-6 flex-1 overflow-y-auto">
        <p className="text-xs font-bold text-silver uppercase tracking-wider mb-4">
          Admin Panel
        </p>
        <nav className="space-y-1">
          {navItems.map((item) =>
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive ? 'bg-accent-blue/10 text-accent-light border border-accent-blue/20' : 'text-silver hover:bg-white/5 hover:text-white border border-transparent'}
              `}>
            
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          )}
        </nav>
      </div>

      <div className="p-6 border-t border-white/5">
        <div className="bg-navy-dark rounded-xl p-4 border border-white/5">
          <p className="text-sm font-medium text-white">System Status</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-status-success animate-pulse"></div>
            <p className="text-xs text-silver">All services operational</p>
          </div>
        </div>
      </div>
    </aside>);

};
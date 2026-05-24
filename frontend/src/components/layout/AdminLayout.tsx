import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { AdminSidebar } from './AdminSidebar';
import { useAppContext } from '../../context/AppContext';
export const AdminLayout: React.FC = () => {
  const { currentUser } = useAppContext();
  // Protect admin routes
  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }
  return (
    <div className="min-h-screen bg-navy-dark flex flex-col">
      <Navbar />
      <div className="flex flex-1 pt-20">
        <AdminSidebar />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>);

};
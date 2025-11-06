import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  FileText, 
  Users, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  Eye,
  Check,
  X,
  Edit3
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const ListVendorDashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user } = useAuth();

  // Check if user is admin procurement
  const isAdmin = user?.user_metadata?.role === 'admin_procurement';

  const menuItems = [
    { 
      id: 'vendor-list', 
      title: 'Daftar Vendor', 
      icon: Package, 
      path: '/listvendor',
      description: 'Kelola daftar vendor terdaftar'
    },
    { 
      id: 'verification', 
      title: 'Verifikasi & Approval', 
      icon: CheckCircle, 
      path: '/listvendor/verification',
      description: 'Verifikasi dokumen dan approval vendor'
    },
    { 
      id: 'approval-history', 
      title: 'Riwayat Approval', 
      icon: FileText, 
      path: '/listvendor/history',
      description: 'Lihat riwayat approval vendor'
    },
  ];

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Akses Ditolak</h3>
            <p className="text-gray-600">
              Anda tidak memiliki izin untuk mengakses modul ini. Hanya Admin Procurement yang dapat mengakses modul ini.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Modul List Vendor</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                {user?.email || 'Admin Procurement'}
              </span>
              <Badge variant="default">Admin</Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${
          sidebarOpen ? 'w-64' : 'w-16'
        } bg-white shadow-md h-[calc(100vh-4rem)] fixed`}>
          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <a 
                      href={item.path}
                      className="flex items-center p-3 rounded-lg transition-colors hover:bg-gray-100"
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      {sidebarOpen && (
                        <div>
                          <div className="font-medium">{item.title}</div>
                          <div className="text-xs text-gray-500">{item.description}</div>
                        </div>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 ${sidebarOpen ? 'md:ml-64' : 'md:ml-16'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ListVendorDashboard;
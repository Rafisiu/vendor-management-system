import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  FileText, 
  Upload, 
  Calendar, 
  Award, 
  AlertTriangle,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const PengadaanDashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();

  const menuItems = [
    { 
      id: 'tender-list', 
      title: 'Daftar Tender', 
      icon: Package, 
      path: '/pengadaan/tender',
      description: 'Lihat dan daftar tender yang tersedia'
    },
    { 
      id: 'rfi-rfq', 
      title: 'RFI/RFQ Tracking', 
      icon: FileText, 
      path: '/pengadaan/rfi-rfq',
      description: 'Pelacakan permintaan informasi dan penawaran'
    },
    { 
      id: 'submit-quotation', 
      title: 'Submit Quotation', 
      icon: Upload, 
      path: '/pengadaan/submit',
      description: 'Upload dokumen penawaran'
    },
    { 
      id: 'aanwijzing', 
      title: 'Aanwijzing', 
      icon: Calendar, 
      path: '/pengadaan/aanwijzing',
      description: 'Informasi dan klarifikasi tender'
    },
    { 
      id: 'evaluasi', 
      title: 'Evaluasi & Pengumuman', 
      icon: Award, 
      path: '/pengadaan/evaluasi',
      description: 'Hasil evaluasi dan pengumuman pemenang'
    },
    { 
      id: 'sanggahan', 
      title: 'Sanggahan', 
      icon: AlertTriangle, 
      path: '/pengadaan/sanggahan',
      description: 'Protes dan sanggahan hasil tender'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                type="button"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? (
                  <X className="h-6 w-6 text-gray-500" />
                ) : (
                  <Menu className="h-6 w-6 text-gray-500" />
                )}
              </button>
              <h1 className="text-xl font-bold text-gray-900">Modul Pengadaan</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                {user?.email || 'Vendor'}
              </span>
              <Button variant="outline" onClick={() => signOut()}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside 
          className={`${
            sidebarOpen ? 'block' : 'hidden'
          } md:block w-64 bg-white shadow-md h-[calc(100vh-4rem)] fixed md:static z-20`}
        >
          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.id}>
                    <Link 
                      to={item.path}
                      className={`flex items-center p-3 rounded-lg transition-colors ${
                        isActive 
                          ? 'bg-blue-100 text-blue-700 border-r-4 border-blue-500' 
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      <span className="font-medium">{item.title}</span>
                      <ChevronRight className="h-4 w-4 ml-auto" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-10 bg-black bg-opacity-50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        <main className={`flex-1 ${sidebarOpen ? 'hidden md:block' : ''} md:ml-0`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default PengadaanDashboard;
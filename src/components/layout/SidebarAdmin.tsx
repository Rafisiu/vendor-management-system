import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard,
  Package,
  FileText,
  Upload,
  Calendar,
  Award,
  AlertTriangle,
  Users,
  Settings,
  BarChart3,
  UserCheck,
  ClipboardList,
  Building2,
  ChevronLeft,
  FileSearch,
  DollarSign,
  History,
  ShoppingCart,
  Receipt,
  Handshake
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import logoWhite from "@/assets/logo_banksultra7.svg";

interface SidebarAdminProps {
  isOpen: boolean;
  onClose: () => void;
}

const SidebarAdmin: React.FC<SidebarAdminProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user } = useAuth();

  // Menu untuk Vendor
  const vendorMenuItems = [
    {
      title: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      description: 'Ringkasan aktivitas'
    },
    {
      title: 'Management Tender',
      icon: Package,
      description: 'Kelola tender & RFI/RFQ',
      submenu: [
        { title: 'RFI/RFQ Tracking', href: '/rfi-tracking', icon: FileSearch },
        { title: 'Daftar Tender', href: '/daftar-tender', icon: Package },
        { title: 'Buat Tender Baru', href: '/buat-tender', icon: FileText },
      ]
    },
    {
      title: 'Seleksi & Evaluasi',
      icon: Award,
      description: 'Proses evaluasi tender',
      submenu: [
        { title: 'Respon Pengambilan Dokumen', href: '/respons-dokumen', icon: FileText },
        { title: 'Quotation', href: '/quotation-vendor', icon: DollarSign },
        { title: 'Aanwijzing', href: '/respons-aanwijzing', icon: Calendar },
        { title: 'Evaluasi Harga', href: '/evaluasi-harga-vendor', icon: Award },
        { title: 'Sanggahan', href: '/sanggahan-vendor', icon: AlertTriangle },
      ]
    },
    {
      title: 'Katalog',
      icon: ShoppingCart,
      description: 'Kelola produk & pesanan',
      submenu: [
        { title: 'Kelola Katalog', href: '/kelola-katalog', icon: Package },
        { title: 'Respon Proses Pemesanan', href: '/proses-pemesanan', icon: ClipboardList },
      ]
    },
    {
      title: 'Manajemen Kontrak',
      icon: Handshake,
      description: 'Negosiasi & kontrak',
      submenu: [
        { title: 'Negosiasi Kontrak', href: '/negosiasi-kontrak-vendor', icon: Handshake },
      ]
    },
    {
      title: 'Permintaan Pembayaran Vendor',
      href: '/permintaan-pembayaran-vendor',
      icon: Receipt,
      description: 'Invoice & pembayaran'
    },
    {
      title: 'Riwayat Pengadaan',
      href: '/riwayat-pengadaan',
      icon: History,
      description: 'Histori transaksi'
    },
    {
      title: 'Manajemen Vendor',
      icon: Building2,
      description: 'Profil perusahaan',
      submenu: [
        { title: 'Profil Perusahaan', href: '/profile-perusahaan', icon: Building2 },
      ]
    },
  ];

  // Menu untuk Procurement
  const procurementMenuItems = [
    {
      title: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      description: 'Ringkasan aktivitas'
    },
    {
      title: 'Management Tender',
      icon: Package,
      description: 'Kelola tender & RFI/RFQ',
      submenu: [
        { title: 'RFI/RFQ Tracking', href: '/rfi-tracking', icon: FileSearch },
        { title: 'Daftar Tender', href: '/daftar-tender', icon: Package },
        { title: 'Buat Tender Baru', href: '/buat-tender', icon: FileText },
      ]
    },
    {
      title: 'Seleksi & Evaluasi',
      icon: Award,
      description: 'Proses evaluasi tender',
      submenu: [
        { title: 'Respon Pengambilan Dokumen', href: '/pengambilan-dokumen', icon: FileText },
        { title: 'Quotation', href: '/quotation', icon: DollarSign },
        { title: 'Aanwijzing', href: '/aanwijzing', icon: Calendar },
        { title: 'Evaluasi Harga', href: '/evaluasi-harga', icon: Award },
        { title: 'Sanggahan', href: '/sanggahan', icon: AlertTriangle },
      ]
    },
    {
      title: 'Katalog',
      icon: ShoppingCart,
      description: 'Kelola produk & pesanan',
      submenu: [
        { title: 'Kelola Katalog', href: '/kelola-katalog', icon: Package },
        { title: 'Respon Proses Pemesanan', href: '/proses-pemesanan', icon: ClipboardList },
      ]
    },
    {
      title: 'Manajemen Kontrak',
      icon: Handshake,
      description: 'Negosiasi & kontrak',
      submenu: [
        { title: 'Negosiasi Kontrak', href: '/negosiasi-kontrak', icon: Handshake },
      ]
    },
    {
      title: 'Permintaan Pembayaran Vendor',
      href: '/permintaan-pembayaran',
      icon: Receipt,
      description: 'Invoice & pembayaran'
    },
    {
      title: 'Riwayat Pengadaan',
      href: '/riwayat-pengadaan',
      icon: History,
      description: 'Histori transaksi'
    },
    {
      title: 'Manajemen Vendor',
      icon: Building2,
      description: 'Database vendor',
      submenu: [
        { title: 'Daftar Vendor', href: '/list-vendor', icon: UserCheck },
      ]
    },
  ];

  // Pilih menu berdasarkan role user
  const getMenuItems = () => {
    const userRole = user?.user_metadata?.role;
    
    if (userRole === 'vendor') {
      return vendorMenuItems;
    } else if (userRole === 'procurement' || userRole === 'admin_procurement') {
      return procurementMenuItems;
    }
    
    // Default fallback
    return vendorMenuItems;
  };

  const menuItems = getMenuItems();

  const isActive = (href: string) => {
    return location.pathname === href || location.pathname.startsWith(href + '/');
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed top-0 left-0 z-50 h-full w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-auto",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <Link to="/dashboard" className="flex items-center">
              <img src={logoWhite} alt="Logo" className="h-8 w-auto" />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden text-white hover:bg-gray-700"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <div className="space-y-1 px-3">
              {menuItems.map((item, index) => {
                if (item.submenu) {
                  return (
                    <div key={index} className="mb-4">
                      <div className="px-3 py-2 text-sm font-medium text-gray-300 uppercase tracking-wider">
                        <item.icon className="inline-block w-4 h-4 mr-2" />
                        {item.title}
                      </div>
                      {item.description && (
                        <div className="px-3 pb-1 text-xs text-gray-500">
                          {item.description}
                        </div>
                      )}
                      <div className="ml-4 space-y-1">
                        {item.submenu.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            to={subItem.href}
                            onClick={onClose}
                            className={cn(
                              "flex items-center px-3 py-2 rounded-md text-sm transition-colors",
                              isActive(subItem.href)
                                ? "bg-blue-600 text-white"
                                : "text-gray-300 hover:bg-gray-700 hover:text-white"
                            )}
                          >
                            <subItem.icon className="w-4 h-4 mr-3" />
                            {subItem.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={index}
                    to={item.href!}
                    onClick={onClose}
                    className={cn(
                      "flex items-center px-3 py-2 rounded-md text-sm transition-colors mb-2",
                      isActive(item.href!)
                        ? "bg-blue-600 text-white"
                        : "text-gray-300 hover:bg-gray-700 hover:text-white"
                    )}
                  >
                    <item.icon className="w-4 h-4 mr-3" />
                    <div>
                      <div className="font-medium">{item.title}</div>
                      {item.description && (
                        <div className="text-xs text-gray-400">{item.description}</div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-700">
            <div className="text-xs text-gray-400">
              {user?.user_metadata?.role === 'vendor' ? 'Vendor Portal' : 'Procurement Portal'} v1.0
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Role: {user?.user_metadata?.role || 'Guest'}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarAdmin;
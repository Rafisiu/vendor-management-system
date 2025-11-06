import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Package,
  FileText,
  Upload,
  Calendar,
  Award,
  AlertTriangle,
  ArrowRight,
  Users,
  DollarSign,
  Eye
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const Dashboard: React.FC = () => {
  const { user, signOut } = useAuth();

  const menuItems = [
    { 
      id: 'tender-list', 
      title: 'Daftar Tender', 
      description: 'Lihat dan daftar tender yang tersedia',
      icon: Package,
      path: '/pengadaan/tender',
      color: 'bg-blue-100 text-blue-700'
    },
    { 
      id: 'rfi-rfq', 
      title: 'RFI/RFQ Tracking', 
      description: 'Pelacakan permintaan informasi dan penawaran',
      icon: FileText,
      path: '/pengadaan/rfi-rfq',
      color: 'bg-green-100 text-green-700'
    },
    { 
      id: 'submit-quotation', 
      title: 'Submit Quotation', 
      description: 'Upload dokumen penawaran',
      icon: Upload,
      path: '/pengadaan/submit',
      color: 'bg-purple-100 text-purple-700'
    },
    { 
      id: 'aanwijzing', 
      title: 'Aanwijzing', 
      description: 'Informasi dan klarifikasi tender',
      icon: Calendar,
      path: '/pengadaan/aanwijzing',
      color: 'bg-yellow-100 text-yellow-700'
    },
    { 
      id: 'evaluasi', 
      title: 'Evaluasi & Pengumuman', 
      description: 'Hasil evaluasi dan pengumuman pemenang',
      icon: Award,
      path: '/pengadaan/evaluasi',
      color: 'bg-red-100 text-red-700'
    },
    { 
      id: 'sanggahan', 
      title: 'Sanggahan', 
      description: 'Protes dan sanggahan hasil tender',
      icon: AlertTriangle,
      path: '/pengadaan/sanggahan',
      color: 'bg-orange-100 text-orange-700'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Dashboard Pengadaan</h1>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Selamat Datang di Sistem Pengadaan</h2>
          <p className="text-gray-600 mt-2">
            Kelola proses pengadaan Anda dengan efisien dan transparan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tender Terdaftar</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">+2 dari bulan lalu</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tender Aktif</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">3 dalam evaluasi</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Nilai Penawaran</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Rp 85,2 M</div>
              <p className="text-xs text-muted-foreground">+Rp 5,3 M dari bulan lalu</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Modul Pengadaan</h3>
          <p className="text-gray-600 mb-6">
            Akses berbagai fitur pengadaan untuk mengelola proses tender Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.id} to={item.path}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className={`p-3 rounded-lg ${item.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <ArrowRight className="h-5 w-5 text-gray-400" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription className="mt-2">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Ringkasan Aktivitas Terkini</CardTitle>
              <CardDescription>
                Aktivitas terkini terkait tender dan penawaran Anda
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-medium">Tender baru: PENGADAAN SISTEM PERBANKAN INTI</p>
                    <p className="text-sm text-gray-500">Dibuka tanggal 15 Jan 2025</p>
                  </div>
                  <Badge variant="outline">Baru</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-medium">Aanwijzing: JASA KONSULTASI KEAMANAN SIBI</p>
                    <p className="text-sm text-gray-500">Tanggal 25 Jan 2025, 09:00 WITA</p>
                  </div>
                  <Badge variant="secondary">Akan Datang</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-medium">Hasil Evaluasi: PERANGKAT PEMINDAI DOKUMEN</p>
                    <p className="text-sm text-gray-500">Diumumkan tanggal 10 Jan 2025</p>
                  </div>
                  <Badge variant="default">Selesai</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
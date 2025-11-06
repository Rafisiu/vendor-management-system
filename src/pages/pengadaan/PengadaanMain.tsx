import React, { useState } from 'react';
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
  Search,
  Filter,
  TrendingUp,
  Users,
  DollarSign,
  Clock
} from 'lucide-react';

// Impor komponen-komponen pengadaan
import TenderList from './TenderList';
import RfiRfqTracking from './RfiRfqTracking';
import SubmitQuotation from './SubmitQuotation';
import AanwijzingPage from './AanwijzingPage';
import EvaluasiPengumuman from './EvaluasiPengumuman';
import SanggahanPage from './SanggahanPage';

const PengadaanMain: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tender');

  // Data ringkasan
  const summaryData = [
    { 
      title: 'Tender Aktif', 
      value: 8, 
      change: '+2 dari bulan lalu', 
      icon: Package, 
      color: 'text-blue-600' 
    },
    { 
      title: 'Penawaran Masuk', 
      value: 24, 
      change: '+5 dari minggu lalu', 
      icon: FileText, 
      color: 'text-green-600' 
    },
    { 
      title: 'Dalam Evaluasi', 
      value: 3, 
      change: 'Proses seleksi', 
      icon: TrendingUp, 
      color: 'text-yellow-600' 
    },
    { 
      title: 'Sanggahan', 
      value: 2, 
      change: 'Menunggu klarifikasi', 
      icon: AlertTriangle, 
      color: 'text-red-600' 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="mb-8">
          <CardHeader className="border-b">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="flex items-center">
                  <Package className="h-6 w-6 mr-2" />
                  Modul Pengadaan
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Kelola semua proses pengadaan dalam satu tempat
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button size="sm">
                  <Search className="h-4 w-4 mr-2" />
                  Cari
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {summaryData.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{item.title}</p>
                      <p className="text-2xl font-bold mt-1">{item.value}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.change}</p>
                    </div>
                    <div className={`p-3 rounded-full ${item.color.replace('text', 'bg-')}/20`}>
                      <Icon className={`h-6 w-6 ${item.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Menu */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Menu Pengadaan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button
                    variant={activeTab === 'tender' ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => setActiveTab('tender')}
                  >
                    <Package className="h-4 w-4 mr-2" />
                    Daftar Tender
                  </Button>
                  <Button
                    variant={activeTab === 'rfi-rfq' ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => setActiveTab('rfi-rfq')}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    RFI/RFQ Tracking
                  </Button>
                  <Button
                    variant={activeTab === 'submit' ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => setActiveTab('submit')}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Submit Quotation
                  </Button>
                  <Button
                    variant={activeTab === 'aanwijzing' ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => setActiveTab('aanwijzing')}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Aanwijzing
                  </Button>
                  <Button
                    variant={activeTab === 'evaluasi' ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => setActiveTab('evaluasi')}
                  >
                    <Award className="h-4 w-4 mr-2" />
                    Evaluasi & Pengumuman
                  </Button>
                  <Button
                    variant={activeTab === 'sanggahan' ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => setActiveTab('sanggahan')}
                  >
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Sanggahan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  {activeTab === 'tender' && (
                    <>
                      <Package className="h-5 w-5 mr-2 text-primary" />
                      Daftar Tender
                    </>
                  )}
                  {activeTab === 'rfi-rfq' && (
                    <>
                      <FileText className="h-5 w-5 mr-2 text-primary" />
                      RFI/RFQ Tracking
                    </>
                  )}
                  {activeTab === 'submit' && (
                    <>
                      <Upload className="h-5 w-5 mr-2 text-primary" />
                      Submit Quotation
                    </>
                  )}
                  {activeTab === 'aanwijzing' && (
                    <>
                      <Calendar className="h-5 w-5 mr-2 text-primary" />
                      Aanwijzing
                    </>
                  )}
                  {activeTab === 'evaluasi' && (
                    <>
                      <Award className="h-5 w-5 mr-2 text-primary" />
                      Evaluasi & Pengumuman
                    </>
                  )}
                  {activeTab === 'sanggahan' && (
                    <>
                      <AlertTriangle className="h-5 w-5 mr-2 text-primary" />
                      Sanggahan
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {activeTab === 'tender' && <TenderList />}
                {activeTab === 'rfi-rfq' && <RfiRfqTracking />}
                {activeTab === 'submit' && <SubmitQuotation />}
                {activeTab === 'aanwijzing' && <AanwijzingPage />}
                {activeTab === 'evaluasi' && <EvaluasiPengumuman />}
                {activeTab === 'sanggahan' && <SanggahanPage />}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PengadaanMain;
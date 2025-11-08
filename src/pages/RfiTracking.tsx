import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FileSearch,
  Plus,
  Download,
  Filter
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import AdminLayout from '@/components/layout/AdminLayout';
import RfiTrackingTable from '@/components/tables/RfiTrackingTable';
import { procurementRfiData, vendorRfiData } from '@/constants/constants';

const RfiTracking: React.FC = () => {
  const { user } = useAuth();
  const userRole = user?.user_metadata?.role || 'vendor';
  
  const data = userRole === 'procurement' || userRole === 'admin_procurement' 
    ? procurementRfiData 
    : vendorRfiData;

  const stats = [
    { 
      title: 'Total RFI/RFQ', 
      value: data.length, 
      description: 'Semua permintaan informasi'
    },
    { 
      title: 'Menunggu Respon', 
      value: data.filter(item => item.status === 'not_responded' || item.status === 'waiting_evaluation').length, 
      description: 'Perlu tindak lanjut'
    },
    { 
      title: 'Selesai', 
      value: data.filter(item => item.status === 'completed' || item.status === 'closed' || item.status === 'passed').length, 
      description: 'Proses lengkap'
    },
  ];

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <FileSearch className="h-8 w-8" />
                RFI/RFQ Tracking
              </h2>
              <p className="text-gray-600 mt-2">
                {userRole === 'procurement' || userRole === 'admin_procurement' 
                  ? 'Kelola dan pantau permintaan informasi dari vendor'
                  : 'Pantau status RFI/RFQ yang Anda ikuti'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              {(userRole === 'procurement' || userRole === 'admin_procurement') && (
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Buat RFI Baru
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* RFI Tracking Table */}
        <RfiTrackingTable data={data} userRole={userRole} />
      </div>
    </AdminLayout>
  );
};

export default RfiTracking;
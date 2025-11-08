import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Eye, 
  Edit, 
  FileText, 
  BarChart3,
  Clock,
  CheckCircle,
  XCircle,
  Send
} from 'lucide-react';
import { RFIItem, UserRole } from '@/types/rfi';

interface RfiTrackingTableProps {
  data: RFIItem[];
  userRole: UserRole;
}

const RfiTrackingTable: React.FC<RfiTrackingTableProps> = ({ data, userRole }) => {
  const getStatusBadge = (status: RFIItem['status']) => {
    const statusConfig = {
      sent: { icon: Send, label: 'Sudah Dikirim', variant: 'default' as const },
      not_responded: { icon: Clock, label: 'Belum Direspon', variant: 'secondary' as const },
      passed: { icon: CheckCircle, label: 'Lolos Evaluasi', variant: 'default' as const },
      failed: { icon: XCircle, label: 'Tidak Lolos', variant: 'destructive' as const },
      waiting_evaluation: { icon: Clock, label: 'Menunggu Evaluasi', variant: 'secondary' as const },
      completed: { icon: CheckCircle, label: 'Selesai', variant: 'default' as const },
      in_evaluation: { icon: BarChart3, label: 'Dalam Proses Evaluasi', variant: 'secondary' as const },
      closed: { icon: CheckCircle, label: 'Closed', variant: 'outline' as const }
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  const getActionButton = (item: RFIItem) => {
    if (userRole === 'procurement') {
      switch (item.status) {
        case 'sent':
          return (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              Lihat Detail
            </Button>
          );
        case 'not_responded':
          return (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <Edit className="w-4 h-4" />
              Isi Form
            </Button>
          );
        case 'passed':
        case 'failed':
          return (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              Lihat {item.status === 'passed' ? 'Pengumuman' : 'Catatan'}
            </Button>
          );
        default:
          return (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              Lihat Detail
            </Button>
          );
      }
    } else {
      // Vendor role
      switch (item.status) {
        case 'waiting_evaluation':
          return (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              Lihat Respon
            </Button>
          );
        case 'completed':
          return (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              Lihat Hasil
            </Button>
          );
        case 'in_evaluation':
          return (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <BarChart3 className="w-4 h-4" />
              Evaluasi
            </Button>
          );
        case 'closed':
          return (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              Laporan Evaluasi
            </Button>
          );
        default:
          return (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              Lihat Detail
            </Button>
          );
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>RFI/RFQ Tracking</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3 font-medium text-gray-900">No</th>
                <th className="text-left p-3 font-medium text-gray-900">Nomor Referensi</th>
                <th className="text-left p-3 font-medium text-gray-900">Judul</th>
                <th className="text-left p-3 font-medium text-gray-900">Tipe</th>
                <th className="text-left p-3 font-medium text-gray-900">Tanggal Respon</th>
                <th className="text-left p-3 font-medium text-gray-900">Batas Waktu Respon</th>
                <th className="text-left p-3 font-medium text-gray-900">Status</th>
                <th className="text-left p-3 font-medium text-gray-900">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3 font-medium text-blue-600">{item.referenceNumber}</td>
                  <td className="p-3">{item.title}</td>
                  <td className="p-3">
                    <Badge variant="outline">{item.type}</Badge>
                  </td>
                  <td className="p-3">{item.responseDate || '–'}</td>
                  <td className="p-3">{item.deadline}</td>
                  <td className="p-3">
                    <div className="flex flex-col gap-1">
                      {getStatusBadge(item.status)}
                      {userRole === 'vendor' && item.totalResponses && item.maxResponses && (
                        <span className="text-xs text-gray-500">
                          ({item.totalResponses}/{item.maxResponses} Respon)
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-3">
                    {getActionButton(item)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default RfiTrackingTable;
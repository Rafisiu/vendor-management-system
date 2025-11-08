import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Receipt,
  User,
  FileText,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  AlertTriangle
} from 'lucide-react';
import { PermintaanPembayaranData } from '@/types/permintaan-pembayaran';

interface PermintaanPembayaranCardProps {
  pembayaran: PermintaanPembayaranData;
  onTinjauVerifikasi: (pembayaran: PermintaanPembayaranData) => void;
  onLihatBuktiPembayaran: (pembayaran: PermintaanPembayaranData) => void;
}

const PermintaanPembayaranCard: React.FC<PermintaanPembayaranCardProps> = ({
  pembayaran,
  onTinjauVerifikasi,
  onLihatBuktiPembayaran
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu-verifikasi':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Verifikasi
          </Badge>
        );
      case 'approved':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Approved (Procurement)
          </Badge>
        );
      case 'paid':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <DollarSign className="h-3 w-3 mr-1" />
            Paid
          </Badge>
        );
      case 'ditolak':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Ditolak
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'menunggu-verifikasi':
        return 'border-l-4 border-l-orange-500';
      case 'approved':
        return 'border-l-4 border-l-blue-500';
      case 'paid':
        return 'border-l-4 border-l-green-500';
      case 'ditolak':
        return 'border-l-4 border-l-red-500';
      default:
        return 'border-l-4 border-l-gray-300';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const renderActionButton = () => {
    switch (pembayaran.status) {
      case 'menunggu-verifikasi':
        return (
          <Button 
            onClick={() => onTinjauVerifikasi(pembayaran)}
            className="bg-orange-600 hover:bg-orange-700"
          >
            <Eye className="h-4 w-4 mr-2" />
            Tinjau & Verifikasi
          </Button>
        );
      
      case 'approved':
        return (
          <Button 
            onClick={() => onTinjauVerifikasi(pembayaran)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <FileText className="h-4 w-4 mr-2" />
            Lanjut ke Keuangan
          </Button>
        );
      
      case 'paid':
        return (
          <Button 
            onClick={() => onLihatBuktiPembayaran(pembayaran)}
            variant="outline"
            className="border-green-300 text-green-700 hover:bg-green-50"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Bukti Bayar
          </Button>
        );
      
      case 'ditolak':
        return (
          <Button 
            onClick={() => onTinjauVerifikasi(pembayaran)}
            variant="outline"
            className="border-red-300 text-red-700 hover:bg-red-50"
          >
            <AlertTriangle className="h-4 w-4 mr-2" />
            Lihat Detail Penolakan
          </Button>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${getCardBorderClass(pembayaran.status)}`}>
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Left Section - Invoice Info */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg text-gray-900 flex items-center gap-2">
                <Receipt className="h-5 w-5 text-gray-600" />
                {pembayaran.invoiceNumber}
              </h3>
              {getStatusBadge(pembayaran.status)}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Tanggal:</span>
                <span className="font-medium">{formatDate(pembayaran.tanggalDibuat)}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Vendor:</span>
                <span className="font-medium text-blue-600">{pembayaran.namaVendor}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Kontrak:</span>
                <span className="font-medium">{pembayaran.noKontrak}</span>
              </div>
              
              <div className="flex items-center gap-2 md:col-span-2 lg:col-span-3">
                <span className="text-gray-600">Paket:</span>
                <span className="font-medium text-gray-900">{pembayaran.namaPaket}</span>
              </div>
            </div>
          </div>
          
          {/* Right Section - Amount & Action */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            <div className="text-center lg:text-right">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">Nilai Total:</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{pembayaran.nilaiTotal}</p>
              <div className="text-xs text-gray-500 mt-1">
                Termin {pembayaran.termin} ({pembayaran.progress}%) - {pembayaran.paymentTerm}
              </div>
            </div>
            
            <div className="w-full lg:w-auto">
              {renderActionButton()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PermintaanPembayaranCard;
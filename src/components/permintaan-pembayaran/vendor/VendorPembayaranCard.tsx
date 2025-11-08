import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Receipt,
  Calendar,
  FileText,
  DollarSign,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Download,
  RefreshCw,
  FileCheck
} from 'lucide-react';
import { VendorPembayaranData } from '@/types/permintaan-pembayaran';

interface VendorPembayaranCardProps {
  pembayaran: VendorPembayaranData;
  onLihatDetail: (pembayaran: VendorPembayaranData) => void;
  onUnduhBuktiBayar: (pembayaran: VendorPembayaranData) => void;
  onAjukanUlang: (pembayaran: VendorPembayaranData) => void;
}

const VendorPembayaranCard: React.FC<VendorPembayaranCardProps> = ({
  pembayaran,
  onLihatDetail,
  onUnduhBuktiBayar,
  onAjukanUlang
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu-verifikasi-admin':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Verifikasi Admin
          </Badge>
        );
      case 'approved-lanjut-keuangan':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
            <FileCheck className="h-3 w-3 mr-1" />
            Approved (Lanjut Keuangan)
          </Badge>
        );
      case 'paid':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Paid
          </Badge>
        );
      case 'ditolak-keuangan':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Ditolak Keuangan
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'menunggu-verifikasi-admin':
        return 'border-l-4 border-l-orange-500';
      case 'approved-lanjut-keuangan':
        return 'border-l-4 border-l-blue-500';
      case 'paid':
        return 'border-l-4 border-l-green-500';
      case 'ditolak-keuangan':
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
      case 'menunggu-verifikasi-admin':
        return (
          <Button 
            onClick={() => onLihatDetail(pembayaran)}
            variant="outline"
            className="border-orange-300 text-orange-700 hover:bg-orange-50"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Detail
          </Button>
        );
      
      case 'approved-lanjut-keuangan':
        return (
          <Button 
            onClick={() => onLihatDetail(pembayaran)}
            variant="outline"
            className="border-blue-300 text-blue-700 hover:bg-blue-50"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Detail
          </Button>
        );
      
      case 'paid':
        return (
          <Button 
            onClick={() => onUnduhBuktiBayar(pembayaran)}
            className="bg-green-600 hover:bg-green-700"
          >
            <Download className="h-4 w-4 mr-2" />
            Unduh Bukti Bayar
          </Button>
        );
      
      case 'ditolak-keuangan':
        return (
          <Button 
            onClick={() => onAjukanUlang(pembayaran)}
            className="bg-red-600 hover:bg-red-700"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Ajukan Ulang / Koreksi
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
                <FileText className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Kontrak:</span>
                <span className="font-medium text-blue-600">{pembayaran.noKontrak}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Termin:</span>
                <span className="font-medium">{pembayaran.termin} ({pembayaran.progress}%)</span>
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
                {pembayaran.paymentTerm}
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

export default VendorPembayaranCard;
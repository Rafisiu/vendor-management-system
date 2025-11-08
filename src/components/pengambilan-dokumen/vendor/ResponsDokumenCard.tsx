import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  DollarSign, 
  Calendar, 
  Package,
  Upload,
  Eye,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { ResponsDokumenVendor } from '@/types/pengambilan-dokumen';

interface ResponsDokumenCardProps {
  responsDokumen: ResponsDokumenVendor;
  onUploadQuotation: (pengadaanId: string) => void;
  onUploadUlang: (pengadaanId: string) => void;
  onLihatDokumen: (pengadaanId: string) => void;
}

const ResponsDokumenCard: React.FC<ResponsDokumenCardProps> = ({
  responsDokumen,
  onUploadQuotation,
  onUploadUlang,
  onLihatDokumen
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'diterima':
        return {
          variant: 'success' as const,
          icon: <CheckCircle className="h-3 w-3" />,
          text: 'Dokumen Diterima',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200'
        };
      case 'ditolak':
        return {
          variant: 'destructive' as const,
          icon: <XCircle className="h-3 w-3" />,
          text: 'Dokumen Ditolak',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200'
        };
      case 'menunggu-review':
        return {
          variant: 'warning' as const,
          icon: <Clock className="h-3 w-3" />,
          text: 'Menunggu Review Admin Procurement',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200'
        };
      default:
        return {
          variant: 'default' as const,
          icon: <Clock className="h-3 w-3" />,
          text: status,
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200'
        };
    }
  };

  const getActionButton = () => {
    switch (responsDokumen.status) {
      case 'diterima':
        return (
          <Button 
            onClick={() => onUploadQuotation(responsDokumen.pengadaanId)}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Lanjut Upload Quotation
          </Button>
        );
      case 'ditolak':
        return (
          <Button 
            onClick={() => onUploadUlang(responsDokumen.pengadaanId)}
            variant="destructive"
            className="w-full"
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Ulang Dokumen
          </Button>
        );
      case 'menunggu-review':
        return (
          <Button 
            onClick={() => onLihatDokumen(responsDokumen.pengadaanId)}
            variant="outline"
            className="w-full"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Dokumen Diupload
          </Button>
        );
      default:
        return null;
    }
  };

  const statusInfo = getStatusBadge(responsDokumen.status);

  return (
    <Card className={`hover:shadow-md transition-shadow ${statusInfo.bgColor} ${statusInfo.borderColor} border-2`}>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-600">Paket:</span>
            </div>
            <h3 className="font-semibold text-gray-900 leading-tight mb-3">
              {responsDokumen.namaPaket}
            </h3>
          </div>

          {/* Info */}
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-600" />
              <span className="text-gray-600">HPS:</span>
              <span className="font-semibold text-green-600">{responsDokumen.hps}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="text-gray-600">Upload Dokumen:</span>
              <span className="font-medium">
                {new Date(responsDokumen.uploadDate).toLocaleDateString('id-ID')}
              </span>
            </div>
          </div>

          {/* Status */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-gray-600 text-sm">Status:</span>
              <Badge variant={statusInfo.variant} className="flex items-center gap-1">
                {statusInfo.icon}
                {statusInfo.text}
              </Badge>
            </div>

            {/* Catatan Admin */}
            {responsDokumen.catatanAdmin && (
              <div className="bg-white rounded-lg p-3 border">
                <span className="text-sm font-medium text-gray-600">Catatan Admin:</span>
                <p className="text-sm text-gray-800 mt-1 italic">
                  "{responsDokumen.catatanAdmin}"
                </p>
              </div>
            )}
          </div>

          {/* Action Button */}
          <div className="pt-2">
            {getActionButton()}
          </div>

          {/* Success Notification */}
          {responsDokumen.status === 'diterima' && (
            <div className="bg-green-100 border border-green-300 rounded-lg p-3">
              <div className="flex">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-800">
                    🎉 Selamat! Dokumen Anda telah diterima
                  </p>
                  <p className="text-xs text-green-700 mt-1">
                    Anda bisa melanjutkan ke tahap Upload Quotation Harga.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ResponsDokumenCard;
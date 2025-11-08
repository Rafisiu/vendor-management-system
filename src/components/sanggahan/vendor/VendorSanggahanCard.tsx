import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  Calendar, 
  FileText,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Mail
} from 'lucide-react';
import { VendorSangganhanData } from '@/types/sanggahan';

interface VendorSangganhanCardProps {
  sanggahan: VendorSangganhanData;
  onBatalkanSanggahan: (sanggahan: VendorSangganhanData) => void;
  onLihatSuratBalasan: (sanggahan: VendorSangganhanData) => void;
}

const VendorSangganhanCard: React.FC<VendorSangganhanCardProps> = ({
  sanggahan,
  onBatalkanSanggahan,
  onLihatSuratBalasan
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'baru':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Baru Dikirim
          </Badge>
        );
      case 'dalam-proses':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
            <Clock className="h-3 w-3 mr-1" />
            Dalam Proses Review
          </Badge>
        );
      case 'diterima':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Diterima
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
      case 'baru':
        return 'border-l-4 border-l-blue-500';
      case 'dalam-proses':
        return 'border-l-4 border-l-orange-500';
      case 'diterima':
        return 'border-l-4 border-l-green-500';
      case 'ditolak':
        return 'border-l-4 border-l-red-500';
      default:
        return 'border-l-4 border-l-gray-300';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleDownloadSanggahan = () => {
    console.log('Download sanggahan:', sanggahan.dokumenSanggahan);
    // Implement download logic
  };

  const renderStatusInfo = () => {
    switch (sanggahan.status) {
      case 'baru':
        return (
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-start">
              <AlertTriangle className="h-4 w-4 mr-2 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-700 mb-1">📋 Catatan:</p>
                <p className="text-sm text-blue-600">Sanggahan Anda baru dikirim dan menunggu review dari panitia.</p>
              </div>
            </div>
          </div>
        );
      
      case 'dalam-proses':
        return (
          <div className="p-3 bg-orange-50 rounded-lg">
            <div className="flex items-start">
              <Clock className="h-4 w-4 mr-2 text-orange-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-orange-700 mb-1">📋 Catatan:</p>
                <p className="text-sm text-orange-600">Sanggahan Anda sedang dalam proses peninjauan oleh panitia pengadaan.</p>
              </div>
            </div>
          </div>
        );
      
      case 'diterima':
        return (
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="flex items-start">
              <CheckCircle className="h-4 w-4 mr-2 text-green-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-700 mb-1">📋 Catatan Admin:</p>
                <p className="text-sm text-green-600 mb-2">{sanggahan.tanggapanAdmin}</p>
                {sanggahan.nextStep && (
                  <>
                    <p className="text-sm font-medium text-green-700 mb-1">Selanjutnya:</p>
                    <p className="text-sm text-green-600">{sanggahan.nextStep}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      
      case 'ditolak':
        return (
          <div className="p-3 bg-red-50 rounded-lg">
            <div className="flex items-start">
              <XCircle className="h-4 w-4 mr-2 text-red-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-700 mb-1">📋 Catatan Admin:</p>
                <p className="text-sm text-red-600">{sanggahan.tanggapanAdmin}</p>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  const renderActionButtons = () => {
    switch (sanggahan.status) {
      case 'baru':
      case 'dalam-proses':
        return (
          <div className="flex gap-2">
            <Button 
              onClick={handleDownloadSanggahan}
              variant="outline"
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Sanggahan.pdf
            </Button>
            {sanggahan.status === 'baru' && (
              <Button 
                onClick={() => onBatalkanSanggahan(sanggahan)}
                variant="destructive"
                size="sm"
              >
                ❌ Batalkan Sanggahan
              </Button>
            )}
          </div>
        );
      
      case 'diterima':
        return (
          <div className="flex gap-2">
            <Button 
              onClick={handleDownloadSanggahan}
              variant="outline"
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Sanggahan.pdf
            </Button>
            {sanggahan.suratBalasan && (
              <Button 
                onClick={() => onLihatSuratBalasan(sanggahan)}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <Mail className="h-4 w-4 mr-2" />
                Download Balasan.pdf
              </Button>
            )}
          </div>
        );
      
      case 'ditolak':
        return (
          <div className="flex gap-2">
            <Button 
              onClick={handleDownloadSanggahan}
              variant="outline"
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Sanggahan.pdf
            </Button>
            {sanggahan.suratBalasan && (
              <Button 
                onClick={() => onLihatSuratBalasan(sanggahan)}
                variant="outline"
                className="flex-1"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Surat Balasan
              </Button>
            )}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${getCardBorderClass(sanggahan.status)}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              📦 {sanggahan.namaPaket}
            </h3>
            {getStatusBadge(sanggahan.status)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Info Dasar */}
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">📅 Tanggal Kirim:</span>
            <span className="ml-1">{formatDate(sanggahan.tanggalKirim)}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <FileText className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">📎 Surat:</span>
            <span className="ml-1 text-blue-600 font-medium">{sanggahan.dokumenSanggahan}</span>
          </div>

          {sanggahan.tanggalTanggapan && (
            <div className="flex items-center text-sm text-gray-600">
              <Mail className="h-4 w-4 mr-2 text-gray-400" />
              <span className="font-medium">📨 Tanggal Balasan:</span>
              <span className="ml-1">{formatDate(sanggahan.tanggalTanggapan)}</span>
            </div>
          )}
        </div>

        {/* Status Info */}
        {renderStatusInfo()}

        {/* Action Buttons */}
        <div className="pt-2">
          {renderActionButtons()}
        </div>
      </CardContent>
    </Card>
  );
};

export default VendorSangganhanCard;
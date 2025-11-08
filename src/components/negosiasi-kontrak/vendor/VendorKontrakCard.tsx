import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  DollarSign, 
  Calendar, 
  FileText,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  Upload,
  Eye,
  AlertTriangle
} from 'lucide-react';
import { VendorKontrakData } from '@/types/negosiasi-kontrak';

interface VendorKontrakCardProps {
  kontrak: VendorKontrakData;
  onPersetujuanKontrak: (kontrak: VendorKontrakData) => void;
  onLihatDokumen: (kontrak: VendorKontrakData) => void;
  onUploadRevisi: (kontrak: VendorKontrakData) => void;
}

const VendorKontrakCard: React.FC<VendorKontrakCardProps> = ({
  kontrak,
  onPersetujuanKontrak,
  onLihatDokumen,
  onUploadRevisi
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu-persetujuan':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Persetujuan Kontrak
          </Badge>
        );
      case 'disetujui-vendor':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Kontrak Disetujui dan Ditandatangani
          </Badge>
        );
      case 'ditolak-vendor':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Kontrak Ditolak Vendor
          </Badge>
        );
      case 'kontrak-aktif':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
            <FileText className="h-3 w-3 mr-1" />
            Kontrak Aktif
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'menunggu-persetujuan':
        return 'border-l-4 border-l-orange-500';
      case 'disetujui-vendor':
        return 'border-l-4 border-l-green-500';
      case 'ditolak-vendor':
        return 'border-l-4 border-l-red-500';
      case 'kontrak-aktif':
        return 'border-l-4 border-l-blue-500';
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

  const handleDownloadDraft = () => {
    console.log('Download draft:', kontrak.dokumenDraft);
    // Implement download logic
  };

  const handleDownloadFinal = () => {
    console.log('Download final:', kontrak.dokumenFinal);
    // Implement download logic
  };

  const renderStatusInfo = () => {
    switch (kontrak.status) {
      case 'menunggu-persetujuan':
        return (
          <div className="p-3 bg-orange-50 rounded-lg">
            <div className="flex items-start">
              <AlertTriangle className="h-4 w-4 mr-2 text-orange-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-orange-700 mb-1">📋 Catatan Admin:</p>
                <p className="text-sm text-orange-600 mb-3">{kontrak.catatanAdmin}</p>
                <p className="text-sm font-medium text-orange-700">Apakah Anda menyetujui draft kontrak ini?</p>
              </div>
            </div>
          </div>
        );
      
      case 'disetujui-vendor':
        return (
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="flex items-start">
              <CheckCircle className="h-4 w-4 mr-2 text-green-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-700 mb-1">Status:</p>
                <p className="text-sm text-green-600">Kontrak telah disetujui dan menunggu pengesahan Admin.</p>
              </div>
            </div>
          </div>
        );
      
      case 'ditolak-vendor':
        return (
          <div className="p-3 bg-red-50 rounded-lg">
            <div className="flex items-start">
              <XCircle className="h-4 w-4 mr-2 text-red-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-700 mb-1">📋 Catatan Vendor:</p>
                <p className="text-sm text-red-600">{kontrak.catatanVendor}</p>
              </div>
            </div>
          </div>
        );
      
      case 'kontrak-aktif':
        return (
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-start">
              <FileText className="h-4 w-4 mr-2 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-700 mb-1">Kontrak Aktif:</p>
                <p className="text-sm text-blue-600">Kontrak sudah efektif dan dapat dilaksanakan.</p>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  const renderActionButtons = () => {
    switch (kontrak.status) {
      case 'menunggu-persetujuan':
        return (
          <div className="flex flex-col gap-3">
            <Button 
              onClick={handleDownloadDraft}
              variant="outline"
              className="w-full"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Draft Kontrak.pdf
            </Button>
            <div className="flex gap-2">
              <Button 
                onClick={() => onPersetujuanKontrak(kontrak)}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Setuju dan Tandatangani
              </Button>
              <Button 
                onClick={() => onPersetujuanKontrak(kontrak)}
                variant="destructive"
                className="flex-1"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Tolak dan Kirim Revisi
              </Button>
            </div>
          </div>
        );
      
      case 'disetujui-vendor':
        return (
          <Button 
            onClick={() => onLihatDokumen(kontrak)}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Kontrak.pdf
          </Button>
        );
      
      case 'ditolak-vendor':
        return (
          <div className="flex gap-2">
            <Button 
              onClick={handleDownloadDraft}
              variant="outline"
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Draft
            </Button>
            <Button 
              onClick={() => onUploadRevisi(kontrak)}
              className="flex-1 bg-red-600 hover:bg-red-700"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Draft Revisi Kontrak
            </Button>
          </div>
        );
      
      case 'kontrak-aktif':
        return (
          <Button 
            onClick={() => onLihatDokumen(kontrak)}
            variant="outline"
            className="w-full"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Kontrak Final
          </Button>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${getCardBorderClass(kontrak.status)}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              📦 {kontrak.namaPaket}
            </h3>
            {getStatusBadge(kontrak.status)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Info Dasar */}
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">
              💰 {kontrak.status === 'menunggu-persetujuan' || kontrak.status === 'ditolak-vendor' 
                ? 'Nilai Penawaran:' : 'Nilai Kontrak:'}
            </span>
            <span className="ml-1 font-semibold text-gray-900">
              {kontrak.nilaiKontrak || kontrak.nilaiPenawaran}
            </span>
          </div>
          
          {kontrak.tanggalEfektif && (
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-2 text-gray-400" />
              <span className="font-medium">📅 Tanggal Efektif:</span>
              <span className="ml-1">{formatDate(kontrak.tanggalEfektif)}</span>
            </div>
          )}
          
          <div className="flex items-center text-sm text-gray-600">
            <FileText className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">📎 Dokumen:</span>
            <span className="ml-1 text-blue-600 font-medium">
              {kontrak.status === 'kontrak-aktif' && kontrak.dokumenFinal 
                ? kontrak.dokumenFinal 
                : kontrak.dokumenDraft || '-'}
            </span>
          </div>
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

export default VendorKontrakCard;
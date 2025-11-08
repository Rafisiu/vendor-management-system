import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  DollarSign, 
  Calendar, 
  CheckCircle,
  XCircle,
  Clock,
  Upload,
  Eye,
  FileText,
  AlertCircle
} from 'lucide-react';
import { VendorQuotationData } from '@/types/quotation';

interface VendorQuotationCardProps {
  quotation: VendorQuotationData;
  onUploadQuotation: (quotation: VendorQuotationData) => void;
  onLihatDokumen: (quotation: VendorQuotationData) => void;
}

const VendorQuotationCard: React.FC<VendorQuotationCardProps> = ({
  quotation,
  onUploadQuotation,
  onLihatDokumen
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu-review':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Review Admin
          </Badge>
        );
      case 'diterima':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Quotation Diterima
          </Badge>
        );
      case 'ditolak':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Quotation Ditolak
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'menunggu-review':
        return 'border-l-4 border-l-yellow-500';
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

  const renderActionButtons = () => {
    switch (quotation.status) {
      case 'menunggu-review':
        return (
          <Button 
            variant="outline"
            onClick={() => onLihatDokumen(quotation)}
            className="w-full"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Dokumen Quotation
          </Button>
        );
      
      case 'diterima':
        return (
          <Button 
            variant="outline"
            onClick={() => onLihatDokumen(quotation)}
            className="w-full"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Dokumen
          </Button>
        );
      
      case 'ditolak':
        return (
          <Button 
            onClick={() => onUploadQuotation(quotation)}
            className="w-full"
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Ulang Quotation
          </Button>
        );
      
      default:
        return null;
    }
  };

  const renderStatusInfo = () => {
    switch (quotation.status) {
      case 'diterima':
        return (
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="flex items-start">
              <CheckCircle className="h-4 w-4 mr-2 text-green-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-700 mb-1">Selanjutnya:</p>
                <p className="text-sm text-green-600">📩 Anda akan menerima undangan Aanwijzing.</p>
              </div>
            </div>
          </div>
        );
      
      case 'ditolak':
        return (
          <div className="p-3 bg-red-50 rounded-lg">
            <div className="flex items-start">
              <AlertCircle className="h-4 w-4 mr-2 text-red-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-700 mb-1">Diperlukan Tindakan:</p>
                <p className="text-sm text-red-600">Silakan perbaiki dokumen dan upload ulang.</p>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${getCardBorderClass(quotation.status)}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              {quotation.namaPaket}
            </h3>
            {getStatusBadge(quotation.status)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Info Dasar */}
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">Penawaran:</span>
            <span className="ml-1 font-semibold text-gray-900">{quotation.hargaPenawaran}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">Upload:</span>
            <span className="ml-1">{formatDate(quotation.submitDate)}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <FileText className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">Dokumen:</span>
            <span className="ml-1">{quotation.dokumenFiles.length} file</span>
          </div>
        </div>

        {/* Catatan Admin */}
        {quotation.catatanAdmin && (
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-start">
              <FileText className="h-4 w-4 mr-2 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-700 mb-1">Catatan Admin:</p>
                <p className="text-sm text-blue-600">{quotation.catatanAdmin}</p>
              </div>
            </div>
          </div>
        )}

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

export default VendorQuotationCard;
import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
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
  Clock
} from 'lucide-react';
import { VendorQuotationData } from '@/types/quotation';

interface LihatDokumenModalProps {
  isOpen: boolean;
  onClose: () => void;
  quotation: VendorQuotationData | null;
}

const LihatDokumenModal: React.FC<LihatDokumenModalProps> = ({
  isOpen,
  onClose,
  quotation
}) => {
  if (!quotation) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu-review':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Review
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDownloadDokumen = (dokumen: string) => {
    console.log('Download dokumen:', dokumen);
    // Implement download logic
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Detail Dokumen Quotation
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Paket:</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-3">{quotation.namaPaket}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-blue-600" />
                <div>
                  <span className="text-gray-600">HPS:</span>
                  <p className="font-medium text-gray-900">{quotation.hps}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-green-600" />
                <div>
                  <span className="text-gray-600">Penawaran Anda:</span>
                  <p className="font-medium text-gray-900">{quotation.hargaPenawaran}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Status & Upload Info */}
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Status Quotation:</h4>
              {getStatusBadge(quotation.status)}
            </div>
            <div className="text-right text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Upload: {formatDate(quotation.submitDate)}</span>
              </div>
              {quotation.reviewDate && (
                <div className="flex items-center gap-2 mt-1">
                  <Clock className="h-4 w-4" />
                  <span>Review: {formatDate(quotation.reviewDate)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Catatan Admin */}
          {quotation.catatanAdmin && (
            <div className={`p-4 rounded-lg ${
              quotation.status === 'diterima' 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}>
              <h4 className={`font-medium mb-2 ${
                quotation.status === 'diterima' ? 'text-green-900' : 'text-red-900'
              }`}>
                Catatan Admin:
              </h4>
              <p className={`text-sm ${
                quotation.status === 'diterima' ? 'text-green-700' : 'text-red-700'
              }`}>
                {quotation.catatanAdmin}
              </p>
            </div>
          )}

          {/* Daftar Dokumen */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Dokumen yang Diupload:
            </h4>
            <div className="space-y-3">
              {quotation.dokumenFiles.map((dokumen, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="font-medium text-gray-900">{dokumen.nama}</p>
                      <p className="text-sm text-gray-500">{dokumen.file}</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownloadDokumen(dokumen.file)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Info Status */}
          {quotation.status === 'diterima' && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <h4 className="font-medium text-green-900">Quotation Diterima</h4>
              </div>
              <p className="text-sm text-green-700">
                Selamat! Quotation Anda telah diterima. Silakan tunggu undangan untuk tahap selanjutnya (Aanwijzing).
              </p>
            </div>
          )}

          {quotation.status === 'menunggu-review' && (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-yellow-600" />
                <h4 className="font-medium text-yellow-900">Sedang Dalam Review</h4>
              </div>
              <p className="text-sm text-yellow-700">
                Dokumen quotation Anda sedang direview oleh Admin Procurement. Silakan tunggu hasil reviewnya.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end pt-4 border-t">
            <Button onClick={onClose}>
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LihatDokumenModal;
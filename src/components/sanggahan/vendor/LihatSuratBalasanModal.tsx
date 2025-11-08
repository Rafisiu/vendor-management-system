import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { 
  Download,
  Mail,
  Package,
  Calendar,
  FileText,
  User,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { VendorSangganhanData } from '@/types/sanggahan';

interface LihatSuratBalasanModalProps {
  isOpen: boolean;
  onClose: () => void;
  sanggahan: VendorSangganhanData | null;
}

const LihatSuratBalasanModal: React.FC<LihatSuratBalasanModalProps> = ({
  isOpen,
  onClose,
  sanggahan
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleDownloadSuratBalasan = () => {
    console.log('Download surat balasan:', sanggahan?.suratBalasan);
    // Implement download logic
  };

  const handleDownloadSanggahan = () => {
    console.log('Download sanggahan:', sanggahan?.dokumenSanggahan);
    // Implement download logic
  };

  if (!sanggahan) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Detail Surat Balasan
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="font-medium">Paket:</span>
                <span className="text-gray-900">{sanggahan.namaPaket}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="font-medium">No. Surat:</span>
                <span className="text-gray-700">{sanggahan.nomorSurat}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="font-medium">Tanggal Kirim:</span>
                <span className="text-gray-700">{formatDate(sanggahan.tanggalKirim)}</span>
              </div>
              
              {sanggahan.tanggalTanggapan && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Tanggal Balasan:</span>
                  <span className="text-gray-700">{formatDate(sanggahan.tanggalTanggapan)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Status Result */}
          <div className={`p-4 rounded-lg border-2 ${
            sanggahan.status === 'diterima' 
              ? 'bg-green-50 border-green-200' 
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex items-center gap-3 mb-3">
              {sanggahan.status === 'diterima' ? (
                <CheckCircle className="h-6 w-6 text-green-600" />
              ) : (
                <XCircle className="h-6 w-6 text-red-600" />
              )}
              <h3 className={`font-semibold text-lg ${
                sanggahan.status === 'diterima' ? 'text-green-800' : 'text-red-800'
              }`}>
                Sanggahan {sanggahan.status === 'diterima' ? 'Diterima' : 'Ditolak'}
              </h3>
            </div>
          </div>

          {/* Original Sanggahan */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              📜 Isi Sanggahan Anda:
            </h4>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900 leading-relaxed">
                {sanggahan.isiSanggahan}
              </p>
              {sanggahan.catatanVendor && (
                <div className="mt-3 pt-3 border-t border-blue-200">
                  <p className="text-xs text-blue-700 font-medium mb-1">Catatan Tambahan:</p>
                  <p className="text-sm text-blue-800">{sanggahan.catatanVendor}</p>
                </div>
              )}
            </div>
          </div>

          {/* Admin Response */}
          {sanggahan.tanggapanAdmin && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <User className="h-4 w-4" />
                📨 Tanggapan Admin Procurement:
              </h4>
              <div className={`p-4 rounded-lg border ${
                sanggahan.status === 'diterima' 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-red-50 border-red-200'
              }`}>
                <p className={`text-sm leading-relaxed ${
                  sanggahan.status === 'diterima' ? 'text-green-900' : 'text-red-900'
                }`}>
                  {sanggahan.tanggapanAdmin}
                </p>
              </div>
            </div>
          )}

          {/* Next Steps for Accepted */}
          {sanggahan.status === 'diterima' && sanggahan.nextStep && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Selanjutnya:
              </h4>
              <p className="text-sm text-blue-700">{sanggahan.nextStep}</p>
            </div>
          )}

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            <Button 
              onClick={handleDownloadSanggahan}
              variant="outline"
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Sanggahan Asli
            </Button>
            
            {sanggahan.suratBalasan && (
              <Button 
                onClick={handleDownloadSuratBalasan}
                className={`flex-1 ${
                  sanggahan.status === 'diterima' 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                <Download className="h-4 w-4 mr-2" />
                Download Surat Balasan Resmi
              </Button>
            )}
            
            <Button variant="outline" onClick={onClose}>
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LihatSuratBalasanModal;
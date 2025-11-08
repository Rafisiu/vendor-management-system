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
  FileText,
  CheckCircle,
  Package,
  DollarSign,
  Calendar,
  User
} from 'lucide-react';
import { VendorKontrakData } from '@/types/negosiasi-kontrak';

interface LihatDokumenKontrakModalProps {
  isOpen: boolean;
  onClose: () => void;
  kontrak: VendorKontrakData | null;
}

const LihatDokumenKontrakModal: React.FC<LihatDokumenKontrakModalProps> = ({
  isOpen,
  onClose,
  kontrak
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleDownloadKontrak = () => {
    const dokumen = kontrak?.dokumenFinal || kontrak?.dokumenDraft;
    console.log('Download kontrak:', dokumen);
    // Implement download logic
  };

  if (!kontrak) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {kontrak.status === 'kontrak-aktif' ? 'Dokumen Kontrak Final' : 'Dokumen Kontrak'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status Kontrak */}
          <div className={`p-4 border-2 rounded-lg ${
            kontrak.status === 'disetujui-vendor' 
              ? 'bg-green-50 border-green-200' 
              : 'bg-blue-50 border-blue-200'
          }`}>
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className={`h-6 w-6 ${
                kontrak.status === 'disetujui-vendor' ? 'text-green-600' : 'text-blue-600'
              }`} />
              <h3 className={`font-semibold text-lg ${
                kontrak.status === 'disetujui-vendor' ? 'text-green-800' : 'text-blue-800'
              }`}>
                {kontrak.status === 'disetujui-vendor' 
                  ? '🟢 Status: Kontrak Disetujui dan Ditandatangani'
                  : '🟢 Status: Kontrak Aktif'
                }
              </h3>
            </div>
            <div className={`text-sm space-y-1 ${
              kontrak.status === 'disetujui-vendor' ? 'text-green-700' : 'text-blue-700'
            }`}>
              {kontrak.tanggalEfektif && (
                <p>📅 Efektif: {formatDate(kontrak.tanggalEfektif)}</p>
              )}
              <p>💰 Nilai Kontrak: {kontrak.nilaiKontrak || kontrak.nilaiPenawaran}</p>
              <p>📎 Dokumen: {kontrak.dokumenFinal || kontrak.dokumenDraft}</p>
              {kontrak.tanggalPersetujuan && (
                <p>📋 Disetujui: {formatDate(kontrak.tanggalPersetujuan)}</p>
              )}
            </div>
          </div>

          {/* Info Paket */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
              <Package className="h-4 w-4" />
              📋 Informasi Kontrak
            </h4>
            <div className="grid grid-cols-1 gap-3 text-sm">
              <div>
                <span className="font-medium text-gray-700">📦 Nama Paket:</span>
                <p className="text-gray-900 mt-1">{kontrak.namaPaket}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">💰 Nilai Penawaran Awal:</span>
                  <span className="text-gray-700">{kontrak.nilaiPenawaran}</span>
                </div>
                
                {kontrak.nilaiKontrak && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">💰 Nilai Kontrak Final:</span>
                    <span className="text-green-600 font-semibold">{kontrak.nilaiKontrak}</span>
                  </div>
                )}
                
                {kontrak.tanggalEfektif && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">📅 Tanggal Efektif:</span>
                    <span className="text-gray-700">{formatDate(kontrak.tanggalEfektif)}</span>
                  </div>
                )}
                
                {kontrak.tanggalPersetujuan && (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">✅ Tanggal Persetujuan:</span>
                    <span className="text-gray-700">{formatDate(kontrak.tanggalPersetujuan)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Status Messages */}
          {kontrak.status === 'disetujui-vendor' && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-800 mb-1">Selanjutnya:</h4>
                  <p className="text-sm text-blue-700">
                    Kontrak sedang menunggu pengesahan akhir dari Admin Procurement. 
                    Anda akan menerima dokumen kontrak final setelah proses selesai.
                  </p>
                </div>
              </div>
            </div>
          )}

          {kontrak.status === 'kontrak-aktif' && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-green-800 mb-1">Kontrak Siap Dilaksanakan:</h4>
                  <p className="text-sm text-green-700">
                    Kontrak sudah efektif dan dapat dilaksanakan sesuai dengan ketentuan yang tercantum. 
                    Silakan simpan dokumen ini sebagai referensi pelaksanaan pekerjaan.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Download Button */}
          <div className="flex gap-3 pt-4 border-t">
            <Button 
              onClick={handleDownloadKontrak}
              className={`flex-1 ${
                kontrak.status === 'disetujui-vendor' 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              <Download className="h-4 w-4 mr-2" />
              {kontrak.status === 'kontrak-aktif' 
                ? 'Download Kontrak Final.pdf' 
                : 'Download Kontrak.pdf'
              }
            </Button>
            
            <Button variant="outline" onClick={onClose}>
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LihatDokumenKontrakModal;
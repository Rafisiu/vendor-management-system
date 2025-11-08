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
  Archive,
  Send,
  FileText,
  CheckCircle,
  Package,
  DollarSign,
  Calendar
} from 'lucide-react';
import { PengadaanKontrak } from '@/types/negosiasi-kontrak';

interface LihatKontrakModalProps {
  isOpen: boolean;
  onClose: () => void;
  kontrak: PengadaanKontrak | null;
}

const LihatKontrakModal: React.FC<LihatKontrakModalProps> = ({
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
    console.log('Download kontrak final:', kontrak?.negosiasi?.draftKontrak);
    // Implement download logic
  };

  const handleArsipkanKontrak = () => {
    console.log('Arsipkan kontrak:', kontrak?.id);
    // Implement archive logic
  };

  const handleLanjutPembayaran = () => {
    console.log('Lanjut ke pembayaran:', kontrak?.id);
    // Navigate to payment module
  };

  if (!kontrak) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Dokumen Kontrak Final
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status Kontrak */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h3 className="font-semibold text-lg text-green-800">
                🟢 Status: Kontrak Disetujui Vendor
              </h3>
            </div>
            <div className="text-sm text-green-700 space-y-1">
              <p>📅 Efektif: {kontrak.negosiasi?.tanggalKontrakEfektif ? formatDate(kontrak.negosiasi.tanggalKontrakEfektif) : '-'}</p>
              <p>💰 Nilai Kontrak: {kontrak.negosiasi?.nilaiKontrakDisepakati}</p>
              <p>📎 Dokumen Kontrak Final: {kontrak.negosiasi?.draftKontrak}</p>
            </div>
          </div>

          {/* Info Paket */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-3">📋 Informasi Paket</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="font-medium">📦 Paket:</span>
              </div>
              <p className="text-gray-900 md:col-start-1 md:col-span-2 ml-6">{kontrak.namaPaket}</p>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-500" />
                <span className="font-medium">💰 Nilai Final:</span>
                <span className="text-green-600 font-semibold">{kontrak.negosiasi?.nilaiKontrakDisepakati}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="font-medium">📅 Mulai Efektif:</span>
                <span className="text-gray-700">
                  {kontrak.negosiasi?.tanggalKontrakEfektif ? formatDate(kontrak.negosiasi.tanggalKontrakEfektif) : '-'}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            <Button 
              onClick={handleDownloadKontrak}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Kontrak.pdf
            </Button>
            
            <Button 
              onClick={handleArsipkanKontrak}
              variant="outline"
              className="flex-1"
            >
              <Archive className="h-4 w-4 mr-2" />
              Arsipkan Kontrak
            </Button>
            
            <Button 
              onClick={handleLanjutPembayaran}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              <Send className="h-4 w-4 mr-2" />
              Lanjut ke Pembayaran
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LihatKontrakModal;
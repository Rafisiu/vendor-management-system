import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { 
  AlertTriangle,
  Package,
  Calendar,
  FileText
} from 'lucide-react';
import { VendorSangganhanData } from '@/types/sanggahan';

interface BatalkanSangganhanModalProps {
  isOpen: boolean;
  onClose: () => void;
  sanggahan: VendorSangganhanData | null;
  onKonfirmasi: () => Promise<void>;
}

const BatalkanSangganhanModal: React.FC<BatalkanSangganhanModalProps> = ({
  isOpen,
  onClose,
  sanggahan,
  onKonfirmasi
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleKonfirmasi = async () => {
    setIsSubmitting(true);
    try {
      await onKonfirmasi();
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  if (!sanggahan) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Batalkan Sanggahan
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Detail Sanggahan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="font-medium">Paket:</span>
              </div>
              <p className="text-gray-900 ml-6">{sanggahan.namaPaket}</p>
              
              <div className="flex items-center gap-2 mt-3">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="font-medium">Tanggal Kirim:</span>
                <span className="text-gray-700">{formatDate(sanggahan.tanggalKirim)}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="font-medium">Nomor Surat:</span>
                <span className="text-gray-700">{sanggahan.nomorSurat}</span>
              </div>
            </div>
          </div>

          {/* Warning Message */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800 mb-2">Peringatan</h4>
                <p className="text-sm text-red-700">
                  Setelah dibatalkan, sanggahan ini tidak dapat dikembalikan. 
                  Anda masih dapat mengajukan sanggahan baru jika diperlukan.
                </p>
              </div>
            </div>
          </div>

          {/* Confirmation Question */}
          <div className="text-center py-2">
            <p className="text-gray-700 font-medium">
              Apakah Anda yakin ingin membatalkan sanggahan ini?
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="flex-1"
              disabled={isSubmitting}
            >
              Tidak, Batal
            </Button>
            <Button 
              variant="destructive"
              onClick={handleKonfirmasi}
              className="flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Membatalkan...' : 'Ya, Batalkan'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BatalkanSangganhanModal;
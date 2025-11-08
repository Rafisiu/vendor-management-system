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
  Receipt,
  CheckCircle,
  Calendar,
  DollarSign
} from 'lucide-react';
import { PermintaanPembayaranData } from '@/types/permintaan-pembayaran';

interface BuktiPembayaranModalProps {
  isOpen: boolean;
  onClose: () => void;
  pembayaran: PermintaanPembayaranData | null;
}

const BuktiPembayaranModal: React.FC<BuktiPembayaranModalProps> = ({
  isOpen,
  onClose,
  pembayaran
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleDownloadBukti = () => {
    console.log('Download bukti pembayaran:', pembayaran?.buktiPembayaran);
    // Implement download logic
  };

  if (!pembayaran) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Bukti Pembayaran - {pembayaran.invoiceNumber}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Payment Status */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h3 className="font-semibold text-lg text-green-800">
                💰 Status: Pembayaran Selesai
              </h3>
            </div>
            <div className="text-sm text-green-700 space-y-1">
              <p>📅 Tanggal Pembayaran: {pembayaran.tanggalPembayaran ? formatDate(pembayaran.tanggalPembayaran) : '-'}</p>
              <p>💰 Jumlah Dibayar: {pembayaran.totals.totalDibayar}</p>
              <p>📄 Bukti Transfer: {pembayaran.buktiPembayaran}</p>
            </div>
          </div>

          {/* Payment Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-3">📋 Informasi Pembayaran</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Invoice:</span>
                <span className="font-medium">{pembayaran.invoiceNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Vendor:</span>
                <span className="font-medium">{pembayaran.namaVendor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Kontrak:</span>
                <span className="font-medium">{pembayaran.noKontrak}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Termin:</span>
                <span className="font-medium">{pembayaran.termin} ({pembayaran.progress}%)</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button 
              onClick={handleDownloadBukti}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Bukti Transfer
            </Button>
            
            <Button variant="outline" onClick={onClose} className="flex-1">
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BuktiPembayaranModal;
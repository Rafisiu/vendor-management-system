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
  DollarSign,
  FileText,
  Package
} from 'lucide-react';
import { VendorPembayaranData } from '@/types/permintaan-pembayaran';

interface BuktiBayarVendorModalProps {
  isOpen: boolean;
  onClose: () => void;
  pembayaran: VendorPembayaranData | null;
}

const BuktiBayarVendorModal: React.FC<BuktiBayarVendorModalProps> = ({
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

  const handleDownloadInvoice = () => {
    console.log('Download invoice:', pembayaran?.invoiceNumber);
    // Implement download logic
  };

  if (!pembayaran || pembayaran.status !== 'paid') return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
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
                💰 Pembayaran Berhasil
              </h3>
            </div>
            <div className="text-sm text-green-700 space-y-1">
              <p>✅ Pembayaran telah berhasil ditransfer ke rekening Anda</p>
              <p>📅 Tanggal Transfer: {pembayaran.tanggalPembayaran ? formatDate(pembayaran.tanggalPembayaran) : '-'}</p>
              <p>💰 Jumlah: {pembayaran.nilaiTotal}</p>
              <p>📋 Status: Selesai</p>
            </div>
          </div>

          {/* Payment Details */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-3">📋 Detail Pembayaran</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Invoice:</span>
                <span className="font-medium">{pembayaran.invoiceNumber}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Kontrak:</span>
                <span className="font-medium">{pembayaran.noKontrak}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Tanggal Invoice:</span>
                <span className="font-medium">{formatDate(pembayaran.tanggalDibuat)}</span>
              </div>
              
              {pembayaran.termin && (
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Termin:</span>
                  <span className="font-medium">{pembayaran.termin} ({pembayaran.progress}%)</span>
                </div>
              )}
              
              <div className="flex items-center gap-2 md:col-span-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Paket:</span>
                <span className="font-medium">{pembayaran.namaPaket}</span>
              </div>
            </div>
          </div>

          {/* Transfer Information */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-3">🏦 Informasi Transfer</h4>
            <div className="text-sm text-blue-700 space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="font-medium">Jumlah Transfer:</span>
                  <p className="text-lg font-bold text-blue-900">{pembayaran.nilaiTotal}</p>
                </div>
                <div>
                  <span className="font-medium">Tanggal Transfer:</span>
                  <p className="font-medium">{pembayaran.tanggalPembayaran ? formatDate(pembayaran.tanggalPembayaran) : '-'}</p>
                </div>
                <div>
                  <span className="font-medium">Dokumen Bukti:</span>
                  <p className="font-medium text-blue-600">{pembayaran.buktiPembayaran}</p>
                </div>
                <div>
                  <span className="font-medium">Payment Term:</span>
                  <p className="font-medium">{pembayaran.paymentTerm || 'Net 30'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h4 className="font-medium text-yellow-800 mb-2">📝 Langkah Selanjutnya:</h4>
            <div className="text-sm text-yellow-700 space-y-1">
              <p>• Periksa rekening bank Anda untuk konfirmasi penerimaan</p>
              <p>• Simpan bukti transfer ini untuk arsip keuangan</p>
              <p>• Lanjutkan pelaksanaan pekerjaan sesuai kontrak (jika belum selesai)</p>
              <p>• Hubungi bagian keuangan jika ada pertanyaan</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button 
              onClick={handleDownloadInvoice}
              variant="outline"
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Invoice
            </Button>
            
            <Button 
              onClick={handleDownloadBukti}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Bukti Transfer
            </Button>
          </div>

          <div className="flex justify-center pt-2">
            <Button variant="outline" onClick={onClose} className="w-32">
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BuktiBayarVendorModal;
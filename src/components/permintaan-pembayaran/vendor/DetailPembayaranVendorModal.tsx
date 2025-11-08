import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { 
  Receipt,
  Calendar,
  FileText,
  DollarSign,
  Download,
  CheckCircle,
  Clock,
  Package,
  User,
  AlertTriangle,
  FileCheck
} from 'lucide-react';
import { VendorPembayaranData } from '@/types/permintaan-pembayaran';

interface DetailPembayaranVendorModalProps {
  isOpen: boolean;
  onClose: () => void;
  pembayaran: VendorPembayaranData | null;
}

const DetailPembayaranVendorModal: React.FC<DetailPembayaranVendorModalProps> = ({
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

  const handleDownload = (file: string) => {
    console.log('Download file:', file);
    // Implement download logic
  };

  const renderStatusInfo = () => {
    if (!pembayaran) return null;

    switch (pembayaran.status) {
      case 'menunggu-verifikasi-admin':
        return (
          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-orange-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-orange-800 mb-2">⏳ Menunggu Verifikasi Admin</h4>
                <div className="text-sm text-orange-700 space-y-1">
                  <p>• Invoice Anda sedang dalam proses verifikasi oleh Admin Procurement</p>
                  <p>• Pastikan semua dokumen pendukung sudah lengkap dan sesuai</p>
                  <p>• Proses verifikasi biasanya memakan waktu 3-5 hari kerja</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'approved-lanjut-keuangan':
        return (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <FileCheck className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-800 mb-2">✅ Approved (Lanjut ke Keuangan)</h4>
                <div className="text-sm text-blue-700 space-y-1">
                  <p><strong>Tanggal Approval:</strong> {pembayaran.tanggalApproval ? formatDate(pembayaran.tanggalApproval) : '-'}</p>
                  <p><strong>Approved By:</strong> {pembayaran.approvalBy}</p>
                  <p>• Invoice telah disetujui dan diteruskan ke bagian Keuangan</p>
                  <p>• Pembayaran akan diproses sesuai payment term kontrak</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'paid':
        return (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-800 mb-2">💰 Pembayaran Selesai</h4>
                <div className="text-sm text-green-700 space-y-1">
                  <p><strong>Tanggal Pembayaran:</strong> {pembayaran.tanggalPembayaran ? formatDate(pembayaran.tanggalPembayaran) : '-'}</p>
                  <p><strong>Nilai Dibayar:</strong> {pembayaran.nilaiTotal}</p>
                  <p><strong>Bukti Transfer:</strong> {pembayaran.buktiPembayaran}</p>
                  <p>• Pembayaran telah berhasil ditransfer ke rekening Anda</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'ditolak-keuangan':
        return (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800 mb-2">❌ Ditolak Keuangan</h4>
                <div className="text-sm text-red-700 space-y-1">
                  <p><strong>Tanggal Penolakan:</strong> {pembayaran.tanggalPenolakan ? formatDate(pembayaran.tanggalPenolakan) : '-'}</p>
                  <p><strong>Alasan Penolakan:</strong></p>
                  <p className="bg-red-100 p-2 rounded">{pembayaran.alasanPenolakan}</p>
                  <p>• Silakan perbaiki dokumen sesuai catatan dan ajukan ulang</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!pembayaran) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Detail Pembayaran - {pembayaran.invoiceNumber}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-3">📋 Informasi Invoice</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Invoice #:</span>
                <span className="font-medium">{pembayaran.invoiceNumber}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Tanggal Dibuat:</span>
                <span className="font-medium">{formatDate(pembayaran.tanggalDibuat)}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">No. Kontrak:</span>
                <span className="font-medium text-blue-600">{pembayaran.noKontrak}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Nilai Total:</span>
                <span className="font-bold text-lg">{pembayaran.nilaiTotal}</span>
              </div>
              
              <div className="flex items-center gap-2 md:col-span-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Paket:</span>
                <span className="font-medium">{pembayaran.namaPaket}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Termin Pembayaran:</span>
                <span className="font-medium">{pembayaran.termin} (Progress {pembayaran.progress}%)</span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Payment Term:</span>
                <span className="font-medium">{pembayaran.paymentTerm}</span>
              </div>
            </div>
          </div>

          {/* Status Information */}
          {renderStatusInfo()}

          {/* Dokumen Pendukung */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-3">📎 Dokumen Pendukung</h4>
            <div className="space-y-3">
              {pembayaran.dokumenPendukung.map((dokumen, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">{dokumen.nama}</p>
                      <p className="text-sm text-gray-600">
                        {dokumen.file ? dokumen.file : (
                          <span className="text-red-500">Belum diunggah</span>
                        )}
                      </p>
                    </div>
                  </div>
                  {dokumen.file && (
                    <Button 
                      onClick={() => handleDownload(dokumen.file)}
                      variant="outline" 
                      size="sm"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Timeline/History */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-3">📅 Riwayat Pembayaran</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <span>Invoice dibuat: {formatDate(pembayaran.tanggalDibuat)}</span>
              </div>
              
              {pembayaran.tanggalApproval && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span>Disetujui Admin: {formatDate(pembayaran.tanggalApproval)}</span>
                </div>
              )}
              
              {pembayaran.tanggalPembayaran && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Pembayaran selesai: {formatDate(pembayaran.tanggalPembayaran)}</span>
                </div>
              )}
              
              {pembayaran.tanggalPenolakan && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <span>Ditolak: {formatDate(pembayaran.tanggalPenolakan)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DetailPembayaranVendorModal;
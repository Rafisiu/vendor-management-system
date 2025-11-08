import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Receipt,
  Calendar,
  User,
  FileText,
  DollarSign,
  Download,
  CheckCircle,
  XCircle,
  Package,
  Building,
  AlertTriangle
} from 'lucide-react';
import { PermintaanPembayaranData, ApprovalPembayaranData } from '@/types/permintaan-pembayaran';

interface DetailPermintaanModalProps {
  isOpen: boolean;
  onClose: () => void;
  pembayaran: PermintaanPembayaranData | null;
  onApproval: (data: ApprovalPembayaranData) => Promise<void>;
}

const DetailPermintaanModal: React.FC<DetailPermintaanModalProps> = ({
  isOpen,
  onClose,
  pembayaran,
  onApproval
}) => {
  const [decision, setDecision] = useState<'approve' | 'reject' | ''>('');
  const [alasanPenolakan, setAlasanPenolakan] = useState('');
  const [catatan, setCatatan] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleSubmit = async () => {
    if (!decision) return;
    if (decision === 'reject' && !alasanPenolakan.trim()) return;

    setIsSubmitting(true);
    try {
      const data: ApprovalPembayaranData = {
        approved: decision === 'approve',
        alasanPenolakan: decision === 'reject' ? alasanPenolakan.trim() : undefined,
        catatan: catatan.trim() || undefined
      };
      await onApproval(data);
      
      // Reset form
      setDecision('');
      setAlasanPenolakan('');
      setCatatan('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setDecision('');
    setAlasanPenolakan('');
    setCatatan('');
    onClose();
  };

  if (!pembayaran) return null;

  const renderContent = () => {
    // Show different view for different statuses
    if (pembayaran.status === 'ditolak') {
      return (
        <div className="space-y-6">
          {/* Rejection Info */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start gap-3">
              <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800 mb-2">❌ Detail Penolakan</h4>
                <div className="text-sm text-red-700 space-y-1">
                  <p><strong>Tanggal Penolakan:</strong> {pembayaran.tanggalPenolakan ? formatDate(pembayaran.tanggalPenolakan) : '-'}</p>
                  <p><strong>Alasan:</strong> {pembayaran.alasanPenolakan}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (pembayaran.status === 'approved' || pembayaran.status === 'paid') {
      return (
        <div className="space-y-6">
          {/* Approval Info */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-800 mb-2">✅ Status Approval</h4>
                <div className="text-sm text-green-700 space-y-1">
                  <p><strong>Tanggal Approval:</strong> {pembayaran.tanggalApproval ? formatDate(pembayaran.tanggalApproval) : '-'}</p>
                  <p><strong>Approved By:</strong> {pembayaran.approvalBy}</p>
                  {pembayaran.status === 'paid' && (
                    <>
                      <p><strong>Tanggal Pembayaran:</strong> {pembayaran.tanggalPembayaran ? formatDate(pembayaran.tanggalPembayaran) : '-'}</p>
                      <p><strong>Status:</strong> Sudah dibayar</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default form for menunggu-verifikasi
    return (
      <div className="space-y-6">
        {/* Decision Buttons */}
        <div className="text-center py-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-semibold text-lg text-gray-900 mb-4">
            🤔 Keputusan Verifikasi Invoice
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button
              onClick={() => setDecision('approve')}
              className={`h-16 text-base ${
                decision === 'approve' 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-gray-200 hover:bg-green-100 text-gray-700'
              }`}
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              ✅ Setujui (Approved)
            </Button>
            
            <Button
              onClick={() => setDecision('reject')}
              className={`h-16 text-base ${
                decision === 'reject' 
                  ? 'bg-red-600 hover:bg-red-700' 
                  : 'bg-gray-200 hover:bg-red-100 text-gray-700'
              }`}
            >
              <XCircle className="h-5 w-5 mr-2" />
              ❌ Tolak & Minta Revisi
            </Button>
          </div>
        </div>

        {/* Rejection Reason */}
        {decision === 'reject' && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="alasanPenolakan">📝 Alasan Penolakan *</Label>
              <Textarea
                id="alasanPenolakan"
                value={alasanPenolakan}
                onChange={(e) => setAlasanPenolakan(e.target.value)}
                placeholder="Jelaskan alasan penolakan, contoh:&#10;- Dokumen BAST belum lengkap&#10;- Nilai invoice tidak sesuai dengan kontrak&#10;- Format dokumen tidak sesuai ketentuan..."
                rows={4}
                className="mt-1"
                required
              />
            </div>
            
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-red-800 mb-1">⚠️ Catatan:</h4>
                  <p className="text-sm text-red-700">
                    Invoice yang ditolak akan dikembalikan ke vendor untuk diperbaiki sesuai catatan Anda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Additional Notes */}
        <div>
          <Label htmlFor="catatan">💬 Catatan Tambahan (Opsional)</Label>
          <Textarea
            id="catatan"
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
            placeholder="Catatan atau instruksi tambahan untuk vendor atau tim keuangan..."
            rows={3}
            className="mt-1"
          />
        </div>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Detail Permintaan Pembayaran - {pembayaran.invoiceNumber}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* General Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">📋 General Info</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Invoice #:</span>
                  <span className="font-medium">{pembayaran.invoiceNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tanggal Invoice:</span>
                  <span className="font-medium">{formatDate(pembayaran.tanggalDibuat)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Termin:</span>
                  <span className="font-medium">{pembayaran.termin} (sesuai Progress {pembayaran.progress}%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Term:</span>
                  <span className="font-medium">{pembayaran.paymentTerm}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">🏢 Vendor & Pengirim</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-gray-600">Supplier:</span>
                  <p className="font-medium text-blue-600">{pembayaran.vendorInfo.supplier}</p>
                </div>
                <div>
                  <span className="text-gray-600">Ship From:</span>
                  <p className="font-medium">{pembayaran.vendorInfo.shipFrom}</p>
                </div>
                <div>
                  <span className="text-gray-600">Bill To:</span>
                  <p className="font-medium">{pembayaran.vendorInfo.billTo}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Totals & Taxes */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-3">💰 Totals & Taxes</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-blue-600">Lines Net Total:</span>
                <p className="font-bold text-lg">{pembayaran.totals.linesNetTotal}</p>
              </div>
              <div>
                <span className="text-blue-600">Lines Tax Total (PPN 11%):</span>
                <p className="font-bold text-lg">{pembayaran.totals.linesTaxTotal}</p>
              </div>
              <div>
                <span className="text-blue-600">Total Dibayar:</span>
                <p className="font-bold text-xl text-blue-900">{pembayaran.totals.totalDibayar}</p>
              </div>
            </div>
          </div>

          {/* Dokumen Pendukung */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h4 className="font-medium text-green-800 mb-3">📎 Dokumen Pendukung</h4>
            <div className="space-y-3">
              {pembayaran.dokumenPendukung.map((dokumen, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {dokumen.nama}
                        {dokumen.required && <span className="text-red-500 ml-1">*</span>}
                      </p>
                      <p className="text-sm text-gray-600">
                        {dokumen.file || 'Belum diunggah'}
                        {dokumen.required && !dokumen.file && (
                          <span className="text-red-500 ml-2">⚠️ Wajib Verifikasi</span>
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

          {/* Decision Section */}
          {renderContent()}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button 
              variant="outline" 
              onClick={handleClose}
              className="flex-1"
              disabled={isSubmitting}
            >
              {pembayaran.status === 'menunggu-verifikasi' ? 'Batal' : 'Tutup'}
            </Button>
            
            {pembayaran.status === 'menunggu-verifikasi' && (
              <Button 
                onClick={handleSubmit}
                disabled={
                  isSubmitting || 
                  !decision || 
                  (decision === 'reject' && !alasanPenolakan.trim())
                }
                className={`flex-1 ${
                  decision === 'approve' 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {isSubmitting ? 'Memproses...' : (
                  decision === 'approve' ? 'Setujui Pembayaran' : 'Tolak & Kirim Revisi'
                )}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DetailPermintaanModal;
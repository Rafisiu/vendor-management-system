import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  FileText,
  Package,
  DollarSign,
  Calendar,
  Download,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { VendorKontrakData, PersetujuanKontrakData } from '@/types/negosiasi-kontrak';

interface PersetujuanKontrakModalProps {
  isOpen: boolean;
  onClose: () => void;
  kontrak: VendorKontrakData | null;
  onSimpan: (data: PersetujuanKontrakData) => Promise<void>;
}

const PersetujuanKontrakModal: React.FC<PersetujuanKontrakModalProps> = ({
  isOpen,
  onClose,
  kontrak,
  onSimpan
}) => {
  const [persetujuan, setPersetujuan] = useState<'setuju' | 'tolak'>('setuju');
  const [catatanVendor, setCatatanVendor] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleDownloadDraft = () => {
    console.log('Download draft:', kontrak?.dokumenDraft);
    // Implement download logic
  };

  const handleSimpan = async () => {
    setIsSubmitting(true);
    try {
      const data: PersetujuanKontrakData = {
        persetujuan,
        catatanVendor: catatanVendor.trim() || undefined
      };
      await onSimpan(data);
      
      // Reset form
      setPersetujuan('setuju');
      setCatatanVendor('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setPersetujuan('setuju');
    setCatatanVendor('');
    onClose();
  };

  if (!kontrak) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Persetujuan Draft Kontrak
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="font-medium">📦 Paket:</span>
              </div>
              <p className="text-gray-900 md:col-start-1 md:col-span-2 ml-6">{kontrak.namaPaket}</p>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-500" />
                <span className="font-medium">💰 Nilai Penawaran:</span>
                <span className="text-gray-700">{kontrak.nilaiPenawaran}</span>
              </div>
              
              {kontrak.nilaiKontrak && (
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">💰 Nilai Negosiasi:</span>
                  <span className="text-green-600 font-semibold">{kontrak.nilaiKontrak}</span>
                </div>
              )}
              
              {kontrak.tanggalKirimDraft && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">📅 Dikirim:</span>
                  <span className="text-gray-700">{formatDate(kontrak.tanggalKirimDraft)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Download Draft */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-blue-600" />
                <div>
                  <h4 className="font-medium text-blue-800">📎 Dokumen Draft Kontrak</h4>
                  <p className="text-sm text-blue-600">{kontrak.dokumenDraft}</p>
                </div>
              </div>
              <Button onClick={handleDownloadDraft} variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          {/* Admin Notes */}
          {kontrak.catatanAdmin && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-orange-800 mb-2">📋 Catatan Admin:</h4>
                  <p className="text-sm text-orange-700">{kontrak.catatanAdmin}</p>
                </div>
              </div>
            </div>
          )}

          {/* Decision Form */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Keputusan Anda:</h4>
            
            <RadioGroup value={persetujuan} onValueChange={(value: 'setuju' | 'tolak') => setPersetujuan(value)}>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-green-50">
                  <RadioGroupItem value="setuju" id="setuju" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="setuju" className="flex items-center gap-2 font-medium text-green-700 cursor-pointer">
                      <CheckCircle className="h-4 w-4" />
                      ✅ Setuju dan Tandatangani Kontrak
                    </Label>
                    <p className="text-sm text-green-600 mt-1">
                      Saya menyetujui semua ketentuan dalam draft kontrak dan siap menandatangani.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-red-50">
                  <RadioGroupItem value="tolak" id="tolak" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="tolak" className="flex items-center gap-2 font-medium text-red-700 cursor-pointer">
                      <XCircle className="h-4 w-4" />
                      ❌ Tolak dan Kirim Revisi
                    </Label>
                    <p className="text-sm text-red-600 mt-1">
                      Ada beberapa poin yang perlu direvisi sebelum saya dapat menyetujui kontrak.
                    </p>
                  </div>
                </div>
              </div>
            </RadioGroup>

            {/* Notes Field */}
            <div>
              <Label htmlFor="catatan">
                {persetujuan === 'setuju' ? '📝 Catatan Tambahan (Opsional):' : '📝 Alasan Penolakan & Saran Revisi:'}
              </Label>
              <Textarea
                id="catatan"
                value={catatanVendor}
                onChange={(e) => setCatatanVendor(e.target.value)}
                placeholder={
                  persetujuan === 'setuju' 
                    ? 'Terima kasih atas kerjasama yang baik dalam proses negosiasi...'
                    : 'Mohon revisi pasal 4 terkait jaminan garansi perlu disesuaikan dengan kondisi teknis...'
                }
                rows={4}
                className="mt-1"
                required={persetujuan === 'tolak'}
              />
              {persetujuan === 'tolak' && (
                <p className="text-sm text-red-600 mt-1">
                  * Wajib diisi untuk memberikan feedback yang konstruktif
                </p>
              )}
            </div>
          </div>

          {/* Confirmation */}
          <div className={`p-4 border-2 rounded-lg ${
            persetujuan === 'setuju' 
              ? 'bg-green-50 border-green-200' 
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex items-start gap-3">
              {persetujuan === 'setuju' ? (
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
              )}
              <div>
                <h4 className={`font-medium ${
                  persetujuan === 'setuju' ? 'text-green-800' : 'text-red-800'
                }`}>
                  {persetujuan === 'setuju' 
                    ? 'Konfirmasi Persetujuan' 
                    : 'Konfirmasi Penolakan'}
                </h4>
                <p className={`text-sm mt-1 ${
                  persetujuan === 'setuju' ? 'text-green-700' : 'text-red-700'
                }`}>
                  {persetujuan === 'setuju' 
                    ? 'Dengan menyetujui, Anda berkomitmen untuk melaksanakan kontrak sesuai ketentuan yang tertera.'
                    : 'Draft akan dikembalikan ke Admin Procurement dengan catatan revisi Anda.'}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button 
              variant="outline" 
              onClick={handleClose}
              className="flex-1"
              disabled={isSubmitting}
            >
              Batal
            </Button>
            <Button 
              onClick={handleSimpan}
              disabled={isSubmitting || (persetujuan === 'tolak' && !catatanVendor.trim())}
              className={`flex-1 ${
                persetujuan === 'setuju' 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {isSubmitting ? 'Memproses...' : (
                persetujuan === 'setuju' 
                  ? '✅ Setuju dan Kirim' 
                  : '❌ Tolak dan Kirim Revisi'
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PersetujuanKontrakModal;
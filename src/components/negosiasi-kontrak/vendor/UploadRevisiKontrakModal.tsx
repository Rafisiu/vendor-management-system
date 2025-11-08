import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Upload,
  FileText,
  Package,
  DollarSign,
  AlertTriangle,
  Download
} from 'lucide-react';
import { VendorKontrakData } from '@/types/negosiasi-kontrak';

interface UploadRevisiKontrakModalProps {
  isOpen: boolean;
  onClose: () => void;
  kontrak: VendorKontrakData | null;
  onSimpan: (data: any) => Promise<void>;
}

const UploadRevisiKontrakModal: React.FC<UploadRevisiKontrakModalProps> = ({
  isOpen,
  onClose,
  kontrak,
  onSimpan
}) => {
  const [catatanVendor, setCatatanVendor] = useState('');
  const [dokumenRevisi, setDokumenRevisi] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setDokumenRevisi(file);
  };

  const handleDownloadDraft = () => {
    console.log('Download draft:', kontrak?.dokumenDraft);
    // Implement download logic
  };

  const handleSimpan = async () => {
    if (!catatanVendor.trim()) return;

    setIsSubmitting(true);
    try {
      const data = {
        catatanVendor: catatanVendor.trim(),
        dokumenRevisi
      };
      await onSimpan(data);
      
      // Reset form
      setCatatanVendor('');
      setDokumenRevisi(null);
      
      // Reset file input
      const fileInput = document.getElementById('dokumenRevisi') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setCatatanVendor('');
    setDokumenRevisi(null);
    onClose();
  };

  if (!kontrak) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Draft Revisi Kontrak
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="font-medium">📦 Paket:</span>
                <span className="text-gray-900">{kontrak.namaPaket}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-500" />
                <span className="font-medium">💰 Nilai Penawaran:</span>
                <span className="text-gray-700">{kontrak.nilaiPenawaran}</span>
              </div>
            </div>
          </div>

          {/* Current Draft Download */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-red-600" />
                <div>
                  <h4 className="font-medium text-red-800">📎 Draft Kontrak Saat Ini</h4>
                  <p className="text-sm text-red-600">{kontrak.dokumenDraft}</p>
                </div>
              </div>
              <Button onClick={handleDownloadDraft} variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          {/* Previous Vendor Notes */}
          {kontrak.catatanVendor && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-orange-800 mb-2">📋 Catatan Penolakan Sebelumnya:</h4>
                  <p className="text-sm text-orange-700">{kontrak.catatanVendor}</p>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="catatanRevisi">📝 Catatan Revisi & Perubahan yang Dibutuhkan *</Label>
              <Textarea
                id="catatanRevisi"
                value={catatanVendor}
                onChange={(e) => setCatatanVendor(e.target.value)}
                placeholder="Jelaskan secara detail poin-poin yang perlu direvisi dalam kontrak, misalnya:&#10;- Pasal 4 terkait jaminan garansi perlu disesuaikan dari 2 tahun menjadi 1 tahun&#10;- Klausul pembayaran bertahap perlu ditambahkan dalam Pasal 8&#10;- Revisi jadwal pelaksanaan dalam lampiran..."
                rows={6}
                className="mt-1"
                required
              />
              <p className="text-sm text-gray-600 mt-1">
                Berikan penjelasan yang detail untuk memudahkan Admin dalam melakukan revisi
              </p>
            </div>

            <div>
              <Label htmlFor="dokumenRevisi">📎 Upload Draft Kontrak Revisi (PDF) - Opsional</Label>
              <Input
                id="dokumenRevisi"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="mt-1"
              />
              {dokumenRevisi && (
                <p className="text-sm text-green-600 mt-1">
                  File terpilih: {dokumenRevisi.name}
                </p>
              )}
              <p className="text-sm text-gray-600 mt-1">
                Jika Anda memiliki draft revisi kontrak, silakan upload sebagai referensi
              </p>
            </div>
          </div>

          {/* Warning */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-800 mb-1">⚠️ Penting:</h4>
                <p className="text-sm text-yellow-700">
                  Setelah mengirim revisi, draft akan dikembalikan ke Admin Procurement untuk diperbaiki. 
                  Proses ini mungkin memakan waktu tambahan dalam penyelesaian kontrak.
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
              disabled={isSubmitting || !catatanVendor.trim()}
              className="flex-1 bg-red-600 hover:bg-red-700"
            >
              {isSubmitting ? 'Mengirim...' : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Kirim Revisi Kontrak
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UploadRevisiKontrakModal;
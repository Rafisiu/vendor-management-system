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
  RefreshCw,
  AlertTriangle,
  FileText,
  Upload,
  Receipt,
  Package,
  Calendar,
  DollarSign
} from 'lucide-react';
import { VendorPembayaranData, AjukanUlangData, DokumenPendukung } from '@/types/permintaan-pembayaran';

interface AjukanUlangModalProps {
  isOpen: boolean;
  onClose: () => void;
  pembayaran: VendorPembayaranData | null;
  onSimpan: (data: AjukanUlangData) => Promise<void>;
}

const AjukanUlangModal: React.FC<AjukanUlangModalProps> = ({
  isOpen,
  onClose,
  pembayaran,
  onSimpan
}) => {
  const [catatanRevisi, setCatatanRevisi] = useState('');
  const [dokumenFiles, setDokumenFiles] = useState<{[key: string]: File | null}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleFileChange = (dokumenTipe: string, file: File | null) => {
    setDokumenFiles(prev => ({
      ...prev,
      [dokumenTipe]: file
    }));
  };

  const handleSimpan = async () => {
    if (!catatanRevisi.trim()) return;

    setIsSubmitting(true);
    try {
      // Update dokumen with new files
      const updatedDokumen: DokumenPendukung[] = pembayaran?.dokumenPendukung.map(dok => ({
        ...dok,
        file: dokumenFiles[dok.tipe]?.name || dok.file
      })) || [];

      const data: AjukanUlangData = {
        catatanRevisi: catatanRevisi.trim(),
        dokumenPendukung: updatedDokumen
      };

      await onSimpan(data);
      
      // Reset form
      setCatatanRevisi('');
      setDokumenFiles({});
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setCatatanRevisi('');
    setDokumenFiles({});
    onClose();
  };

  if (!pembayaran || pembayaran.status !== 'ditolak-keuangan') return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Ajukan Ulang / Koreksi Pembayaran
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-3">📋 Informasi Invoice</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Invoice:</span>
                <span className="font-medium">{pembayaran.invoiceNumber}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Tanggal:</span>
                <span className="font-medium">{formatDate(pembayaran.tanggalDibuat)}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Nilai:</span>
                <span className="font-medium">{pembayaran.nilaiTotal}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Kontrak:</span>
                <span className="font-medium">{pembayaran.noKontrak}</span>
              </div>
              
              <div className="flex items-center gap-2 md:col-span-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Paket:</span>
                <span className="font-medium">{pembayaran.namaPaket}</span>
              </div>
            </div>
          </div>

          {/* Rejection Details */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800 mb-2">❌ Alasan Penolakan</h4>
                <div className="text-sm text-red-700 space-y-1">
                  <p><strong>Tanggal Penolakan:</strong> {pembayaran.tanggalPenolakan ? formatDate(pembayaran.tanggalPenolakan) : '-'}</p>
                  <div className="bg-red-100 p-3 rounded mt-2">
                    <p><strong>Catatan:</strong></p>
                    <p>{pembayaran.alasanPenolakan}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Revision Form */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="catatanRevisi">📝 Catatan Perbaikan & Koreksi *</Label>
              <Textarea
                id="catatanRevisi"
                value={catatanRevisi}
                onChange={(e) => setCatatanRevisi(e.target.value)}
                placeholder="Jelaskan perbaikan yang telah Anda lakukan untuk mengatasi alasan penolakan, misalnya:&#10;- Dokumen BAST telah dilengkapi dengan tanda tangan yang berwenang&#10;- Format invoice telah disesuaikan dengan template yang diminta&#10;- Nilai pajak telah dikoreksi sesuai ketentuan..."
                rows={5}
                className="mt-1"
                required
              />
              <p className="text-sm text-gray-600 mt-1">
                Berikan penjelasan detail tentang koreksi yang telah dilakukan
              </p>
            </div>

            {/* Document Upload */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">📎 Upload Ulang Dokumen (Opsional)</h4>
              <p className="text-sm text-gray-600">
                Upload ulang dokumen yang perlu diperbaiki sesuai alasan penolakan
              </p>
              
              {pembayaran.dokumenPendukung.map((dokumen, index) => (
                <div key={index} className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-blue-600" />
                      <h5 className="font-medium text-blue-800">{dokumen.nama}</h5>
                    </div>
                  </div>
                  
                  <div className="text-sm text-blue-700 mb-3">
                    <p>File saat ini: {dokumen.file || 'Belum ada file'}</p>
                  </div>
                  
                  <div>
                    <Label htmlFor={`file-${dokumen.tipe}`}>Upload file baru:</Label>
                    <Input
                      id={`file-${dokumen.tipe}`}
                      type="file"
                      accept=".pdf,.doc,.docx,.jpg,.png"
                      onChange={(e) => handleFileChange(dokumen.tipe, e.target.files?.[0] || null)}
                      className="mt-1"
                    />
                    {dokumenFiles[dokumen.tipe] && (
                      <p className="text-sm text-green-600 mt-1">
                        File baru terpilih: {dokumenFiles[dokumen.tipe]?.name}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Warning */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-800 mb-1">⚠️ Catatan Penting:</h4>
                <p className="text-sm text-yellow-700">
                  Setelah mengajukan ulang, invoice akan dikembalikan ke status "Menunggu Verifikasi Admin" 
                  untuk ditinjau kembali. Pastikan semua koreksi sudah dilakukan dengan benar.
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
              disabled={isSubmitting || !catatanRevisi.trim()}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {isSubmitting ? 'Mengirim...' : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Ajukan Ulang Pembayaran
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AjukanUlangModal;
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
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Upload, 
  FileText, 
  AlertCircle,
  Package,
  Clock,
  X,
  Plus,
  Calendar
} from 'lucide-react';
import { VendorEvaluasiHargaData, DokumenFile } from '@/types/evaluasi-harga';

interface UploadKlarifikasiModalProps {
  isOpen: boolean;
  onClose: () => void;
  evaluasi: VendorEvaluasiHargaData | null;
  onSimpan: (data: any) => Promise<void>;
}

const UploadKlarifikasiModal: React.FC<UploadKlarifikasiModalProps> = ({
  isOpen,
  onClose,
  evaluasi,
  onSimpan
}) => {
  const [penjelasan, setPenjelasan] = useState('');
  const [dokumenFiles, setDokumenFiles] = useState<DokumenFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleAddDokumen = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx,.xls,.xlsx';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        // Validate file
        if (file.size > 10 * 1024 * 1024) {
          setError('Ukuran file tidak boleh lebih dari 10MB');
          return;
        }

        const newDokumen: DokumenFile = {
          nama: getDokumenTypeName(dokumenFiles.length, file.name),
          file: file.name
        };
        
        setDokumenFiles(prev => [...prev, newDokumen]);
        setError('');
      }
    };
    input.click();
  };

  const getDokumenTypeName = (index: number, fileName: string) => {
    const types = [
      'Penjelasan Teknis', 
      'Justifikasi Harga', 
      'Dokumen Pendukung', 
      'Revisi Spesifikasi'
    ];
    return types[index] || `Dokumen Klarifikasi ${index + 1}`;
  };

  const handleRemoveDokumen = (index: number) => {
    setDokumenFiles(prev => prev.filter((_, i) => i !== index));
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isDeadlineNear = () => {
    if (!evaluasi?.deadlineKlarifikasi) return false;
    const deadline = new Date(evaluasi.deadlineKlarifikasi);
    const now = new Date();
    const diffTime = deadline.getTime() - now.getTime();
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    return diffHours <= 24 && diffHours > 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!penjelasan.trim()) {
      setError('Penjelasan klarifikasi harus diisi');
      return;
    }

    if (dokumenFiles.length === 0) {
      setError('Minimal harus upload 1 dokumen klarifikasi');
      return;
    }

    setIsUploading(true);
    try {
      await onSimpan({
        penjelasan: penjelasan.trim(),
        dokumenFiles
      });
      
      // Reset form
      setPenjelasan('');
      setDokumenFiles([]);
      setError('');
    } catch (error) {
      setError('Gagal mengupload klarifikasi. Silakan coba lagi.');
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const resetForm = () => {
    setPenjelasan('');
    setDokumenFiles([]);
    setError('');
    setIsUploading(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!evaluasi) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Dokumen Klarifikasi
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Paket:</span>
            </div>
            <p className="font-semibold text-gray-900 mb-2">{evaluasi.namaPaket}</p>
            <div className="text-sm text-gray-600 space-y-1">
              <p><span className="font-medium">Penawaran Anda:</span> {evaluasi.hargaPenawaran}</p>
              <p><span className="font-medium">HPS:</span> {evaluasi.hps}</p>
            </div>
          </div>

          {/* Deadline Warning */}
          {evaluasi.deadlineKlarifikasi && (
            <Alert className={isDeadlineNear() ? 'border-orange-300 bg-orange-50' : 'border-blue-300 bg-blue-50'}>
              <Clock className={`h-4 w-4 ${isDeadlineNear() ? 'text-orange-600' : 'text-blue-600'}`} />
              <AlertDescription className={isDeadlineNear() ? 'text-orange-800' : 'text-blue-800'}>
                <span className="font-medium">Deadline Klarifikasi:</span> {formatDateTime(evaluasi.deadlineKlarifikasi)}
                {isDeadlineNear() && (
                  <span className="block text-orange-700 font-medium mt-1">⚠️ Deadline kurang dari 24 jam!</span>
                )}
              </AlertDescription>
            </Alert>
          )}

          {/* Catatan Admin */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start">
              <AlertCircle className="h-4 w-4 mr-2 text-yellow-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-yellow-800 mb-1">Catatan Admin:</p>
                <p className="text-sm text-yellow-700">{evaluasi.catatanAdmin}</p>
              </div>
            </div>
          </div>

          {/* Form Input */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="penjelasan" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Penjelasan Klarifikasi *
              </Label>
              <Textarea
                id="penjelasan"
                placeholder="Berikan penjelasan lengkap terkait catatan admin..."
                value={penjelasan}
                onChange={(e) => setPenjelasan(e.target.value)}
                rows={5}
                required
                className="mt-2"
              />
              <p className="text-sm text-gray-500 mt-1">
                Jelaskan secara detail terkait poin yang diminta admin untuk diklarifikasi
              </p>
            </div>

            {/* Dokumen Upload */}
            <div>
              <Label className="flex items-center gap-2 mb-3">
                <FileText className="h-4 w-4" />
                Dokumen Klarifikasi *
              </Label>
              
              {/* Uploaded Files */}
              {dokumenFiles.length > 0 && (
                <div className="space-y-2 mb-3">
                  {dokumenFiles.map((dokumen, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-green-600" />
                        <div>
                          <p className="text-sm font-medium text-green-800">{dokumen.nama}</p>
                          <p className="text-xs text-green-600">{dokumen.file}</p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveDokumen(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              <Button
                type="button"
                variant="outline"
                onClick={handleAddDokumen}
                className="w-full"
                disabled={isUploading}
              >
                <Plus className="h-4 w-4 mr-2" />
                Tambah Dokumen Klarifikasi
              </Button>
              
              <p className="text-sm text-gray-500 mt-2">
                Format yang diterima: PDF, DOC, DOCX, XLS, XLSX (Maksimal 10MB per file)
              </p>
              <p className="text-sm text-blue-600 mt-1">
                <span className="font-medium">Dokumen yang mungkin diperlukan:</span>
                <br />• Penjelasan teknis detail
                <br />• Justifikasi harga dan breakdown biaya
                <br />• Dokumen pendukung spesifikasi
                <br />• Sertifikat atau bukti pengalaman
              </p>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClose}
              disabled={isUploading}
            >
              Batal
            </Button>
            <Button 
              type="submit"
              disabled={!penjelasan.trim() || dokumenFiles.length === 0 || isUploading}
            >
              <Upload className="h-4 w-4 mr-2" />
              {isUploading ? 'Mengupload...' : 'Upload Klarifikasi'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UploadKlarifikasiModal;
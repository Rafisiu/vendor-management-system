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
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Upload, 
  FileText, 
  AlertCircle,
  Package,
  DollarSign,
  X,
  Plus
} from 'lucide-react';
import { VendorQuotationData, DokumenFile } from '@/types/quotation';

interface UploadQuotationModalProps {
  isOpen: boolean;
  onClose: () => void;
  quotation: VendorQuotationData | null;
  onSimpan: (data: any) => Promise<void>;
}

const UploadQuotationModal: React.FC<UploadQuotationModalProps> = ({
  isOpen,
  onClose,
  quotation,
  onSimpan
}) => {
  const [hargaPenawaran, setHargaPenawaran] = useState('');
  const [dokumenFiles, setDokumenFiles] = useState<DokumenFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleAddDokumen = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        // Validate file
        if (file.size > 10 * 1024 * 1024) {
          setError('Ukuran file tidak boleh lebih dari 10MB');
          return;
        }

        const newDokumen: DokumenFile = {
          nama: getDokumenTypeName(dokumenFiles.length),
          file: file.name
        };
        
        setDokumenFiles(prev => [...prev, newDokumen]);
        setError('');
      }
    };
    input.click();
  };

  const getDokumenTypeName = (index: number) => {
    const types = ['Surat Penawaran', 'Rincian Harga', 'Dokumen Teknis', 'Dokumen Tambahan'];
    return types[index] || `Dokumen ${index + 1}`;
  };

  const handleRemoveDokumen = (index: number) => {
    setDokumenFiles(prev => prev.filter((_, i) => i !== index));
  };

  const formatCurrency = (value: string) => {
    // Remove non-digits
    const numbers = value.replace(/\D/g, '');
    
    if (!numbers) return '';
    
    // Format as currency
    const formatted = new Intl.NumberFormat('id-ID').format(parseInt(numbers));
    return `Rp ${formatted}`;
  };

  const handleHargaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHargaPenawaran(formatCurrency(value));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!hargaPenawaran) {
      setError('Harga penawaran harus diisi');
      return;
    }

    if (dokumenFiles.length === 0) {
      setError('Minimal harus upload 1 dokumen');
      return;
    }

    setIsUploading(true);
    try {
      await onSimpan({
        hargaPenawaran,
        dokumenFiles
      });
      
      // Reset form
      setHargaPenawaran('');
      setDokumenFiles([]);
      setError('');
    } catch (error) {
      setError('Gagal mengupload quotation. Silakan coba lagi.');
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const resetForm = () => {
    setHargaPenawaran('');
    setDokumenFiles([]);
    setError('');
    setIsUploading(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!quotation) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            {quotation.status === 'ditolak' ? 'Upload Ulang Quotation' : 'Upload Quotation'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Paket:</span>
            </div>
            <p className="font-semibold text-gray-900 mb-2">{quotation.namaPaket}</p>
            <div className="text-sm text-gray-600">
              <p><span className="font-medium">HPS:</span> {quotation.hps}</p>
            </div>
          </div>

          {/* Previous Rejection Notice */}
          {quotation.status === 'ditolak' && quotation.catatanAdmin && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <span className="font-medium">Alasan Penolakan:</span> {quotation.catatanAdmin}
              </AlertDescription>
            </Alert>
          )}

          {/* Form Input */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="harga-penawaran" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Harga Penawaran *
              </Label>
              <Input
                id="harga-penawaran"
                placeholder="Rp 0"
                value={hargaPenawaran}
                onChange={handleHargaChange}
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Masukkan harga penawaran total (termasuk PPN jika ada)
              </p>
            </div>

            {/* Dokumen Upload */}
            <div>
              <Label className="flex items-center gap-2 mb-3">
                <FileText className="h-4 w-4" />
                Dokumen Quotation *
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
                Tambah Dokumen
              </Button>
              
              <p className="text-sm text-gray-500 mt-2">
                Format yang diterima: PDF, DOC, DOCX (Maksimal 10MB per file)
              </p>
              <p className="text-sm text-blue-600 mt-1">
                <span className="font-medium">Dokumen yang diperlukan:</span>
                <br />• Surat Penawaran (wajib)
                <br />• Rincian Harga Barang/Jasa (wajib)
                <br />• Dokumen teknis (jika ada)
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
              disabled={!hargaPenawaran || dokumenFiles.length === 0 || isUploading}
            >
              <Upload className="h-4 w-4 mr-2" />
              {isUploading ? 'Mengupload...' : 'Upload Quotation'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UploadQuotationModal;
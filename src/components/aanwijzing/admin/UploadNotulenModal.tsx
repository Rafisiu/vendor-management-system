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
  Package
} from 'lucide-react';
import { AanwijzingPengadaan } from '@/types/aanwijzing';

interface UploadNotulenModalProps {
  isOpen: boolean;
  onClose: () => void;
  pengadaan: AanwijzingPengadaan | null;
  onUpload: (file: File) => Promise<void>;
}

const UploadNotulenModal: React.FC<UploadNotulenModalProps> = ({
  isOpen,
  onClose,
  pengadaan,
  onUpload
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['.pdf', '.doc', '.docx'];
      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
      
      if (!allowedTypes.includes(fileExtension)) {
        setError('File harus berformat PDF, DOC, atau DOCX');
        setSelectedFile(null);
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('Ukuran file tidak boleh lebih dari 10MB');
        setSelectedFile(null);
        return;
      }

      setSelectedFile(file);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedFile) {
      setError('Silakan pilih file notulen terlebih dahulu');
      return;
    }

    setIsUploading(true);
    try {
      await onUpload(selectedFile);
      setSelectedFile(null);
      setError('');
    } catch (error) {
      setError('Gagal mengupload file. Silakan coba lagi.');
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const resetForm = () => {
    setSelectedFile(null);
    setError('');
    setIsUploading(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!pengadaan) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Berita Acara Aanwijzing
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Paket:</span>
            </div>
            <p className="font-semibold text-gray-900 mb-2">{pengadaan.namaPaket}</p>
            
            {pengadaan.jadwalAanwijzing && (
              <div className="text-sm text-gray-600">
                <p><span className="font-medium">Tanggal:</span> {new Date(pengadaan.jadwalAanwijzing.tanggal).toLocaleDateString('id-ID')}</p>
                <p><span className="font-medium">Waktu:</span> {pengadaan.jadwalAanwijzing.waktu}</p>
                <p><span className="font-medium">Lokasi:</span> {pengadaan.jadwalAanwijzing.lokasi}</p>
              </div>
            )}
          </div>

          {/* File Upload */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="notulen-file" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                File Notulen / Berita Acara *
              </Label>
              <Input
                id="notulen-file"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="mt-2"
                disabled={isUploading}
              />
              <p className="text-sm text-gray-500 mt-1">
                Format yang diterima: PDF, DOC, DOCX (Maksimal 10MB)
              </p>
            </div>

            {selectedFile && (
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-green-800">File dipilih:</span>
                </div>
                <p className="text-sm text-green-700 mt-1">{selectedFile.name}</p>
                <p className="text-xs text-green-600">
                  Ukuran: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            )}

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
              disabled={!selectedFile || isUploading}
            >
              <Upload className="h-4 w-4 mr-2" />
              {isUploading ? 'Mengupload...' : 'Upload Notulen'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UploadNotulenModal;
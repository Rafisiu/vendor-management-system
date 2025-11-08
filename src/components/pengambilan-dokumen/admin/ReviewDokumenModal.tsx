import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle, 
  XCircle, 
  FileText, 
  Building2, 
  Package,
  Calendar,
  User
} from 'lucide-react';
import { DokumenVendor } from '@/types/pengambilan-dokumen';

interface ReviewDokumenModalProps {
  isOpen: boolean;
  onClose: () => void;
  dokumenVendor: DokumenVendor | null;
  pengadaanNama: string;
  onTerimaDokumen: (vendorId: string, catatan: string) => void;
  onTolakDokumen: (vendorId: string, catatan: string) => void;
}

const ReviewDokumenModal: React.FC<ReviewDokumenModalProps> = ({
  isOpen,
  onClose,
  dokumenVendor,
  pengadaanNama,
  onTerimaDokumen,
  onTolakDokumen
}) => {
  const [catatan, setCatatan] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTerima = async () => {
    if (!dokumenVendor) return;
    
    setIsSubmitting(true);
    try {
      await onTerimaDokumen(dokumenVendor.vendorId, catatan);
      onClose();
      setCatatan('');
    } catch (error) {
      console.error('Error menerima dokumen:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTolak = async () => {
    if (!dokumenVendor) return;
    
    setIsSubmitting(true);
    try {
      await onTolakDokumen(dokumenVendor.vendorId, catatan);
      onClose();
      setCatatan('');
    } catch (error) {
      console.error('Error menolak dokumen:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!dokumenVendor) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Review Dokumen Vendor
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Vendor Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Vendor:</span>
                <span className="font-semibold">{dokumenVendor.vendorName}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Paket:</span>
                <span className="font-medium text-sm">{pengadaanNama}</span>
              </div>
              
              <div className="flex items-center gap-2 md:col-span-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Diupload:</span>
                <span className="font-medium">
                  {new Date(dokumenVendor.uploadDate).toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          </div>

          {/* Dokumen List */}
          <div>
            <Label className="text-base font-semibold mb-3 block">
              Dokumen yang Diupload:
            </Label>
            <div className="space-y-2">
              {dokumenVendor.dokumenList.map((doc, index) => (
                <div 
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    doc.uploaded 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {doc.uploaded ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600" />
                    )}
                    <span className="font-medium">{doc.nama}</span>
                  </div>
                  
                  {doc.uploaded && (
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => window.open(doc.url, '_blank')}
                    >
                      <FileText className="h-4 w-4 mr-1" />
                      Lihat
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Status Summary */}
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-blue-900">Status Kelengkapan:</p>
                <p className="text-sm text-blue-700">
                  {dokumenVendor.dokumenList.filter(doc => doc.uploaded).length} dari {dokumenVendor.dokumenList.length} dokumen terupload
                </p>
              </div>
              <Badge 
                variant={dokumenVendor.dokumenList.every(doc => doc.uploaded) ? "success" : "destructive"}
                className="px-3 py-1"
              >
                {dokumenVendor.dokumenList.every(doc => doc.uploaded) ? "Lengkap" : "Tidak Lengkap"}
              </Badge>
            </div>
          </div>

          {/* Catatan Admin */}
          <div>
            <Label htmlFor="catatan" className="text-base font-semibold">
              Catatan Admin:
            </Label>
            <Textarea
              id="catatan"
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder='Contoh: "Dokumen lengkap dan valid." atau "Tidak melampirkan surat pernyataan kesediaan tender."'
              rows={4}
              className="mt-2"
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button 
            variant="outline" 
            onClick={onClose}
            disabled={isSubmitting}
          >
            Batal
          </Button>
          <Button 
            variant="destructive"
            onClick={handleTolak}
            disabled={isSubmitting}
            className="flex items-center gap-2"
          >
            <XCircle className="h-4 w-4" />
            {isSubmitting ? 'Memproses...' : 'Tolak Dokumen'}
          </Button>
          <Button 
            onClick={handleTerima}
            disabled={isSubmitting}
            className="flex items-center gap-2"
          >
            <CheckCircle className="h-4 w-4" />
            {isSubmitting ? 'Memproses...' : 'Terima Dokumen'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ReviewDokumenModal;
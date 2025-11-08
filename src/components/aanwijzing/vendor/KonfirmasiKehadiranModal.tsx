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
  CheckCircle, 
  XCircle, 
  Package,
  Calendar,
  MapPin
} from 'lucide-react';
import { VendorAanwijzingUndangan, KonfirmasiKehadiranData } from '@/types/aanwijzing';

interface KonfirmasiKehadiranModalProps {
  isOpen: boolean;
  onClose: () => void;
  undangan: VendorAanwijzingUndangan | null;
  onSimpan: (data: KonfirmasiKehadiranData) => void;
}

const KonfirmasiKehadiranModal: React.FC<KonfirmasiKehadiranModalProps> = ({
  isOpen,
  onClose,
  undangan,
  onSimpan
}) => {
  const [status, setStatus] = useState<'akan-hadir' | 'tidak-hadir' | null>(null);
  const [alasanTidakHadir, setAlasanTidakHadir] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!status || !undangan) return;

    setIsSubmitting(true);
    try {
      await onSimpan({
        pengadaanId: undangan.pengadaanId,
        status,
        alasanTidakHadir: status === 'tidak-hadir' ? alasanTidakHadir : undefined
      });
      
      // Reset form
      setStatus(null);
      setAlasanTidakHadir('');
    } catch (error) {
      console.error('Error submitting konfirmasi:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setStatus(null);
    setAlasanTidakHadir('');
    onClose();
  };

  if (!undangan) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            Konfirmasi Kehadiran Aanwijzing
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Paket:</span>
            </div>
            <p className="font-semibold text-gray-900 mb-3">{undangan.namaPaket}</p>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date(undangan.jadwalAanwijzing.tanggal).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}, {undangan.jadwalAanwijzing.waktu}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>{undangan.jadwalAanwijzing.lokasi}</span>
              </div>
            </div>
          </div>

          {/* Pilihan Status */}
          <div className="space-y-3">
            <Label>Pilih konfirmasi kehadiran Anda:</Label>
            
            <div className="space-y-2">
              <Button
                variant={status === 'akan-hadir' ? 'default' : 'outline'}
                onClick={() => setStatus('akan-hadir')}
                className="w-full justify-start"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Akan Hadir
              </Button>
              
              <Button
                variant={status === 'tidak-hadir' ? 'destructive' : 'outline'}
                onClick={() => setStatus('tidak-hadir')}
                className="w-full justify-start"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Tidak Hadir
              </Button>
            </div>
          </div>

          {/* Alasan Tidak Hadir */}
          {status === 'tidak-hadir' && (
            <div>
              <Label htmlFor="alasan">Alasan Tidak Hadir (Opsional)</Label>
              <Textarea
                id="alasan"
                placeholder="Berikan alasan kenapa tidak bisa hadir..."
                value={alasanTidakHadir}
                onChange={(e) => setAlasanTidakHadir(e.target.value)}
                rows={3}
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button 
              variant="outline" 
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Batal
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={!status || isSubmitting}
            >
              {isSubmitting ? 'Menyimpan...' : 'Konfirmasi'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default KonfirmasiKehadiranModal;
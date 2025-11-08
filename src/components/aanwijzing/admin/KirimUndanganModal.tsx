import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Package, 
  Users, 
  Calendar, 
  Clock, 
  MapPin, 
  Upload,
  Send
} from 'lucide-react';
import { AanwijzingPengadaan, KirimUndanganData } from '@/types/aanwijzing';

interface KirimUndanganModalProps {
  isOpen: boolean;
  onClose: () => void;
  pengadaan: AanwijzingPengadaan | null;
  onSimpan: (data: KirimUndanganData) => void;
}

const KirimUndanganModal: React.FC<KirimUndanganModalProps> = ({
  isOpen,
  onClose,
  pengadaan,
  onSimpan
}) => {
  const [formData, setFormData] = useState<KirimUndanganData>({
    tanggal: '',
    waktu: '',
    lokasi: '',
    catatan: ''
  });
  const [dokumenFile, setDokumenFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await onSimpan({
        ...formData,
        dokumenFile: dokumenFile || undefined
      });
      
      // Reset form
      setFormData({
        tanggal: '',
        waktu: '',
        lokasi: '',
        catatan: ''
      });
      setDokumenFile(null);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDokumenFile(file);
    }
  };

  if (!pengadaan) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Form Kirim Undangan Aanwijzing
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Paket:</span>
            </div>
            <p className="font-semibold text-gray-900 mb-3">{pengadaan.namaPaket}</p>
            
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Vendor Lolos Quotation:</span>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              {pengadaan.vendorLolos.map((vendor) => (
                <li key={vendor.id}>{vendor.nama}</li>
              ))}
            </ul>
          </div>

          {/* Form Input */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="tanggal" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Tanggal Aanwijzing *
                </Label>
                <Input
                  id="tanggal"
                  type="date"
                  value={formData.tanggal}
                  onChange={(e) => setFormData(prev => ({ ...prev, tanggal: e.target.value }))}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="waktu" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Waktu *
                </Label>
                <Input
                  id="waktu"
                  placeholder="09:00 - 12:00 WIB"
                  value={formData.waktu}
                  onChange={(e) => setFormData(prev => ({ ...prev, waktu: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="lokasi" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Lokasi / Link Meeting *
              </Label>
              <Input
                id="lokasi"
                placeholder="Ruang Rapat 3, Lt.2 Gedung Tower Bank Sultra atau https://meet.bank-sultra.co.id/aanwijzing"
                value={formData.lokasi}
                onChange={(e) => setFormData(prev => ({ ...prev, lokasi: e.target.value }))}
                required
              />
            </div>

            <div>
              <Label htmlFor="dokumen" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Upload Dokumen Penjelasan (Opsional)
              </Label>
              <Input
                id="dokumen"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="mt-2"
              />
              {dokumenFile && (
                <p className="text-sm text-gray-600 mt-1">
                  File dipilih: {dokumenFile.name}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="catatan">Catatan Tambahan</Label>
              <Textarea
                id="catatan"
                placeholder="Mohon membawa hardcopy quotation dan dokumen teknis."
                value={formData.catatan}
                onChange={(e) => setFormData(prev => ({ ...prev, catatan: e.target.value }))}
                rows={3}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose}
              disabled={isSubmitting}
            >
              Batal
            </Button>
            <Button 
              type="submit"
              disabled={isSubmitting}
            >
              <Send className="h-4 w-4 mr-2" />
              {isSubmitting ? 'Mengirim...' : 'Kirim Undangan Ke Vendor'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default KirimUndanganModal;
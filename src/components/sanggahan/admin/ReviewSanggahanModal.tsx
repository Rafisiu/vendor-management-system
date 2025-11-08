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
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  Package, 
  DollarSign,
  Calendar,
  User,
  FileText,
  Download,
  Upload,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { PengadaanSanggahan, SangganhanVendor } from '@/types/sanggahan';

interface ReviewSangganhanModalProps {
  isOpen: boolean;
  onClose: () => void;
  pengadaan: PengadaanSanggahan | null;
  onTanggapanSanggahan: (sangganhanId: string, tanggapan: string, status: string, suratBalasan?: File) => Promise<void>;
}

const ReviewSangganhanModal: React.FC<ReviewSangganhanModalProps> = ({
  isOpen,
  onClose,
  pengadaan,
  onTanggapanSanggahan
}) => {
  const [selectedSanggahan, setSelectedSanggahan] = useState<SangganhanVendor | null>(null);
  const [tanggapanAdmin, setTanggapanAdmin] = useState('');
  const [statusKeputusan, setStatusKeputusan] = useState('');
  const [suratBalasan, setSuratBalasan] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSuratBalasan(file);
    }
  };

  const handleDownloadSanggahan = (filename: string) => {
    console.log('Download sanggahan:', filename);
    // Implement download logic
  };

  const handleSimpanTanggapan = async () => {
    if (!selectedSanggahan || !tanggapanAdmin || !statusKeputusan) return;

    setIsSubmitting(true);
    try {
      await onTanggapanSanggahan(
        selectedSanggahan.id, 
        tanggapanAdmin, 
        statusKeputusan,
        suratBalasan || undefined
      );
      
      // Reset form
      setTanggapanAdmin('');
      setStatusKeputusan('');
      setSuratBalasan(null);
      setSelectedSanggahan(null);
    } catch (error) {
      console.error('Error saving tanggapan:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBatal = () => {
    setTanggapanAdmin('');
    setStatusKeputusan('');
    setSuratBalasan(null);
    setSelectedSanggahan(null);
    onClose();
  };

  if (!pengadaan) return null;

  const sangganhanBaru = pengadaan.sanggahan.filter(s => s.status === 'baru');

  if (!selectedSanggahan && sangganhanBaru.length > 0) {
    setSelectedSanggahan(sangganhanBaru[0]);
  }

  if (!selectedSanggahan) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleBatal}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Review Sanggahan Vendor
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Detail Paket */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Detail Paket:</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{pengadaan.namaPaket}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Jadwal: {pengadaan.jadwalPendaftaran.mulai} – {pengadaan.jadwalPendaftaran.selesai}</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                <span>HPS: {pengadaan.hps}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Vendor: {selectedSanggahan.namaVendor}</span>
              </div>
            </div>
            <div className="mt-2 text-sm">
              <span className="font-medium text-gray-700">Status:</span>
              <span className="ml-1 text-orange-600">Dalam Proses Review Sanggahan</span>
            </div>
          </div>

          {/* Multiple Sanggahan Selection */}
          {sangganhanBaru.length > 1 && (
            <div>
              <Label className="font-medium text-gray-900">Pilih Sanggahan untuk Ditinjau:</Label>
              <div className="mt-2 space-y-2">
                {sangganhanBaru.map((sanggahan) => (
                  <div
                    key={sanggahan.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedSanggahan.id === sanggahan.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedSanggahan(sanggahan)}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{sanggahan.namaVendor}</p>
                        <p className="text-sm text-gray-600">
                          No. {sanggahan.nomorSurat} • {formatDate(sanggahan.tanggalSurat)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Isi Surat Sanggahan */}
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Isi Surat Sanggahan Vendor
            </h4>
            
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Nomor Surat:</span>
                  <p className="text-gray-900">{selectedSanggahan.nomorSurat}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Tanggal:</span>
                  <p className="text-gray-900">{formatDate(selectedSanggahan.tanggalSurat)}</p>
                </div>
              </div>
              
              {selectedSanggahan.dokumenLampiran && (
                <div>
                  <span className="font-medium text-gray-700">Dokumen Lampiran:</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadSanggahan(selectedSanggahan.dokumenLampiran!)}
                    className="ml-2"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download {selectedSanggahan.dokumenLampiran}
                  </Button>
                </div>
              )}
            </div>

            <div>
              <Label className="font-medium text-gray-900">Isi Sanggahan:</Label>
              <div className="mt-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-800">
                {selectedSanggahan.isiSanggahan}
              </div>
            </div>
          </div>

          {/* Form Tanggapan Admin */}
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-4">Form Tanggapan Admin Procurement</h4>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="tanggapan">Catatan / Tanggapan Admin:</Label>
                <Textarea
                  id="tanggapan"
                  value={tanggapanAdmin}
                  onChange={(e) => setTanggapanAdmin(e.target.value)}
                  placeholder="contoh: Setelah dilakukan klarifikasi, dokumen vendor memang memenuhi spesifikasi. Evaluasi harga akan diperbaiki."
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="surat-balasan">Upload Surat Balasan (Opsional):</Label>
                <Input
                  id="surat-balasan"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="mt-1"
                />
                {suratBalasan && (
                  <p className="text-sm text-green-600 mt-1">
                    File dipilih: {suratBalasan.name}
                  </p>
                )}
              </div>

              <div>
                <Label className="font-medium text-gray-900 mb-3 block">Status Keputusan:</Label>
                <RadioGroup value={statusKeputusan} onValueChange={setStatusKeputusan}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="diterima" id="diterima" />
                    <Label htmlFor="diterima" className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      Diterima dan akan direview ulang
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ditolak" id="ditolak" />
                    <Label htmlFor="ditolak" className="flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-red-600" />
                      Ditolak karena tidak sesuai dasar hukum
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dalam-proses" id="dalam-proses" />
                    <Label htmlFor="dalam-proses" className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-600" />
                      Dalam Proses Evaluasi Internal
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button 
              variant="outline" 
              onClick={handleBatal}
              disabled={isSubmitting}
            >
              Batal
            </Button>
            <Button 
              onClick={handleSimpanTanggapan}
              disabled={!tanggapanAdmin || !statusKeputusan || isSubmitting}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              {isSubmitting ? 'Menyimpan...' : 'Simpan Tanggapan'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ReviewSangganhanModal;
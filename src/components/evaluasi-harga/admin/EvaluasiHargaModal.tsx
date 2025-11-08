import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Package, 
  DollarSign,
  Calendar,
  Users,
  Building2,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Download,
  Mail,
  BarChart3
} from 'lucide-react';
import { EvaluasiHargaPengadaan, VendorEvaluasi } from '@/types/evaluasi-harga';

interface EvaluasiHargaModalProps {
  isOpen: boolean;
  onClose: () => void;
  pengadaan: EvaluasiHargaPengadaan | null;
  onUpdateEvaluasi: (vendorId: string, statusEvaluasi: string, catatanEvaluator: string) => Promise<void>;
}

const EvaluasiHargaModal: React.FC<EvaluasiHargaModalProps> = ({
  isOpen,
  onClose,
  pengadaan,
  onUpdateEvaluasi
}) => {
  const [editingVendor, setEditingVendor] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<string>('');
  const [catatan, setCatatan] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'lolos':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Lolos
          </Badge>
        );
      case 'tidak-lolos':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Tidak Lolos
          </Badge>
        );
      case 'klarifikasi':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
            <Clock className="h-3 w-3 mr-1" />
            Perlu Klarifikasi
          </Badge>
        );
      case 'belum-dievaluasi':
        return (
          <Badge variant="outline">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Belum Dievaluasi
          </Badge>
        );
      default:
        return null;
    }
  };

  const getSelisihColor = (selisih: number) => {
    if (selisih > 0) return 'text-red-600';
    if (selisih < 0) return 'text-green-600';
    return 'text-gray-600';
  };

  const handleStartEdit = (vendor: VendorEvaluasi) => {
    setEditingVendor(vendor.id);
    setNewStatus(vendor.statusEvaluasi);
    setCatatan(vendor.catatanEvaluator);
  };

  const handleCancelEdit = () => {
    setEditingVendor(null);
    setNewStatus('');
    setCatatan('');
  };

  const handleSaveEvaluasi = async () => {
    if (!editingVendor || !newStatus) return;

    setIsSubmitting(true);
    try {
      await onUpdateEvaluasi(editingVendor, newStatus, catatan);
      handleCancelEdit();
    } catch (error) {
      console.error('Error saving evaluasi:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadLaporan = () => {
    console.log('Download laporan evaluasi harga');
    // Implement download logic
  };

  const handleKirimHasilEvaluasi = () => {
    console.log('Kirim hasil evaluasi ke vendor');
    // Implement send evaluation results
  };

  const handleTutupEvaluasi = () => {
    console.log('Tutup tahap evaluasi harga');
    // Implement close evaluation phase
    onClose();
  };

  if (!pengadaan) return null;

  const vendorLolos = pengadaan.vendorEvaluasi.filter(v => v.statusEvaluasi === 'lolos');
  const vendorKlarifikasi = pengadaan.vendorEvaluasi.filter(v => v.statusEvaluasi === 'klarifikasi');
  const vendorTidakLolos = pengadaan.vendorEvaluasi.filter(v => v.statusEvaluasi === 'tidak-lolos');
  const vendorBelumEvaluasi = pengadaan.vendorEvaluasi.filter(v => v.statusEvaluasi === 'belum-dievaluasi');

  const isEvaluasiSelesai = vendorBelumEvaluasi.length === 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Evaluasi Harga Vendor
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Detail Paket Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Detail Paket Pengadaan:</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{pengadaan.namaPaket}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                <span>HPS: <span className="font-semibold text-gray-900">{pengadaan.hps}</span></span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{pengadaan.jadwalPendaftaran.mulai} - {pengadaan.jadwalPendaftaran.selesai}</span>
              </div>
              <div>
                <span>Status: Dalam Evaluasi</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>Vendor: {pengadaan.vendorEvaluasi.length}</span>
              </div>
            </div>
          </div>

          {/* Progress Statistics */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-center">
              <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-green-900">{vendorLolos.length}</p>
              <p className="text-sm text-green-800">Lolos</p>
            </div>
            
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg text-center">
              <Clock className="h-6 w-6 text-orange-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-orange-900">{vendorKlarifikasi.length}</p>
              <p className="text-sm text-orange-800">Klarifikasi</p>
            </div>
            
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-center">
              <XCircle className="h-6 w-6 text-red-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-red-900">{vendorTidakLolos.length}</p>
              <p className="text-sm text-red-800">Tidak Lolos</p>
            </div>

            <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-center">
              <AlertTriangle className="h-6 w-6 text-gray-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-gray-900">{vendorBelumEvaluasi.length}</p>
              <p className="text-sm text-gray-800">Belum Evaluasi</p>
            </div>
          </div>

          {/* Tabel Perbandingan Harga (Card Layout) */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Perbandingan Harga Vendor:
            </h4>
            <div className="space-y-4">
              {pengadaan.vendorEvaluasi.map((vendor, index) => (
                <div key={vendor.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Building2 className="h-4 w-4 text-gray-500" />
                        <h3 className="font-semibold text-gray-900">{vendor.nama}</h3>
                        {getStatusBadge(vendor.statusEvaluasi)}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-sm text-gray-600 mb-2">
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4" />
                          <span>Penawaran: <span className="font-semibold text-gray-900">{vendor.hargaPenawaran}</span></span>
                        </div>
                        <div>
                          <span>Selisih HPS: <span className={`font-semibold ${getSelisihColor(vendor.selisihHPS)}`}>
                            {vendor.selisihHPS > 0 ? '+' : ''}{vendor.selisihHPS}%
                          </span></span>
                        </div>
                        <div>
                          <span>Dokumen: <span className={`font-semibold ${vendor.statusDokumen === 'lengkap' ? 'text-green-600' : 'text-red-600'}`}>
                            {vendor.statusDokumen === 'lengkap' ? 'Lengkap' : 'Tidak Lengkap'}
                          </span></span>
                        </div>
                        <div>
                          <span>Catatan Teknis: <span className="font-semibold text-gray-900">{vendor.catatanTeknis}</span></span>
                        </div>
                      </div>
                      
                      {vendor.catatanEvaluator && (
                        <div className="p-2 bg-blue-50 rounded text-sm text-blue-700">
                          <span className="font-medium">Catatan Evaluator:</span> {vendor.catatanEvaluator}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 ml-4">
                      {editingVendor !== vendor.id && (
                        <Button
                          size="sm"
                          onClick={() => handleStartEdit(vendor)}
                        >
                          {vendor.statusEvaluasi === 'belum-dievaluasi' ? 'Evaluasi' : 'Edit Catatan'}
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Edit Form */}
                  {editingVendor === vendor.id && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg border-t">
                      <div className="space-y-4">
                        <div>
                          <Label>Status Evaluasi:</Label>
                          <div className="flex gap-2 mt-2">
                            <Button
                              size="sm"
                              variant={newStatus === 'lolos' ? 'default' : 'outline'}
                              onClick={() => setNewStatus('lolos')}
                              className="flex-1"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Tandai Lolos
                            </Button>
                            <Button
                              size="sm"
                              variant={newStatus === 'klarifikasi' ? 'default' : 'outline'}
                              onClick={() => setNewStatus('klarifikasi')}
                              className="flex-1"
                            >
                              <Clock className="h-4 w-4 mr-2" />
                              Perlu Klarifikasi
                            </Button>
                            <Button
                              size="sm"
                              variant={newStatus === 'tidak-lolos' ? 'destructive' : 'outline'}
                              onClick={() => setNewStatus('tidak-lolos')}
                              className="flex-1"
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Tidak Lolos
                            </Button>
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="catatan">Catatan Evaluator:</Label>
                          <Textarea
                            id="catatan"
                            value={catatan}
                            onChange={(e) => setCatatan(e.target.value)}
                            placeholder="Berikan catatan evaluasi..."
                            rows={3}
                          />
                        </div>

                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={handleCancelEdit}
                            disabled={isSubmitting}
                          >
                            Batal
                          </Button>
                          <Button
                            size="sm"
                            onClick={handleSaveEvaluasi}
                            disabled={!newStatus || isSubmitting}
                          >
                            {isSubmitting ? 'Menyimpan...' : 'Simpan Evaluasi'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Hasil Evaluasi Keseluruhan */}
          {isEvaluasiSelesai && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Rekap Evaluasi:
              </h4>
              <div className="text-sm text-blue-700 space-y-1">
                <p>- Vendor Lolos: <span className="font-semibold">{vendorLolos.length}</span></p>
                <p>- Vendor Klarifikasi: <span className="font-semibold">{vendorKlarifikasi.length}</span></p>
                <p>- Vendor Tidak Lolos: <span className="font-semibold">{vendorTidakLolos.length}</span></p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between pt-4 border-t">
            <div className="flex gap-2">
              <Button 
                variant="outline"
                onClick={handleDownloadLaporan}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download Laporan Evaluasi Harga
              </Button>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={onClose}>
                Tutup
              </Button>
              {isEvaluasiSelesai && (
                <>
                  <Button 
                    onClick={handleKirimHasilEvaluasi}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Kirim Hasil Evaluasi ke Vendor
                  </Button>
                  <Button 
                    onClick={handleTutupEvaluasi}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Tutup Tahap Evaluasi Harga
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EvaluasiHargaModal;
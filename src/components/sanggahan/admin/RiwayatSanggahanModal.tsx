import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from "@/components/ui/label";
import { 
  Package, 
  DollarSign,
  Calendar,
  User,
  FileText,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  Archive
} from 'lucide-react';
import { PengadaanSanggahan } from '@/types/sanggahan';

interface RiwayatSangganhanModalProps {
  isOpen: boolean;
  onClose: () => void;
  pengadaan: PengadaanSanggahan | null;
}

const RiwayatSangganhanModal: React.FC<RiwayatSangganhanModalProps> = ({
  isOpen,
  onClose,
  pengadaan
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'diterima':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Diterima
          </Badge>
        );
      case 'ditolak':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Ditolak
          </Badge>
        );
      case 'dalam-proses':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
            <Clock className="h-3 w-3 mr-1" />
            Dalam Proses
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleDownloadSurat = (filename: string) => {
    console.log('Download surat:', filename);
    // Implement download logic
  };

  const handleArsipkanSanggahan = (sangganhanId: string) => {
    console.log('Arsipkan sanggahan:', sangganhanId);
    // Implement archiving logic
  };

  if (!pengadaan) return null;

  const sangganhanSelesai = pengadaan.sanggahan.filter(s => s.status !== 'baru');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Riwayat Sanggahan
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
              <div>
                <span className="font-medium">Total Sanggahan:</span>
                <span className="ml-1 font-semibold text-blue-600">{pengadaan.totalSanggahan}</span>
              </div>
            </div>
          </div>

          {/* Daftar Riwayat Sanggahan */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Archive className="h-4 w-4" />
              Riwayat Sanggahan yang Telah Ditangani
            </h4>
            
            {sangganhanSelesai.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Archive className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                <p>Belum ada sanggahan yang selesai ditangani</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sangganhanSelesai.map((sanggahan, index) => (
                  <div key={sanggahan.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <User className="h-4 w-4 text-gray-500" />
                          <h3 className="font-semibold text-gray-900">{sanggahan.namaVendor}</h3>
                          {getStatusBadge(sanggahan.status)}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600 mb-3">
                          <div>
                            <span className="font-medium">No. Surat:</span>
                            <span className="ml-1">{sanggahan.nomorSurat}</span>
                          </div>
                          <div>
                            <span className="font-medium">Tanggal Surat:</span>
                            <span className="ml-1">{formatDate(sanggahan.tanggalSurat)}</span>
                          </div>
                          {sanggahan.tanggalTanggapan && (
                            <div>
                              <span className="font-medium">Tanggal Tanggapan:</span>
                              <span className="ml-1">{formatDate(sanggahan.tanggalTanggapan)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Isi Sanggahan */}
                    <div className="mb-4">
                      <Label className="font-medium text-gray-900 text-sm">Isi Sanggahan:</Label>
                      <div className="mt-1 p-3 bg-gray-50 rounded-lg text-sm text-gray-800">
                        {sanggahan.isiSanggahan}
                      </div>
                    </div>

                    {/* Tanggapan Admin */}
                    {sanggahan.tanggapanAdmin && (
                      <div className="mb-4">
                        <Label className="font-medium text-gray-900 text-sm">Tanggapan Admin:</Label>
                        <div className={`mt-1 p-3 rounded-lg text-sm ${
                          sanggahan.status === 'diterima'
                            ? 'bg-green-50 text-green-800'
                            : sanggahan.status === 'ditolak'
                            ? 'bg-red-50 text-red-800'
                            : 'bg-orange-50 text-orange-800'
                        }`}>
                          {sanggahan.tanggapanAdmin}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      {sanggahan.dokumenLampiran && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDownloadSurat(sanggahan.dokumenLampiran!)}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Surat Sanggahan
                        </Button>
                      )}
                      
                      {sanggahan.suratBalasan && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDownloadSurat(sanggahan.suratBalasan!)}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Surat Balasan
                        </Button>
                      )}
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleArsipkanSanggahan(sanggahan.id)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Archive className="h-4 w-4 mr-2" />
                        Arsipkan Sanggahan
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end pt-4 border-t">
            <Button onClick={onClose}>
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RiwayatSangganhanModal;
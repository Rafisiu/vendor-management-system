import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { 
  Package,
  Calendar,
  DollarSign,
  FileText,
  Download,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  Trophy
} from 'lucide-react';
import { RiwayatPengadaanData } from '@/types/riwayat-pengadaan';

interface DetailRiwayatModalProps {
  isOpen: boolean;
  onClose: () => void;
  riwayat: RiwayatPengadaanData | null;
}

const DetailRiwayatModal: React.FC<DetailRiwayatModalProps> = ({
  isOpen,
  onClose,
  riwayat
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatDateRange = (mulai: string, selesai: string) => {
    return `${formatDate(mulai)} - ${formatDate(selesai)}`;
  };

  const handleDownload = (file: string) => {
    console.log('Download file:', file);
    // Implement download logic
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-gray-400" />;
      case 'skipped':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <div className="h-4 w-4 rounded-full bg-gray-300" />;
    }
  };

  if (!riwayat) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Detail Riwayat Pengadaan
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-lg text-gray-900 mb-3">
              📦 {riwayat.namaPaket}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Periode:</span>
                <span className="font-medium">
                  {formatDateRange(riwayat.periodePendaftaran.mulai, riwayat.periodePendaftaran.selesai)}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">HPS:</span>
                <span className="font-medium text-green-600">{riwayat.hps}</span>
              </div>
              
              {riwayat.nilaiPenawaran && (
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Penawaran Vendor:</span>
                  <span className="font-medium text-blue-600">{riwayat.nilaiPenawaran}</span>
                </div>
              )}
              
              {riwayat.nilaiKontrak && (
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Nilai Kontrak:</span>
                  <span className="font-medium text-green-600">{riwayat.nilaiKontrak}</span>
                </div>
              )}
            </div>
          </div>

          {/* Status Result */}
          <div className={`p-4 rounded-lg ${
            riwayat.status === 'batal' ? 'bg-red-50 border border-red-200' :
            riwayat.hasil === 'menang' ? 'bg-green-50 border border-green-200' :
            riwayat.hasil === 'kalah' ? 'bg-red-50 border border-red-200' :
            'bg-blue-50 border border-blue-200'
          }`}>
            <div className="flex items-center gap-3 mb-2">
              {riwayat.status === 'batal' ? (
                <XCircle className="h-6 w-6 text-red-600" />
              ) : riwayat.hasil === 'menang' ? (
                <Trophy className="h-6 w-6 text-green-600" />
              ) : riwayat.hasil === 'kalah' ? (
                <XCircle className="h-6 w-6 text-red-600" />
              ) : (
                <Clock className="h-6 w-6 text-blue-600" />
              )}
              
              <div>
                <h4 className="font-semibold text-lg">
                  📄 Status Akhir: {
                    riwayat.status === 'batal' ? '🔴 Batal' :
                    riwayat.status === 'selesai' ? '🟢 Selesai' :
                    riwayat.status === 'dalam-proses' ? '🟡 Dalam Proses' : 
                    '⚪ Draft'
                  }
                </h4>
                {riwayat.hasil && (
                  <p className="text-sm">
                    📈 Hasil: {riwayat.hasil === 'menang' ? '✅ Menang Tender' : '❌ Kalah Tender'}
                  </p>
                )}
              </div>
            </div>
            
            {riwayat.tanggalSelesai && (
              <p className="text-sm text-gray-600">
                Selesai pada: {formatDate(riwayat.tanggalSelesai)}
              </p>
            )}
          </div>

          {/* Cancellation Reason */}
          {riwayat.status === 'batal' && riwayat.alasanPembatalan && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-red-800 mb-2">❌ Alasan Pembatalan:</h4>
                  <p className="text-sm text-red-700">{riwayat.alasanPembatalan}</p>
                </div>
              </div>
            </div>
          )}

          {/* Documents */}
          {riwayat.dokumen.length > 0 && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-medium text-green-800 mb-3">📎 Dokumen:</h4>
              <div className="space-y-2">
                {riwayat.dokumen.map((dokumen, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-gray-600" />
                      <span className="font-medium text-gray-900">{dokumen.nama}</span>
                      <span className="text-sm text-gray-600">({dokumen.file})</span>
                    </div>
                    <Button 
                      onClick={() => handleDownload(dokumen.file)}
                      variant="outline" 
                      size="sm"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Process History */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-4">📋 Riwayat Proses:</h4>
            <div className="space-y-3">
              {riwayat.riwayatProses.map((proses, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white border">
                    <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                  </div>
                  <div className="flex-1 flex items-center gap-3">
                    {getStatusIcon(proses.status)}
                    <span className="font-medium text-gray-900">{proses.tahap}</span>
                    {proses.status === 'completed' && (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                  {proses.tanggal && (
                    <span className="text-sm text-gray-600">{formatDate(proses.tanggal)}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Admin Notes */}
          {riwayat.catatanAdmin && (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-medium text-yellow-800 mb-2">💬 Catatan Admin:</h4>
              <p className="text-sm text-yellow-700">"{riwayat.catatanAdmin}"</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DetailRiwayatModal;
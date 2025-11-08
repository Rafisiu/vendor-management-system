import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  DollarSign,
  Calendar,
  FileText,
  Download,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { VendorEvaluasiHargaData } from '@/types/evaluasi-harga';

interface LihatLaporanEvaluasiModalProps {
  isOpen: boolean;
  onClose: () => void;
  evaluasi: VendorEvaluasiHargaData | null;
}

const LihatLaporanEvaluasiModal: React.FC<LihatLaporanEvaluasiModalProps> = ({
  isOpen,
  onClose,
  evaluasi
}) => {
  if (!evaluasi) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu-evaluasi':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Evaluasi
          </Badge>
        );
      case 'lolos':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Lolos
          </Badge>
        );
      case 'klarifikasi':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Klarifikasi
          </Badge>
        );
      case 'tidak-lolos':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Tidak Lolos
          </Badge>
        );
      case 'menunggu-review-klarifikasi':
        return (
          <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Review Klarifikasi
          </Badge>
        );
      default:
        return null;
    }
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

  const getSelisihColor = (selisih: number) => {
    if (selisih > 0) return 'text-red-600';
    if (selisih < 0) return 'text-green-600';
    return 'text-gray-600';
  };

  const getSelisihIcon = (selisih: number) => {
    if (selisih > 0) return <TrendingUp className="h-4 w-4" />;
    if (selisih < 0) return <TrendingDown className="h-4 w-4" />;
    return null;
  };

  const handleDownloadDokumen = (dokumen: string) => {
    console.log('Download dokumen:', dokumen);
    // Implement download logic
  };

  const handleDownloadLaporan = () => {
    console.log('Download laporan evaluasi lengkap');
    // Implement download logic
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Detail Laporan Evaluasi Harga
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Paket:</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-3">{evaluasi.namaPaket}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-blue-600" />
                <div>
                  <span className="text-gray-600">HPS:</span>
                  <p className="font-medium text-gray-900">{evaluasi.hps}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-green-600" />
                <div>
                  <span className="text-gray-600">Penawaran Anda:</span>
                  <p className="font-medium text-gray-900">{evaluasi.hargaPenawaran}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Status & Evaluasi Info */}
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Status Evaluasi:</h4>
              {getStatusBadge(evaluasi.statusEvaluasi)}
            </div>
            <div className="text-right text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Submit: {formatDateTime(evaluasi.submitDate)}</span>
              </div>
              {evaluasi.evaluasiDate && (
                <div className="flex items-center gap-2 mt-1">
                  <Clock className="h-4 w-4" />
                  <span>Evaluasi: {formatDateTime(evaluasi.evaluasiDate)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Analisis Harga */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-3">Analisis Perbandingan Harga:</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-blue-700">HPS (Harga Perkiraan Sendiri):</span>
                <span className="font-semibold text-blue-900">{evaluasi.hps}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-700">Penawaran Anda:</span>
                <span className="font-semibold text-blue-900">{evaluasi.hargaPenawaran}</span>
              </div>
              <hr className="border-blue-300" />
              <div className="flex justify-between items-center">
                <span className="text-blue-700 flex items-center gap-2">
                  {getSelisihIcon(evaluasi.selisihHPS)}
                  Selisih dari HPS:
                </span>
                <span className={`font-bold ${getSelisihColor(evaluasi.selisihHPS)}`}>
                  {evaluasi.selisihHPS > 0 ? '+' : ''}{evaluasi.selisihHPS.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* Catatan Admin */}
          {evaluasi.catatanAdmin && (
            <div className={`p-4 rounded-lg ${
              evaluasi.statusEvaluasi === 'lolos' 
                ? 'bg-green-50 border border-green-200' 
                : evaluasi.statusEvaluasi === 'klarifikasi'
                ? 'bg-yellow-50 border border-yellow-200'
                : 'bg-red-50 border border-red-200'
            }`}>
              <h4 className={`font-medium mb-2 ${
                evaluasi.statusEvaluasi === 'lolos' ? 'text-green-900' : 
                evaluasi.statusEvaluasi === 'klarifikasi' ? 'text-yellow-900' :
                'text-red-900'
              }`}>
                Catatan Evaluator:
              </h4>
              <p className={`text-sm ${
                evaluasi.statusEvaluasi === 'lolos' ? 'text-green-700' : 
                evaluasi.statusEvaluasi === 'klarifikasi' ? 'text-yellow-700' :
                'text-red-700'
              }`}>
                {evaluasi.catatanAdmin}
              </p>
            </div>
          )}

          {/* Dokumen Evaluasi */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Dokumen Evaluasi:
            </h4>
            <div className="space-y-3">
              {evaluasi.dokumenEvaluasi.map((dokumen, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="font-medium text-gray-900">{dokumen.nama}</p>
                      <p className="text-sm text-gray-500">{dokumen.file}</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownloadDokumen(dokumen.file)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Dokumen Klarifikasi yang sudah diupload */}
          {evaluasi.dokumenKlarifikasi && evaluasi.dokumenKlarifikasi.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Dokumen Klarifikasi Anda:
              </h4>
              <div className="space-y-3">
                {evaluasi.dokumenKlarifikasi.map((dokumen, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="font-medium text-green-900">{dokumen.nama}</p>
                        <p className="text-sm text-green-600">{dokumen.file}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownloadDokumen(dokumen.file)}
                      className="border-green-300 text-green-700 hover:bg-green-100"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                ))}
                {evaluasi.uploadKlarifikasiDate && (
                  <p className="text-sm text-green-600 mt-2">
                    Upload: {formatDateTime(evaluasi.uploadKlarifikasiDate)}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Info Status */}
          {evaluasi.statusEvaluasi === 'lolos' && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <h4 className="font-medium text-green-900">Selamat! Evaluasi Lolos</h4>
              </div>
              <p className="text-sm text-green-700">
                Penawaran Anda telah lolos tahap evaluasi harga. Silakan tunggu undangan untuk tahap selanjutnya (Negosiasi Kontrak).
              </p>
            </div>
          )}

          {evaluasi.statusEvaluasi === 'klarifikasi' && (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <h4 className="font-medium text-yellow-900">Diperlukan Klarifikasi</h4>
              </div>
              <p className="text-sm text-yellow-700">
                Silakan upload dokumen klarifikasi sesuai permintaan admin untuk melanjutkan proses evaluasi.
              </p>
              {evaluasi.deadlineKlarifikasi && (
                <p className="text-sm font-medium text-yellow-800 mt-2">
                  Deadline: {formatDateTime(evaluasi.deadlineKlarifikasi)}
                </p>
              )}
            </div>
          )}

          {evaluasi.statusEvaluasi === 'tidak-lolos' && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="h-4 w-4 text-red-600" />
                <h4 className="font-medium text-red-900">Evaluasi Tidak Lolos</h4>
              </div>
              <p className="text-sm text-red-700">
                Penawaran Anda tidak memenuhi syarat pada tahap evaluasi harga. Terima kasih atas partisipasi Anda.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between pt-4 border-t">
            <Button
              variant="outline"
              onClick={handleDownloadLaporan}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Download Laporan Lengkap
            </Button>

            <Button onClick={onClose}>
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LihatLaporanEvaluasiModal;
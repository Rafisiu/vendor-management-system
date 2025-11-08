import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  DollarSign, 
  Calendar, 
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Upload,
  Download,
  Eye,
  FileText,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { VendorEvaluasiHargaData } from '@/types/evaluasi-harga';

interface VendorEvaluasiHargaCardProps {
  evaluasi: VendorEvaluasiHargaData;
  onUploadKlarifikasi: (evaluasi: VendorEvaluasiHargaData) => void;
  onLihatLaporan: (evaluasi: VendorEvaluasiHargaData) => void;
  onDownloadLaporan: (evaluasi: VendorEvaluasiHargaData) => void;
}

const VendorEvaluasiHargaCard: React.FC<VendorEvaluasiHargaCardProps> = ({
  evaluasi,
  onUploadKlarifikasi,
  onLihatLaporan,
  onDownloadLaporan
}) => {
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
            Lolos Evaluasi Harga
          </Badge>
        );
      case 'klarifikasi':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Perlu Klarifikasi
          </Badge>
        );
      case 'tidak-lolos':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Tidak Lolos Evaluasi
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

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'menunggu-evaluasi':
        return 'border-l-4 border-l-blue-500';
      case 'lolos':
        return 'border-l-4 border-l-green-500';
      case 'klarifikasi':
        return 'border-l-4 border-l-yellow-500';
      case 'tidak-lolos':
        return 'border-l-4 border-l-red-500';
      case 'menunggu-review-klarifikasi':
        return 'border-l-4 border-l-purple-500';
      default:
        return 'border-l-4 border-l-gray-300';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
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

  const isDeadlineNear = () => {
    if (!evaluasi.deadlineKlarifikasi) return false;
    const deadline = new Date(evaluasi.deadlineKlarifikasi);
    const now = new Date();
    const diffTime = deadline.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3 && diffDays > 0;
  };

  const isDeadlineExpired = () => {
    if (!evaluasi.deadlineKlarifikasi) return false;
    const deadline = new Date(evaluasi.deadlineKlarifikasi);
    const now = new Date();
    return now > deadline;
  };

  const renderActionButtons = () => {
    switch (evaluasi.statusEvaluasi) {
      case 'menunggu-evaluasi':
        return (
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center mb-2">
              <Clock className="h-4 w-4 mr-2 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">Status:</span>
            </div>
            <p className="text-sm text-blue-700">Penawaran Anda sedang dievaluasi oleh Admin Procurement.</p>
          </div>
        );
      
      case 'lolos':
        return (
          <div className="space-y-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="flex items-center mb-2">
                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                <span className="text-sm font-medium text-green-800">Selanjutnya:</span>
              </div>
              <p className="text-sm text-green-700">📝 Akan diundang ke tahap Negosiasi Kontrak.</p>
            </div>
            <Button 
              onClick={() => onDownloadLaporan(evaluasi)}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Laporan Evaluasi
            </Button>
          </div>
        );
      
      case 'klarifikasi':
        return (
          <div className="space-y-3">
            {evaluasi.deadlineKlarifikasi && (
              <div className={`p-3 rounded-lg ${
                isDeadlineExpired() ? 'bg-red-50 border border-red-200' :
                isDeadlineNear() ? 'bg-orange-50 border border-orange-200' :
                'bg-yellow-50 border border-yellow-200'
              }`}>
                <div className="flex items-center mb-2">
                  <Clock className={`h-4 w-4 mr-2 ${
                    isDeadlineExpired() ? 'text-red-600' :
                    isDeadlineNear() ? 'text-orange-600' :
                    'text-yellow-600'
                  }`} />
                  <span className={`text-sm font-medium ${
                    isDeadlineExpired() ? 'text-red-800' :
                    isDeadlineNear() ? 'text-orange-800' :
                    'text-yellow-800'
                  }`}>
                    Deadline Klarifikasi:
                  </span>
                </div>
                <p className={`text-sm ${
                  isDeadlineExpired() ? 'text-red-700' :
                  isDeadlineNear() ? 'text-orange-700' :
                  'text-yellow-700'
                }`}>
                  {formatDateTime(evaluasi.deadlineKlarifikasi)}
                  {isDeadlineExpired() && ' (Terlewat)'}
                  {isDeadlineNear() && ' (Segera berakhir)'}
                </p>
              </div>
            )}
            
            <Button 
              onClick={() => onUploadKlarifikasi(evaluasi)}
              className="w-full"
              disabled={isDeadlineExpired()}
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Dokumen Klarifikasi
            </Button>
          </div>
        );
      
      case 'tidak-lolos':
        return (
          <Button 
            onClick={() => onDownloadLaporan(evaluasi)}
            variant="outline"
            className="w-full border-red-300 text-red-700 hover:bg-red-50"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Laporan Evaluasi
          </Button>
        );

      case 'menunggu-review-klarifikasi':
        return (
          <div className="space-y-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Clock className="h-4 w-4 mr-2 text-purple-600" />
                <span className="text-sm font-medium text-purple-800">Status:</span>
              </div>
              <p className="text-sm text-purple-700">Dokumen klarifikasi Anda sedang direview oleh Admin.</p>
            </div>
            <Button 
              onClick={() => onLihatLaporan(evaluasi)}
              variant="outline"
              className="w-full"
            >
              <Eye className="h-4 w-4 mr-2" />
              Lihat Detail Klarifikasi
            </Button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${getCardBorderClass(evaluasi.statusEvaluasi)}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              {evaluasi.namaPaket}
            </h3>
            {getStatusBadge(evaluasi.statusEvaluasi)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Info Dasar */}
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">Penawaran:</span>
            <span className="ml-1 font-semibold text-gray-900">{evaluasi.hargaPenawaran}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Package className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">HPS:</span>
            <span className="ml-1">{evaluasi.hps}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            {getSelisihIcon(evaluasi.selisihHPS)}
            <span className="font-medium ml-2">Selisih HPS:</span>
            <span className={`ml-1 font-semibold ${getSelisihColor(evaluasi.selisihHPS)}`}>
              {evaluasi.selisihHPS > 0 ? '+' : ''}{evaluasi.selisihHPS.toFixed(1)}%
            </span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">Submit:</span>
            <span className="ml-1">{formatDate(evaluasi.submitDate)}</span>
          </div>
          
          {evaluasi.evaluasiDate && (
            <div className="flex items-center text-sm text-gray-600">
              <FileText className="h-4 w-4 mr-2 text-gray-400" />
              <span className="font-medium">Evaluasi:</span>
              <span className="ml-1">{formatDate(evaluasi.evaluasiDate)}</span>
            </div>
          )}
        </div>

        {/* Catatan Admin */}
        {evaluasi.catatanAdmin && (
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-start">
              <FileText className="h-4 w-4 mr-2 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-700 mb-1">Catatan Admin:</p>
                <p className="text-sm text-blue-600">{evaluasi.catatanAdmin}</p>
              </div>
            </div>
          </div>
        )}

        {/* Dokumen yang sudah diupload untuk klarifikasi */}
        {evaluasi.dokumenKlarifikasi && evaluasi.dokumenKlarifikasi.length > 0 && (
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="flex items-start">
              <Upload className="h-4 w-4 mr-2 text-green-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-700 mb-1">Dokumen Klarifikasi Terkirim:</p>
                <div className="space-y-1">
                  {evaluasi.dokumenKlarifikasi.map((dok, index) => (
                    <p key={index} className="text-sm text-green-600">• {dok.nama}</p>
                  ))}
                </div>
                {evaluasi.uploadKlarifikasiDate && (
                  <p className="text-xs text-green-500 mt-1">
                    Upload: {formatDateTime(evaluasi.uploadKlarifikasiDate)}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-2">
          {renderActionButtons()}
        </div>
      </CardContent>
    </Card>
  );
};

export default VendorEvaluasiHargaCard;
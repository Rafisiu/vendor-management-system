import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package,
  DollarSign,
  Calendar,
  Trophy,
  XCircle,
  Clock,
  FileText,
  Tag,
  Download,
  Eye,
  AlertTriangle
} from 'lucide-react';
import { RiwayatPengadaanData } from '@/types/riwayat-pengadaan';

interface RiwayatPengadaanCardProps {
  riwayat: RiwayatPengadaanData;
  onLihatDetail: (riwayat: RiwayatPengadaanData) => void;
}

const RiwayatPengadaanCard: React.FC<RiwayatPengadaanCardProps> = ({
  riwayat,
  onLihatDetail
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'selesai':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            🟢 Selesai
          </Badge>
        );
      case 'dalam-proses':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            🟡 Dalam Proses
          </Badge>
        );
      case 'batal':
        return (
          <Badge variant="destructive">
            🔴 Batal
          </Badge>
        );
      case 'draft':
        return (
          <Badge variant="secondary">
            ⚪ Draft
          </Badge>
        );
      default:
        return null;
    }
  };

  const getHasilBadge = (hasil?: string) => {
    if (!hasil) return null;
    
    switch (hasil) {
      case 'menang':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <Trophy className="h-3 w-3 mr-1" />
            ✅ MENANG
          </Badge>
        );
      case 'kalah':
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-200">
            <XCircle className="h-3 w-3 mr-1" />
            ❌ KALAH
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string, hasil?: string) => {
    if (status === 'batal') return 'border-l-4 border-l-red-500';
    if (status === 'dalam-proses') return 'border-l-4 border-l-yellow-500';
    if (hasil === 'menang') return 'border-l-4 border-l-green-500';
    if (hasil === 'kalah') return 'border-l-4 border-l-red-400';
    return 'border-l-4 border-l-gray-300';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatDateRange = (mulai: string, selesai: string) => {
    return `${formatDate(mulai)} - ${formatDate(selesai)}`;
  };

  const getKlasifikasiBadge = (klasifikasi: string) => {
    const colorMap = {
      'Mikro': 'bg-blue-100 text-blue-800',
      'Kecil': 'bg-green-100 text-green-800', 
      'Menengah': 'bg-orange-100 text-orange-800',
      'Besar': 'bg-purple-100 text-purple-800'
    };
    
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${colorMap[klasifikasi as keyof typeof colorMap] || 'bg-gray-100 text-gray-800'}`}>
        🏷️ {klasifikasi}
      </span>
    );
  };

  const handleDownload = (file: string, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Download file:', file);
    // Implement download logic
  };

  const renderActionButton = () => {
    if (riwayat.status === 'batal') {
      return (
        <Button 
          onClick={() => onLihatDetail(riwayat)}
          variant="outline"
          className="w-full border-red-300 text-red-700 hover:bg-red-50"
        >
          <AlertTriangle className="h-4 w-4 mr-2" />
          ℹ️ Lihat Alasan Pembatalan
        </Button>
      );
    }

    if (riwayat.hasil === 'kalah') {
      return (
        <Button 
          onClick={() => onLihatDetail(riwayat)}
          variant="outline"
          className="w-full border-red-300 text-red-700 hover:bg-red-50"
        >
          <Eye className="h-4 w-4 mr-2" />
          📄 Lihat Detail Evaluasi
        </Button>
      );
    }

    if (riwayat.hasil === 'menang') {
      return (
        <Button 
          onClick={() => onLihatDetail(riwayat)}
          className="w-full bg-green-600 hover:bg-green-700"
        >
          <Eye className="h-4 w-4 mr-2" />
          📄 Lihat Detail Proyek
        </Button>
      );
    }

    return (
      <Button 
        onClick={() => onLihatDetail(riwayat)}
        variant="outline"
        className="w-full"
      >
        <Eye className="h-4 w-4 mr-2" />
        📄 Lihat Detail Proses
      </Button>
    );
  };

  return (
    <Card className={`hover:shadow-lg transition-all duration-200 ${getCardBorderClass(riwayat.status, riwayat.hasil)}`}>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-gray-900 flex items-start gap-2 mb-2">
                <Package className="h-5 w-5 text-gray-600 mt-0.5" />
                <span className="line-clamp-2">{riwayat.namaPaket}</span>
              </h3>
              <p className="text-sm text-gray-600 mb-2">#{riwayat.nomorPengadaan}</p>
            </div>
            <div className="flex flex-col gap-2 ml-4">
              {getStatusBadge(riwayat.status)}
              {getHasilBadge(riwayat.hasil)}
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">HPS:</span>
              <span className="font-medium text-green-600">{riwayat.hps}</span>
            </div>
            
            <div className="flex items-center gap-2">
              {getKlasifikasiBadge(riwayat.klasifikasi)}
            </div>
            
            <div className="flex items-center gap-2 sm:col-span-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">Pendaftaran:</span>
              <span className="font-medium">
                {formatDateRange(riwayat.periodePendaftaran.mulai, riwayat.periodePendaftaran.selesai)}
              </span>
            </div>
          </div>

          {/* Additional Info for Winners */}
          {riwayat.hasil === 'menang' && riwayat.nilaiKontrak && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 text-green-800">
                <Trophy className="h-4 w-4" />
                <span className="font-medium">Nilai Kontrak: {riwayat.nilaiKontrak}</span>
              </div>
            </div>
          )}

          {/* Catatan */}
          {riwayat.catatan && (
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="text-sm text-gray-700">
                <span className="font-medium">💬 Catatan: </span>
                {riwayat.catatan}
              </p>
            </div>
          )}

          {/* Dokumen */}
          {riwayat.dokumen.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-gray-600">📎 Dokumen:</span>
              {riwayat.dokumen.slice(0, 2).map((doc, index) => (
                <Button
                  key={index}
                  onClick={(e) => handleDownload(doc.file, e)}
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 px-2"
                >
                  <Download className="h-3 w-3 mr-1" />
                  📥 {doc.nama}
                </Button>
              ))}
              {riwayat.dokumen.length > 2 && (
                <span className="text-xs text-gray-500 py-1">
                  +{riwayat.dokumen.length - 2} lainnya
                </span>
              )}
            </div>
          )}

          {/* Action Button */}
          <div className="pt-2">
            {renderActionButton()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RiwayatPengadaanCard;
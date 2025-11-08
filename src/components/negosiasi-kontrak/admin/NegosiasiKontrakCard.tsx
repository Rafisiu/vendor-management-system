import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  DollarSign, 
  Calendar, 
  User,
  FileText,
  Handshake,
  CheckCircle,
  Clock,
  AlertCircle,
  Eye
} from 'lucide-react';
import { PengadaanKontrak } from '@/types/negosiasi-kontrak';

interface NegosiasiKontrakCardProps {
  kontrak: PengadaanKontrak;
  onLanjutkanNegosiasi: (kontrak: PengadaanKontrak) => void;
  onLihatKontrak: (kontrak: PengadaanKontrak) => void;
}

const NegosiasiKontrakCard: React.FC<NegosiasiKontrakCardProps> = ({
  kontrak,
  onLanjutkanNegosiasi,
  onLihatKontrak
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'belum-proses-kontrak':
        return (
          <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-200">
            <AlertCircle className="h-3 w-3 mr-1" />
            Belum Proses Kontrak
          </Badge>
        );
      case 'dalam-negosiasi':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
            <Handshake className="h-3 w-3 mr-1" />
            Dalam Negosiasi Kontrak
          </Badge>
        );
      case 'menunggu-persetujuan':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Persetujuan Vendor
          </Badge>
        );
      case 'kontrak-ditandatangani':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Kontrak Sudah Ditandatangani
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'belum-proses-kontrak':
        return 'border-l-4 border-l-gray-400';
      case 'dalam-negosiasi':
        return 'border-l-4 border-l-orange-500';
      case 'menunggu-persetujuan':
        return 'border-l-4 border-l-blue-500';
      case 'kontrak-ditandatangani':
        return 'border-l-4 border-l-green-500';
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

  const renderActionButton = () => {
    switch (kontrak.status) {
      case 'belum-proses-kontrak':
        return (
          <Button 
            onClick={() => onLanjutkanNegosiasi(kontrak)}
            className="w-full"
            disabled
          >
            <Handshake className="h-4 w-4 mr-2" />
            Mulai Negosiasi Kontrak
          </Button>
        );
      
      case 'dalam-negosiasi':
        return (
          <Button 
            onClick={() => onLanjutkanNegosiasi(kontrak)}
            className="w-full bg-orange-600 hover:bg-orange-700"
          >
            <Handshake className="h-4 w-4 mr-2" />
            Lanjutkan Negosiasi Kontrak
          </Button>
        );
      
      case 'menunggu-persetujuan':
        return (
          <Button 
            onClick={() => onLanjutkanNegosiasi(kontrak)}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            <Clock className="h-4 w-4 mr-2" />
            Kelola Draft Kontrak
          </Button>
        );
      
      case 'kontrak-ditandatangani':
        return (
          <Button 
            onClick={() => onLihatKontrak(kontrak)}
            variant="outline"
            className="w-full"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Dokumen Kontrak
          </Button>
        );
      
      default:
        return null;
    }
  };

  const renderStatusInfo = () => {
    if (kontrak.status === 'menunggu-persetujuan' && kontrak.negosiasi?.tanggalKirimDraft) {
      return (
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="flex items-start">
            <Clock className="h-4 w-4 mr-2 text-blue-400 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-700 mb-1">Status Draft:</p>
              <p className="text-sm text-blue-600">
                Dikirim ke vendor pada {formatDate(kontrak.negosiasi.tanggalKirimDraft)}
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (kontrak.status === 'kontrak-ditandatangani' && kontrak.negosiasi?.tanggalPersetujuan) {
      return (
        <div className="p-3 bg-green-50 rounded-lg">
          <div className="flex items-start">
            <CheckCircle className="h-4 w-4 mr-2 text-green-400 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-green-700 mb-1">Kontrak Aktif:</p>
              <p className="text-sm text-green-600">
                Efektif: {kontrak.negosiasi.tanggalKontrakEfektif ? formatDate(kontrak.negosiasi.tanggalKontrakEfektif) : '-'}
              </p>
              <p className="text-sm text-green-600">
                Nilai: {kontrak.negosiasi.nilaiKontrakDisepakati || kontrak.vendorPemenang.hargaPenawaran}
              </p>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${getCardBorderClass(kontrak.status)}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              📦 {kontrak.namaPaket}
            </h3>
            {getStatusBadge(kontrak.status)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Info Dasar */}
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">💰 HPS:</span>
            <span className="ml-1 font-semibold text-gray-900">{kontrak.hps}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Package className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">🏷️ Klasifikasi:</span>
            <span className="ml-1">{kontrak.klasifikasi}</span>
          </div>
          
          {kontrak.jadwalPendaftaran && (
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-2 text-gray-400" />
              <span className="font-medium">📅 Jadwal:</span>
              <span className="ml-1">
                {formatDate(kontrak.jadwalPendaftaran.mulai)} – {formatDate(kontrak.jadwalPendaftaran.selesai)}
              </span>
            </div>
          )}
          
          <div className="flex items-center text-sm text-gray-600">
            <User className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">👥 Vendor Pemenang:</span>
            <span className="ml-1 font-medium text-blue-600">{kontrak.vendorPemenang.nama}</span>
          </div>

          {kontrak.vendorPemenang.hargaPenawaran && (
            <div className="flex items-center text-sm text-gray-600">
              <DollarSign className="h-4 w-4 mr-2 text-gray-400" />
              <span className="font-medium">💰 Penawaran:</span>
              <span className="ml-1 font-semibold text-green-600">{kontrak.vendorPemenang.hargaPenawaran}</span>
            </div>
          )}
        </div>

        {/* Status Info */}
        {renderStatusInfo()}

        {/* Action Button */}
        <div className="pt-2">
          {renderActionButton()}
        </div>
      </CardContent>
    </Card>
  );
};

export default NegosiasiKontrakCard;
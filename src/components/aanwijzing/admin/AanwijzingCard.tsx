import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  DollarSign, 
  Calendar, 
  Tag,
  Users,
  Send,
  Eye,
  Upload,
  FileText,
  MapPin,
  Clock
} from 'lucide-react';
import { AanwijzingPengadaan } from '@/types/aanwijzing';

interface AanwijzingCardProps {
  pengadaan: AanwijzingPengadaan;
  onKirimUndangan: (pengadaan: AanwijzingPengadaan) => void;
  onLihatDetail: (pengadaan: AanwijzingPengadaan) => void;
  onUploadNotulen: (pengadaan: AanwijzingPengadaan) => void;
  onLihatRiwayat: (pengadaanId: string) => void;
}

const AanwijzingCard: React.FC<AanwijzingCardProps> = ({
  pengadaan,
  onKirimUndangan,
  onLihatDetail,
  onUploadNotulen,
  onLihatRiwayat
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'belum-dikirim':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <Clock className="h-3 w-3 mr-1" />
            Belum Dikirim Undangan Aanwijzing
          </Badge>
        );
      case 'undangan-dikirim':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <Send className="h-3 w-3 mr-1" />
            Undangan Telah Dikirim
          </Badge>
        );
      case 'selesai':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
            <FileText className="h-3 w-3 mr-1" />
            Selesai
          </Badge>
        );
      case 'dibatalkan':
        return (
          <Badge variant="destructive">
            <FileText className="h-3 w-3 mr-1" />
            Batal
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'belum-dikirim':
        return 'border-l-4 border-l-yellow-500';
      case 'undangan-dikirim':
        return 'border-l-4 border-l-green-500';
      case 'selesai':
        return 'border-l-4 border-l-blue-500';
      case 'dibatalkan':
        return 'border-l-4 border-l-red-500';
      default:
        return 'border-l-4 border-l-gray-300';
    }
  };

  const getVendorHadirCount = () => {
    return pengadaan.vendorLolos.filter(v => v.status === 'akan-hadir').length;
  };

  const renderActionButtons = () => {
    switch (pengadaan.status) {
      case 'belum-dikirim':
        return (
          <Button 
            onClick={() => onKirimUndangan(pengadaan)}
            className="w-full"
          >
            <Send className="h-4 w-4 mr-2" />
            Kirim Undangan Aanwijzing
          </Button>
        );
      
      case 'undangan-dikirim':
        return (
          <div className="flex gap-2">
            <Button 
              variant="outline"
              onClick={() => onLihatDetail(pengadaan)}
              className="flex-1"
            >
              <Eye className="h-4 w-4 mr-2" />
              Lihat Detail Aanwijzing
            </Button>
            {!pengadaan.notulenFile && (
              <Button 
                onClick={() => onUploadNotulen(pengadaan)}
                className="flex-1"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Notulen
              </Button>
            )}
          </div>
        );
      
      case 'selesai':
        return (
          <Button 
            variant="outline"
            onClick={() => onLihatRiwayat(pengadaan.id)}
            className="w-full"
          >
            <FileText className="h-4 w-4 mr-2" />
            Lihat Laporan Aanwijzing
          </Button>
        );
      
      case 'dibatalkan':
        return (
          <Button 
            variant="outline"
            onClick={() => onLihatRiwayat(pengadaan.id)}
            className="w-full"
          >
            <FileText className="h-4 w-4 mr-2" />
            Lihat Riwayat
          </Button>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${getCardBorderClass(pengadaan.status)}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              {pengadaan.namaPaket}
            </h3>
            {getStatusBadge(pengadaan.status)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Info Dasar */}
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">HPS:</span>
            <span className="ml-1 font-semibold text-gray-900">{pengadaan.hps}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Tag className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">Klasifikasi:</span>
            <span className="ml-1">{pengadaan.klasifikasi}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">Pendaftaran:</span>
            <span className="ml-1">{pengadaan.jadwalPendaftaran.mulai} – {pengadaan.jadwalPendaftaran.selesai}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Users className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">
              {pengadaan.status === 'belum-dikirim' ? 'Vendor Lolos:' : 'Vendor Konfirmasi Hadir:'}
            </span>
            <span className="ml-1 font-semibold text-blue-600">
              {pengadaan.status === 'belum-dikirim' 
                ? pengadaan.vendorLolos.length
                : `${getVendorHadirCount()}/${pengadaan.vendorLolos.length}`
              }
            </span>
          </div>
        </div>

        {/* Info Jadwal Aanwijzing (jika sudah ada) */}
        {pengadaan.jadwalAanwijzing && (
          <div className="p-3 bg-blue-50 rounded-lg space-y-2">
            <h4 className="font-medium text-blue-900 text-sm">Jadwal Aanwijzing:</h4>
            <div className="text-sm text-blue-700 space-y-1">
              <div className="flex items-center">
                <Calendar className="h-3 w-3 mr-2" />
                {new Date(pengadaan.jadwalAanwijzing.tanggal).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}, {pengadaan.jadwalAanwijzing.waktu}
              </div>
              <div className="flex items-center">
                <MapPin className="h-3 w-3 mr-2" />
                {pengadaan.jadwalAanwijzing.lokasi}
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

export default AanwijzingCard;
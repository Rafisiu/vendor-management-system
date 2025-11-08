import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  DollarSign, 
  Calendar, 
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  FileText,
  MessageSquare
} from 'lucide-react';
import { VendorAanwijzingUndangan } from '@/types/aanwijzing';

interface VendorAanwijzingCardProps {
  undangan: VendorAanwijzingUndangan;
  onKonfirmasiKehadiran: (undangan: VendorAanwijzingUndangan) => void;
  onDownloadDokumen: (undangan: VendorAanwijzingUndangan) => void;
  onDownloadNotulen: (undangan: VendorAanwijzingUndangan) => void;
}

const VendorAanwijzingCard: React.FC<VendorAanwijzingCardProps> = ({
  undangan,
  onKonfirmasiKehadiran,
  onDownloadDokumen,
  onDownloadNotulen
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'belum-konfirmasi':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <Clock className="h-3 w-3 mr-1" />
            Belum Konfirmasi
          </Badge>
        );
      case 'akan-hadir':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Akan Hadir
          </Badge>
        );
      case 'tidak-hadir':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Tidak Hadir
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'belum-konfirmasi':
        return 'border-l-4 border-l-yellow-500';
      case 'akan-hadir':
        return 'border-l-4 border-l-green-500';
      case 'tidak-hadir':
        return 'border-l-4 border-l-red-500';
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

  const renderActionButtons = () => {
    if (undangan.status === 'belum-konfirmasi') {
      return (
        <div className="flex gap-2">
          <Button 
            onClick={() => onKonfirmasiKehadiran(undangan)}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Akan Hadir
          </Button>
          <Button 
            onClick={() => onKonfirmasiKehadiran(undangan)}
            variant="destructive"
            className="flex-1"
          >
            <XCircle className="h-4 w-4 mr-2" />
            Tidak Hadir
          </Button>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-2">
        {undangan.dokumenPenjelasan && (
          <Button 
            variant="outline"
            onClick={() => onDownloadDokumen(undangan)}
            className="w-full"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Dokumen Penjelasan
          </Button>
        )}
        
        {undangan.notulenFile && (
          <Button 
            variant="outline"
            onClick={() => onDownloadNotulen(undangan)}
            className="w-full"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Notulen
          </Button>
        )}
      </div>
    );
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${getCardBorderClass(undangan.status)}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              {undangan.namaPaket}
            </h3>
            {getStatusBadge(undangan.status)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Info Dasar */}
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">HPS:</span>
            <span className="ml-1 font-semibold text-gray-900">{undangan.hps}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">Jadwal Aanwijzing:</span>
            <span className="ml-1">{formatDate(undangan.jadwalAanwijzing.tanggal)}, {undangan.jadwalAanwijzing.waktu}</span>
          </div>
          
          <div className="flex items-start text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-gray-400 mt-0.5" />
            <div>
              <span className="font-medium">Lokasi:</span>
              <p className="mt-1">{undangan.jadwalAanwijzing.lokasi}</p>
            </div>
          </div>
        </div>

        {/* Konfirmasi Info */}
        {undangan.konfirmasiDate && (
          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
            Dikonfirmasi: {new Date(undangan.konfirmasiDate).toLocaleString('id-ID')}
            {undangan.alasanTidakHadir && (
              <p className="mt-1 text-red-600">Alasan: {undangan.alasanTidakHadir}</p>
            )}
          </div>
        )}

        {/* Catatan Admin */}
        {undangan.catatanAdmin && (
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-start">
              <MessageSquare className="h-4 w-4 mr-2 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-700 mb-1">Catatan:</p>
                <p className="text-sm text-blue-600">{undangan.catatanAdmin}</p>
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

export default VendorAanwijzingCard;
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
  Eye,
  FileText,
  AlertCircle,
  CheckCircle,
  Minus
} from 'lucide-react';
import { PengadaanSanggahan } from '@/types/sanggahan';

interface SangganhanCardProps {
  pengadaan: PengadaanSanggahan;
  onLihatSanggahan: (pengadaan: PengadaanSanggahan) => void;
  onLihatRiwayat: (pengadaan: PengadaanSanggahan) => void;
}

const SangganhanCard: React.FC<SangganhanCardProps> = ({
  pengadaan,
  onLihatSanggahan,
  onLihatRiwayat
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'sanggahan-baru':
        return (
          <Badge variant="destructive">
            <AlertCircle className="h-3 w-3 mr-1" />
            {pengadaan.jumlahSangganhanBaru} Sanggahan Baru
          </Badge>
        );
      case 'sanggahan-ditangani':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Sanggahan Ditangani
          </Badge>
        );
      case 'tidak-ada-sanggahan':
        return (
          <Badge variant="secondary">
            <Minus className="h-3 w-3 mr-1" />
            Tidak Ada Sanggahan
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'sanggahan-baru':
        return 'border-l-4 border-l-red-500';
      case 'sanggahan-ditangani':
        return 'border-l-4 border-l-green-500';
      case 'tidak-ada-sanggahan':
        return 'border-l-4 border-l-gray-300';
      default:
        return 'border-l-4 border-l-gray-300';
    }
  };

  const getVendorSanggahText = () => {
    if (pengadaan.totalSanggahan === 0) {
      return '-';
    } else if (pengadaan.totalSanggahan === 1) {
      return `1 (${pengadaan.sanggahan[0]?.namaVendor})`;
    } else {
      return pengadaan.totalSanggahan.toString();
    }
  };

  const renderActionButtons = () => {
    switch (pengadaan.status) {
      case 'sanggahan-baru':
        return (
          <Button 
            onClick={() => onLihatSanggahan(pengadaan)}
            className="w-full"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Surat Sanggahan
          </Button>
        );
      
      case 'sanggahan-ditangani':
        return (
          <Button 
            onClick={() => onLihatRiwayat(pengadaan)}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            <FileText className="h-4 w-4 mr-2" />
            Lihat Riwayat Sanggahan
          </Button>
        );
      
      case 'tidak-ada-sanggahan':
        return (
          <div className="text-center text-gray-500 text-sm py-2">
            Tidak ada sanggahan untuk paket ini
          </div>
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
            <span className="font-medium">Vendor Sanggah:</span>
            <span className="ml-1 font-semibold text-blue-600">{getVendorSanggahText()}</span>
          </div>
        </div>

        {/* Status Info */}
        {pengadaan.status === 'sanggahan-baru' && (
          <div className="p-3 bg-red-50 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <h4 className="font-medium text-red-900 text-sm">Memerlukan Perhatian!</h4>
            </div>
            <p className="text-sm text-red-700">
              Terdapat {pengadaan.jumlahSangganhanBaru} sanggahan baru yang perlu ditinjau dan ditanggapi.
            </p>
          </div>
        )}

        {pengadaan.status === 'sanggahan-ditangani' && (
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <h4 className="font-medium text-green-900 text-sm">Sanggahan Selesai Ditangani</h4>
            </div>
            <p className="text-sm text-green-700">
              Semua sanggahan ({pengadaan.totalSanggahan}) telah ditanggapi dan diarsipkan.
            </p>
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

export default SangganhanCard;
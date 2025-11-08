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
  BarChart3,
  FileText,
  Clock,
  CheckCircle
} from 'lucide-react';
import { EvaluasiHargaPengadaan } from '@/types/evaluasi-harga';

interface EvaluasiHargaCardProps {
  pengadaan: EvaluasiHargaPengadaan;
  onEvaluasiHarga: (pengadaan: EvaluasiHargaPengadaan) => void;
  onLihatHasilEvaluasi: (pengadaan: EvaluasiHargaPengadaan) => void;
}

const EvaluasiHargaCard: React.FC<EvaluasiHargaCardProps> = ({
  pengadaan,
  onEvaluasiHarga,
  onLihatHasilEvaluasi
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'dalam-evaluasi':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <Clock className="h-3 w-3 mr-1" />
            Dalam Evaluasi Harga
          </Badge>
        );
      case 'evaluasi-selesai':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Evaluasi Selesai
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'dalam-evaluasi':
        return 'border-l-4 border-l-yellow-500';
      case 'evaluasi-selesai':
        return 'border-l-4 border-l-green-500';
      default:
        return 'border-l-4 border-l-gray-300';
    }
  };

  const getVendorCount = () => {
    return pengadaan.vendorEvaluasi.length;
  };

  const getEvaluasiStats = () => {
    const lolos = pengadaan.vendorEvaluasi.filter(v => v.statusEvaluasi === 'lolos').length;
    const klarifikasi = pengadaan.vendorEvaluasi.filter(v => v.statusEvaluasi === 'klarifikasi').length;
    const tidakLolos = pengadaan.vendorEvaluasi.filter(v => v.statusEvaluasi === 'tidak-lolos').length;
    const belumEvaluasi = pengadaan.vendorEvaluasi.filter(v => v.statusEvaluasi === 'belum-dievaluasi').length;
    
    return { lolos, klarifikasi, tidakLolos, belumEvaluasi };
  };

  const renderActionButtons = () => {
    switch (pengadaan.status) {
      case 'dalam-evaluasi':
        return (
          <Button 
            onClick={() => onEvaluasiHarga(pengadaan)}
            className="w-full"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Evaluasi Harga Vendor
          </Button>
        );
      
      case 'evaluasi-selesai':
        return (
          <Button 
            onClick={() => onLihatHasilEvaluasi(pengadaan)}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            <FileText className="h-4 w-4 mr-2" />
            Lihat Hasil Evaluasi
          </Button>
        );
      
      default:
        return null;
    }
  };

  const stats = getEvaluasiStats();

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
            <span className="font-medium">Vendor:</span>
            <span className="ml-1 font-semibold text-blue-600">{getVendorCount()}</span>
          </div>
        </div>

        {/* Progress Evaluasi */}
        {pengadaan.status === 'evaluasi-selesai' && (
          <div className="p-3 bg-blue-50 rounded-lg space-y-2">
            <h4 className="font-medium text-blue-900 text-sm">Hasil Evaluasi:</h4>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">{stats.lolos}</div>
                <div className="text-green-700">Lolos</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-orange-600">{stats.klarifikasi}</div>
                <div className="text-orange-700">Klarifikasi</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-red-600">{stats.tidakLolos}</div>
                <div className="text-red-700">Tidak Lolos</div>
              </div>
            </div>
          </div>
        )}

        {pengadaan.status === 'dalam-evaluasi' && (
          <div className="p-3 bg-yellow-50 rounded-lg space-y-2">
            <h4 className="font-medium text-yellow-900 text-sm">Progress Evaluasi:</h4>
            <div className="flex justify-between items-center text-sm">
              <span className="text-yellow-700">Belum dievaluasi:</span>
              <span className="font-semibold text-yellow-800">{stats.belumEvaluasi} vendor</span>
            </div>
            <div className="w-full bg-yellow-200 rounded-full h-2">
              <div 
                className="bg-yellow-600 h-2 rounded-full transition-all"
                style={{ 
                  width: `${((getVendorCount() - stats.belumEvaluasi) / getVendorCount()) * 100}%` 
                }}
              ></div>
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

export default EvaluasiHargaCard;
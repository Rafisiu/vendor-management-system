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
  BarChart3,
  FileText,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { QuotationPengadaan } from '@/types/quotation';

interface QuotationPengadaanCardProps {
  pengadaan: QuotationPengadaan;
  onLihatQuotationVendor: (pengadaan: QuotationPengadaan) => void;
  onEvaluasiHarga: (pengadaan: QuotationPengadaan) => void;
  onLihatRiwayat: (pengadaanId: string) => void;
}

const QuotationPengadaanCard: React.FC<QuotationPengadaanCardProps> = ({
  pengadaan,
  onLihatQuotationVendor,
  onEvaluasiHarga,
  onLihatRiwayat
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu-review':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Review Quotation
          </Badge>
        );
      case 'semua-diterima':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Semua Quotation Diterima
          </Badge>
        );
      case 'ada-revisi':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
            <XCircle className="h-3 w-3 mr-1" />
            Ada Quotation Ditolak
          </Badge>
        );
      case 'dibatalkan':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Batal
          </Badge>
        );
      default:
        return null;
    }
  };

  const getCardBorderClass = (status: string) => {
    switch (status) {
      case 'menunggu-review':
        return 'border-l-4 border-l-yellow-500';
      case 'semua-diterima':
        return 'border-l-4 border-l-green-500';
      case 'ada-revisi':
        return 'border-l-4 border-l-orange-500';
      case 'dibatalkan':
        return 'border-l-4 border-l-red-500';
      default:
        return 'border-l-4 border-l-gray-300';
    }
  };

  const getVendorSubmitCount = () => {
    return pengadaan.vendorQuotations.length;
  };

  const renderActionButtons = () => {
    switch (pengadaan.status) {
      case 'menunggu-review':
      case 'ada-revisi':
        return (
          <Button 
            onClick={() => onLihatQuotationVendor(pengadaan)}
            className="w-full"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Quotation Vendor
          </Button>
        );
      
      case 'semua-diterima':
        return (
          <Button 
            onClick={() => onEvaluasiHarga(pengadaan)}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Evaluasi Harga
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
            <span className="font-medium">Vendor Submit:</span>
            <span className="ml-1 font-semibold text-blue-600">
              {getVendorSubmitCount()}
            </span>
          </div>
        </div>

        {/* Summary Quotation (jika ada) */}
        {pengadaan.vendorQuotations.length > 0 && (
          <div className="p-3 bg-blue-50 rounded-lg space-y-2">
            <h4 className="font-medium text-blue-900 text-sm">Rangkuman Quotation:</h4>
            <div className="text-sm text-blue-700 space-y-1">
              {pengadaan.status === 'semua-diterima' && (
                <div className="flex items-center justify-between">
                  <span>Harga Terendah:</span>
                  <span className="font-semibold">
                    {Math.min(...pengadaan.vendorQuotations.map(v => 
                      parseInt(v.hargaPenawaran.replace(/\D/g, ''))
                    )).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' }).replace('IDR', 'Rp')}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span>Total Submit:</span>
                <span className="font-semibold">{pengadaan.vendorQuotations.length} vendor</span>
              </div>
              {pengadaan.status === 'ada-revisi' && (
                <div className="flex items-center justify-between">
                  <span>Perlu Revisi:</span>
                  <span className="font-semibold text-orange-700">
                    {pengadaan.vendorQuotations.filter(v => v.status === 'ditolak').length} vendor
                  </span>
                </div>
              )}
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

export default QuotationPengadaanCard;
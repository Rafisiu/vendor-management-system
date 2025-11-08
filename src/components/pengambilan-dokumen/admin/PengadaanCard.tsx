import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Eye, 
  FileCheck, 
  BarChart3, 
  FileText, 
  Calendar,
  DollarSign,
  Users,
  Package
} from 'lucide-react';
import { PengadaanDokumen, StatusBadgeType } from '@/types/pengambilan-dokumen';

interface PengadaanCardProps {
  pengadaan: PengadaanDokumen;
  onLihatDokumen: (pengadaanId: string) => void;
  onReviewHasil: (pengadaanId: string) => void;
  onEvaluasiHarga: (pengadaanId: string) => void;
  onLihatRiwayat: (pengadaanId: string) => void;
  onLihatLaporan: (pengadaanId: string) => void;
}

const PengadaanCard: React.FC<PengadaanCardProps> = ({
  pengadaan,
  onLihatDokumen,
  onReviewHasil,
  onEvaluasiHarga,
  onLihatRiwayat,
  onLihatLaporan
}) => {
  const getStatusBadge = (status: string): StatusBadgeType => {
    switch (status) {
      case 'menunggu-review':
        return {
          variant: 'warning',
          text: 'Menunggu Review Dokumen Vendor',
          icon: '🟡'
        };
      case 'diverifikasi':
        return {
          variant: 'success',
          text: 'Semua Dokumen Diverifikasi',
          icon: '🟢'
        };
      case 'dibatalkan':
        return {
          variant: 'destructive',
          text: 'Dibatalkan',
          icon: '🟥'
        };
      case 'selesai':
        return {
          variant: 'success',
          text: 'Selesai',
          icon: '🟢'
        };
      default:
        return {
          variant: 'default',
          text: status,
          icon: '⚪'
        };
    }
  };

  const getKlasifikasiBadge = (klasifikasi: string) => {
    const colors = {
      'Mikro': 'bg-blue-100 text-blue-800',
      'Kecil': 'bg-green-100 text-green-800',
      'Menengah': 'bg-yellow-100 text-yellow-800',
      'Besar': 'bg-purple-100 text-purple-800'
    };
    return colors[klasifikasi as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const statusBadge = getStatusBadge(pengadaan.status);

  const renderActionButtons = () => {
    switch (pengadaan.status) {
      case 'menunggu-review':
        return (
          <Button 
            onClick={() => onLihatDokumen(pengadaan.id)}
            className="w-full"
          >
            <Eye className="h-4 w-4 mr-2" />
            Lihat Dokumen Vendor
          </Button>
        );
      
      case 'diverifikasi':
        return (
          <div className="flex gap-2">
            <Button 
              onClick={() => onReviewHasil(pengadaan.id)}
              variant="outline"
              className="flex-1"
            >
              <FileCheck className="h-4 w-4 mr-2" />
              Review Hasil
            </Button>
            <Button 
              onClick={() => onEvaluasiHarga(pengadaan.id)}
              className="flex-1"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Lihat Evaluasi Harga
            </Button>
          </div>
        );
      
      case 'dibatalkan':
        return (
          <Button 
            onClick={() => onLihatRiwayat(pengadaan.id)}
            variant="outline"
            className="w-full"
          >
            <FileText className="h-4 w-4 mr-2" />
            Lihat Riwayat
          </Button>
        );
      
      case 'selesai':
        return (
          <Button 
            onClick={() => onLihatLaporan(pengadaan.id)}
            variant="outline"
            className="w-full"
          >
            <FileText className="h-4 w-4 mr-2" />
            Lihat Laporan Evaluasi
          </Button>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-900">Nama Paket:</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-3 leading-tight">
                {pengadaan.namaPaket}
              </h3>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-600" />
              <span className="text-gray-600">HPS:</span>
              <span className="font-semibold text-green-600">{pengadaan.hps}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Klasifikasi:</span>
              <Badge 
                variant="outline" 
                className={`${getKlasifikasiBadge(pengadaan.klasifikasi)} border-0`}
              >
                {pengadaan.klasifikasi}
              </Badge>
            </div>
            
            <div className="flex items-center gap-2 md:col-span-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="text-gray-600">Pendaftaran:</span>
              <span className="font-medium">
                {pengadaan.jadwalPendaftaran.mulai} – {pengadaan.jadwalPendaftaran.selesai}
              </span>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="text-gray-600 text-sm">Status:</span>
            <Badge variant={statusBadge.variant} className="flex items-center gap-1">
              <span>{statusBadge.icon}</span>
              {statusBadge.text}
            </Badge>
          </div>

          {/* Vendor Count */}
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-gray-500" />
            <span className="text-gray-600">Jumlah Vendor Upload:</span>
            <span className="font-semibold text-blue-600">{pengadaan.jumlahVendorUpload}</span>
            {pengadaan.totalVendor && (
              <span className="text-gray-500">/ {pengadaan.totalVendor}</span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-2">
            {renderActionButtons()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PengadaanCard;
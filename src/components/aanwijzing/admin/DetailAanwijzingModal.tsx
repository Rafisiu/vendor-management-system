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
  Calendar, 
  MapPin, 
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Upload,
  FileText,
  Building2
} from 'lucide-react';
import { AanwijzingPengadaan } from '@/types/aanwijzing';

interface DetailAanwijzingModalProps {
  isOpen: boolean;
  onClose: () => void;
  pengadaan: AanwijzingPengadaan | null;
  onUploadNotulen: () => void;
}

const DetailAanwijzingModal: React.FC<DetailAanwijzingModalProps> = ({
  isOpen,
  onClose,
  pengadaan,
  onUploadNotulen
}) => {
  if (!pengadaan || !pengadaan.jadwalAanwijzing) return null;

  const getVendorStatusIcon = (status: string) => {
    switch (status) {
      case 'akan-hadir':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'tidak-hadir':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'belum-konfirmasi':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getVendorStatusBadge = (status: string) => {
    switch (status) {
      case 'akan-hadir':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            Akan Hadir
          </Badge>
        );
      case 'tidak-hadir':
        return (
          <Badge variant="destructive">
            Tidak Hadir
          </Badge>
        );
      case 'belum-konfirmasi':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            Belum Konfirmasi
          </Badge>
        );
      default:
        return null;
    }
  };

  const hadirCount = pengadaan.vendorLolos.filter(v => v.status === 'akan-hadir').length;
  const tidakHadirCount = pengadaan.vendorLolos.filter(v => v.status === 'tidak-hadir').length;
  const belumKonfirmasiCount = pengadaan.vendorLolos.filter(v => v.status === 'belum-konfirmasi').length;

  const handleDownloadDokumen = () => {
    // Implement download logic
    console.log('Download dokumen penjelasan');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Detail Aanwijzing
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Paket:</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-4">{pengadaan.namaPaket}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                <div>
                  <span className="text-sm text-gray-600">Jadwal:</span>
                  <p className="font-medium">
                    {new Date(pengadaan.jadwalAanwijzing.tanggal).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}, {pengadaan.jadwalAanwijzing.waktu}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-blue-600 mt-1" />
                <div>
                  <span className="text-sm text-gray-600">Lokasi:</span>
                  <p className="font-medium">{pengadaan.jadwalAanwijzing.lokasi}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
              <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-green-900">{hadirCount}</p>
              <p className="text-sm text-green-800">Akan Hadir</p>
            </div>
            
            <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
              <XCircle className="h-6 w-6 text-red-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-red-900">{tidakHadirCount}</p>
              <p className="text-sm text-red-800">Tidak Hadir</p>
            </div>
            
            <div className="text-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <Clock className="h-6 w-6 text-yellow-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-yellow-900">{belumKonfirmasiCount}</p>
              <p className="text-sm text-yellow-800">Belum Konfirmasi</p>
            </div>
          </div>

          {/* Daftar Vendor */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Daftar Vendor Undangan:
            </h4>
            <div className="space-y-3">
              {pengadaan.vendorLolos.map((vendor, index) => (
                <div key={vendor.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {index + 1}
                    </div>
                    <Building2 className="h-4 w-4 text-gray-500" />
                    <span className="font-medium text-gray-900">{vendor.nama}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {getVendorStatusIcon(vendor.status)}
                    {getVendorStatusBadge(vendor.status)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dokumen & Notulen */}
          <div className="space-y-4">
            {pengadaan.dokumenPenjelasan && (
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-900">Dokumen Penjelasan</span>
                </div>
                <Button size="sm" variant="outline" onClick={handleDownloadDokumen}>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            )}

            {/* Notulen Section */}
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-gray-600" />
                  <span className="font-medium text-gray-900">Notulen Aanwijzing</span>
                </div>
                {pengadaan.notulenFile ? (
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Sudah Upload
                  </Badge>
                ) : (
                  <Badge className="bg-yellow-100 text-yellow-800">
                    <Clock className="h-3 w-3 mr-1" />
                    Belum Upload
                  </Badge>
                )}
              </div>
              
              {pengadaan.notulenFile ? (
                <div className="mt-2 p-2 bg-white rounded border">
                  <p className="text-sm text-gray-600">File: {pengadaan.notulenFile}</p>
                  {pengadaan.uploadNotulenDate && (
                    <p className="text-xs text-gray-500">
                      Upload: {new Date(pengadaan.uploadNotulenDate).toLocaleString('id-ID')}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-600 mt-2">
                  Notulen belum diupload. Silakan upload setelah acara aanwijzing selesai.
                </p>
              )}
            </div>
          </div>

          {/* Catatan Tambahan */}
          {pengadaan.catatanTambahan && (
            <div className="p-3 bg-yellow-50 rounded-lg">
              <h4 className="font-medium text-yellow-900 mb-2">Catatan Tambahan:</h4>
              <p className="text-sm text-yellow-800">{pengadaan.catatanTambahan}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Tutup
            </Button>
            {!pengadaan.notulenFile && (
              <Button onClick={onUploadNotulen}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Berita Acara
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DetailAanwijzingModal;
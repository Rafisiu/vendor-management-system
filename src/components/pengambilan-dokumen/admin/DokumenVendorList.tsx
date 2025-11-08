import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Eye, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock,
  Building2,
  Upload,
  Calendar
} from 'lucide-react';
import { DokumenVendor } from '@/types/pengambilan-dokumen';

interface DokumenVendorListProps {
  pengadaanNama: string;
  jadwalPendaftaran: string;
  dokumenVendorList: DokumenVendor[];
  onReviewDokumen: (dokumenVendor: DokumenVendor) => void;
  onLihatDetail: (dokumenVendor: DokumenVendor) => void;
}

const DokumenVendorList: React.FC<DokumenVendorListProps> = ({
  pengadaanNama,
  jadwalPendaftaran,
  dokumenVendorList,
  onReviewDokumen,
  onLihatDetail
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu-review':
        return {
          variant: 'warning' as const,
          icon: <Clock className="h-3 w-3" />,
          text: 'Menunggu Review'
        };
      case 'diterima':
        return {
          variant: 'success' as const,
          icon: <CheckCircle className="h-3 w-3" />,
          text: 'Diterima'
        };
      case 'ditolak':
        return {
          variant: 'destructive' as const,
          icon: <XCircle className="h-3 w-3" />,
          text: 'Ditolak'
        };
      case 'tidak-lengkap':
        return {
          variant: 'destructive' as const,
          icon: <XCircle className="h-3 w-3" />,
          text: 'Tidak Lengkap'
        };
      default:
        return {
          variant: 'default' as const,
          icon: <Clock className="h-3 w-3" />,
          text: status
        };
    }
  };

  const getActionButton = (dokumen: DokumenVendor) => {
    switch (dokumen.status) {
      case 'menunggu-review':
      case 'tidak-lengkap':
        return (
          <Button 
            size="sm" 
            onClick={() => onReviewDokumen(dokumen)}
          >
            <Eye className="h-4 w-4 mr-2" />
            Review
          </Button>
        );
      case 'diterima':
      case 'ditolak':
        return (
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => onLihatDetail(dokumen)}
          >
            <FileText className="h-4 w-4 mr-2" />
            Lihat Detail
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Detail Pengadaan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Paket:</span>
              <p className="font-semibold text-gray-900 mt-1">{pengadaanNama}</p>
            </div>
            <div>
              <span className="text-gray-600">Jadwal:</span>
              <p className="font-medium mt-1 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                {jadwalPendaftaran}
              </p>
            </div>
            <div>
              <span className="text-gray-600">Vendor Upload:</span>
              <p className="font-semibold text-blue-600 mt-1">{dokumenVendorList.length}</p>
            </div>
            <div>
              <span className="text-gray-600">Status:</span>
              <Badge variant="warning" className="mt-1">
                <Clock className="h-3 w-3 mr-1" />
                Dalam Review
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dokumen Vendor List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Daftar Dokumen Vendor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dokumenVendorList.map((dokumen) => {
              const statusBadge = getStatusBadge(dokumen.status);
              const jumlahDokumen = dokumen.dokumenList.filter(doc => doc.uploaded).length;
              const totalDokumen = dokumen.dokumenList.length;

              return (
                <div 
                  key={dokumen.id}
                  className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Building2 className="h-4 w-4 text-gray-500" />
                        <h3 className="font-semibold text-gray-900">{dokumen.vendorName}</h3>
                        <Badge 
                          variant={statusBadge.variant}
                          className="flex items-center gap-1"
                        >
                          {statusBadge.icon}
                          {statusBadge.text}
                        </Badge>
                      </div>
                      
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>
                          <span className="font-medium">Dokumen Diupload:</span> {jumlahDokumen} File
                          {jumlahDokumen < totalDokumen && (
                            <span className="text-red-600 ml-1">
                              (kurang {totalDokumen - jumlahDokumen} file)
                            </span>
                          )}
                        </p>
                        
                        <div className="flex flex-wrap gap-1 mt-2">
                          {dokumen.dokumenList.map((doc, index) => (
                            <Badge 
                              key={index}
                              variant={doc.uploaded ? "default" : "outline"}
                              className={`text-xs ${doc.uploaded ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                            >
                              {doc.nama}
                            </Badge>
                          ))}
                        </div>
                        
                        <p className="text-xs text-gray-500 mt-2">
                          Upload: {new Date(dokumen.uploadDate).toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="ml-4">
                      {getActionButton(dokumen)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DokumenVendorList;
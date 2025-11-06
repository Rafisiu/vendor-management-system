import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Download,
  Search,
  Filter
} from 'lucide-react';

const ListVendor: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="mb-8">
          <CardHeader className="border-b">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="flex items-center">
                  <Package className="h-6 w-6 mr-2" />
                  Modul List Vendor
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Kelola dan verifikasi vendor terdaftar dalam sistem
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button size="sm">
                  <Search className="h-4 w-4 mr-2" />
                  Cari
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Vendor</p>
                  <p className="text-2xl font-bold mt-1">120</p>
                  <p className="text-xs text-green-500 mt-1">+12 dari bulan lalu</p>
                </div>
                <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                  <Users className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Vendor Disetujui</p>
                  <p className="text-2xl font-bold mt-1">85</p>
                  <p className="text-xs text-green-500 mt-1">+8 dari bulan lalu</p>
                </div>
                <div className="p-3 rounded-full bg-green-100 text-green-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Dalam Verifikasi</p>
                  <p className="text-2xl font-bold mt-1">25</p>
                  <p className="text-xs text-gray-500 mt-1">Proses verifikasi</p>
                </div>
                <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                  <Clock className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Perlu Revisi</p>
                  <p className="text-2xl font-bold mt-1">10</p>
                  <p className="text-xs text-red-500 mt-1">Perlu ditindaklanjuti</p>
                </div>
                <div className="p-3 rounded-full bg-red-100 text-red-600">
                  <XCircle className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2 text-primary" />
              Daftar Vendor Terdaftar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">No</th>
                    <th className="text-left py-3 px-4">Nama Perusahaan</th>
                    <th className="text-left py-3 px-4">NPWP</th>
                    <th className="text-left py-3 px-4">Bidang Usaha</th>
                    <th className="text-left py-3 px-4">Kota</th>
                    <th className="text-left py-3 px-4">Status Dokumen</th>
                    <th className="text-left py-3 px-4">Status Approval</th>
                    <th className="text-left py-3 px-4">Tanggal Daftar</th>
                    <th className="text-left py-3 px-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr key="1" className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">1</td>
                    <td className="py-3 px-4 font-medium">PT. Teknologi Maju Indonesia</td>
                    <td className="py-3 px-4">01.234.567.8-901.000</td>
                    <td className="py-3 px-4 max-w-xs">Teknologi Informasi, Pengembangan Perangkat Lunak</td>
                    <td className="py-3 px-4">Jakarta</td>
                    <td className="py-3 px-4">
                      <Badge variant="default">
                        Lengkap
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="default">
                        Disetujui
                      </Badge>
                    </td>
                    <td className="py-3 px-4">01 Nov 2024</td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          Detail
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-1" />
                          Dokumen
                        </Button>
                      </div>
                    </td>
                  </tr>
                  <tr key="2" className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">2</td>
                    <td className="py-3 px-4 font-medium">CV. Jaya Konstruksi Mandiri</td>
                    <td className="py-3 px-4">12.345.678.9-123.001</td>
                    <td className="py-3 px-4 max-w-xs">Konstruksi Bangunan, Renovasi</td>
                    <td className="py-3 px-4">Bandung</td>
                    <td className="py-3 px-4">
                      <Badge variant="default">
                        Lengkap
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="secondary">
                        Menunggu Persetujuan
                      </Badge>
                    </td>
                    <td className="py-3 px-4">02 Nov 2024</td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          Detail
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-1" />
                          Dokumen
                        </Button>
                      </div>
                    </td>
                  </tr>
                  <tr key="3" className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">3</td>
                    <td className="py-3 px-4 font-medium">PT. Solusi Keamanan Digital</td>
                    <td className="py-3 px-4">23.456.789.0-234.002</td>
                    <td className="py-3 px-4 max-w-xs">Keamanan Siber, Teknologi Informasi</td>
                    <td className="py-3 px-4">Surabaya</td>
                    <td className="py-3 px-4">
                      <Badge variant="destructive">
                        Tidak Lengkap
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="destructive">
                        Perlu Revisi
                      </Badge>
                    </td>
                    <td className="py-3 px-4">03 Nov 2024</td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          Detail
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-1" />
                          Dokumen
                        </Button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ListVendor;
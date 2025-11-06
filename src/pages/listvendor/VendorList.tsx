import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Search, 
  Package, 
  Calendar, 
  FileText,
  Eye,
  Check,
  X,
  Edit3,
  MapPin,
  Building,
  DollarSign
} from 'lucide-react';

// Tipe data untuk vendor
interface Vendor {
  id: string;
  no: number;
  namaPerusahaan: string;
  npwp: string;
  bidangUsaha: string;
  kota: string;
  statusDokumen: 'Lengkap' | 'Tidak Lengkap' | 'Kurang Lengkap';
  statusApproval: 'Menunggu Verifikasi' | 'Siap Diapprove' | 'Revisi Diperlukan' | 'Approved' | 'Rejected';
  tanggalDaftar: string;
  aksi: string[];
}

const VendorList: React.FC = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [filteredVendors, setFilteredVendors] = useState<Vendor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusDokumenFilter, setStatusDokumenFilter] = useState('all');
  const [statusApprovalFilter, setStatusApprovalFilter] = useState('all');
  const [showDetail, setShowDetail] = useState<Vendor | null>(null);

  // Data dummy vendor sesuai spesifikasi dari listvendor.md
  useEffect(() => {
    const dummyVendors: Vendor[] = [
      {
        id: '1',
        no: 1,
        namaPerusahaan: 'PT. Teknologi Maju Indonesia',
        npwp: '01.234.567.8-901.000',
        bidangUsaha: 'Teknologi Informasi, Pengembangan Perangkat Lunak',
        kota: 'Jakarta',
        statusDokumen: 'Lengkap',
        statusApproval: 'Approved',
        tanggalDaftar: '2024-11-01',
        aksi: ['Detail']
      },
      {
        id: '2',
        no: 2,
        namaPerusahaan: 'CV. Jaya Konstruksi Mandiri',
        npwp: '12.345.678.9-123.001',
        bidangUsaha: 'Konstruksi Bangunan, Renovasi',
        kota: 'Bandung',
        statusDokumen: 'Lengkap',
        statusApproval: 'Siap Diapprove',
        tanggalDaftar: '2024-11-02',
        aksi: ['Detail', 'Approve', 'Tolak']
      },
      {
        id: '3',
        no: 3,
        namaPerusahaan: 'PT. Solusi Keamanan Digital',
        npwp: '23.456.789.0-234.002',
        bidangUsaha: 'Keamanan Siber, Teknologi Informasi',
        kota: 'Surabaya',
        statusDokumen: 'Tidak Lengkap',
        statusApproval: 'Revisi Diperlukan',
        tanggalDaftar: '2024-11-03',
        aksi: ['Detail', 'Minta Revisi']
      },
      {
        id: '4',
        no: 4,
        namaPerusahaan: 'PT. Mitra Finansial Sejahtera',
        npwp: '34.567.890.1-345.003',
        bidangUsaha: 'Layanan Keuangan, Konsultasi Investasi',
        kota: 'Medan',
        statusDokumen: 'Kurang Lengkap',
        statusApproval: 'Menunggu Verifikasi',
        tanggalDaftar: '2024-11-04',
        aksi: ['Detail']
      },
      {
        id: '5',
        no: 5,
        namaPerusahaan: 'CV. Sumber Daya Manusia',
        npwp: '45.678.901.2-456.004',
        bidangUsaha: 'Rekrutmen, Pengembangan SDM',
        kota: 'Yogyakarta',
        statusDokumen: 'Lengkap',
        statusApproval: 'Approved',
        tanggalDaftar: '2024-11-05',
        aksi: ['Detail']
      },
      {
        id: '6',
        no: 6,
        namaPerusahaan: 'PT. Energi Terbarukan Nusantara',
        npwp: '56.789.012.3-567.005',
        bidangUsaha: 'Energi Surya, Energi Angin',
        kota: 'Denpasar',
        statusDokumen: 'Lengkap',
        statusApproval: 'Siap Diapprove',
        tanggalDaftar: '2024-11-06',
        aksi: ['Detail', 'Approve', 'Tolak']
      },
      {
        id: '7',
        no: 7,
        namaPerusahaan: 'CV. Logistik Nusantara',
        npwp: '67.890.123.4-678.006',
        bidangUsaha: 'Logistik, Pengiriman Barang',
        kota: 'Makassar',
        statusDokumen: 'Kurang Lengkap',
        statusApproval: 'Revisi Diperlukan',
        tanggalDaftar: '2024-11-07',
        aksi: ['Detail', 'Minta Revisi']
      },
      {
        id: '8',
        no: 8,
        namaPerusahaan: 'PT. Manufaktur Cerdas Indonesia',
        npwp: '78.901.234.5-789.007',
        bidangUsaha: 'Manufaktur, Produksi Mesin',
        kota: 'Semarang',
        statusDokumen: 'Lengkap',
        statusApproval: 'Approved',
        tanggalDaftar: '2024-11-08',
        aksi: ['Detail']
      }
    ];

    setVendors(dummyVendors);
    setFilteredVendors(dummyVendors);
  }, []);

  // Filter vendors berdasarkan input
  useEffect(() => {
    let result = vendors;

    // Filter berdasarkan pencarian
    if (searchTerm) {
      result = result.filter(vendor => 
        vendor.namaPerusahaan.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.npwp.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.bidangUsaha.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.kota.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter berdasarkan status dokumen
    if (statusDokumenFilter !== 'all') {
      result = result.filter(vendor => vendor.statusDokumen === statusDokumenFilter);
    }

    // Filter berdasarkan status approval
    if (statusApprovalFilter !== 'all') {
      result = result.filter(vendor => vendor.statusApproval === statusApprovalFilter);
    }

    setFilteredVendors(result);
  }, [searchTerm, statusDokumenFilter, statusApprovalFilter, vendors]);

  // Fungsi untuk mendapatkan warna badge berdasarkan status dokumen
  const getStatusDokumenColor = (status: string) => {
    switch (status) {
      case 'Lengkap':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Tidak Lengkap':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Kurang Lengkap':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Fungsi untuk mendapatkan warna badge berdasarkan status approval
  const getStatusApprovalColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Siap Diapprove':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Revisi Diperlukan':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Menunggu Verifikasi':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Package className="h-5 w-5 mr-2" />
            Daftar Vendor
          </CardTitle>
          <div className="text-sm text-gray-600">
            Kelola dan verifikasi vendor yang terdaftar dalam sistem
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  type="text"
                  placeholder="Cari nama perusahaan, NPWP, bidang usaha, atau kota..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select value={statusDokumenFilter} onValueChange={setStatusDokumenFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status Dokumen" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status Dokumen</SelectItem>
                  <SelectItem value="Lengkap">Lengkap</SelectItem>
                  <SelectItem value="Tidak Lengkap">Tidak Lengkap</SelectItem>
                  <SelectItem value="Kurang Lengkap">Kurang Lengkap</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={statusApprovalFilter} onValueChange={setStatusApprovalFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status Approval" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status Approval</SelectItem>
                  <SelectItem value="Menunggu Verifikasi">Menunggu Verifikasi</SelectItem>
                  <SelectItem value="Siap Diapprove">Siap Diapprove</SelectItem>
                  <SelectItem value="Revisi Diperlukan">Revisi Diperlukan</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>No</TableHead>
                  <TableHead>Nama Perusahaan</TableHead>
                  <TableHead>NPWP</TableHead>
                  <TableHead>Bidang Usaha</TableHead>
                  <TableHead>Kota</TableHead>
                  <TableHead>Status Dokumen</TableHead>
                  <TableHead>Status Approval</TableHead>
                  <TableHead>Tanggal Daftar</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVendors.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                      Tidak ada vendor ditemukan
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredVendors.map((vendor) => (
                    <TableRow key={vendor.id}>
                      <TableCell className="font-medium">{vendor.no}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Building className="h-4 w-4 mr-2 text-gray-500" />
                          {vendor.namaPerusahaan}
                        </div>
                      </TableCell>
                      <TableCell>{vendor.npwp}</TableCell>
                      <TableCell>
                        <div className="max-w-xs truncate" title={vendor.bidangUsaha}>
                          {vendor.bidangUsaha}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                          {vendor.kota}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusDokumenColor(vendor.statusDokumen)}>
                          {vendor.statusDokumen}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusApprovalColor(vendor.statusApproval)}>
                          {vendor.statusApproval}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                          {new Date(vendor.tanggalDaftar).toLocaleDateString('id-ID')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4 mr-1" />
                                Detail
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Detail Vendor</DialogTitle>
                                <DialogDescription>
                                  Informasi lengkap tentang vendor
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h3 className="font-medium text-gray-700">Nama Perusahaan</h3>
                                    <p>{vendor.namaPerusahaan}</p>
                                  </div>
                                  <div>
                                    <h3 className="font-medium text-gray-700">NPWP</h3>
                                    <p>{vendor.npwp}</p>
                                  </div>
                                  <div>
                                    <h3 className="font-medium text-gray-700">Bidang Usaha</h3>
                                    <p>{vendor.bidangUsaha}</p>
                                  </div>
                                  <div>
                                    <h3 className="font-medium text-gray-700">Kota</h3>
                                    <p>{vendor.kota}</p>
                                  </div>
                                  <div>
                                    <h3 className="font-medium text-gray-700">Status Dokumen</h3>
                                    <Badge variant="outline" className={getStatusDokumenColor(vendor.statusDokumen)}>
                                      {vendor.statusDokumen}
                                    </Badge>
                                  </div>
                                  <div>
                                    <h3 className="font-medium text-gray-700">Status Approval</h3>
                                    <Badge variant="outline" className={getStatusApprovalColor(vendor.statusApproval)}>
                                      {vendor.statusApproval}
                                    </Badge>
                                  </div>
                                  <div>
                                    <h3 className="font-medium text-gray-700">Tanggal Daftar</h3>
                                    <p>{new Date(vendor.tanggalDaftar).toLocaleDateString('id-ID')}</p>
                                  </div>
                                </div>
                                <div className="pt-4">
                                  <h3 className="font-medium text-gray-700 mb-2">Dokumen Vendor</h3>
                                  <div className="space-y-2">
                                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                      <span>SIUP</span>
                                      <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                                        Tersedia
                                      </Badge>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                      <span>Akta Pendirian</span>
                                      <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                                        Tersedia
                                      </Badge>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                      <span>Surat Keterangan Domisili</span>
                                      <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                                        Tersedia
                                      </Badge>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                      <span>Laporan Keuangan</span>
                                      <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200">
                                        Diperlukan
                                      </Badge>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          
                          {vendor.statusApproval === 'Siap Diapprove' && (
                            <>
                              <Button size="sm" variant="default">
                                <Check className="h-4 w-4 mr-1" />
                                Approve
                              </Button>
                              <Button size="sm" variant="destructive">
                                <X className="h-4 w-4 mr-1" />
                                Tolak
                              </Button>
                            </>
                          )}
                          
                          {vendor.statusApproval === 'Revisi Diperlukan' && (
                            <Button size="sm" variant="secondary">
                              <Edit3 className="h-4 w-4 mr-1" />
                              Minta Revisi
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-gray-500">
              Menampilkan {filteredVendors.length} dari {vendors.length} vendor
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Sebelumnya
              </Button>
              <Button variant="outline" size="sm">
                Berikutnya
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorList;
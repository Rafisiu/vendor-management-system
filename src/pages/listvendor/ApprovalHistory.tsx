import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  Search, 
  FileText, 
  Calendar, 
  User, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye,
  Download,
  Filter
} from 'lucide-react';

// Tipe data untuk riwayat approval
interface ApprovalHistory {
  id: string;
  no: number;
  namaPerusahaan: string;
  npwp: string;
  tanggalApproval: string;
  status: 'Approved' | 'Rejected';
  oleh: string;
  keterangan: string;
  dokumenTerlibat: string[];
}

const ApprovalHistory: React.FC = () => {
  const [history, setHistory] = useState<ApprovalHistory[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<ApprovalHistory[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRangeFilter, setDateRangeFilter] = useState('all');
  const [selectedHistory, setSelectedHistory] = useState<ApprovalHistory | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Data dummy riwayat approval
  useEffect(() => {
    const dummyHistory: ApprovalHistory[] = [
      {
        id: '1',
        no: 1,
        namaPerusahaan: 'PT. Teknologi Maju Indonesia',
        npwp: '01.234.567.8-901.000',
        tanggalApproval: '2024-10-15',
        status: 'Approved',
        oleh: 'Admin Procurement',
        keterangan: 'Semua dokumen telah terverifikasi dengan baik',
        dokumenTerlibat: ['SIUP', 'Akta Pendirian', 'Laporan Keuangan', 'NPWP']
      },
      {
        id: '2',
        no: 2,
        namaPerusahaan: 'CV. Jaya Konstruksi Mandiri',
        npwp: '12.345.678.9-123.001',
        tanggalApproval: '2024-10-18',
        status: 'Approved',
        oleh: 'Admin Procurement',
        keterangan: 'Vendor memenuhi semua kriteria verifikasi',
        dokumenTerlibat: ['SIUP', 'Akta Pendirian', 'Surat Keterangan Domisili', 'Laporan Keuangan', 'NPWP']
      },
      {
        id: '3',
        no: 3,
        namaPerusahaan: 'PT. Solusi Keamanan Digital',
        npwp: '23.456.789.0-234.002',
        tanggalApproval: '2024-10-20',
        status: 'Rejected',
        oleh: 'Admin Procurement',
        keterangan: 'Laporan keuangan tidak valid dan izin usaha kadaluarsa',
        dokumenTerlibat: ['Laporan Keuangan', 'Izin Usaha']
      },
      {
        id: '4',
        no: 4,
        namaPerusahaan: 'PT. Mitra Finansial Sejahtera',
        npwp: '34.567.890.1-345.003',
        tanggalApproval: '2024-10-22',
        status: 'Approved',
        oleh: 'Admin Procurement',
        keterangan: 'Dokumen lengkap dan sesuai dengan persyaratan',
        dokumenTerlibat: ['SIUP', 'Akta Pendirian', 'Surat Keterangan Domisili', 'Laporan Keuangan', 'NPWP', 'Izin Usaha']
      },
      {
        id: '5',
        no: 5,
        namaPerusahaan: 'CV. Sumber Daya Manusia',
        npwp: '45.678.901.2-456.004',
        tanggalApproval: '2024-10-25',
        status: 'Approved',
        oleh: 'Admin Procurement',
        keterangan: 'Vendor telah terverifikasi dan disetujui',
        dokumenTerlibat: ['SIUP', 'Akta Pendirian', 'Laporan Keuangan', 'NPWP']
      },
      {
        id: '6',
        no: 6,
        namaPerusahaan: 'PT. Energi Terbarukan Nusantara',
        npwp: '56.789.012.3-567.005',
        tanggalApproval: '2024-10-28',
        status: 'Approved',
        oleh: 'Admin Procurement',
        keterangan: 'Semua persyaratan telah dipenuhi',
        dokumenTerlibat: ['SIUP', 'Akta Pendirian', 'Surat Keterangan Domisili', 'Laporan Keuangan', 'NPWP']
      },
      {
        id: '7',
        no: 7,
        namaPerusahaan: 'CV. Logistik Nusantara',
        npwp: '67.890.123.4-678.006',
        tanggalApproval: '2024-10-30',
        status: 'Rejected',
        oleh: 'Admin Procurement',
        keterangan: 'Dokumen legalitas utama tidak valid',
        dokumenTerlibat: ['SIUP', 'Akta Pendirian']
      },
      {
        id: '8',
        no: 8,
        namaPerusahaan: 'PT. Manufaktur Cerdas Indonesia',
        npwp: '78.901.234.5-789.007',
        tanggalApproval: '2024-11-01',
        status: 'Approved',
        oleh: 'Admin Procurement',
        keterangan: 'Proses verifikasi selesai, semua dokumen valid',
        dokumenTerlibat: ['SIUP', 'Akta Pendirian', 'Laporan Keuangan', 'NPWP', 'Izin Usaha']
      }
    ];

    setHistory(dummyHistory);
    setFilteredHistory(dummyHistory);
  }, []);

  // Filter riwayat berdasarkan input
  useEffect(() => {
    let result = history;

    // Filter berdasarkan pencarian
    if (searchTerm) {
      result = result.filter(record => 
        record.namaPerusahaan.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.npwp.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.oleh.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter berdasarkan status
    if (statusFilter !== 'all') {
      result = result.filter(record => record.status === statusFilter);
    }

    // Filter berdasarkan rentang tanggal jika diperlukan

    setFilteredHistory(result);
  }, [searchTerm, statusFilter, history]);

  // Fungsi untuk mendapatkan warna badge berdasarkan status
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleViewDetails = (record: ApprovalHistory) => {
    setSelectedHistory(record);
    setShowDetails(true);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            Riwayat Approval Vendor
          </CardTitle>
          <div className="text-sm text-gray-600">
            Daftar riwayat approval dan rejection vendor terdaftar
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  type="text"
                  placeholder="Cari nama perusahaan, NPWP, atau admin..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status Approval" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={dateRangeFilter} onValueChange={setDateRangeFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Rentang Tanggal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Tanggal</SelectItem>
                  <SelectItem value="today">Hari Ini</SelectItem>
                  <SelectItem value="week">7 Hari Terakhir</SelectItem>
                  <SelectItem value="month">30 Hari Terakhir</SelectItem>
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
                  <TableHead>Tanggal Approval</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Oleh</TableHead>
                  <TableHead>Dokumen Terlibat</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredHistory.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      Tidak ada riwayat approval ditemukan
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredHistory.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.no}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-2 text-gray-500" />
                          {record.namaPerusahaan}
                        </div>
                      </TableCell>
                      <TableCell>{record.npwp}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                          {new Date(record.tanggalApproval).toLocaleDateString('id-ID')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(record.status)}>
                          {record.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1 text-gray-500" />
                          {record.oleh}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {record.dokumenTerlibat.slice(0, 3).map((doc, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {doc}
                            </Badge>
                          ))}
                          {record.dokumenTerlibat.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{record.dokumenTerlibat.length - 3} lainnya
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails(record)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Detail
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-1" />
                            Ekspor
                          </Button>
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
              Menampilkan {filteredHistory.length} dari {history.length} riwayat approval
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

      {/* Dialog untuk detail riwayat */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detail Riwayat Approval</DialogTitle>
            <DialogDescription>
              Informasi lengkap tentang proses approval vendor
            </DialogDescription>
          </DialogHeader>
          {selectedHistory && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium text-gray-700">Nama Perusahaan</h3>
                  <p>{selectedHistory.namaPerusahaan}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700">NPWP</h3>
                  <p>{selectedHistory.npwp}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700">Tanggal Approval</h3>
                  <p>{new Date(selectedHistory.tanggalApproval).toLocaleDateString('id-ID')}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700">Status</h3>
                  <Badge variant="outline" className={getStatusColor(selectedHistory.status)}>
                    {selectedHistory.status}
                  </Badge>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700">Oleh</h3>
                  <p>{selectedHistory.oleh}</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-700 mb-2">Keterangan</h3>
                <p className="bg-gray-50 p-3 rounded border">
                  {selectedHistory.keterangan}
                </p>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-700 mb-2">Dokumen Terlibat</h3>
                <div className="grid grid-cols-2 gap-2">
                  {selectedHistory.dokumenTerlibat.map((doc, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span>{doc}</span>
                      <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                        Valid
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowDetails(false)}>
                  Tutup
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-1" />
                  Unduh Laporan
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ApprovalHistory;
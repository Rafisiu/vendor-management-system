import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Search, 
  Filter,
  Calendar,
  DollarSign, 
  FileText,
  ExternalLink,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';

// Tipe data untuk tender
interface Tender {
  id: string;
  kodeTender: string;
  namaPaket: string;
  hps: number; // Harga Perkiraan Sendiri
  jenisPengadaan: 'Pengadaan Barang' | 'Jasa Konsultasi' | 'Jasa Lainnya' | 'Pekerjaan Konstruksi';
  tanggalMulai: string;
  tanggalSelesai: string;
  klasifikasi: 'Kecil' | 'Menengah' | 'Besar';
  statusTender: 'Siap Jual' | 'Dibuka' | 'Evaluasi' | 'Selesai' | 'Dibatalkan';
  statusVendor?: 'Belum Daftar' | 'Terdaftar' | 'Menang' | 'Kalah';
}

const TenderList: React.FC = () => {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [filteredTenders, setFilteredTenders] = useState<Tender[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [jenisPengadaanFilter, setJenisPengadaanFilter] = useState('all');
  const [klasifikasiFilter, setKlasifikasiFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [statusVendorFilter, setStatusVendorFilter] = useState('all');

  // Data dummy tender dalam sektor keuangan
  useEffect(() => {
    const dummyTenders: Tender[] = [
      {
        id: '1',
        kodeTender: 'TDR-BNKSLTR-001',
        namaPaket: 'PENGADAAN SISTEM PERBANKAN INTI BAGI PT. BANK SULTRA',
        hps: 15000000000,
        jenisPengadaan: 'Pengadaan Barang',
        tanggalMulai: '2025-01-15T08:00:00',
        tanggalSelesai: '2025-02-15T17:00:00',
        klasifikasi: 'Besar',
        statusTender: 'Dibuka',
        statusVendor: 'Belum Daftar'
      },
      {
        id: '2',
        kodeTender: 'TDR-BNKSLTR-002',
        namaPaket: 'PENGADAAN PERALATAN KEAMANAN FISIK GEDUNG KANTOR PUSAT',
        hps: 8000000000,
        jenisPengadaan: 'Pengadaan Barang',
        tanggalMulai: '2025-01-10T08:00:00',
        tanggalSelesai: '2025-02-10T17:00:00',
        klasifikasi: 'Besar',
        statusTender: 'Dibuka',
        statusVendor: 'Terdaftar'
      },
      {
        id: '3',
        kodeTender: 'TDR-BNKSLTR-003',
        namaPaket: 'JASA KONSULTASI IMPLEMENTASI SISTEM KEAMANAN SIBI (SISTEM INFORMASI BINA INTERNAL)',
        hps: 5000000000,
        jenisPengadaan: 'Jasa Konsultasi',
        tanggalMulai: '2025-01-05T08:00:00',
        tanggalSelesai: '2025-01-25T17:00:00',
        klasifikasi: 'Menengah',
        statusTender: 'Evaluasi',
        statusVendor: 'Menang'
      },
      {
        id: '4',
        kodeTender: 'TDR-BNKSLTR-004',
        namaPaket: 'PENGADAAN PERANGKAT PEMINDAI DOKUMEN BAGI SISTEM ARSIP DIGITAL',
        hps: 3000000000,
        jenisPengadaan: 'Pengadaan Barang',
        tanggalMulai: '2024-12-20T08:00:00',
        tanggalSelesai: '2025-01-10T17:00:00',
        klasifikasi: 'Menengah',
        statusTender: 'Selesai',
        statusVendor: 'Kalah'
      },
      {
        id: '5',
        kodeTender: 'TDR-BNKSLTR-005',
        namaPaket: 'JASA KONSULTASI PEMBUATAN SISTEM PELAPORAN KEUANGAN SESUAI REGULASI OJK',
        hps: 2500000000,
        jenisPengadaan: 'Jasa Konsultasi',
        tanggalMulai: '2025-02-01T08:00:00',
        tanggalSelesai: '2025-03-01T17:00:00',
        klasifikasi: 'Menengah',
        statusTender: 'Siap Jual',
        statusVendor: 'Belum Daftar'
      },
      {
        id: '6',
        kodeTender: 'TDR-BNKSLTR-006',
        namaPaket: 'PENGADAAN LAYANAN CLOUD COMPUTING BAGI SISTEM BACKUP DATA',
        hps: 12000000000,
        jenisPengadaan: 'Jasa Lainnya',
        tanggalMulai: '2025-01-20T08:00:00',
        tanggalSelesai: '2025-02-20T17:00:00',
        klasifikasi: 'Besar',
        statusTender: 'Dibuka',
        statusVendor: 'Belum Daftar'
      },
      {
        id: '7',
        kodeTender: 'TDR-BNKSLTR-007',
        namaPaket: 'PENGADAAN PERANGKAT ANJUNGAN TUNAI (ATM) GENERASI TERBARU',
        hps: 18000000000,
        jenisPengadaan: 'Pengadaan Barang',
        tanggalMulai: '2025-01-25T08:00:00',
        tanggalSelesai: '2025-02-25T17:00:00',
        klasifikasi: 'Besar',
        statusTender: 'Siap Jual',
        statusVendor: 'Belum Daftar'
      },
      {
        id: '8',
        kodeTender: 'TDR-BNKSLTR-008',
        namaPaket: 'JASA KONSULTASI PEMBUATAN SISTEM PENDUKUNG KEPUTUSAN PEMBIAYAAN',
        hps: 3500000000,
        jenisPengadaan: 'Jasa Konsultasi',
        tanggalMulai: '2024-12-15T08:00:00',
        tanggalSelesai: '2025-01-15T17:00:00',
        klasifikasi: 'Menengah',
        statusTender: 'Selesai',
        statusVendor: 'Menang'
      }
    ];

    setTenders(dummyTenders);
    setFilteredTenders(dummyTenders);
  }, []);

  // Filter tenders berdasarkan input
  useEffect(() => {
    let result = tenders;

    // Filter berdasarkan pencarian
    if (searchTerm) {
      result = result.filter(tender => 
        tender.kodeTender.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tender.namaPaket.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter berdasarkan jenis pengadaan
    if (jenisPengadaanFilter !== 'all') {
      result = result.filter(tender => tender.jenisPengadaan === jenisPengadaanFilter);
    }

    // Filter berdasarkan klasifikasi
    if (klasifikasiFilter !== 'all') {
      result = result.filter(tender => tender.klasifikasi === klasifikasiFilter);
    }

    // Filter berdasarkan status tender
    if (statusFilter !== 'all') {
      result = result.filter(tender => tender.statusTender === statusFilter);
    }

    // Filter berdasarkan status vendor
    if (statusVendorFilter !== 'all') {
      result = result.filter(tender => tender.statusVendor === statusVendorFilter);
    }

    setFilteredTenders(result);
  }, [searchTerm, jenisPengadaanFilter, klasifikasiFilter, statusFilter, statusVendorFilter, tenders]);

  const handleRegister = (tenderId: string) => {
    // Simulasi pendaftaran tender
    setTenders(prevTenders => 
      prevTenders.map(tender => 
        tender.id === tenderId 
          ? { ...tender, statusVendor: 'Terdaftar' } 
          : tender
      )
    );
    
    setFilteredTenders(prevFiltered => 
      prevFiltered.map(tender => 
        tender.id === tenderId 
          ? { ...tender, statusVendor: 'Terdaftar' } 
          : tender
      )
    );
    
    alert('Anda telah berhasil mendaftar pada tender ini!');
  };

  // Fungsi untuk mengecek apakah tender masih dalam masa pendaftaran
  const isTenderOpen = (tanggalSelesai: string) => {
    return new Date() <= new Date(tanggalSelesai);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Daftar Paket Tender</CardTitle>
          <CardDescription>
            Lihat dan daftar paket tender yang tersedia untuk sektor keuangan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  type="text"
                  placeholder="Cari kode tender atau nama paket..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select value={jenisPengadaanFilter} onValueChange={setJenisPengadaanFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Semua Jenis" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Jenis</SelectItem>
                  <SelectItem value="Pengadaan Barang">Pengadaan Barang</SelectItem>
                  <SelectItem value="Jasa Konsultasi">Jasa Konsultasi</SelectItem>
                  <SelectItem value="Jasa Lainnya">Jasa Lainnya</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={klasifikasiFilter} onValueChange={setKlasifikasiFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Semua Skala" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Skala</SelectItem>
                  <SelectItem value="Kecil">Kecil</SelectItem>
                  <SelectItem value="Menengah">Menengah</SelectItem>
                  <SelectItem value="Besar">Besar</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Semua Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="Siap Jual">Siap Jual</SelectItem>
                  <SelectItem value="Dibuka">Dibuka</SelectItem>
                  <SelectItem value="Evaluasi">Evaluasi</SelectItem>
                  <SelectItem value="Selesai">Selesai</SelectItem>
                  <SelectItem value="Dibatalkan">Dibatalkan</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={statusVendorFilter} onValueChange={setStatusVendorFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Status Saya" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="Belum Daftar">Belum Daftar</SelectItem>
                  <SelectItem value="Terdaftar">Terdaftar</SelectItem>
                  <SelectItem value="Menang">Menang</SelectItem>
                  <SelectItem value="Kalah">Kalah</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kode Tender</TableHead>
                  <TableHead>Nama Paket</TableHead>
                  <TableHead>HPS</TableHead>
                  <TableHead>Jenis Pengadaan</TableHead>
                  <TableHead>Tanggal Mulai</TableHead>
                  <TableHead>Tanggal Selesai</TableHead>
                  <TableHead>Klasifikasi</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Status Saya</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTenders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                      Tidak ada tender yang ditemukan
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTenders.map((tender) => (
                    <TableRow key={tender.id}>
                      <TableCell className="font-medium">{tender.kodeTender}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-2 text-gray-500" />
                          {tender.namaPaket}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <DollarSign className="h-4 w-4 mr-1 text-gray-500" />
                          {new Intl.NumberFormat('id-ID', {
                            style: 'currency',
                            currency: 'IDR',
                            maximumFractionDigits: 0
                          }).format(tender.hps)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {tender.jenisPengadaan}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                          {new Date(tender.tanggalMulai).toLocaleDateString('id-ID')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1 text-gray-500" />
                          {new Date(tender.tanggalSelesai).toLocaleDateString('id-ID')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={tender.klasifikasi === 'Besar' ? 'default' : 
                                     tender.klasifikasi === 'Menengah' ? 'secondary' : 
                                     'outline'}>
                          {tender.klasifikasi}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={tender.statusTender === 'Dibuka' ? 'default' : 
                                     tender.statusTender === 'Siap Jual' ? 'secondary' : 
                                     tender.statusTender === 'Evaluasi' ? 'outline' : 
                                     tender.statusTender === 'Selesai' ? 'destructive' : 
                                     'destructive'}>
                          {tender.statusTender}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {tender.statusVendor === 'Belum Daftar' && (
                          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                            Belum Daftar
                          </Badge>
                        )}
                        {tender.statusVendor === 'Terdaftar' && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            Terdaftar
                          </Badge>
                        )}
                        {tender.statusVendor === 'Menang' && (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 flex items-center">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Menang
                          </Badge>
                        )}
                        {tender.statusVendor === 'Kalah' && (
                          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 flex items-center">
                            <XCircle className="h-3 w-3 mr-1" />
                            Kalah
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {tender.statusVendor === 'Belum Daftar' && isTenderOpen(tender.tanggalSelesai) ? (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm">Daftar</Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                <DialogTitle>Daftar Tender</DialogTitle>
                                <DialogDescription>
                                  Apakah Anda yakin ingin mendaftar tender ini?
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <p><strong>Kode Tender:</strong> {tender.kodeTender}</p>
                                <p><strong>Nama Paket:</strong> {tender.namaPaket}</p>
                                <p><strong>HPS:</strong> {new Intl.NumberFormat('id-ID', {
                                  style: 'currency',
                                  currency: 'IDR',
                                  maximumFractionDigits: 0
                                }).format(tender.hps)}</p>
                                <div className="flex gap-2 justify-end">
                                  <Button variant="outline" onClick={() => document.querySelectorAll('[aria-modal]')[0].remove()}>
                                    Batal
                                  </Button>
                                  <Button onClick={() => handleRegister(tender.id)}>
                                    Konfirmasi Pendaftaran
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        ) : tender.statusVendor === 'Belum Daftar' ? (
                          <Button size="sm" variant="secondary" disabled>
                            Telah Ditutup
                          </Button>
                        ) : (
                          <Button size="sm" variant="outline" disabled>
                            <ExternalLink className="h-4 w-4 mr-1" />
                            Detail
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-gray-500">
              Menampilkan {filteredTenders.length} dari {tenders.length} tender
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

export default TenderList;
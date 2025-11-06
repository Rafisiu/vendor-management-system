import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  FileText, 
  ExternalLink,
  Clock,
  MessageSquare,
  DollarSign,
  Calendar,
  Eye,
  Download
} from 'lucide-react';

// Tipe data untuk RFI/RFQ
interface RfiRfq {
  id: string;
  nomorReferensi: string;
  judul: string;
  tipe: 'RFI' | 'RFQ';
  batasWaktuRespon: string;
  status: 'Menunggu Evaluasi' | 'Selesai' | 'Dalam Proses Evaluasi' | 'Closed' | 'Aktif';
  tanggalDibuat: string;
  deskripsi: string;
  kategori: string;
  prioritas: 'Rendah' | 'Sedang' | 'Tinggi';
}

const RfiRfqTracking: React.FC = () => {
  const [rfiRfqs, setRfiRfqs] = useState<RfiRfq[]>([]);
  const [filteredRfiRfqs, setFilteredRfiRfqs] = useState<RfiRfq[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [tipeFilter, setTipeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [prioritasFilter, setPrioritasFilter] = useState('all');

  // Data dummy RFI/RFQ dalam sektor keuangan
  useEffect(() => {
    const dummyRfiRfqs: RfiRfq[] = [
      {
        id: '1',
        nomorReferensi: 'RFI-BNKSLTR-001',
        judul: 'Permintaan Informasi Sistem Keamanan Siber Perbankan',
        tipe: 'RFI',
        batasWaktuRespon: '2025-02-15T17:00:00',
        status: 'Aktif',
        tanggalDibuat: '2025-01-10T08:00:00',
        deskripsi: 'Permintaan informasi mengenai solusi keamanan siber untuk sistem perbankan yang sesuai dengan regulasi OJK',
        kategori: 'Teknologi Informasi',
        prioritas: 'Tinggi'
      },
      {
        id: '2',
        nomorReferensi: 'RFQ-BNKSLTR-001',
        judul: 'Permintaan Penawaran Jasa Konsultasi Manajemen Risiko',
        tipe: 'RFQ',
        batasWaktuRespon: '2025-01-30T17:00:00',
        status: 'Dalam Proses Evaluasi',
        tanggalDibuat: '2024-12-20T08:00:00',
        deskripsi: 'Permintaan penawaran jasa konsultasi untuk menyusun kerangka manajemen risiko sesuai dengan praktik terbaik industri perbankan',
        kategori: 'Manajemen Risiko',
        prioritas: 'Tinggi'
      },
      {
        id: '3',
        nomorReferensi: 'RFI-BNKSLTR-002',
        judul: 'Permintaan Informasi Sistem Core Banking Generasi Terbaru',
        tipe: 'RFI',
        batasWaktuRespon: '2025-02-28T17:00:00',
        status: 'Aktif',
        tanggalDibuat: '2025-01-15T08:00:00',
        deskripsi: 'Permintaan informasi mengenai sistem core banking modern dengan kemampuan integrasi API dan cloud-ready',
        kategori: 'Sistem Perbankan',
        prioritas: 'Tinggi'
      },
      {
        id: '4',
        nomorReferensi: 'RFQ-BNKSLTR-002',
        judul: 'Permintaan Penawaran Layanan Audit Internal',
        tipe: 'RFQ',
        batasWaktuRespon: '2025-01-25T17:00:00',
        status: 'Menunggu Evaluasi',
        tanggalDibuat: '2025-01-05T08:00:00',
        deskripsi: 'Permintaan penawaran jasa audit internal untuk memastikan kepatuhan terhadap regulasi perbankan',
        kategori: 'Audit dan Kepatuhan',
        prioritas: 'Sedang'
      },
      {
        id: '5',
        nomorReferensi: 'RFI-BNKSLTR-003',
        judul: 'Permintaan Informasi Solusi Digital Banking',
        tipe: 'RFI',
        batasWaktuRespon: '2025-03-10T17:00:00',
        status: 'Aktif',
        tanggalDibuat: '2025-01-20T08:00:00',
        deskripsi: 'Permintaan informasi mengenai solusi digital banking yang mendukung layanan mobile dan internet banking',
        kategori: 'Digital Banking',
        prioritas: 'Tinggi'
      },
      {
        id: '6',
        nomorReferensi: 'RFQ-BNKSLTR-003',
        judul: 'Permintaan Penawaran Sistem Manajemen Aset',
        tipe: 'RFQ',
        batasWaktuRespon: '2024-12-31T17:00:00',
        status: 'Selesai',
        tanggalDibuat: '2024-11-15T08:00:00',
        deskripsi: 'Permintaan penawaran sistem manajemen aset untuk mendukung operasional bank',
        kategori: 'Manajemen Aset',
        prioritas: 'Sedang'
      },
      {
        id: '7',
        nomorReferensi: 'RFI-BNKSLTR-004',
        judul: 'Permintaan Informasi Sistem Manajemen Kepatuhan',
        tipe: 'RFI',
        batasWaktuRespon: '2025-02-20T17:00:00',
        status: 'Aktif',
        tanggalDibuat: '2025-01-01T08:00:00',
        deskripsi: 'Permintaan informasi mengenai sistem manajemen kepatuhan untuk memastikan kesesuaian dengan regulasi OJK',
        kategori: 'Kepatuhan Regulator',
        prioritas: 'Tinggi'
      },
      {
        id: '8',
        nomorReferensi: 'RFQ-BNKSLTR-004',
        judul: 'Permintaan Penawaran Jasa Konsultasi Transformasi Digital',
        tipe: 'RFQ',
        batasWaktuRespon: '2025-02-05T17:00:00',
        status: 'Menunggu Evaluasi',
        tanggalDibuat: '2025-01-10T08:00:00',
        deskripsi: 'Permintaan penawaran jasa konsultasi untuk membantu dalam transformasi digital bank',
        kategori: 'Transformasi Digital',
        prioritas: 'Tinggi'
      }
    ];

    setRfiRfqs(dummyRfiRfqs);
    setFilteredRfiRfqs(dummyRfiRfqs);
  }, []);

  // Filter RFI/RFQ berdasarkan input
  useEffect(() => {
    let result = rfiRfqs;

    // Filter berdasarkan pencarian
    if (searchTerm) {
      result = result.filter(item => 
        item.nomorReferensi.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.deskripsi.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter berdasarkan tipe
    if (tipeFilter !== 'all') {
      result = result.filter(item => item.tipe === tipeFilter);
    }

    // Filter berdasarkan status
    if (statusFilter !== 'all') {
      result = result.filter(item => item.status === statusFilter);
    }

    // Filter berdasarkan prioritas
    if (prioritasFilter !== 'all') {
      result = result.filter(item => item.prioritas === prioritasFilter);
    }

    setFilteredRfiRfqs(result);
  }, [searchTerm, tipeFilter, statusFilter, prioritasFilter, rfiRfqs]);

  // Fungsi untuk mengecek apakah masih dalam masa respon
  const isResponsePeriod = (batasWaktuRespon: string) => {
    return new Date() <= new Date(batasWaktuRespon);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>RFI/RFQ Tracking</CardTitle>
          <CardDescription>
            Pelacakan permintaan informasi (RFI) dan permintaan penawaran (RFQ) dalam sektor keuangan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  type="text"
                  placeholder="Cari nomor referensi atau judul..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select value={tipeFilter} onValueChange={setTipeFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Semua Tipe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Tipe</SelectItem>
                  <SelectItem value="RFI">RFI</SelectItem>
                  <SelectItem value="RFQ">RFQ</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Semua Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="Aktif">Aktif</SelectItem>
                  <SelectItem value="Menunggu Evaluasi">Menunggu Evaluasi</SelectItem>
                  <SelectItem value="Dalam Proses Evaluasi">Dalam Proses Evaluasi</SelectItem>
                  <SelectItem value="Selesai">Selesai</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={prioritasFilter} onValueChange={setPrioritasFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Semua Prioritas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Prioritas</SelectItem>
                  <SelectItem value="Rendah">Rendah</SelectItem>
                  <SelectItem value="Sedang">Sedang</SelectItem>
                  <SelectItem value="Tinggi">Tinggi</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nomor Referensi</TableHead>
                  <TableHead>Judul</TableHead>
                  <TableHead>Tipe</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead>Batas Waktu Respon</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Prioritas</TableHead>
                  <TableHead>Deskripsi</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRfiRfqs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                      Tidak ada RFI/RFQ yang ditemukan
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRfiRfqs.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.nomorReferensi}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-2 text-gray-500" />
                          {item.judul}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.tipe === 'RFI' ? 'secondary' : 'default'}>
                          {item.tipe}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {item.kategori}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1 text-gray-500" />
                          {new Date(item.batasWaktuRespon).toLocaleDateString('id-ID')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.status === 'Aktif' ? 'default' : 
                                     item.status === 'Dalam Proses Evaluasi' ? 'secondary' : 
                                     item.status === 'Menunggu Evaluasi' ? 'outline' : 
                                     item.status === 'Selesai' ? 'destructive' : 
                                     'destructive'}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.prioritas === 'Tinggi' ? 'destructive' : 
                                     item.prioritas === 'Sedang' ? 'default' : 
                                     'secondary'}>
                          {item.prioritas}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs truncate" title={item.deskripsi}>
                          {item.deskripsi}
                        </div>
                      </TableCell>
                      <TableCell>
                        {isResponsePeriod(item.batasWaktuRespon) && 
                        (item.status === 'Aktif' || item.status === 'Menunggu Evaluasi') ? (
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              Lihat
                            </Button>
                            <Button size="sm">
                              <MessageSquare className="h-4 w-4 mr-1" />
                              Respon
                            </Button>
                          </div>
                        ) : (
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-1" />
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
              Menampilkan {filteredRfiRfqs.length} dari {rfiRfqs.length} RFI/RFQ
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

export default RfiRfqTracking;
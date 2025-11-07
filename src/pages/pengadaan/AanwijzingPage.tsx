import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Calendar,
  MapPin,
  Video,
  Clock,
  ExternalLink,
  CheckCircle,
  XCircle,
  AlertTriangle,
  FileText,
  Users,
  MessageSquare
} from 'lucide-react';

// Tipe data untuk Aanwijzing
interface Aanwijzing {
  id: string;
  judul: string;
  deskripsi: string;
  tanggalAcara: string;
  waktuAcara: string;
  metode: 'Offline' | 'Online' | 'Hybrid';
  lokasi: string;
  link: string;
  status: 'Akan Datang' | 'Berlangsung' | 'Telah Berlalu';
  jenis: 'Aanwijzing' | 'Winner Announcement' | 'Notification Of Evaluation Results';
  prioritas: 'Rendah' | 'Sedang' | 'Tinggi';
  statusPartisipasi: boolean; // true jika vendor sudah konfirmasi kehadiran
}

const AanwijzingPage: React.FC = () => {
  const [aanwijzings, setAanwijzings] = useState<Aanwijzing[]>([]);
  const [filteredAanwijzings, setFilteredAanwijzings] = useState<Aanwijzing[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [jenisFilter, setJenisFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [prioritasFilter, setPrioritasFilter] = useState('all');
  const [selectedAanwijzing, setSelectedAanwijzing] = useState<Aanwijzing | null>(null);

  // Data dummy aanwijzing dalam sektor keuangan
  useEffect(() => {
    const dummyAanwijzings: Aanwijzing[] = [
      {
        id: '1',
        judul: 'Aanwijzing Pengadaan Sistem Perbankan Inti',
        deskripsi: 'Diskusi teknis terkait pengadaan sistem perbankan inti, termasuk penjelasan spesifikasi teknis dan tata cara pelaksanaan.',
        tanggalAcara: '2025-01-25',
        waktuAcara: '09:00',
        metode: 'Hybrid',
        lokasi: 'Kantor Pusat Bank Sultra, Jl. Jend. Sudirman No. 1, Kendari',
        link: 'https://meet.bank-sultra.co.id/aanwijzing-sistem-perbankan',
        status: 'Akan Datang',
        jenis: 'Aanwijzing',
        prioritas: 'Tinggi',
        statusPartisipasi: false
      },
      {
        id: '2',
        judul: 'Pengumuman Pemenang - Pengadaan Peralatan Keamanan',
        deskripsi: 'Pengumuman resmi pemenang tender pengadaan peralatan keamanan fisik gedung kantor pusat.',
        tanggalAcara: '2025-01-20',
        waktuAcara: '14:00',
        metode: 'Online',
        lokasi: 'Virtual Meeting Room',
        link: 'https://meet.bank-sultra.co.id/winner-announcement-keamanan',
        status: 'Telah Berlalu',
        jenis: 'Winner Announcement',
        prioritas: 'Tinggi',
        statusPartisipasi: true
      },
      {
        id: '3',
        judul: 'Hasil Evaluasi - Jasa Konsultasi Sistem Keamanan',
        deskripsi: 'Presentasi hasil evaluasi dari tender jasa konsultasi implementasi sistem keamanan SIBI.',
        tanggalAcara: '2025-01-18',
        waktuAcara: '10:30',
        metode: 'Online',
        lokasi: 'Virtual Meeting Room',
        link: 'https://meet.bank-sultra.co.id/evaluasi-sistem-keamanan',
        status: 'Telah Berlalu',
        jenis: 'Notification Of Evaluation Results',
        prioritas: 'Sedang',
        statusPartisipasi: true
      },
      {
        id: '4',
        judul: 'Aanwijzing Pengadaan Layanan Cloud Computing',
        deskripsi: 'Penjelasan terkait pengadaan layanan cloud computing untuk sistem backup data bank.',
        tanggalAcara: '2025-02-01',
        waktuAcara: '13:00',
        metode: 'Online',
        lokasi: 'Virtual Meeting Room',
        link: 'https://meet.bank-sultra.co.id/aanwijzing-cloud-computing',
        status: 'Akan Datang',
        jenis: 'Aanwijzing',
        prioritas: 'Sedang',
        statusPartisipasi: false
      },
      {
        id: '5',
        judul: 'Aanwijzing Pengadaan Perangkat ATM Generasi Terbaru',
        deskripsi: 'Pemaparan spesifikasi teknis dan persyaratan teknis untuk pengadaan perangkat ATM baru.',
        tanggalAcara: '2025-01-28',
        waktuAcara: '11:00',
        metode: 'Offline',
        lokasi: 'Ruang Rapat Utama, Lantai 3 Bank Sultra',
        link: '',
        status: 'Akan Datang',
        jenis: 'Aanwijzing',
        prioritas: 'Tinggi',
        statusPartisipasi: false
      },
      {
        id: '6',
        judul: 'Pengumuman Pemenang - Jasa Konsultasi Pelaporan Keuangan',
        deskripsi: 'Pengumuman resmi pemenang tender jasa konsultasi pembuatan sistem pelaporan keuangan sesuai regulasi OJK.',
        tanggalAcara: '2025-01-15',
        waktuAcara: '15:00',
        metode: 'Online',
        lokasi: 'Virtual Meeting Room',
        link: 'https://meet.bank-sultra.co.id/winner-announcement-pelaporan-keuangan',
        status: 'Telah Berlalu',
        jenis: 'Winner Announcement',
        prioritas: 'Sedang',
        statusPartisipasi: false
      },
      {
        id: '7',
        judul: 'Aanwijzing Jasa Konsultasi Sistem Pendukung Keputusan Pembiayaan',
        deskripsi: 'Diskusi mengenai spesifikasi sistem pendukung keputusan untuk proses pembiayaan di bank.',
        tanggalAcara: '2025-02-05',
        waktuAcara: '09:30',
        metode: 'Hybrid',
        lokasi: 'Ruang Konferensi & Virtual Platform',
        link: 'https://meet.bank-sultra.co.id/aanwijzing-keputusan-pembiayaan',
        status: 'Akan Datang',
        jenis: 'Aanwijzing',
        prioritas: 'Tinggi',
        statusPartisipasi: false
      },
      {
        id: '8',
        judul: 'Hasil Evaluasi - Pengadaan Perangkat Pemindai Dokumen',
        deskripsi: 'Presentasi hasil evaluasi tender pengadaan perangkat pemindai untuk sistem arsip digital.',
        tanggalAcara: '2025-01-10',
        waktuAcara: '10:00',
        metode: 'Online',
        lokasi: 'Virtual Meeting Room',
        link: 'https://meet.bank-sultra.co.id/evaluasi-pemindai-dokumen',
        status: 'Telah Berlalu',
        jenis: 'Notification Of Evaluation Results',
        prioritas: 'Sedang',
        statusPartisipasi: true
      }
    ];

    setAanwijzings(dummyAanwijzings);
    setFilteredAanwijzings(dummyAanwijzings);
  }, []);

  // Filter aanwijzing berdasarkan input
  useEffect(() => {
    let result = aanwijzings;

    // Filter berdasarkan pencarian
    if (searchTerm) {
      result = result.filter(item => 
        item.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.deskripsi.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter berdasarkan jenis
    if (jenisFilter !== 'all') {
      result = result.filter(item => item.jenis === jenisFilter);
    }

    // Filter berdasarkan status
    if (statusFilter !== 'all') {
      result = result.filter(item => item.status === statusFilter);
    }

    // Filter berdasarkan prioritas
    if (prioritasFilter !== 'all') {
      result = result.filter(item => item.prioritas === prioritasFilter);
    }

    setFilteredAanwijzings(result);
  }, [searchTerm, jenisFilter, statusFilter, prioritasFilter, aanwijzings]);

  const handleConfirmAttendance = (id: string) => {
    setAanwijzings(prev => 
      prev.map(aanwijzing => 
        aanwijzing.id === id 
          ? { ...aanwijzing, statusPartisipasi: true } 
          : aanwijzing
      )
    );
    
    setFilteredAanwijzings(prev => 
      prev.map(aanwijzing => 
        aanwijzing.id === id 
          ? { ...aanwijzing, statusPartisipasi: true } 
          : aanwijzing
      )
    );
    
    alert('Konfirmasi kehadiran berhasil disimpan!');
  };

  const isEventActive = (tanggalAcara: string, waktuAcara: string) => {
    const eventDateTime = new Date(`${tanggalAcara}T${waktuAcara}`);
    const now = new Date();
    const diff = eventDateTime.getTime() - now.getTime();
    // Event dianggap aktif jika akan berlangsung dalam 24 jam ke depan atau sedang berlangsung
    return diff > -24*60*60*1000 && diff < 3*60*60*1000; // 3 jam setelah mulai
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Aanwijzing & Notifikasi</CardTitle>
          <CardDescription>
            Informasi dan klarifikasi tender serta notifikasi penting lainnya
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <AlertTriangle className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  type="text"
                  placeholder="Cari judul atau deskripsi..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select value={jenisFilter} onValueChange={setJenisFilter} className="w-[180px]">
                <SelectTrigger>
                  <SelectValue placeholder="Semua Jenis" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Jenis</SelectItem>
                  <SelectItem value="Aanwijzing">Aanwijzing</SelectItem>
                  <SelectItem value="Winner Announcement">Pengumuman Pemenang</SelectItem>
                  <SelectItem value="Notification Of Evaluation Results">Hasil Evaluasi</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={statusFilter} onValueChange={setStatusFilter} className="w-[150px]">
                <SelectTrigger>
                  <SelectValue placeholder="Semua Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="Akan Datang">Akan Datang</SelectItem>
                  <SelectItem value="Berlangsung">Berlangsung</SelectItem>
                  <SelectItem value="Telah Berlalu">Telah Berlalu</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={prioritasFilter} onValueChange={setPrioritasFilter} className="w-[140px]">
                <SelectTrigger>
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
                  <TableHead>Judul</TableHead>
                  <TableHead>Jenis</TableHead>
                  <TableHead>Tanggal & Waktu</TableHead>
                  <TableHead>Metode</TableHead>
                  <TableHead>Lokasi</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Prioritas</TableHead>
                  <TableHead>Status Kehadiran</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAanwijzings.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                      Tidak ada aanwijzing/notifikasi yang ditemukan
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAanwijzings.map((aanwijzing) => (
                    <TableRow 
                      key={aanwijzing.id} 
                      className={isEventActive(aanwijzing.tanggalAcara, aanwijzing.waktuAcara) ? 'bg-blue-50' : ''}
                    >
                      <TableCell>
                        <div className="flex items-start">
                          <FileText className="h-4 w-4 mr-2 mt-0.5 text-gray-500 flex-shrink-0" />
                          <div>
                            <div className="font-medium">{aanwijzing.judul}</div>
                            <div className="text-sm text-gray-500 mt-1 line-clamp-2">
                              {aanwijzing.deskripsi}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {aanwijzing.jenis}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                            {new Date(`${aanwijzing.tanggalAcara}`).toLocaleDateString('id-ID')}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1 text-gray-500" />
                            {aanwijzing.waktuAcara}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {aanwijzing.metode}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          {aanwijzing.metode !== 'Online' && (
                            <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                          )}
                          {aanwijzing.metode === 'Online' ? (
                            <Video className="h-4 w-4 mr-1 text-gray-500" />
                          ) : null}
                          {aanwijzing.metode === 'Hybrid' ? (
                            <>
                              <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                              <Video className="h-4 w-4 mx-1 text-gray-500" />
                            </>
                          ) : null}
                          {aanwijzing.lokasi}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={aanwijzing.status === 'Akan Datang' ? 'default' : 
                                     aanwijzing.status === 'Berlangsung' ? 'secondary' : 
                                     'outline'}>
                          {aanwijzing.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={aanwijzing.prioritas === 'Tinggi' ? 'destructive' : 
                                     aanwijzing.prioritas === 'Sedang' ? 'default' : 
                                     'secondary'}>
                          {aanwijzing.prioritas}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {aanwijzing.statusPartisipasi ? (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 flex items-center">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Hadir
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 flex items-center">
                            <XCircle className="h-3 w-3 mr-1" />
                            Belum Konfirmasi
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {aanwijzing.link ? (
                          <div className="flex flex-col gap-2">
                            <Button size="sm" variant="outline" asChild>
                              <a href={aanwijzing.link} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-4 w-4 mr-1" />
                                Join
                              </a>
                            </Button>
                            {aanwijzing.status === 'Akan Datang' && !aanwijzing.statusPartisipasi && (
                              <Button size="sm" onClick={() => handleConfirmAttendance(aanwijzing.id)}>
                                <Users className="h-4 w-4 mr-1" />
                                Konfirmasi Kehadiran
                              </Button>
                            )}
                          </div>
                        ) : (
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleConfirmAttendance(aanwijzing.id)}
                            disabled={aanwijzing.status !== 'Akan Datang' || aanwijzing.statusPartisipasi}
                          >
                            <Users className="h-4 w-4 mr-1" />
                            Konfirmasi Kehadiran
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
              Menampilkan {filteredAanwijzings.length} dari {aanwijzings.length} acara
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

// Menambahkan komponen Select karena tidak ditemukan di file tsx
export default AanwijzingPage;
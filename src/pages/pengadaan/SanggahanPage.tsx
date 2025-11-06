import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  AlertTriangle,
  FileText,
  FileUp,
  Calendar,
  Clock,
  User,
  MessageSquare,
  ExternalLink,
  Plus,
  Trash2,
  Download,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

// Tipe data untuk tender
interface Tender {
  id: string;
  kodeTender: string;
  namaPaket: string;
  tanggalSelesai: string;
  tanggalSanggahMulai: string;
  tanggalSanggahSelesai: string;
  statusTender: 'Selesai' | 'Evaluasi' | 'Dalam Sanggah';
  statusVendor: 'Terdaftar' | 'Sudah Submit' | 'Menang' | 'Kalah';
}

// Tipe data untuk sanggahan
interface Sanggahan {
  id: string;
  nomorSanggahan: string;
  tanggalPengajuan: string;
  alasanSanggahan: string;
  fileSanggahan: string;
  status: 'Diajukan' | 'Diproses' | 'Diterima' | 'Ditolak';
  tanggalKeputusan?: string;
  alasanPenolakan?: string;
  tenderId: string;
}

const SanggahanPage: React.FC = () => {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [sanggahans, setSanggahans] = useState<Sanggahan[]>([]);
  const [newSanggahan, setNewSanggahan] = useState({
    alasanSanggahan: '',
    fileSanggahan: null as File | null
  });
  const [selectedTender, setSelectedTender] = useState<string | null>(null);
  const [filteredSanggahans, setFilteredSanggahans] = useState<Sanggahan[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Data dummy tender dan sanggahan dalam sektor keuangan
  useEffect(() => {
    const dummyTenders: Tender[] = [
      {
        id: '1',
        kodeTender: 'TDR-BNKSLTR-003',
        namaPaket: 'JASA KONSULTASI IMPLEMENTASI SISTEM KEAMANAN SIBI (SISTEM INFORMASI BINA INTERNAL)',
        tanggalSelesai: '2025-01-20T17:00:00',
        tanggalSanggahMulai: '2025-01-25T08:00:00',
        tanggalSanggahSelesai: '2025-02-05T17:00:00',
        statusTender: 'Selesai',
        statusVendor: 'Kalah'
      },
      {
        id: '2',
        kodeTender: 'TDR-BNKSLTR-004',
        namaPaket: 'PENGADAAN PERANGKAT PEMINDAI DOKUMEN BAGI SISTEM ARSIP DIGITAL',
        tanggalSelesai: '2025-01-05T17:00:00',
        tanggalSanggahMulai: '2025-01-10T08:00:00',
        tanggalSanggahSelesai: '2025-01-20T17:00:00',
        statusTender: 'Selesai',
        statusVendor: 'Kalah'
      },
      {
        id: '3',
        kodeTender: 'TDR-BNKSLTR-008',
        namaPaket: 'JASA KONSULTASI PEMBUATAN SISTEM PENDUKUNG KEPUTUSAN PEMBIAYAAN',
        tanggalSelesai: '2025-01-10T17:00:00',
        tanggalSanggahMulai: '2025-01-15T08:00:00',
        tanggalSanggahSelesai: '2025-01-25T17:00:00',
        statusTender: 'Selesai',
        statusVendor: 'Menang'
      },
      {
        id: '4',
        kodeTender: 'TDR-BNKSLTR-001',
        namaPaket: 'PENGADAAN SISTEM PERBANKAN INTI BAGI PT. BANK SULTRA',
        tanggalSelesai: '2025-02-10T17:00:00',
        tanggalSanggahMulai: '2025-02-15T08:00:00',
        tanggalSanggahSelesai: '2025-02-25T17:00:00',
        statusTender: 'Evaluasi',
        statusVendor: 'Sudah Submit'
      }
    ];

    const dummySanggahans: Sanggahan[] = [
      {
        id: '1',
        nomorSanggahan: 'SGH-BNKSLTR-001',
        tanggalPengajuan: '2025-01-28T10:30:00',
        alasanSanggahan: 'Keputusan pemenang diduga tidak sesuai dengan kriteria evaluasi yang telah ditentukan',
        fileSanggahan: 'Surat-Sanggahan-PT-Cyber-Security-001.pdf',
        status: 'Diproses',
        tenderId: '1'
      },
      {
        id: '2',
        nomorSanggahan: 'SGH-BNKSLTR-002',
        tanggalPengajuan: '2025-01-15T14:20:00',
        alasanSanggahan: 'Diduga terdapat ketidaksesuaian dalam proses evaluasi teknis',
        fileSanggahan: 'Surat-Sanggahan-CV-Alat-Pengolah-Data-001.pdf',
        status: 'Ditolak',
        tanggalKeputusan: '2025-01-22T09:15:00',
        alasanPenolakan: 'Dokumen tidak lengkap dan tidak sesuai dengan format yang ditentukan',
        tenderId: '2'
      },
      {
        id: '3',
        nomorSanggahan: 'SGH-BNKSLTR-003',
        tanggalPengajuan: '2025-01-20T16:45:00',
        alasanSanggahan: 'Keputusan pemenang diduga tidak transparan dan tidak adil',
        fileSanggahan: 'Surat-Sanggahan-PT-Teknologi-Solusi-Perbankan-001.pdf',
        status: 'Diterima',
        tanggalKeputusan: '2025-01-28T13:30:00',
        tenderId: '4'
      }
    ];

    setTenders(dummyTenders);
    setSanggahans(dummySanggahans);
    setFilteredSanggahans(dummySanggahans);
  }, []);

  // Filter sanggahan berdasarkan input
  useEffect(() => {
    let result = sanggahans;

    // Filter berdasarkan pencarian
    if (searchTerm) {
      result = result.filter(sanggahan => 
        sanggahan.nomorSanggahan.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sanggahan.alasanSanggahan.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter berdasarkan tender yang dipilih
    if (selectedTender) {
      result = result.filter(sanggahan => sanggahan.tenderId === selectedTender);
    }

    setFilteredSanggahans(result);
  }, [searchTerm, selectedTender, sanggahans]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setNewSanggahan(prev => ({
        ...prev,
        fileSanggahan: e.target.files![0]
      }));
    }
  };

  const handleSubmitSanggahan = () => {
    if (!selectedTender || !newSanggahan.alasanSanggahan || !newSanggahan.fileSanggahan) {
      alert('Silakan lengkapi semua field termasuk file sanggahan');
      return;
    }

    // Validasi format file
    const fileExtension = newSanggahan.fileSanggahan.name.split('.').pop()?.toLowerCase();
    if (fileExtension !== 'pdf') {
      alert('File sanggahan harus berupa PDF');
      return;
    }

    // Cek apakah masih dalam masa sanggah
    const tender = tenders.find(t => t.id === selectedTender);
    if (!tender || new Date() < new Date(tender.tanggalSanggahMulai) || new Date() > new Date(tender.tanggalSanggahSelesai)) {
      alert('Masa sanggah untuk tender ini sudah berakhir atau belum dimulai');
      return;
    }

    // Buat sanggahan baru
    const newSanggahanObj: Sanggahan = {
      id: `sgh-${Date.now()}`,
      nomorSanggahan: `SGH-BNKSLTR-${sanggahans.length + 1}`,
      tanggalPengajuan: new Date().toISOString(),
      alasanSanggahan: newSanggahan.alasanSanggahan,
      fileSanggahan: newSanggahan.fileSanggahan.name,
      status: 'Diajukan',
      tenderId: selectedTender
    };

    setSanggahans(prev => [newSanggahanObj, ...prev]);
    setNewSanggahan({ alasanSanggahan: '', fileSanggahan: null });
    
    alert('Sanggahan berhasil diajukan dan sedang dalam proses evaluasi');
  };

  // Fungsi untuk mengecek apakah masa sanggah masih aktif
  const isSanggahPeriodActive = (tenderId: string) => {
    const tender = tenders.find(t => t.id === tenderId);
    if (!tender) return false;
    
    const now = new Date();
    const sanggahMulai = new Date(tender.tanggalSanggahMulai);
    const sanggahSelesai = new Date(tender.tanggalSanggahSelesai);
    
    return now >= sanggahMulai && now <= sanggahSelesai;
  };

  // Dapatkan tender yang memungkinkan untuk disanggah
  const eligibleTenders = tenders.filter(tender => 
    tender.statusTender === 'Selesai' && 
    tender.statusVendor === 'Kalah' && 
    isSanggahPeriodActive(tender.id)
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Sanggahan</CardTitle>
          <CardDescription>
            Mekanisme protes formal setelah pengumuman hasil evaluasi/pemenang
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Form untuk pengajuan sanggahan baru */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-orange-500" />
                Ajukan Sanggahan Baru
              </CardTitle>
              <CardDescription>
                Ajukan sanggahan terhadap hasil tender yang telah selesai
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="tender-select">Pilih Tender</Label>
                  <select
                    id="tender-select"
                    className="w-full p-2 border border-gray-300 rounded-md mt-1"
                    value={selectedTender || ''}
                    onChange={(e) => setSelectedTender(e.target.value)}
                  >
                    <option value="">Pilih tender yang akan disanggah</option>
                    {eligibleTenders.map(tender => (
                      <option key={tender.id} value={tender.id}>
                        {tender.kodeTender} - {tender.namaPaket}
                      </option>
                    ))}
                  </select>
                  {selectedTender && (
                    <p className="text-sm text-gray-500 mt-1">
                      Masa sanggah: {new Date(tenders.find(t => t.id === selectedTender)?.tanggalSanggahMulai || '').toLocaleDateString('id-ID')} - {new Date(tenders.find(t => t.id === selectedTender)?.tanggalSanggahSelesai || '').toLocaleDateString('id-ID')}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="alasan-sanggahan">Alasan Sanggahan</Label>
                  <Textarea
                    id="alasan-sanggahan"
                    placeholder="Jelaskan alasan sanggahan Anda terhadap hasil tender"
                    value={newSanggahan.alasanSanggahan}
                    onChange={(e) => setNewSanggahan(prev => ({ ...prev, alasanSanggahan: e.target.value }))}
                    rows={4}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="file-sanggahan">Upload Surat Sanggahan (PDF)</Label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                      <div className="flex text-sm text-gray-600 justify-center">
                        <label
                          htmlFor="file-sanggahan"
                          className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500"
                        >
                          <div className="flex items-center">
                            <FileUp className="h-5 w-5 mr-2" />
                            <span>Pilih file PDF</span>
                          </div>
                          <input
                            id="file-sanggahan"
                            name="file-sanggahan"
                            type="file"
                            className="sr-only"
                            accept=".pdf"
                            onChange={handleFileChange}
                          />
                        </label>
                      </div>
                      <p className="text-xs text-gray-500">PDF hingga 10MB</p>
                      {newSanggahan.fileSanggahan && (
                        <div className="mt-2 text-sm text-green-600 flex items-center">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          {newSanggahan.fileSanggahan.name}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handleSubmitSanggahan}
                  disabled={!selectedTender || !newSanggahan.alasanSanggahan || !newSanggahan.fileSanggahan}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Ajukan Sanggahan
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Daftar sanggahan yang telah diajukan */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Daftar Sanggahan
              </CardTitle>
              <CardDescription>
                Pelacakan status sanggahan yang telah diajukan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <Input
                      type="text"
                      placeholder="Cari nomor sanggahan atau alasan..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>
                <div>
                  <select
                    className="w-full p-2 border border-gray-300 rounded-md"
                    value={selectedTender || 'all'}
                    onChange={(e) => setSelectedTender(e.target.value === 'all' ? null : e.target.value)}
                  >
                    <option value="all">Semua Tender</option>
                    {tenders.map(tender => (
                      <option key={tender.id} value={tender.id}>
                        {tender.kodeTender}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nomor Sanggahan</TableHead>
                      <TableHead>Tanggal Pengajuan</TableHead>
                      <TableHead>Alasan Sanggahan</TableHead>
                      <TableHead>File Sanggahan</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Tanggal Keputusan</TableHead>
                      <TableHead>Alasan Penolakan</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSanggahans.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                          Tidak ada sanggahan yang ditemukan
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredSanggahans.map((sanggahan) => (
                        <TableRow key={sanggahan.id}>
                          <TableCell className="font-medium">{sanggahan.nomorSanggahan}</TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                              {new Date(sanggahan.tanggalPengajuan).toLocaleDateString('id-ID')}
                            </div>
                          </TableCell>
                          <TableCell className="max-w-xs">
                            <div className="truncate" title={sanggahan.alasanSanggahan}>
                              {sanggahan.alasanSanggahan}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <FileText className="h-4 w-4 mr-1 text-gray-500" />
                              {sanggahan.fileSanggahan}
                            </div>
                          </TableCell>
                          <TableCell>
                            {sanggahan.status === 'Diajukan' && (
                              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                                <AlertCircle className="h-3 w-3 mr-1" />
                                Diajukan
                              </Badge>
                            )}
                            {sanggahan.status === 'Diproses' && (
                              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                <Clock className="h-3 w-3 mr-1" />
                                Diproses
                              </Badge>
                            )}
                            {sanggahan.status === 'Diterima' && (
                              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Diterima
                              </Badge>
                            )}
                            {sanggahan.status === 'Ditolak' && (
                              <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                                <XCircle className="h-3 w-3 mr-1" />
                                Ditolak
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            {sanggahan.tanggalKeputusan ? 
                              new Date(sanggahan.tanggalKeputusan).toLocaleDateString('id-ID') : 
                              '-'}
                          </TableCell>
                          <TableCell>
                            {sanggahan.alasanPenolakan ? 
                              <div className="truncate max-w-xs" title={sanggahan.alasanPenolakan}>
                                {sanggahan.alasanPenolakan}
                              </div> : 
                              '-'}
                          </TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">
                              <Download className="h-4 w-4 mr-1" />
                              Unduh
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-gray-500">
                  Menampilkan {filteredSanggahans.length} dari {sanggahans.length} sanggahan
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
        </CardContent>
      </Card>
    </div>
  );
};

export default SanggahanPage;
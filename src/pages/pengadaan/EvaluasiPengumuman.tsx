import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { 
  Award,
  DollarSign,
  CheckCircle,
  XCircle,
  Calendar,
  FileText,
  Eye,
  Download,
  AlertTriangle
} from 'lucide-react';

// Tipe data untuk tender
interface Tender {
  id: string;
  kodeTender: string;
  namaPaket: string;
  hps: number;
  tanggalPengumuman: string;
  status: 'Evaluasi' | 'Pengumuman' | 'Selesai';
}

// Tipe data untuk hasil penawaran peserta
interface BidResult {
  id: string;
  namaPeserta: string;
  hargaPenawaran: number;
  hargaTerkoreksi: number;
  hargaNegosiasi: number;
  administrasi: boolean;
  teknis: boolean;
  harga: boolean;
  urutan: number;
  status: 'Terpilih' | 'Tidak Terpilih' | 'Dalam Evaluasi';
  tenderId: string;
}

const EvaluasiPengumuman: React.FC = () => {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [bidResults, setBidResults] = useState<BidResult[]>([]);
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null);
  const [filteredResults, setFilteredResults] = useState<BidResult[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Data dummy tender dan hasil penawaran dalam sektor keuangan
  useEffect(() => {
    const dummyTenders: Tender[] = [
      {
        id: '1',
        kodeTender: 'TDR-BNKSLTR-003',
        namaPaket: 'JASA KONSULTASI IMPLEMENTASI SISTEM KEAMANAN SIBI (SISTEM INFORMASI BINA INTERNAL)',
        hps: 5000000000,
        tanggalPengumuman: '2025-01-25T15:00:00',
        status: 'Pengumuman'
      },
      {
        id: '2',
        kodeTender: 'TDR-BNKSLTR-004',
        namaPaket: 'PENGADAAN PERANGKAT PEMINDAI DOKUMEN BAGI SISTEM ARSIP DIGITAL',
        hps: 3000000000,
        tanggalPengumuman: '2025-01-10T15:00:00',
        status: 'Selesai'
      },
      {
        id: '3',
        kodeTender: 'TDR-BNKSLTR-008',
        namaPaket: 'JASA KONSULTASI PEMBUATAN SISTEM PENDUKUNG KEPUTUSAN PEMBIAYAAN',
        hps: 3500000000,
        tanggalPengumuman: '2025-01-15T15:00:00',
        status: 'Selesai'
      },
      {
        id: '4',
        kodeTender: 'TDR-BNKSLTR-001',
        namaPaket: 'PENGADAAN SISTEM PERBANKAN INTI BAGI PT. BANK SULTRA',
        hps: 15000000000,
        tanggalPengumuman: '2025-02-20T15:00:00',
        status: 'Evaluasi'
      }
    ];

    const dummyResults: BidResult[] = [
      // Hasil untuk tender 1 - JASA KONSULTASI IMPLEMENTASI SISTEM KEAMANAN SIBI
      {
        id: '1-1',
        namaPeserta: 'PT. Cyber Security Indonesia',
        hargaPenawaran: 4800000000,
        hargaTerkoreksi: 4750000000,
        hargaNegosiasi: 4500000000,
        administrasi: true,
        teknis: true,
        harga: true,
        urutan: 1,
        status: 'Terpilih',
        tenderId: '1'
      },
      {
        id: '1-2',
        namaPeserta: 'PT. Teknologi Sistem Keamanan',
        hargaPenawaran: 4900000000,
        hargaTerkoreksi: 4850000000,
        hargaNegosiasi: 4600000000,
        administrasi: true,
        teknis: true,
        harga: true,
        urutan: 2,
        status: 'Tidak Terpilih',
        tenderId: '1'
      },
      {
        id: '1-3',
        namaPeserta: 'CV. Solusi Teknologi Jaya',
        hargaPenawaran: 5100000000,
        hargaTerkoreksi: 5050000000,
        hargaNegosiasi: 0,
        administrasi: true,
        teknis: false,
        harga: true,
        urutan: 0,
        status: 'Dalam Evaluasi',
        tenderId: '1'
      },
      {
        id: '1-4',
        namaPeserta: 'PT. Inovasi Digital Nusantara',
        hargaPenawaran: 4700000000,
        hargaTerkoreksi: 4650000000,
        hargaNegosiasi: 4400000000,
        administrasi: true,
        teknis: true,
        harga: true,
        urutan: 3,
        status: 'Tidak Terpilih',
        tenderId: '1'
      },
      // Hasil untuk tender 2 - PENGADAAN PERANGKAT PEMINDAI DOKUMEN
      {
        id: '2-1',
        namaPeserta: 'PT. Teknologi Informasi Nusantara',
        hargaPenawaran: 2800000000,
        hargaTerkoreksi: 2750000000,
        hargaNegosiasi: 2600000000,
        administrasi: true,
        teknis: true,
        harga: true,
        urutan: 1,
        status: 'Terpilih',
        tenderId: '2'
      },
      {
        id: '2-2',
        namaPeserta: 'CV. Alat Pengolah Data',
        hargaPenawaran: 2900000000,
        hargaTerkoreksi: 2850000000,
        hargaNegosiasi: 2700000000,
        administrasi: true,
        teknis: true,
        harga: false,
        urutan: 0,
        status: 'Dalam Evaluasi',
        tenderId: '2'
      },
      {
        id: '2-3',
        namaPeserta: 'PT. Mesin Kantor Indonesia',
        hargaPenawaran: 3100000000,
        hargaTerkoreksi: 3050000000,
        hargaNegosiasi: 0,
        administrasi: false,
        teknis: true,
        harga: true,
        urutan: 0,
        status: 'Dalam Evaluasi',
        tenderId: '2'
      },
      // Hasil untuk tender 3 - JASA KONSULTASI PEMBUATAN SISTEM PENDUKUNG KEPUTUSAN PEMBIAYAAN
      {
        id: '3-1',
        namaPeserta: 'PT. Konsultan Finansial Terapan',
        hargaPenawaran: 3200000000,
        hargaTerkoreksi: 3150000000,
        hargaNegosiasi: 3000000000,
        administrasi: true,
        teknis: true,
        harga: true,
        urutan: 1,
        status: 'Terpilih',
        tenderId: '3'
      },
      {
        id: '3-2',
        namaPeserta: 'CV. Sistem Analisis Keuangan',
        hargaPenawaran: 3400000000,
        hargaTerkoreksi: 3350000000,
        hargaNegosiasi: 3100000000,
        administrasi: true,
        teknis: true,
        harga: true,
        urutan: 2,
        status: 'Tidak Terpilih',
        tenderId: '3'
      },
      // Hasil untuk tender 4 - PENGADAAN SISTEM PERBANKAN INTI
      {
        id: '4-1',
        namaPeserta: 'PT. Sistem Perbankan Digital',
        hargaPenawaran: 14500000000,
        hargaTerkoreksi: 14400000000,
        hargaNegosiasi: 0,
        administrasi: true,
        teknis: false,
        harga: true,
        urutan: 0,
        status: 'Dalam Evaluasi',
        tenderId: '4'
      },
      {
        id: '4-2',
        namaPeserta: 'PT. Teknologi Solusi Perbankan',
        hargaPenawaran: 14800000000,
        hargaTerkoreksi: 14700000000,
        hargaNegosiasi: 0,
        administrasi: true,
        teknis: true,
        harga: true,
        urutan: 0,
        status: 'Dalam Evaluasi',
        tenderId: '4'
      },
      {
        id: '4-3',
        namaPeserta: 'CV. Integrasi Sistem Keuangan',
        hargaPenawaran: 14200000000,
        hargaTerkoreksi: 14100000000,
        hargaNegosiasi: 0,
        administrasi: true,
        teknis: true,
        harga: true,
        urutan: 0,
        status: 'Dalam Evaluasi',
        tenderId: '4'
      }
    ];

    setTenders(dummyTenders);
    setBidResults(dummyResults);
    // Secara default tampilkan hasil untuk tender pertama
    if (dummyTenders.length > 0) {
      setSelectedTender(dummyTenders[0]);
      setFilteredResults(dummyResults.filter(result => result.tenderId === dummyTenders[0].id));
    }
  }, []);

  // Filter hasil berdasarkan tender yang dipilih dan pencarian
  useEffect(() => {
    if (!selectedTender) {
      setFilteredResults([]);
      return;
    }
    
    let result = bidResults.filter(r => r.tenderId === selectedTender.id);
    
    if (searchTerm) {
      result = result.filter(r => 
        r.namaPeserta.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredResults(result);
  }, [selectedTender, searchTerm, bidResults]);

  const handleViewDetails = (resultId: string) => {
    alert(`Menampilkan detail untuk penawaran ${resultId}`);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Evaluasi Harga & Pengumuman Pemenang</CardTitle>
          <CardDescription>
            Hasil evaluasi penawaran dan pengumuman pemenang tender
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <label htmlFor="tender-select" className="block text-sm font-medium mb-2">
              Pilih Tender
            </label>
            <select
              id="tender-select"
              className="w-full p-2 border border-gray-300 rounded-md"
              value={selectedTender?.id || ''}
              onChange={(e) => {
                const tender = tenders.find(t => t.id === e.target.value);
                setSelectedTender(tender || null);
              }}
            >
              {tenders.map(tender => (
                <option key={tender.id} value={tender.id}>
                  {tender.kodeTender} - {tender.namaPaket}
                </option>
              ))}
            </select>
          </div>

          {selectedTender && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  {selectedTender.namaPaket}
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">
                    Kode: {selectedTender.kodeTender}
                  </Badge>
                  <Badge variant="outline">
                    HPS: {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      maximumFractionDigits: 0
                    }).format(selectedTender.hps)}
                  </Badge>
                  <Badge variant="outline">
                    Status: {selectedTender.status}
                  </Badge>
                  {selectedTender.status !== 'Evaluasi' && (
                    <Badge variant="outline">
                      <Calendar className="h-3 w-3 mr-1" />
                      Pengumuman: {new Date(selectedTender.tanggalPengumuman).toLocaleDateString('id-ID')}
                    </Badge>
                  )}
                </div>
              </CardHeader>
            </Card>
          )}

          {selectedTender && (
            <>
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <Input
                      type="text"
                      placeholder="Cari nama peserta..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline" className="flex items-center">
                    <Award className="h-4 w-4 mr-1" />
                    Total Peserta: {bidResults.filter(r => r.tenderId === selectedTender.id).length}
                  </Badge>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Urutan</TableHead>
                      <TableHead>Nama Peserta</TableHead>
                      <TableHead>Harga Penawaran</TableHead>
                      <TableHead>Harga Terkoreksi</TableHead>
                      <TableHead>Harga Negosiasi</TableHead>
                      <TableHead>Administrasi</TableHead>
                      <TableHead>Teknis</TableHead>
                      <TableHead>Harga</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredResults.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={10} className="text-center py-8 text-gray-500">
                          Tidak ada hasil penawaran yang ditemukan
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredResults
                        .sort((a, b) => {
                          // Urutkan berdasarkan urutan, dengan 0 (belum dinilai) di akhir
                          if (a.urutan === 0 && b.urutan === 0) return 0;
                          if (a.urutan === 0) return 1;
                          if (b.urutan === 0) return -1;
                          return a.urutan - b.urutan;
                        })
                        .map((result) => (
                          <TableRow key={result.id}>
                            <TableCell>
                              {result.urutan === 0 ? (
                                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                                  -
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                  {result.urutan}
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell className="font-medium">{result.namaPeserta}</TableCell>
                            <TableCell>
                              <div className="flex items-center">
                                <DollarSign className="h-4 w-4 mr-1 text-gray-500" />
                                {new Intl.NumberFormat('id-ID', {
                                  style: 'currency',
                                  currency: 'IDR',
                                  maximumFractionDigits: 0
                                }).format(result.hargaPenawaran)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center">
                                <DollarSign className="h-4 w-4 mr-1 text-gray-500" />
                                {result.hargaTerkoreksi > 0 ? 
                                  new Intl.NumberFormat('id-ID', {
                                    style: 'currency',
                                    currency: 'IDR',
                                    maximumFractionDigits: 0
                                  }).format(result.hargaTerkoreksi) : '-'}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center">
                                <DollarSign className="h-4 w-4 mr-1 text-gray-500" />
                                {result.hargaNegosiasi > 0 ? 
                                  new Intl.NumberFormat('id-ID', {
                                    style: 'currency',
                                    currency: 'IDR',
                                    maximumFractionDigits: 0
                                  }).format(result.hargaNegosiasi) : '-'}
                              </div>
                            </TableCell>
                            <TableCell>
                              {result.administrasi ? (
                                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Lulus
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                                  <XCircle className="h-3 w-3 mr-1" />
                                  Gagal
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell>
                              {result.teknis ? (
                                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Lulus
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                                  <XCircle className="h-3 w-3 mr-1" />
                                  Gagal
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell>
                              {result.harga ? (
                                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Lulus
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                                  <XCircle className="h-3 w-3 mr-1" />
                                  Gagal
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell>
                              {result.status === 'Terpilih' ? (
                                <Badge variant="default" className="bg-green-600">
                                  <Award className="h-3 w-3 mr-1" />
                                  Pemenang
                                </Badge>
                              ) : result.status === 'Tidak Terpilih' ? (
                                <Badge variant="outline" className="bg-gray-100 text-gray-700">
                                  <XCircle className="h-3 w-3 mr-1" />
                                  Tidak Terpilih
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                                  <AlertTriangle className="h-3 w-3 mr-1" />
                                  Dalam Evaluasi
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleViewDetails(result.id)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                Detail
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </>
          )}

          {!selectedTender && (
            <div className="text-center py-8 text-gray-500">
              <FileText className="h-12 w-12 mx-auto text-gray-300 mb-2" />
              <p>Silakan pilih tender untuk melihat hasil evaluasi</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default EvaluasiPengumuman;
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Package,
  Search,
  DollarSign,
  MapPin,
  Users,
  Calendar,
  Eye,
  FileText,
  Award
} from 'lucide-react';

// Interface untuk tender
interface Tender {
  id: string;
  kodeTender: string;
  namaPaket: string;
  hps: number;
  satuan: string;
  kualifikasi: string;
  lokasi: string;
  metode: string;
  tgl_pembuatan: string;
  tgl_penutupan: string;
  status: 'Pra-Pembukaan' | 'Penawaran' | 'Evaluasi' | 'Pengumuman' | 'Selesai' | 'Dibatalkan';
  jumlah_peserta: number;
  pemenang?: string;
  nilai_kontrak?: number;
}

const TenderAktif: React.FC = () => {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [filteredTenders, setFilteredTenders] = useState<Tender[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Data dummy tender dalam sektor keuangan
  useEffect(() => {
    const dummyTenders: Tender[] = [
      {
        id: '1',
        kodeTender: 'TDR-BNKMJR-001',
        namaPaket: 'PENGADAAN SISTEM PERBANKAN INTI BAGI PT. BANK MAJU JAYA',
        hps: 15000000000,
        satuan: 'System',
        kualifikasi: 'K-3',
        lokasi: 'Jakarta Pusat',
        metode: 'E-Purchasing',
        tgl_pembuatan: '2024-11-01',
        tgl_penutupan: '2024-12-15',
        status: 'Penawaran',
        jumlah_peserta: 15
      },
      {
        id: '2',
        kodeTender: 'TDR-BNKSNT-002',
        namaPaket: 'PENGADAAN SISTEM KEAMANAN INFORMASI BAGI PT. BANK SENTRAL INDONESIA',
        hps: 8000000000,
        satuan: 'System',
        kualifikasi: 'K-4',
        lokasi: 'Jakarta Selatan',
        metode: 'Tender Cepat',
        tgl_pembuatan: '2024-10-15',
        tgl_penutupan: '2024-11-30',
        status: 'Evaluasi',
        jumlah_peserta: 12,
        pemenang: 'PT. Teknologi Aman Sentral',
        nilai_kontrak: 7500000000
      },
      {
        id: '3',
        kodeTender: 'TDR-BNKMDN-001',
        namaPaket: 'JASA KONSULTASI IMPLEMENTASI CORE BANKING SYSTEM',
        hps: 5000000000,
        satuan: 'Service',
        kualifikasi: 'K-3',
        lokasi: 'Medan',
        metode: 'Seleksi Umum',
        tgl_pembuatan: '2024-11-10',
        tgl_penutupan: '2024-12-25',
        status: 'Penawaran',
        jumlah_peserta: 8
      },
      {
        id: '4',
        kodeTender: 'TDR-BNKSBR-003',
        namaPaket: 'PENGADAAN PERANGKAT PEMINDAI DOKUMEN BAGI SISTEM ARSIP DIGITAL',
        hps: 3000000000,
        satuan: 'Unit',
        kualifikasi: 'K-2',
        lokasi: 'Surabaya',
        metode: 'Pengadaan Langsung',
        tgl_pembuatan: '2024-10-20',
        tgl_penutupan: '2024-11-10',
        status: 'Pengumuman',
        jumlah_peserta: 10,
        pemenang: 'CV. Teknologi Informasi Nusantara',
        nilai_kontrak: 2800000000
      },
      {
        id: '5',
        kodeTender: 'TDR-BNKBDG-004',
        namaPaket: 'JASA KONSULTASI PEMBUATAN SISTEM PELAPORAN KEUANGAN SESUAI REGULASI OJK',
        hps: 2500000000,
        satuan: 'Service',
        kualifikasi: 'K-3',
        lokasi: 'Bandung',
        metode: 'Tender Terbatas',
        tgl_pembuatan: '2024-11-05',
        tgl_penutupan: '2024-12-05',
        status: 'Penawaran',
        jumlah_peserta: 6
      },
      {
        id: '6',
        kodeTender: 'TDR-BNKBKL-005',
        namaPaket: 'PENGADAAN PERANGKAT SISTEM ANTRIAN CANGGIH BAGI CABANG BANK',
        hps: 1800000000,
        satuan: 'Unit',
        kualifikasi: 'K-2',
        lokasi: 'Yogyakarta',
        metode: 'E-Purchasing',
        tgl_pembuatan: '2024-09-20',
        tgl_penutupan: '2024-10-15',
        status: 'Selesai',
        jumlah_peserta: 9,
        pemenang: 'PT. Inovasi Teknologi Nusa',
        nilai_kontrak: 1700000000
      }
    ];

    setTenders(dummyTenders);
    setFilteredTenders(dummyTenders);
  }, []);

  // Filter tenders berdasarkan pencarian dan status
  useEffect(() => {
    let result = [...tenders];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(tender => 
        tender.kodeTender.toLowerCase().includes(term) ||
        tender.namaPaket.toLowerCase().includes(term) ||
        tender.lokasi.toLowerCase().includes(term)
      );
    }

    if (statusFilter !== 'all') {
      result = result.filter(tender => tender.status === statusFilter);
    }

    setFilteredTenders(result);
  }, [searchTerm, statusFilter, tenders]);

  // Fungsi untuk mendapatkan warna badge berdasarkan status
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pra-Pembukaan': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Penawaran': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Evaluasi': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Pengumuman': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Selesai': return 'bg-green-100 text-green-800 border-green-200';
      case 'Dibatalkan': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Format angka menjadi format mata uang IDR
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Format tanggal menjadi format yang lebih mudah dibaca
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="mb-8">
          <CardHeader className="border-b">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="flex items-center">
                  <Package className="h-6 w-6 mr-2" />
                  Tender Aktif
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Daftar tender yang sedang aktif dalam proses pengadaan
                </p>
              </div>
              <div className="flex gap-2 flex-wrap">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                  <Input
                    placeholder="Cari tender..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-full md:w-64"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-input rounded-md bg-background text-sm min-w-[150px]"
                >
                  <option value="all">Semua Status</option>
                  <option value="Pra-Pembukaan">Pra Pembukaan</option>
                  <option value="Penawaran">Penawaran</option>
                  <option value="Evaluasi">Evaluasi</option>
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Dibatalkan">Dibatalkan</option>
                </select>
              </div>
            </div>
          </CardHeader>
        </Card>

        {filteredTenders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">Tidak ada tender ditemukan</h3>
            <p className="text-gray-500">Coba ubah filter atau kata kunci pencarian Anda</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTenders.map((tender) => (
              <Card key={tender.id} className="hover:shadow-md transition-shadow overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg line-clamp-2">{tender.namaPaket}</h3>
                      <p className="text-sm text-muted-foreground">{tender.kodeTender}</p>
                    </div>
                    <Badge className={`${getStatusColor(tender.status as any)} capitalize`}>
                      {tender.status}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="pb-3">
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <DollarSign className="h-4 w-4 mr-2" />
                      <span>HPS: {formatCurrency(tender.hps)}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{tender.lokasi}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-2" />
                      <span>{tender.jumlah_peserta} peserta</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>Penutupan: {formatDate(tender.tgl_penutupan)}</span>
                    </div>
                    
                    {tender.pemenang && (
                      <div className="pt-3 border-t">
                        <div className="flex items-center text-sm font-medium mb-1">
                          <Award className="h-4 w-4 mr-1 text-yellow-500" />
                          Pemenang
                        </div>
                        <p className="text-sm">{tender.pemenang}</p>
                        {tender.nilai_kontrak && (
                          <p className="text-sm text-muted-foreground mt-1">
                            Nilai Kontrak: {formatCurrency(tender.nilai_kontrak)}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
                
                <CardFooter className="flex justify-between border-t">
                  <Button variant="outline" size="sm" className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    Lihat
                  </Button>
                  <Button size="sm" className="flex items-center">
                    <FileText className="h-4 w-4 mr-1" />
                    Dokumen
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        <div className="flex items-center justify-end mt-8">
          <div className="text-sm text-muted-foreground">
            Menampilkan {filteredTenders.length} dari {tenders.length} tender
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenderAktif;
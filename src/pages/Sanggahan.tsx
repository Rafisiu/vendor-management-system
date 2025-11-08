import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import { 
  Search, 
  Filter,
  FileText,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
  Users
} from 'lucide-react';
import { 
  SangganhanCard,
  ReviewSangganhanModal,
  RiwayatSangganhanModal 
} from '@/components/sanggahan/admin';
import { PengadaanSanggahan } from '@/types/sanggahan';

const Sanggahan: React.FC = () => {
  const navigate = useNavigate();
  const [pengadaanList, setPengadaanList] = useState<PengadaanSanggahan[]>([]);
  const [filteredList, setFilteredList] = useState<PengadaanSanggahan[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [reviewSangganhanModal, setReviewSangganhanModal] = useState(false);
  const [riwayatSangganhanModal, setRiwayatSangganhanModal] = useState(false);
  const [selectedPengadaan, setSelectedPengadaan] = useState<PengadaanSanggahan | null>(null);

  // Mock data - replace with actual API calls
  const mockPengadaanData: PengadaanSanggahan[] = [
    {
      id: '1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 13.003.800.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '19 Feb 2025',
        selesai: '25 Feb 2025'
      },
      status: 'sanggahan-baru',
      jumlahSangganhanBaru: 1,
      totalSanggahan: 1,
      sanggahan: [
        {
          id: '1',
          vendorId: 'vendor-1',
          namaVendor: 'PT Powerindo Teknik',
          nomorSurat: '001/SP-Powerindo/III/2025',
          tanggalSurat: '2025-03-03T08:00:00Z',
          isiSanggahan: 'Kami, PT Powerindo Teknik, mengajukan sanggahan atas hasil evaluasi harga pada paket Pengadaan Genset Gedung Tower Bank Sultra, karena terdapat ketidaksesuaian penilaian teknis terhadap dokumen kami yang dinilai tidak memenuhi syarat padahal telah sesuai spesifikasi TOR.',
          dokumenLampiran: 'surat-sanggahan-powerindo.pdf',
          status: 'baru'
        }
      ]
    },
    {
      id: '2',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      hps: 'Rp 9.221.540.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '05 Feb 2025',
        selesai: '11 Feb 2025'
      },
      status: 'sanggahan-ditangani',
      jumlahSangganhanBaru: 0,
      totalSanggahan: 2,
      sanggahan: [
        {
          id: '2',
          vendorId: 'vendor-2',
          namaVendor: 'PT Tech Solutions',
          nomorSurat: '002/TS-Sanggah/II/2025',
          tanggalSurat: '2025-02-20T10:30:00Z',
          isiSanggahan: 'Keberatan terhadap penilaian teknis yang kurang objektif.',
          dokumenLampiran: 'sanggahan-tech-solutions.pdf',
          status: 'diterima',
          tanggapanAdmin: 'Setelah evaluasi ulang, sanggahan diterima dan akan dilakukan penilaian ulang.',
          tanggalTanggapan: '2025-02-22T14:00:00Z',
          suratBalasan: 'balasan-sanggahan-tech.pdf'
        },
        {
          id: '3',
          vendorId: 'vendor-3',
          namaVendor: 'CV Digital Maju',
          nomorSurat: '003/DM-Objection/II/2025',
          tanggalSurat: '2025-02-21T09:15:00Z',
          isiSanggahan: 'Protes terhadap kriteria evaluasi yang tidak sesuai dengan dokumen pengadaan.',
          dokumenLampiran: 'sanggahan-digital-maju.pdf',
          status: 'ditolak',
          tanggapanAdmin: 'Sanggahan ditolak karena tidak memiliki dasar hukum yang kuat.',
          tanggalTanggapan: '2025-02-23T11:30:00Z',
          suratBalasan: 'penolakan-sanggahan-dm.pdf'
        }
      ]
    },
    {
      id: '3',
      namaPaket: 'PEKERJAAN PENATAAN LANDSCAPE GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 7.790.900.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '25 Sep 2024',
        selesai: '02 Okt 2024'
      },
      status: 'tidak-ada-sanggahan',
      jumlahSangganhanBaru: 0,
      totalSanggahan: 0,
      sanggahan: []
    }
  ];

  useEffect(() => {
    loadPengadaanData();
  }, []);

  useEffect(() => {
    filterPengadaan();
  }, [searchTerm, statusFilter, pengadaanList]);

  const loadPengadaanData = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPengadaanList(mockPengadaanData);
    } catch (error) {
      console.error('Error loading pengadaan data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterPengadaan = () => {
    let filtered = pengadaanList;

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.namaPaket.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handleLihatSanggahan = (pengadaan: PengadaanSanggahan) => {
    setSelectedPengadaan(pengadaan);
    setReviewSangganhanModal(true);
  };

  const handleLihatRiwayat = (pengadaan: PengadaanSanggahan) => {
    setSelectedPengadaan(pengadaan);
    setRiwayatSangganhanModal(true);
  };

  const handleTanggapanSanggahan = async (sangganhanId: string, tanggapan: string, status: string, suratBalasan?: File) => {
    try {
      console.log('Tanggapan sanggahan:', { sangganhanId, tanggapan, status, suratBalasan });
      // API call here
      
      // Update local state
      setPengadaanList(prev => 
        prev.map(p => 
          p.id === selectedPengadaan?.id 
            ? {
                ...p,
                sanggahan: p.sanggahan.map(s =>
                  s.id === sangganhanId
                    ? { 
                        ...s, 
                        status: status as any,
                        tanggapanAdmin: tanggapan,
                        tanggalTanggapan: new Date().toISOString(),
                        suratBalasan: suratBalasan?.name
                      }
                    : s
                ),
                status: 'sanggahan-ditangani' as const,
                jumlahSangganhanBaru: p.sanggahan.filter(s => 
                  s.id === sangganhanId ? false : s.status === 'baru'
                ).length
              }
            : p
        )
      );
    } catch (error) {
      console.error('Error handling tanggapan sanggahan:', error);
    }
  };

  const sangganhanBaruCount = pengadaanList.filter(p => p.status === 'sanggahan-baru').length;
  const sangganhanDitanganiCount = pengadaanList.filter(p => p.status === 'sanggahan-ditangani').length;
  const totalSangganhanCount = pengadaanList.reduce((acc, p) => acc + p.totalSanggahan, 0);

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="h-8 w-8" />
            Sanggahan
          </h2>
          <p className="text-gray-600 mt-2">
            Kelola surat sanggahan dari vendor
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">Sanggahan Baru</p>
                <p className="text-2xl font-bold text-red-900">{sangganhanBaruCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Sanggahan Ditangani</p>
                <p className="text-2xl font-bold text-green-900">{sangganhanDitanganiCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Total Sanggahan</p>
                <p className="text-2xl font-bold text-blue-900">{totalSangganhanCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari nama paket pengadaan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="sanggahan-baru">Sanggahan Baru</SelectItem>
                <SelectItem value="sanggahan-ditangani">Sanggahan Ditangani</SelectItem>
                <SelectItem value="tidak-ada-sanggahan">Tidak Ada Sanggahan</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              onClick={loadPengadaanData}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Pengadaan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredList.map((pengadaan) => (
            <SangganhanCard
              key={pengadaan.id}
              pengadaan={pengadaan}
              onLihatSanggahan={handleLihatSanggahan}
              onLihatRiwayat={handleLihatRiwayat}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada pengadaan</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada pengadaan yang sesuai dengan filter' 
                : 'Belum ada pengadaan dengan sanggahan'}
            </p>
          </div>
        )}

        {/* Modals */}
        <ReviewSangganhanModal
          isOpen={reviewSangganhanModal}
          onClose={() => setReviewSangganhanModal(false)}
          pengadaan={selectedPengadaan}
          onTanggapanSanggahan={handleTanggapanSanggahan}
        />

        <RiwayatSangganhanModal
          isOpen={riwayatSangganhanModal}
          onClose={() => setRiwayatSangganhanModal(false)}
          pengadaan={selectedPengadaan}
        />
      </div>
    </AdminLayout>
  );
};

export default Sanggahan;
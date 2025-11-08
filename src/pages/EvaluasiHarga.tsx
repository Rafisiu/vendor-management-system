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
  BarChart3,
  RefreshCw,
  CheckCircle,
  Clock,
  Users
} from 'lucide-react';
import { 
  EvaluasiHargaCard,
  EvaluasiHargaModal,
  HasilEvaluasiModal 
} from '@/components/evaluasi-harga/admin';
import { EvaluasiHargaPengadaan } from '@/types/evaluasi-harga';

const EvaluasiHarga: React.FC = () => {
  const navigate = useNavigate();
  const [pengadaanList, setPengadaanList] = useState<EvaluasiHargaPengadaan[]>([]);
  const [filteredList, setFilteredList] = useState<EvaluasiHargaPengadaan[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [evaluasiHargaModal, setEvaluasiHargaModal] = useState(false);
  const [hasilEvaluasiModal, setHasilEvaluasiModal] = useState(false);
  const [selectedPengadaan, setSelectedPengadaan] = useState<EvaluasiHargaPengadaan | null>(null);

  // Mock data - replace with actual API calls
  const mockPengadaanData: EvaluasiHargaPengadaan[] = [
    {
      id: '1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 13.003.800.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '19 Feb 2025',
        selesai: '25 Feb 2025'
      },
      status: 'dalam-evaluasi',
      vendorEvaluasi: [
        {
          id: '1',
          nama: 'PT Powerindo Teknik',
          hargaPenawaran: 'Rp 12.800.000.000',
          selisihHPS: -1.6,
          statusDokumen: 'lengkap',
          catatanTeknis: 'Sesuai Spesifikasi',
          statusEvaluasi: 'belum-dievaluasi',
          catatanEvaluator: ''
        },
        {
          id: '2',
          nama: 'PT Mega Energi Solusi',
          hargaPenawaran: 'Rp 13.200.000.000',
          selisihHPS: 1.5,
          statusDokumen: 'lengkap',
          catatanTeknis: 'Perlu klarifikasi kapasitas genset',
          statusEvaluasi: 'belum-dievaluasi',
          catatanEvaluator: ''
        },
        {
          id: '3',
          nama: 'CV Cahaya Mandiri',
          hargaPenawaran: 'Rp 13.500.000.000',
          selisihHPS: 3.8,
          statusDokumen: 'lengkap',
          catatanTeknis: 'OK',
          statusEvaluasi: 'belum-dievaluasi',
          catatanEvaluator: ''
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
      status: 'evaluasi-selesai',
      vendorEvaluasi: [
        {
          id: '4',
          nama: 'PT Tech Solutions',
          hargaPenawaran: 'Rp 8.900.000.000',
          selisihHPS: -3.5,
          statusDokumen: 'lengkap',
          catatanTeknis: 'Sesuai spesifikasi teknis',
          statusEvaluasi: 'lolos',
          catatanEvaluator: 'Harga kompetitif, dokumentasi lengkap'
        },
        {
          id: '5',
          nama: 'CV Digital Maju',
          hargaPenawaran: 'Rp 9.100.000.000',
          selisihHPS: -1.3,
          statusDokumen: 'lengkap',
          catatanTeknis: 'Baik',
          statusEvaluasi: 'lolos',
          catatanEvaluator: 'Memenuhi semua persyaratan teknis'
        },
        {
          id: '6',
          nama: 'PT Cyber Security',
          hargaPenawaran: 'Rp 8.750.000.000',
          selisihHPS: -5.1,
          statusDokumen: 'lengkap',
          catatanTeknis: 'Sangat Baik',
          statusEvaluasi: 'lolos',
          catatanEvaluator: 'Penawaran terbaik dengan fitur tambahan'
        },
        {
          id: '7',
          nama: 'CV Secure Pro',
          hargaPenawaran: 'Rp 9.500.000.000',
          selisihHPS: 3.0,
          statusDokumen: 'kurang',
          catatanTeknis: 'Spesifikasi tidak lengkap',
          statusEvaluasi: 'tidak-lolos',
          catatanEvaluator: 'Harga melebihi HPS dan dokumen tidak lengkap'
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
      status: 'evaluasi-selesai',
      vendorEvaluasi: [
        {
          id: '8',
          nama: 'PT Taman Indah',
          hargaPenawaran: 'Rp 7.500.000.000',
          selisihHPS: -3.7,
          statusDokumen: 'lengkap',
          catatanTeknis: 'Desain sesuai konsep',
          statusEvaluasi: 'lolos',
          catatanEvaluator: 'Pengalaman baik di proyek serupa'
        },
        {
          id: '9',
          nama: 'CV Green Garden',
          hargaPenawaran: 'Rp 7.600.000.000',
          selisihHPS: -2.4,
          statusDokumen: 'lengkap',
          catatanTeknis: 'Perlu klarifikasi material',
          statusEvaluasi: 'klarifikasi',
          catatanEvaluator: 'Perlu konfirmasi jenis tanaman yang digunakan'
        }
      ]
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

  const handleEvaluasiHarga = (pengadaan: EvaluasiHargaPengadaan) => {
    setSelectedPengadaan(pengadaan);
    setEvaluasiHargaModal(true);
  };

  const handleLihatHasilEvaluasi = (pengadaan: EvaluasiHargaPengadaan) => {
    setSelectedPengadaan(pengadaan);
    setHasilEvaluasiModal(true);
  };

  const handleUpdateEvaluasi = async (vendorId: string, statusEvaluasi: string, catatanEvaluator: string) => {
    try {
      console.log('Update evaluasi:', { vendorId, statusEvaluasi, catatanEvaluator });
      // API call here
      
      // Type assertion untuk memastikan statusEvaluasi sesuai dengan union type
      const validStatusEvaluasi = statusEvaluasi as 'belum-dievaluasi' | 'lolos' | 'tidak-lolos' | 'klarifikasi';
      
      // Update local state
      setPengadaanList(prev => 
        prev.map(p => 
          p.id === selectedPengadaan?.id 
            ? {
                ...p,
                vendorEvaluasi: p.vendorEvaluasi.map(v =>
                  v.id === vendorId
                    ? { 
                        ...v, 
                        statusEvaluasi: validStatusEvaluasi, 
                        catatanEvaluator,
                        evaluatedDate: new Date().toISOString()
                      }
                    : v
                ),
                status: p.vendorEvaluasi.every(v => 
                  v.id === vendorId ? validStatusEvaluasi !== 'belum-dievaluasi' : v.statusEvaluasi !== 'belum-dievaluasi'
                ) ? 'evaluasi-selesai' as const : 'dalam-evaluasi' as const
              }
            : p
        )
      );
    } catch (error) {
      console.error('Error updating evaluasi:', error);
    }
  };

  const dalamEvaluasiCount = pengadaanList.filter(p => p.status === 'dalam-evaluasi').length;
  const evaluasiSelesaiCount = pengadaanList.filter(p => p.status === 'evaluasi-selesai').length;
  const totalVendorCount = pengadaanList.reduce((acc, p) => acc + p.vendorEvaluasi.length, 0);

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <BarChart3 className="h-8 w-8" />
            Evaluasi Harga
          </h2>
          <p className="text-gray-600 mt-2">
            Evaluasi dan perbandingan harga penawaran vendor
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">Dalam Evaluasi</p>
                <p className="text-2xl font-bold text-yellow-900">{dalamEvaluasiCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Evaluasi Selesai</p>
                <p className="text-2xl font-bold text-green-900">{evaluasiSelesaiCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Total Vendor</p>
                <p className="text-2xl font-bold text-blue-900">{totalVendorCount}</p>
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
                <SelectItem value="dalam-evaluasi">Dalam Evaluasi</SelectItem>
                <SelectItem value="evaluasi-selesai">Evaluasi Selesai</SelectItem>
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
            <EvaluasiHargaCard
              key={pengadaan.id}
              pengadaan={pengadaan}
              onEvaluasiHarga={handleEvaluasiHarga}
              onLihatHasilEvaluasi={handleLihatHasilEvaluasi}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada pengadaan</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada pengadaan yang sesuai dengan filter' 
                : 'Belum ada pengadaan yang memerlukan evaluasi harga'}
            </p>
          </div>
        )}

        {/* Modals */}
        <EvaluasiHargaModal
          isOpen={evaluasiHargaModal}
          onClose={() => setEvaluasiHargaModal(false)}
          pengadaan={selectedPengadaan}
          onUpdateEvaluasi={handleUpdateEvaluasi}
        />

        <HasilEvaluasiModal
          isOpen={hasilEvaluasiModal}
          onClose={() => setHasilEvaluasiModal(false)}
          pengadaan={selectedPengadaan}
        />
      </div>
    </AdminLayout>
  );
};

export default EvaluasiHarga;
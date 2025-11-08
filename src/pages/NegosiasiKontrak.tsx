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
  Handshake,
  RefreshCw,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { 
  NegosiasiKontrakCard,
  NegosiasiKontrakModal,
  LihatKontrakModal 
} from '@/components/negosiasi-kontrak/admin';
import { PengadaanKontrak } from '@/types/negosiasi-kontrak';

const NegosiasiKontrak: React.FC = () => {
  const navigate = useNavigate();
  const [kontrakList, setKontrakList] = useState<PengadaanKontrak[]>([]);
  const [filteredList, setFilteredList] = useState<PengadaanKontrak[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [negosiasiModal, setNegosiasiModal] = useState(false);
  const [lihatKontrakModal, setLihatKontrakModal] = useState(false);
  const [selectedKontrak, setSelectedKontrak] = useState<PengadaanKontrak | null>(null);

  // Mock data - replace with actual API calls
  const mockKontrakData: PengadaanKontrak[] = [
    {
      id: '1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 13.003.800.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '2025-02-19',
        selesai: '2025-02-25'
      },
      status: 'dalam-negosiasi',
      vendorPemenang: {
        id: 'vendor-1',
        nama: 'PT Powerindo Teknik',
        hargaPenawaran: 'Rp 12.800.000.000'
      },
      negosiasi: {
        tanggalNegosiasi: '2025-03-05',
        tempatMeeting: 'Ruang Rapat 2 Gedung Tower Bank Sultra',
        catatanNegosiasi: 'Perlu diskusi spesifikasi teknis dan jadwal delivery',
        nilaiKontrakDisepakati: '',
        tanggalKontrakEfektif: '',
        draftKontrak: null,
        statusDraft: 'belum-dikirim'
      }
    },
    {
      id: '2',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      hps: 'Rp 9.221.540.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '2025-02-05',
        selesai: '2025-02-11'
      },
      status: 'kontrak-ditandatangani',
      vendorPemenang: {
        id: 'vendor-2',
        nama: 'PT Mega Energi Solusi',
        hargaPenawaran: 'Rp 8.900.000.000'
      },
      negosiasi: {
        tanggalNegosiasi: '2025-02-28',
        tempatMeeting: 'https://meet.bank-sultra.co.id/kontrak',
        catatanNegosiasi: 'Nilai negosiasi disepakati Rp 8.700.000.000 dengan revisi spesifikasi teknis.',
        nilaiKontrakDisepakati: 'Rp 8.700.000.000',
        tanggalKontrakEfektif: '2025-03-01',
        draftKontrak: 'kontrak-antivirus-final.pdf',
        statusDraft: 'disetujui-vendor',
        tanggalKirimDraft: '2025-02-28',
        tanggalPersetujuan: '2025-03-01'
      }
    },
    {
      id: '3',
      namaPaket: 'PEKERJAAN PENATAAN LANDSCAPE GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 7.790.900.000',
      klasifikasi: 'Kecil',
      status: 'belum-proses-kontrak',
      vendorPemenang: {
        id: 'vendor-3',
        nama: 'CV Cahaya Mandiri',
        hargaPenawaran: 'Rp 7.500.000.000'
      }
    },
    {
      id: '4',
      namaPaket: 'PENGADAAN SISTEM KEAMANAN GEDUNG',
      hps: 'Rp 5.500.000.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '2025-03-01',
        selesai: '2025-03-07'
      },
      status: 'menunggu-persetujuan',
      vendorPemenang: {
        id: 'vendor-4',
        nama: 'PT Secure Indonesia',
        hargaPenawaran: 'Rp 5.200.000.000'
      },
      negosiasi: {
        tanggalNegosiasi: '2025-03-10',
        tempatMeeting: 'Ruang Meeting Lt. 3',
        catatanNegosiasi: 'Draft kontrak sudah dikirim ke vendor untuk review',
        nilaiKontrakDisepakati: 'Rp 5.100.000.000',
        tanggalKontrakEfektif: '2025-03-15',
        draftKontrak: 'draft-kontrak-keamanan.pdf',
        statusDraft: 'menunggu-persetujuan',
        tanggalKirimDraft: '2025-03-10'
      }
    }
  ];

  useEffect(() => {
    loadKontrakData();
  }, []);

  useEffect(() => {
    filterKontrak();
  }, [searchTerm, statusFilter, kontrakList]);

  const loadKontrakData = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setKontrakList(mockKontrakData);
    } catch (error) {
      console.error('Error loading kontrak data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterKontrak = () => {
    let filtered = kontrakList;

    if (searchTerm) {
      filtered = filtered.filter(k => 
        k.namaPaket.toLowerCase().includes(searchTerm.toLowerCase()) ||
        k.vendorPemenang.nama.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(k => k.status === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handleLanjutkanNegosiasi = (kontrak: PengadaanKontrak) => {
    setSelectedKontrak(kontrak);
    setNegosiasiModal(true);
  };

  const handleLihatKontrak = (kontrak: PengadaanKontrak) => {
    setSelectedKontrak(kontrak);
    setLihatKontrakModal(true);
  };

  const handleSimpanNegosiasi = async (data: any) => {
    try {
      console.log('Simpan negosiasi:', data);
      // API call here
      
      // Update local state
      setKontrakList(prev => 
        prev.map(k => 
          k.id === selectedKontrak?.id 
            ? {
                ...k,
                status: data.draftKontrak ? 'menunggu-persetujuan' : 'dalam-negosiasi',
                negosiasi: {
                  ...k.negosiasi,
                  ...data,
                  statusDraft: data.draftKontrak ? 'menunggu-persetujuan' : 'belum-dikirim',
                  tanggalKirimDraft: data.draftKontrak ? new Date().toISOString() : undefined
                }
              }
            : k
        )
      );
      
      setNegosiasiModal(false);
    } catch (error) {
      console.error('Error saving negosiasi:', error);
    }
  };

  const belumProsesCount = kontrakList.filter(k => k.status === 'belum-proses-kontrak').length;
  const dalamNegosiasiCount = kontrakList.filter(k => k.status === 'dalam-negosiasi').length;
  const menungguPersetujuanCount = kontrakList.filter(k => k.status === 'menunggu-persetujuan').length;
  const kontrakSelesaiCount = kontrakList.filter(k => k.status === 'kontrak-ditandatangani').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Handshake className="h-8 w-8" />
            Negosiasi Kontrak
          </h2>
          <p className="text-gray-600 mt-2">
            Kelola negosiasi dan penyusunan kontrak dengan vendor pemenang
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-gray-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-800">Belum Proses</p>
                <p className="text-2xl font-bold text-gray-900">{belumProsesCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center">
              <Handshake className="h-5 w-5 text-orange-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-orange-800">Dalam Negosiasi</p>
                <p className="text-2xl font-bold text-orange-900">{dalamNegosiasiCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Menunggu Persetujuan</p>
                <p className="text-2xl font-bold text-blue-900">{menungguPersetujuanCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Kontrak Selesai</p>
                <p className="text-2xl font-bold text-green-900">{kontrakSelesaiCount}</p>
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
                placeholder="Cari nama paket atau vendor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-56">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="belum-proses-kontrak">Belum Proses Kontrak</SelectItem>
                <SelectItem value="dalam-negosiasi">Dalam Negosiasi</SelectItem>
                <SelectItem value="menunggu-persetujuan">Menunggu Persetujuan</SelectItem>
                <SelectItem value="kontrak-ditandatangani">Kontrak Ditandatangani</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              onClick={loadKontrakData}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Kontrak Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredList.map((kontrak) => (
            <NegosiasiKontrakCard
              key={kontrak.id}
              kontrak={kontrak}
              onLanjutkanNegosiasi={handleLanjutkanNegosiasi}
              onLihatKontrak={handleLihatKontrak}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Handshake className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada kontrak</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada kontrak yang sesuai dengan filter' 
                : 'Belum ada pengadaan yang siap untuk negosiasi kontrak'}
            </p>
          </div>
        )}

        {/* Modals */}
        <NegosiasiKontrakModal
          isOpen={negosiasiModal}
          onClose={() => setNegosiasiModal(false)}
          kontrak={selectedKontrak}
          onSimpan={handleSimpanNegosiasi}
        />

        <LihatKontrakModal
          isOpen={lihatKontrakModal}
          onClose={() => setLihatKontrakModal(false)}
          kontrak={selectedKontrak}
        />
      </div>
    </AdminLayout>
  );
};

export default NegosiasiKontrak;
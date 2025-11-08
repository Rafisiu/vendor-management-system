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
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { 
  VendorSangganhanCard,
  BatalkanSangganhanModal,
  LihatSuratBalasanModal 
} from '@/components/sanggahan/vendor';
import { VendorSangganhanData } from '@/types/sanggahan';

const SanggahanVendor: React.FC = () => {
  const navigate = useNavigate();
  const [sangganhanList, setSangganhanList] = useState<VendorSangganhanData[]>([]);
  const [filteredList, setFilteredList] = useState<VendorSangganhanData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [batalkanSangganhanModal, setBatalkanSangganhanModal] = useState(false);
  const [lihatSuratBalasanModal, setLihatSuratBalasanModal] = useState(false);
  const [selectedSanggahan, setSelectedSanggahan] = useState<VendorSangganhanData | null>(null);

  // Mock data - replace with actual API calls
  const mockSangganhanData: VendorSangganhanData[] = [
    {
      id: '1',
      pengadaanId: 'pengadaan-1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      nomorSurat: '001/SP-Powerindo/III/2025',
      tanggalKirim: '2025-03-03T09:30:00Z',
      status: 'dalam-proses',
      dokumenSanggahan: 'sanggahan-genset.pdf',
      isiSanggahan: 'Kami mengajukan sanggahan atas hasil evaluasi harga pada paket Pengadaan Genset Gedung Tower Bank Sultra, karena terdapat ketidaksesuaian penilaian teknis terhadap dokumen kami yang dinilai tidak memenuhi syarat padahal telah sesuai spesifikasi TOR.',
      catatanVendor: 'Mohon ditinjau ulang penilaian teknis sesuai dengan spesifikasi yang telah ditetapkan.'
    },
    {
      id: '2',
      pengadaanId: 'pengadaan-2',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      nomorSurat: '002/SP-Powerindo/III/2025',
      tanggalKirim: '2025-03-01T14:15:00Z',
      status: 'diterima',
      dokumenSanggahan: 'sanggahan-genset-rev.pdf',
      isiSanggahan: 'Sanggahan terkait evaluasi teknis dan harga.',
      catatanVendor: 'Perlu klarifikasi lebih lanjut.',
      tanggapanAdmin: 'Evaluasi harga akan direvisi sesuai hasil klarifikasi.',
      suratBalasan: 'balasan-sanggahan-genset.pdf',
      tanggalTanggapan: '2025-03-05T10:00:00Z',
      nextStep: 'Anda akan diinformasikan jika hasil evaluasi diperbarui.'
    },
    {
      id: '3',
      pengadaanId: 'pengadaan-3',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      nomorSurat: '003/SP-Powerindo/II/2025',
      tanggalKirim: '2025-02-10T11:45:00Z',
      status: 'ditolak',
      dokumenSanggahan: 'sanggahan-antivirus.pdf',
      isiSanggahan: 'Keberatan terhadap hasil evaluasi yang dinilai tidak sesuai.',
      catatanVendor: 'Hasil evaluasi tidak mencerminkan kualitas proposal yang diajukan.',
      tanggapanAdmin: 'Tidak ditemukan ketidaksesuaian dalam proses evaluasi.',
      suratBalasan: 'penolakan-sanggahan-antivirus.pdf',
      tanggalTanggapan: '2025-02-15T16:30:00Z'
    },
    {
      id: '4',
      pengadaanId: 'pengadaan-4',
      namaPaket: 'PENGADAAN SISTEM KEAMANAN GEDUNG',
      nomorSurat: '004/SP-Powerindo/III/2025',
      tanggalKirim: '2025-03-07T08:20:00Z',
      status: 'baru',
      dokumenSanggahan: 'sanggahan-keamanan.pdf',
      isiSanggahan: 'Sanggahan terhadap hasil evaluasi harga yang dinilai kurang tepat.',
      catatanVendor: 'Mohon review ulang perhitungan evaluasi harga.'
    }
  ];

  useEffect(() => {
    loadSangganhanData();
  }, []);

  useEffect(() => {
    filterSanggahan();
  }, [searchTerm, statusFilter, sangganhanList]);

  const loadSangganhanData = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSangganhanList(mockSangganhanData);
    } catch (error) {
      console.error('Error loading sanggahan data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterSanggahan = () => {
    let filtered = sangganhanList;

    if (searchTerm) {
      filtered = filtered.filter(s => 
        s.namaPaket.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(s => s.status === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handleBatalkanSanggahan = (sanggahan: VendorSangganhanData) => {
    setSelectedSanggahan(sanggahan);
    setBatalkanSangganhanModal(true);
  };

  const handleLihatSuratBalasan = (sanggahan: VendorSangganhanData) => {
    setSelectedSanggahan(sanggahan);
    setLihatSuratBalasanModal(true);
  };

  const handleKonfirmasiBatalkan = async () => {
    try {
      console.log('Batalkan sanggahan:', selectedSanggahan?.id);
      // API call here
      
      // Update local state
      setSangganhanList(prev => 
        prev.filter(s => s.id !== selectedSanggahan?.id)
      );
      
      setBatalkanSangganhanModal(false);
    } catch (error) {
      console.error('Error canceling sanggahan:', error);
    }
  };

  const baruCount = sangganhanList.filter(s => s.status === 'baru').length;
  const dalamProsesCount = sangganhanList.filter(s => s.status === 'dalam-proses').length;
  const diterimaCount = sangganhanList.filter(s => s.status === 'diterima').length;
  const ditolakCount = sangganhanList.filter(s => s.status === 'ditolak').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="h-8 w-8" />
            Sanggahan
          </h2>
          <p className="text-gray-600 mt-2">
            Pantau status sanggahan yang telah Anda ajukan
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Baru Dikirim</p>
                <p className="text-2xl font-bold text-blue-900">{baruCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-orange-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-orange-800">Dalam Proses</p>
                <p className="text-2xl font-bold text-orange-900">{dalamProsesCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Diterima</p>
                <p className="text-2xl font-bold text-green-900">{diterimaCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <XCircle className="h-5 w-5 text-red-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">Ditolak</p>
                <p className="text-2xl font-bold text-red-900">{ditolakCount}</p>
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
                <SelectItem value="baru">Baru Dikirim</SelectItem>
                <SelectItem value="dalam-proses">Dalam Proses</SelectItem>
                <SelectItem value="diterima">Diterima</SelectItem>
                <SelectItem value="ditolak">Ditolak</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              onClick={loadSangganhanData}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Sanggahan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredList.map((sanggahan) => (
            <VendorSangganhanCard
              key={sanggahan.id}
              sanggahan={sanggahan}
              onBatalkanSanggahan={handleBatalkanSanggahan}
              onLihatSuratBalasan={handleLihatSuratBalasan}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada sanggahan</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada sanggahan yang sesuai dengan filter' 
                : 'Belum ada sanggahan yang diajukan'}
            </p>
          </div>
        )}

        {/* Modals */}
        <BatalkanSangganhanModal
          isOpen={batalkanSangganhanModal}
          onClose={() => setBatalkanSangganhanModal(false)}
          sanggahan={selectedSanggahan}
          onKonfirmasi={handleKonfirmasiBatalkan}
        />

        <LihatSuratBalasanModal
          isOpen={lihatSuratBalasanModal}
          onClose={() => setLihatSuratBalasanModal(false)}
          sanggahan={selectedSanggahan}
        />
      </div>
    </AdminLayout>
  );
};

export default SanggahanVendor;
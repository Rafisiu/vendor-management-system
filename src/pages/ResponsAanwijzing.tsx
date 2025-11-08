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
  Users,
  RefreshCw,
  Calendar
} from 'lucide-react';
import { VendorAanwijzingCard, KonfirmasiKehadiranModal } from '@/components/aanwijzing/vendor';
import { VendorAanwijzingUndangan, KonfirmasiKehadiranData } from '@/types/aanwijzing';

const ResponsAanwijzing: React.FC = () => {
  const navigate = useNavigate();
  const [undanganList, setUndanganList] = useState<VendorAanwijzingUndangan[]>([]);
  const [filteredList, setFilteredList] = useState<VendorAanwijzingUndangan[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [konfirmasiModal, setKonfirmasiModal] = useState(false);
  const [selectedUndangan, setSelectedUndangan] = useState<VendorAanwijzingUndangan | null>(null);

  // Mock data - replace with actual API calls
  const mockUndanganData: VendorAanwijzingUndangan[] = [
    {
      id: '1',
      pengadaanId: 'pengadaan-1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 13.003.800.000',
      jadwalAanwijzing: {
        tanggal: '2025-02-28',
        waktu: '09:00 - 12:00 WIB',
        lokasi: 'Ruang Rapat 3, Gedung Tower Bank Sultra'
      },
      status: 'belum-konfirmasi',
      catatanAdmin: 'Silakan hadir sesuai jadwal atau bergabung melalui link berikut: https://meet.bank-sultra.co.id/aanwijzing',
      dokumenPenjelasan: 'dokumen-penjelasan-genset.pdf'
    },
    {
      id: '2',
      pengadaanId: 'pengadaan-2',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      hps: 'Rp 9.221.540.000',
      jadwalAanwijzing: {
        tanggal: '2025-02-10',
        waktu: '10:00 - 12:00 WIB',
        lokasi: 'Zoom Meeting'
      },
      status: 'akan-hadir',
      konfirmasiDate: '2025-02-08T10:30:00Z',
      catatanAdmin: 'Link meeting akan dikirim 30 menit sebelum acara dimulai.',
      dokumenPenjelasan: 'dokumen-penjelasan-antivirus.pdf'
    },
    {
      id: '3',
      pengadaanId: 'pengadaan-3',
      namaPaket: 'PENGADAAN MEUBELAIR TOWER PT BANK SULTRA',
      hps: 'Rp 14.547.000.000',
      jadwalAanwijzing: {
        tanggal: '2025-01-15',
        waktu: '09:00 - 11:00 WIB',
        lokasi: 'Ruang Rapat 1, Gedung Tower Bank Sultra'
      },
      status: 'tidak-hadir',
      konfirmasiDate: '2025-01-12T14:20:00Z',
      alasanTidakHadir: 'Berhalangan hadir karena ada meeting penting',
      catatanAdmin: 'Silakan hubungi panitia jika memerlukan rekaman rapat.',
      notulenFile: 'notulen-meubelair-20250115.pdf'
    }
  ];

  useEffect(() => {
    loadUndanganData();
  }, []);

  useEffect(() => {
    filterUndangan();
  }, [searchTerm, statusFilter, undanganList]);

  const loadUndanganData = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setUndanganList(mockUndanganData);
    } catch (error) {
      console.error('Error loading undangan data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterUndangan = () => {
    let filtered = undanganList;

    if (searchTerm) {
      filtered = filtered.filter(u => 
        u.namaPaket.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(u => u.status === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handleKonfirmasiKehadiran = (undangan: VendorAanwijzingUndangan) => {
    setSelectedUndangan(undangan);
    setKonfirmasiModal(true);
  };

  const handleDownloadDokumen = (undangan: VendorAanwijzingUndangan) => {
    // Implement download logic
    console.log('Download dokumen:', undangan.dokumenPenjelasan);
  };

  const handleDownloadNotulen = (undangan: VendorAanwijzingUndangan) => {
    // Implement download logic
    console.log('Download notulen:', undangan.notulenFile);
  };

  const handleSimpanKonfirmasi = async (data: KonfirmasiKehadiranData) => {
    try {
      console.log('Simpan konfirmasi:', data);
      // API call here
      
      // Update local state
      setUndanganList(prev => 
        prev.map(u => 
          u.id === selectedUndangan?.id 
            ? {
                ...u, 
                status: data.status,
                konfirmasiDate: new Date().toISOString(),
                alasanTidakHadir: data.alasanTidakHadir
              }
            : u
        )
      );
      
      setKonfirmasiModal(false);
    } catch (error) {
      console.error('Error saving konfirmasi:', error);
    }
  };

  const belumKonfirmasiCount = undanganList.filter(u => u.status === 'belum-konfirmasi').length;
  const akanHadirCount = undanganList.filter(u => u.status === 'akan-hadir').length;
  const tidakHadirCount = undanganList.filter(u => u.status === 'tidak-hadir').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="h-8 w-8" />
            Aanwijzing
          </h2>
          <p className="text-gray-600 mt-2">
            Lihat undangan dan konfirmasi kehadiran aanwijzing
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-yellow-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">Belum Konfirmasi</p>
                <p className="text-2xl font-bold text-yellow-900">{belumKonfirmasiCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Akan Hadir</p>
                <p className="text-2xl font-bold text-green-900">{akanHadirCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-red-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">Tidak Hadir</p>
                <p className="text-2xl font-bold text-red-900">{tidakHadirCount}</p>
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
                <SelectItem value="belum-konfirmasi">Belum Konfirmasi</SelectItem>
                <SelectItem value="akan-hadir">Akan Hadir</SelectItem>
                <SelectItem value="tidak-hadir">Tidak Hadir</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              onClick={loadUndanganData}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Undangan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredList.map((undangan) => (
            <VendorAanwijzingCard
              key={undangan.id}
              undangan={undangan}
              onKonfirmasiKehadiran={handleKonfirmasiKehadiran}
              onDownloadDokumen={handleDownloadDokumen}
              onDownloadNotulen={handleDownloadNotulen}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada undangan</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada undangan yang sesuai dengan filter' 
                : 'Belum ada undangan aanwijzing'}
            </p>
          </div>
        )}

        {/* Modal */}
        <KonfirmasiKehadiranModal
          isOpen={konfirmasiModal}
          onClose={() => setKonfirmasiModal(false)}
          undangan={selectedUndangan}
          onSimpan={handleSimpanKonfirmasi}
        />
      </div>
    </AdminLayout>
  );
};

export default ResponsAanwijzing;
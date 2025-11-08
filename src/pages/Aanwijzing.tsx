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
  Send
} from 'lucide-react';
import { 
  AanwijzingCard, 
  KirimUndanganModal, 
  DetailAanwijzingModal,
  UploadNotulenModal 
} from '@/components/aanwijzing/admin';
import { AanwijzingPengadaan, VendorUndangan } from '@/types/aanwijzing';

const Aanwijzing: React.FC = () => {
  const navigate = useNavigate();
  const [pengadaanList, setPengadaanList] = useState<AanwijzingPengadaan[]>([]);
  const [filteredList, setFilteredList] = useState<AanwijzingPengadaan[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [kirimUndanganModal, setKirimUndanganModal] = useState(false);
  const [detailAanwijzingModal, setDetailAanwijzingModal] = useState(false);
  const [uploadNotulenModal, setUploadNotulenModal] = useState(false);
  const [selectedPengadaan, setSelectedPengadaan] = useState<AanwijzingPengadaan | null>(null);

  // Mock data - replace with actual API calls
  const mockPengadaanData: AanwijzingPengadaan[] = [
    {
      id: '1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 13.003.800.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '19 Feb 2025',
        selesai: '25 Feb 2025'
      },
      status: 'belum-dikirim',
      vendorLolos: [
        { id: '1', nama: 'PT Powerindo Teknik', status: 'belum-konfirmasi' },
        { id: '2', nama: 'PT Mega Energi Solusi', status: 'belum-konfirmasi' },
        { id: '3', nama: 'CV Cahaya Mandiri', status: 'belum-konfirmasi' }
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
      status: 'undangan-dikirim',
      jadwalAanwijzing: {
        tanggal: '2025-02-28',
        waktu: '09:00 - 12:00 WIB',
        lokasi: 'Ruang Rapat 3, Lt.2 Gedung Tower Bank Sultra'
      },
      vendorLolos: [
        { id: '4', nama: 'PT Tech Solutions', status: 'akan-hadir' },
        { id: '5', nama: 'CV Digital Maju', status: 'akan-hadir' },
        { id: '6', nama: 'PT Cyber Security', status: 'belum-konfirmasi' }
      ]
    },
    {
      id: '3',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE BACKUP',
      hps: 'Rp 9.304.630.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '14 Jan 2025',
        selesai: '20 Jan 2025'
      },
      status: 'dibatalkan',
      vendorLolos: []
    },
    {
      id: '4',
      namaPaket: 'PEKERJAAN PENATAAN LANDSCAPE GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 7.790.900.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '25 Sep 2024',
        selesai: '02 Okt 2024'
      },
      status: 'selesai',
      jadwalAanwijzing: {
        tanggal: '2024-10-08',
        waktu: '10:00 - 12:00 WIB',
        lokasi: 'Ruang Rapat 1, Gedung Tower Bank Sultra'
      },
      vendorLolos: [
        { id: '7', nama: 'PT Landscape Pro', status: 'akan-hadir' },
        { id: '8', nama: 'CV Taman Indah', status: 'tidak-hadir' }
      ],
      notulenFile: 'notulen-landscape-20241008.pdf'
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

  const handleKirimUndangan = (pengadaan: AanwijzingPengadaan) => {
    setSelectedPengadaan(pengadaan);
    setKirimUndanganModal(true);
  };

  const handleLihatDetail = (pengadaan: AanwijzingPengadaan) => {
    setSelectedPengadaan(pengadaan);
    setDetailAanwijzingModal(true);
  };

  const handleUploadNotulen = (pengadaan: AanwijzingPengadaan) => {
    setSelectedPengadaan(pengadaan);
    setUploadNotulenModal(true);
  };

  const handleLihatRiwayat = (pengadaanId: string) => {
    navigate(`/admin/aanwijzing/${pengadaanId}/riwayat`);
  };

  const handleSimpanUndangan = async (data: any) => {
    try {
      console.log('Simpan undangan:', data);
      // API call here
      
      // Update local state
      setPengadaanList(prev => 
        prev.map(p => 
          p.id === selectedPengadaan?.id 
            ? {
                ...p, 
                status: 'undangan-dikirim',
                jadwalAanwijzing: {
                  tanggal: data.tanggal,
                  waktu: data.waktu,
                  lokasi: data.lokasi
                },
                catatanTambahan: data.catatan,
                dokumenPenjelasan: data.dokumenFile
              }
            : p
        )
      );
      
      setKirimUndanganModal(false);
    } catch (error) {
      console.error('Error saving undangan:', error);
    }
  };

  const handleSimpanNotulen = async (file: File) => {
    try {
      console.log('Upload notulen:', file);
      // API call here
      
      // Update local state
      setPengadaanList(prev => 
        prev.map(p => 
          p.id === selectedPengadaan?.id 
            ? { ...p, notulenFile: file.name, status: 'selesai' }
            : p
        )
      );
      
      setUploadNotulenModal(false);
    } catch (error) {
      console.error('Error uploading notulen:', error);
    }
  };

  const belumDikirimCount = pengadaanList.filter(p => p.status === 'belum-dikirim').length;
  const undanganDikirimCount = pengadaanList.filter(p => p.status === 'undangan-dikirim').length;
  const selesaiCount = pengadaanList.filter(p => p.status === 'selesai').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="h-8 w-8" />
            Aanwijzing
          </h2>
          <p className="text-gray-600 mt-2">
            Kelola undangan dan pelaksanaan aanwijzing pengadaan
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <Send className="h-5 w-5 text-yellow-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">Belum Dikirim</p>
                <p className="text-2xl font-bold text-yellow-900">{belumDikirimCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Undangan Dikirim</p>
                <p className="text-2xl font-bold text-blue-900">{undanganDikirimCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Selesai</p>
                <p className="text-2xl font-bold text-green-900">{selesaiCount}</p>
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
                <SelectItem value="belum-dikirim">Belum Dikirim</SelectItem>
                <SelectItem value="undangan-dikirim">Undangan Dikirim</SelectItem>
                <SelectItem value="selesai">Selesai</SelectItem>
                <SelectItem value="dibatalkan">Dibatalkan</SelectItem>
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
            <AanwijzingCard
              key={pengadaan.id}
              pengadaan={pengadaan}
              onKirimUndangan={handleKirimUndangan}
              onLihatDetail={handleLihatDetail}
              onUploadNotulen={handleUploadNotulen}
              onLihatRiwayat={handleLihatRiwayat}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada pengadaan</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada pengadaan yang sesuai dengan filter' 
                : 'Belum ada pengadaan yang siap untuk aanwijzing'}
            </p>
          </div>
        )}

        {/* Modals */}
        <KirimUndanganModal
          isOpen={kirimUndanganModal}
          onClose={() => setKirimUndanganModal(false)}
          pengadaan={selectedPengadaan}
          onSimpan={handleSimpanUndangan}
        />

        <DetailAanwijzingModal
          isOpen={detailAanwijzingModal}
          onClose={() => setDetailAanwijzingModal(false)}
          pengadaan={selectedPengadaan}
          onUploadNotulen={() => {
            setDetailAanwijzingModal(false);
            setUploadNotulenModal(true);
          }}
        />

        <UploadNotulenModal
          isOpen={uploadNotulenModal}
          onClose={() => setUploadNotulenModal(false)}
          pengadaan={selectedPengadaan}
          onUpload={handleSimpanNotulen}
        />
      </div>
    </AdminLayout>
  );
};

export default Aanwijzing;
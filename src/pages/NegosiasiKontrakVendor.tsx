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
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { 
  VendorKontrakCard,
  PersetujuanKontrakModal,
  LihatDokumenKontrakModal,
  UploadRevisiKontrakModal 
} from '@/components/negosiasi-kontrak/vendor';
import { VendorKontrakData } from '@/types/negosiasi-kontrak';

const NegosiasiKontrakVendor: React.FC = () => {
  const navigate = useNavigate();
  const [kontrakList, setKontrakList] = useState<VendorKontrakData[]>([]);
  const [filteredList, setFilteredList] = useState<VendorKontrakData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [persetujuanModal, setPersetujuanModal] = useState(false);
  const [lihatDokumenModal, setLihatDokumenModal] = useState(false);
  const [uploadRevisiModal, setUploadRevisiModal] = useState(false);
  const [selectedKontrak, setSelectedKontrak] = useState<VendorKontrakData | null>(null);

  // Mock data - replace with actual API calls
  const mockKontrakData: VendorKontrakData[] = [
    {
      id: '1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      nilaiPenawaran: 'Rp 12.800.000.000',
      nilaiKontrak: 'Rp 12.600.000.000',
      status: 'menunggu-persetujuan',
      dokumenDraft: 'draft-kontrak-genset.pdf',
      catatanAdmin: 'Nilai negosiasi disepakati Rp 12.600.000.000 dengan revisi spesifikasi teknis sesuai hasil negosiasi.',
      tanggalKirimDraft: '2025-03-10T14:30:00Z',
      negosiasi: {
        tanggalNegosiasi: '2025-03-10',
        tempatMeeting: 'Ruang Rapat 2 Gedung Tower Bank Sultra',
        nilaiKontrakDisepakati: 'Rp 12.600.000.000',
        tanggalKontrakEfektif: '2025-03-15'
      }
    },
    {
      id: '2',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      nilaiPenawaran: 'Rp 12.800.000.000',
      nilaiKontrak: 'Rp 12.600.000.000',
      tanggalEfektif: '2025-03-15',
      status: 'disetujui-vendor',
      dokumenDraft: 'draft-kontrak-genset.pdf',
      dokumenFinal: 'kontrak-genset-final.pdf',
      catatanAdmin: 'Nilai negosiasi disepakati Rp 12.600.000.000.',
      tanggalKirimDraft: '2025-03-08T10:00:00Z',
      tanggalPersetujuan: '2025-03-12T16:20:00Z'
    },
    {
      id: '3',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      nilaiPenawaran: 'Rp 9.200.000.000',
      status: 'ditolak-vendor',
      dokumenDraft: 'draft-kontrak-antivirus.pdf',
      catatanAdmin: 'Draft kontrak sesuai hasil negosiasi.',
      catatanVendor: 'Revisi pasal 4 terkait jaminan garansi perlu disesuaikan dengan kondisi teknis.',
      tanggalKirimDraft: '2025-03-05T09:15:00Z'
    },
    {
      id: '4',
      namaPaket: 'PENGADAAN SISTEM KEAMANAN GEDUNG',
      nilaiPenawaran: 'Rp 5.200.000.000',
      nilaiKontrak: 'Rp 5.100.000.000',
      tanggalEfektif: '2025-03-20',
      status: 'kontrak-aktif',
      dokumenFinal: 'kontrak-keamanan-final.pdf',
      tanggalPersetujuan: '2025-03-01T11:30:00Z'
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
        k.namaPaket.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(k => k.status === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handlePersetujuanKontrak = (kontrak: VendorKontrakData) => {
    setSelectedKontrak(kontrak);
    setPersetujuanModal(true);
  };

  const handleLihatDokumen = (kontrak: VendorKontrakData) => {
    setSelectedKontrak(kontrak);
    setLihatDokumenModal(true);
  };

  const handleUploadRevisi = (kontrak: VendorKontrakData) => {
    setSelectedKontrak(kontrak);
    setUploadRevisiModal(true);
  };

  const handleSimpanPersetujuan = async (data: any) => {
    try {
      console.log('Simpan persetujuan:', data);
      // API call here
      
      // Update local state
      setKontrakList(prev => 
        prev.map(k => 
          k.id === selectedKontrak?.id 
            ? {
                ...k,
                status: data.persetujuan === 'setuju' ? 'disetujui-vendor' : 'ditolak-vendor',
                catatanVendor: data.catatanVendor,
                tanggalPersetujuan: data.persetujuan === 'setuju' ? new Date().toISOString() : undefined
              }
            : k
        )
      );
      
      setPersetujuanModal(false);
    } catch (error) {
      console.error('Error saving persetujuan:', error);
    }
  };

  const handleSimpanRevisi = async (data: any) => {
    try {
      console.log('Simpan revisi:', data);
      // API call here
      
      // Update local state
      setKontrakList(prev => 
        prev.map(k => 
          k.id === selectedKontrak?.id 
            ? {
                ...k,
                status: 'menunggu-persetujuan',
                catatanVendor: data.catatanVendor
              }
            : k
        )
      );
      
      setUploadRevisiModal(false);
    } catch (error) {
      console.error('Error saving revisi:', error);
    }
  };

  const menungguCount = kontrakList.filter(k => k.status === 'menunggu-persetujuan').length;
  const disetujuiCount = kontrakList.filter(k => k.status === 'disetujui-vendor').length;
  const ditolakCount = kontrakList.filter(k => k.status === 'ditolak-vendor').length;
  const aktifCount = kontrakList.filter(k => k.status === 'kontrak-aktif').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Handshake className="h-8 w-8" />
            Negosiasi Kontrak
          </h2>
          <p className="text-gray-600 mt-2">
            Kelola persetujuan dan tanda tangan kontrak pengadaan
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-bold">
              7
            </div>
            <div>
              <h3 className="font-medium text-blue-900">Langkah ke-7 dari 8</h3>
              <p className="text-sm text-blue-700">Tahap Negosiasi & Penandatanganan Kontrak</p>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-orange-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-orange-800">Menunggu Persetujuan</p>
                <p className="text-2xl font-bold text-orange-900">{menungguCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Disetujui</p>
                <p className="text-2xl font-bold text-green-900">{disetujuiCount}</p>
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
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Kontrak Aktif</p>
                <p className="text-2xl font-bold text-blue-900">{aktifCount}</p>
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
              <SelectTrigger className="w-52">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="menunggu-persetujuan">Menunggu Persetujuan</SelectItem>
                <SelectItem value="disetujui-vendor">Disetujui</SelectItem>
                <SelectItem value="ditolak-vendor">Ditolak</SelectItem>
                <SelectItem value="kontrak-aktif">Kontrak Aktif</SelectItem>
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
            <VendorKontrakCard
              key={kontrak.id}
              kontrak={kontrak}
              onPersetujuanKontrak={handlePersetujuanKontrak}
              onLihatDokumen={handleLihatDokumen}
              onUploadRevisi={handleUploadRevisi}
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
                : 'Belum ada kontrak yang perlu ditinjau'}
            </p>
          </div>
        )}

        {/* Modals */}
        <PersetujuanKontrakModal
          isOpen={persetujuanModal}
          onClose={() => setPersetujuanModal(false)}
          kontrak={selectedKontrak}
          onSimpan={handleSimpanPersetujuan}
        />

        <LihatDokumenKontrakModal
          isOpen={lihatDokumenModal}
          onClose={() => setLihatDokumenModal(false)}
          kontrak={selectedKontrak}
        />

        <UploadRevisiKontrakModal
          isOpen={uploadRevisiModal}
          onClose={() => setUploadRevisiModal(false)}
          kontrak={selectedKontrak}
          onSimpan={handleSimpanRevisi}
        />
      </div>
    </AdminLayout>
  );
};

export default NegosiasiKontrakVendor;
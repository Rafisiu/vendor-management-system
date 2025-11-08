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
  RefreshCw
} from 'lucide-react';
import { PengadaanCard, DokumenVendorList, ReviewDokumenModal } from '@/components/pengambilan-dokumen/admin';
import { PengadaanDokumen, DokumenVendor } from '@/types/pengambilan-dokumen';

const PengambilanDokumen: React.FC = () => {
  const navigate = useNavigate();
  const [pengadaanList, setPengadaanList] = useState<PengadaanDokumen[]>([]);
  const [filteredList, setFilteredList] = useState<PengadaanDokumen[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPengadaan, setSelectedPengadaan] = useState<string | null>(null);
  const [dokumenVendorList, setDokumenVendorList] = useState<DokumenVendor[]>([]);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedDokumen, setSelectedDokumen] = useState<DokumenVendor | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - replace with actual API calls
  const mockPengadaanData: PengadaanDokumen[] = [
    {
      id: '1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 13.003.800.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '19 Feb 2025',
        selesai: '25 Feb 2025'
      },
      status: 'menunggu-review',
      jumlahVendorUpload: 3,
      totalVendor: 5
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
      status: 'diverifikasi',
      jumlahVendorUpload: 4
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
      jumlahVendorUpload: 2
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
      status: 'diverifikasi',
      jumlahVendorUpload: 6
    },
    {
      id: '5',
      namaPaket: 'PENGADAAN MEUBELAIR TOWER PT BANK PEMBANGUNAN DAERAH SULAWESI TENGGARA',
      hps: 'Rp 14.547.000.000',
      klasifikasi: 'Mikro',
      jadwalPendaftaran: {
        mulai: '07 Jun 2023',
        selesai: '13 Jun 2023'
      },
      status: 'selesai',
      jumlahVendorUpload: 8
    }
  ];

  const mockDokumenVendorData: DokumenVendor[] = [
    {
      id: '1',
      vendorId: 'vendor-1',
      vendorName: 'PT Powerindo Teknik',
      pengadaanId: '1',
      dokumenList: [
        { nama: 'Akta Perusahaan', url: '/docs/akta1.pdf', uploaded: true },
        { nama: 'NIB', url: '/docs/nib1.pdf', uploaded: true },
        { nama: 'NPWP', url: '/docs/npwp1.pdf', uploaded: true },
        { nama: 'Dokumen Teknis', url: '/docs/teknis1.pdf', uploaded: true },
        { nama: 'Surat Pernyataan', url: '/docs/surat1.pdf', uploaded: true }
      ],
      status: 'menunggu-review',
      uploadDate: '2025-02-22T09:32:00Z'
    },
    {
      id: '2',
      vendorId: 'vendor-2',
      vendorName: 'PT Mega Energi Solusi',
      pengadaanId: '1',
      dokumenList: [
        { nama: 'Akta Perusahaan', url: '/docs/akta2.pdf', uploaded: true },
        { nama: 'NIB', url: '/docs/nib2.pdf', uploaded: true },
        { nama: 'NPWP', url: '/docs/npwp2.pdf', uploaded: true },
        { nama: 'Dokumen Teknis', url: '/docs/teknis2.pdf', uploaded: true },
        { nama: 'Surat Pernyataan', url: '', uploaded: false }
      ],
      status: 'tidak-lengkap',
      uploadDate: '2025-02-21T14:20:00Z'
    },
    {
      id: '3',
      vendorId: 'vendor-3',
      vendorName: 'CV Cahaya Mandiri',
      pengadaanId: '1',
      dokumenList: [
        { nama: 'Akta Perusahaan', url: '/docs/akta3.pdf', uploaded: true },
        { nama: 'NIB', url: '/docs/nib3.pdf', uploaded: true },
        { nama: 'NPWP', url: '/docs/npwp3.pdf', uploaded: true },
        { nama: 'Dokumen Teknis', url: '/docs/teknis3.pdf', uploaded: true },
        { nama: 'Surat Pernyataan', url: '/docs/surat3.pdf', uploaded: true }
      ],
      status: 'diterima',
      uploadDate: '2025-02-20T11:15:00Z',
      reviewDate: '2025-02-23T08:45:00Z',
      catatanAdmin: 'Dokumen lengkap dan valid.',
      reviewedBy: 'Admin Procurement'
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
      // Simulate API call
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

  const handleLihatDokumen = (pengadaanId: string) => {
    setSelectedPengadaan(pengadaanId);
    // Load dokumen vendor untuk pengadaan ini
    const dokumenList = mockDokumenVendorData.filter(d => d.pengadaanId === pengadaanId);
    setDokumenVendorList(dokumenList);
  };

  const handleBackToList = () => {
    setSelectedPengadaan(null);
    setDokumenVendorList([]);
  };

  const handleReviewDokumen = (dokumen: DokumenVendor) => {
    setSelectedDokumen(dokumen);
    setReviewModalOpen(true);
  };

  const handleLihatDetail = (dokumen: DokumenVendor) => {
    // Navigate to detail page or show detail modal
    console.log('Lihat detail dokumen:', dokumen);
  };

  const handleTerimaDokumen = async (vendorId: string, catatan: string) => {
    try {
      // API call to approve document
      console.log('Terima dokumen vendor:', vendorId, catatan);
      
      // Update local state
      setDokumenVendorList(prev => 
        prev.map(d => 
          d.vendorId === vendorId 
            ? { ...d, status: 'diterima', catatanAdmin: catatan, reviewDate: new Date().toISOString() }
            : d
        )
      );
      
      setReviewModalOpen(false);
    } catch (error) {
      console.error('Error approving document:', error);
    }
  };

  const handleTolakDokumen = async (vendorId: string, catatan: string) => {
    try {
      // API call to reject document
      console.log('Tolak dokumen vendor:', vendorId, catatan);
      
      // Update local state
      setDokumenVendorList(prev => 
        prev.map(d => 
          d.vendorId === vendorId 
            ? { ...d, status: 'ditolak', catatanAdmin: catatan, reviewDate: new Date().toISOString() }
            : d
        )
      );
      
      setReviewModalOpen(false);
    } catch (error) {
      console.error('Error rejecting document:', error);
    }
  };

  const selectedPengadaanData = pengadaanList.find(p => p.id === selectedPengadaan);

  if (selectedPengadaan && selectedPengadaanData) {
    return (
      <AdminLayout>
        <div className="p-6">
          <div className="mb-6">
            <Button 
              variant="outline" 
              onClick={handleBackToList}
              className="mb-4"
            >
              ← Kembali ke Daftar Pengadaan
            </Button>
            
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <FileText className="h-8 w-8" />
              Review Dokumen Vendor
            </h2>
            <p className="text-gray-600 mt-2">
              Review dan verifikasi dokumen yang diupload vendor
            </p>
          </div>

          <DokumenVendorList
            pengadaanNama={selectedPengadaanData.namaPaket}
            jadwalPendaftaran={`${selectedPengadaanData.jadwalPendaftaran.mulai} – ${selectedPengadaanData.jadwalPendaftaran.selesai}`}
            dokumenVendorList={dokumenVendorList}
            onReviewDokumen={handleReviewDokumen}
            onLihatDetail={handleLihatDetail}
          />

          <ReviewDokumenModal
            isOpen={reviewModalOpen}
            onClose={() => setReviewModalOpen(false)}
            dokumenVendor={selectedDokumen}
            pengadaanNama={selectedPengadaanData.namaPaket}
            onTerimaDokumen={handleTerimaDokumen}
            onTolakDokumen={handleTolakDokumen}
          />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="h-8 w-8" />
            Respons Pengambilan Dokumen
          </h2>
          <p className="text-gray-600 mt-2">
            Review dan verifikasi dokumen vendor yang telah diupload
          </p>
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
                <SelectItem value="menunggu-review">Menunggu Review</SelectItem>
                <SelectItem value="diverifikasi">Diverifikasi</SelectItem>
                <SelectItem value="dibatalkan">Dibatalkan</SelectItem>
                <SelectItem value="selesai">Selesai</SelectItem>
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
            <PengadaanCard
              key={pengadaan.id}
              pengadaan={pengadaan}
              onLihatDokumen={handleLihatDokumen}
              onReviewHasil={(id) => console.log('Review hasil:', id)}
              onEvaluasiHarga={(id) => console.log('Evaluasi harga:', id)}
              onLihatRiwayat={(id) => console.log('Lihat riwayat:', id)}
              onLihatLaporan={(id) => console.log('Lihat laporan:', id)}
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
                : 'Belum ada pengadaan yang perlu direview'}
            </p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default PengambilanDokumen;
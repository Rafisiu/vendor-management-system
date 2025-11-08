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
  Eye,
  BarChart3
} from 'lucide-react';
import { 
  QuotationPengadaanCard, 
  LihatQuotationVendorModal, 
  EvaluasiHargaModal 
} from '@/components/quotation/admin';
import { QuotationPengadaan } from '@/types/quotation';

const QuotationAdmin: React.FC = () => {
  const navigate = useNavigate();
  const [pengadaanList, setPengadaanList] = useState<QuotationPengadaan[]>([]);
  const [filteredList, setFilteredList] = useState<QuotationPengadaan[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [lihatQuotationModal, setLihatQuotationModal] = useState(false);
  const [evaluasiHargaModal, setEvaluasiHargaModal] = useState(false);
  const [selectedPengadaan, setSelectedPengadaan] = useState<QuotationPengadaan | null>(null);

  // Mock data - replace with actual API calls
  const mockPengadaanData: QuotationPengadaan[] = [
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
      vendorQuotations: [
        {
          id: '1',
          nama: 'PT Powerindo Teknik',
          hargaPenawaran: 'Rp 12.500.000.000',
          submitDate: '2025-02-26T10:30:00Z',
          status: 'menunggu-review',
          dokumenQuotation: 'quotation-powerindo.pdf'
        },
        {
          id: '2',
          nama: 'PT Mega Energi Solusi',
          hargaPenawaran: 'Rp 12.800.000.000',
          submitDate: '2025-02-26T14:15:00Z',
          status: 'menunggu-review',
          dokumenQuotation: 'quotation-mega-energi.pdf'
        },
        {
          id: '3',
          nama: 'CV Cahaya Mandiri',
          hargaPenawaran: 'Rp 12.200.000.000',
          submitDate: '2025-02-27T09:45:00Z',
          status: 'menunggu-review',
          dokumenQuotation: 'quotation-cahaya-mandiri.pdf'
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
      status: 'semua-diterima',
      vendorQuotations: [
        {
          id: '4',
          nama: 'PT Tech Solutions',
          hargaPenawaran: 'Rp 8.900.000.000',
          submitDate: '2025-02-12T11:20:00Z',
          status: 'diterima',
          dokumenQuotation: 'quotation-tech-solutions.pdf',
          catatanAdmin: 'Penawaran sesuai spesifikasi'
        },
        {
          id: '5',
          nama: 'CV Digital Maju',
          hargaPenawaran: 'Rp 9.100.000.000',
          submitDate: '2025-02-12T15:30:00Z',
          status: 'diterima',
          dokumenQuotation: 'quotation-digital-maju.pdf',
          catatanAdmin: 'Dokumen lengkap dan valid'
        },
        {
          id: '6',
          nama: 'PT Cyber Security',
          hargaPenawaran: 'Rp 8.750.000.000',
          submitDate: '2025-02-13T08:45:00Z',
          status: 'diterima',
          dokumenQuotation: 'quotation-cyber-security.pdf',
          catatanAdmin: 'Harga kompetitif'
        }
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
      vendorQuotations: []
    },
    {
      id: '4',
      namaPaket: 'PENGADAAN MEUBELAIR TOWER PT BANK SULTRA',
      hps: 'Rp 14.547.000.000',
      klasifikasi: 'Kecil',
      jadwalPendaftaran: {
        mulai: '10 Jan 2025',
        selesai: '16 Jan 2025'
      },
      status: 'ada-revisi',
      vendorQuotations: [
        {
          id: '7',
          nama: 'PT Furniture Pro',
          hargaPenawaran: 'Rp 14.200.000.000',
          submitDate: '2025-01-17T13:20:00Z',
          status: 'ditolak',
          dokumenQuotation: 'quotation-furniture-pro.pdf',
          catatanAdmin: 'Spesifikasi barang tidak sesuai RKS'
        },
        {
          id: '8',
          nama: 'CV Mebel Indah',
          hargaPenawaran: 'Rp 13.900.000.000',
          submitDate: '2025-01-17T16:10:00Z',
          status: 'diterima',
          dokumenQuotation: 'quotation-mebel-indah.pdf',
          catatanAdmin: 'Penawaran sesuai ketentuan'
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

  const handleLihatQuotationVendor = (pengadaan: QuotationPengadaan) => {
    setSelectedPengadaan(pengadaan);
    setLihatQuotationModal(true);
  };

  const handleEvaluasiHarga = (pengadaan: QuotationPengadaan) => {
    setSelectedPengadaan(pengadaan);
    setEvaluasiHargaModal(true);
  };

  const handleLihatRiwayat = (pengadaanId: string) => {
    navigate(`/admin/quotation/${pengadaanId}/riwayat`);
  };

  const handleUpdateQuotationStatus = async (vendorId: string, status: 'diterima' | 'ditolak', catatan: string) => {
    try {
      console.log('Update quotation status:', { vendorId, status, catatan });
      // API call here
      
      // Update local state
      setPengadaanList(prev => 
        prev.map(p => 
          p.id === selectedPengadaan?.id 
            ? {
                ...p,
                vendorQuotations: p.vendorQuotations.map(v =>
                  v.id === vendorId
                    ? { ...v, status, catatanAdmin: catatan }
                    : v
                ),
                status: p.vendorQuotations.every(v => 
                  v.id === vendorId ? status === 'diterima' : v.status === 'diterima'
                ) ? 'semua-diterima' : 'ada-revisi'
              }
            : p
        )
      );
    } catch (error) {
      console.error('Error updating quotation status:', error);
    }
  };

  const menungguReviewCount = pengadaanList.filter(p => p.status === 'menunggu-review').length;
  const semuaDiterimaCount = pengadaanList.filter(p => p.status === 'semua-diterima').length;
  const adaRevisiCount = pengadaanList.filter(p => p.status === 'ada-revisi').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="h-8 w-8" />
            Evaluasi Quotation
          </h2>
          <p className="text-gray-600 mt-2">
            Review dan approval dokumen quotation dari vendor
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <Eye className="h-5 w-5 text-yellow-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">Menunggu Review</p>
                <p className="text-2xl font-bold text-yellow-900">{menungguReviewCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <BarChart3 className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Semua Diterima</p>
                <p className="text-2xl font-bold text-green-900">{semuaDiterimaCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center">
              <RefreshCw className="h-5 w-5 text-orange-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-orange-800">Ada Revisi</p>
                <p className="text-2xl font-bold text-orange-900">{adaRevisiCount}</p>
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
                <SelectItem value="menunggu-review">Menunggu Review</SelectItem>
                <SelectItem value="semua-diterima">Semua Diterima</SelectItem>
                <SelectItem value="ada-revisi">Ada Revisi</SelectItem>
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
            <QuotationPengadaanCard
              key={pengadaan.id}
              pengadaan={pengadaan}
              onLihatQuotationVendor={handleLihatQuotationVendor}
              onEvaluasiHarga={handleEvaluasiHarga}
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
                : 'Belum ada pengadaan yang memerlukan review quotation'}
            </p>
          </div>
        )}

        {/* Modals */}
        <LihatQuotationVendorModal
          isOpen={lihatQuotationModal}
          onClose={() => setLihatQuotationModal(false)}
          pengadaan={selectedPengadaan}
          onUpdateStatus={handleUpdateQuotationStatus}
        />

        <EvaluasiHargaModal
          isOpen={evaluasiHargaModal}
          onClose={() => setEvaluasiHargaModal(false)}
          pengadaan={selectedPengadaan}
        />
      </div>
    </AdminLayout>
  );
};

export default QuotationAdmin;
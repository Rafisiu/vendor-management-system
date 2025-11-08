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
  Receipt,
  RefreshCw,
  CheckCircle,
  Clock,
  XCircle,
  DollarSign,
  AlertTriangle,
  FileCheck
} from 'lucide-react';
import { 
  VendorPembayaranCard,
  DetailPembayaranVendorModal,
  BuktiBayarVendorModal,
  AjukanUlangModal 
} from '@/components/permintaan-pembayaran/vendor';
import { VendorPembayaranData } from '@/types/permintaan-pembayaran';

const PermintaanPembayaranVendor: React.FC = () => {
  const navigate = useNavigate();
  const [pembayaranList, setPembayaranList] = useState<VendorPembayaranData[]>([]);
  const [filteredList, setFilteredList] = useState<VendorPembayaranData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [detailModal, setDetailModal] = useState(false);
  const [buktiModal, setBuktiModal] = useState(false);
  const [ajukanUlangModal, setAjukanUlangModal] = useState(false);
  const [selectedPembayaran, setSelectedPembayaran] = useState<VendorPembayaranData | null>(null);

  // Mock data - replace with actual API calls
  const mockPembayaranData: VendorPembayaranData[] = [
    {
      id: '1',
      invoiceNumber: '008/INV/GNS/2025',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      tanggalDibuat: '2025-11-05',
      nilaiTotal: 'Rp 3.25 Miliar',
      status: 'menunggu-verifikasi-admin',
      noKontrak: '123/KTR/GENSET/25',
      termin: 1,
      progress: 25,
      paymentTerm: 'Net 45',
      dokumenPendukung: [
        { nama: 'Invoice Scan', file: '008-Invoice-Genset-2025.pdf', tipe: 'invoice' },
        { nama: 'BAST (Berita Acara Serah Terima)', file: 'BAST-Genset-2025.pdf', tipe: 'bast' },
        { nama: 'Surat Permintaan Pembayaran', file: 'SPP-Genset-2025.pdf', tipe: 'spp' }
      ]
    },
    {
      id: '2',
      invoiceNumber: '007/INV/RANS/2025',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      tanggalDibuat: '2025-10-28',
      nilaiTotal: 'Rp 4.51 Miliar',
      status: 'approved-lanjut-keuangan',
      noKontrak: '098/KTR/RANSOM/25',
      termin: 2,
      progress: 50,
      paymentTerm: 'Net 30',
      tanggalApproval: '2025-11-01',
      approvalBy: 'Admin Procurement',
      dokumenPendukung: [
        { nama: 'Invoice Scan', file: '007-Invoice-Ransomware-2025.pdf', tipe: 'invoice' },
        { nama: 'BAST (Berita Acara Serah Terima)', file: 'BAST-Ransomware-2025.pdf', tipe: 'bast' },
        { nama: 'Surat Permintaan Pembayaran', file: 'SPP-Ransomware-2025.pdf', tipe: 'spp' }
      ]
    },
    {
      id: '3',
      invoiceNumber: '006/INV/LDS/2024',
      namaPaket: 'PEKERJAAN PENATAAN LANDSCAPE GEDUNG TOWER BANK SULTRA',
      tanggalDibuat: '2024-11-02',
      nilaiTotal: 'Rp 7.5 Miliar',
      status: 'paid',
      noKontrak: '045/KTR/LANDS/24',
      termin: 3,
      progress: 100,
      paymentTerm: 'Net 30',
      tanggalPembayaran: '2024-11-15',
      buktiPembayaran: 'Transfer-Receipt-Landscape-2024.pdf',
      dokumenPendukung: [
        { nama: 'Invoice Scan', file: '006-Invoice-Landscape-2024.pdf', tipe: 'invoice' },
        { nama: 'BAST (Berita Acara Serah Terima)', file: 'BAST-Landscape-2024.pdf', tipe: 'bast' },
        { nama: 'Surat Permintaan Pembayaran', file: 'SPP-Landscape-2024.pdf', tipe: 'spp' }
      ]
    },
    {
      id: '4',
      invoiceNumber: '005/INV/MBL/2023',
      namaPaket: 'PENGADAAN FURNITURE KANTOR',
      tanggalDibuat: '2023-09-01',
      nilaiTotal: 'Rp 14.54 Miliar',
      status: 'ditolak-keuangan',
      noKontrak: '010/KTR/MEUBL/23',
      termin: 1,
      progress: 25,
      paymentTerm: 'Net 60',
      tanggalPenolakan: '2023-09-05',
      alasanPenolakan: 'Dokumen BAST tidak sesuai format dan belum ada tanda tangan pihak yang berwenang',
      dokumenPendukung: [
        { nama: 'Invoice Scan', file: '005-Invoice-Furniture-2023.pdf', tipe: 'invoice' },
        { nama: 'BAST (Berita Acara Serah Terima)', file: '', tipe: 'bast' },
        { nama: 'Surat Permintaan Pembayaran', file: 'SPP-Furniture-2023.pdf', tipe: 'spp' }
      ]
    }
  ];

  useEffect(() => {
    loadPembayaranData();
  }, []);

  useEffect(() => {
    filterPembayaran();
  }, [searchTerm, statusFilter, pembayaranList]);

  const loadPembayaranData = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPembayaranList(mockPembayaranData);
    } catch (error) {
      console.error('Error loading pembayaran data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterPembayaran = () => {
    let filtered = pembayaranList;

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.namaPaket.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.noKontrak.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handleLihatDetail = (pembayaran: VendorPembayaranData) => {
    setSelectedPembayaran(pembayaran);
    setDetailModal(true);
  };

  const handleUnduhBuktiBayar = (pembayaran: VendorPembayaranData) => {
    setSelectedPembayaran(pembayaran);
    setBuktiModal(true);
  };

  const handleAjukanUlang = (pembayaran: VendorPembayaranData) => {
    setSelectedPembayaran(pembayaran);
    setAjukanUlangModal(true);
  };

  const handleSimpanAjukanUlang = async (data: any) => {
    try {
      console.log('Ajukan ulang pembayaran:', data);
      // API call here
      
      // Update local state
      setPembayaranList(prev => 
        prev.map(p => 
          p.id === selectedPembayaran?.id 
            ? {
                ...p,
                status: 'menunggu-verifikasi-admin',
                alasanPenolakan: undefined,
                tanggalPenolakan: undefined,
                dokumenPendukung: data.dokumenPendukung || p.dokumenPendukung,
                catatanRevisi: data.catatanRevisi
              }
            : p
        )
      );
      
      setAjukanUlangModal(false);
    } catch (error) {
      console.error('Error ajukan ulang:', error);
    }
  };

  const menungguVerifikasiCount = pembayaranList.filter(p => p.status === 'menunggu-verifikasi-admin').length;
  const approvedCount = pembayaranList.filter(p => p.status === 'approved-lanjut-keuangan').length;
  const paidCount = pembayaranList.filter(p => p.status === 'paid').length;
  const ditolakCount = pembayaranList.filter(p => p.status === 'ditolak-keuangan').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Receipt className="h-8 w-8" />
            Status Pembayaran
          </h2>
          <p className="text-gray-600 mt-2">
            Pantau status pembayaran invoice yang telah Anda ajukan
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-orange-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-orange-800">Menunggu Verifikasi Admin</p>
                <p className="text-2xl font-bold text-orange-900">{menungguVerifikasiCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <FileCheck className="h-5 w-5 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Approved (Lanjut Keuangan)</p>
                <p className="text-2xl font-bold text-blue-900">{approvedCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Paid</p>
                <p className="text-2xl font-bold text-green-900">{paidCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <XCircle className="h-5 w-5 text-red-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">Ditolak Keuangan</p>
                <p className="text-2xl font-bold text-red-900">{ditolakCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="h-5 w-5 text-blue-600" />
            <h3 className="font-medium text-blue-800">💳 Tahap Pembayaran</h3>
          </div>
          <p className="text-sm text-blue-700">
            <span className="font-medium">Langkah ke-8 dari 8:</span> Proses Pembayaran & Penyelesaian Kontrak
          </p>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari nomor invoice, nama paket, atau nomor kontrak..."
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
                <SelectItem value="menunggu-verifikasi-admin">Menunggu Verifikasi Admin</SelectItem>
                <SelectItem value="approved-lanjut-keuangan">Approved (Lanjut Keuangan)</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="ditolak-keuangan">Ditolak Keuangan</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              onClick={loadPembayaranData}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Pembayaran List */}
        <div className="space-y-4">
          {filteredList.map((pembayaran) => (
            <VendorPembayaranCard
              key={pembayaran.id}
              pembayaran={pembayaran}
              onLihatDetail={handleLihatDetail}
              onUnduhBuktiBayar={handleUnduhBuktiBayar}
              onAjukanUlang={handleAjukanUlang}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Receipt className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada pembayaran</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada pembayaran yang sesuai dengan filter' 
                : 'Belum ada invoice pembayaran yang diajukan'}
            </p>
          </div>
        )}

        {/* Modals */}
        <DetailPembayaranVendorModal
          isOpen={detailModal}
          onClose={() => setDetailModal(false)}
          pembayaran={selectedPembayaran}
        />

        <BuktiBayarVendorModal
          isOpen={buktiModal}
          onClose={() => setBuktiModal(false)}
          pembayaran={selectedPembayaran}
        />

        <AjukanUlangModal
          isOpen={ajukanUlangModal}
          onClose={() => setAjukanUlangModal(false)}
          pembayaran={selectedPembayaran}
          onSimpan={handleSimpanAjukanUlang}
        />
      </div>
    </AdminLayout>
  );
};

export default PermintaanPembayaranVendor;
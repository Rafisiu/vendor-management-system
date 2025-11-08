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
  Eye,
  AlertTriangle
} from 'lucide-react';
import { 
  PermintaanPembayaranCard,
  DetailPermintaanModal,
  BuktiPembayaranModal 
} from '@/components/permintaan-pembayaran/admin';
import { PermintaanPembayaranData } from '@/types/permintaan-pembayaran';

const PermintaanPembayaran: React.FC = () => {
  const navigate = useNavigate();
  const [pembayaranList, setPembayaranList] = useState<PermintaanPembayaranData[]>([]);
  const [filteredList, setFilteredList] = useState<PermintaanPembayaranData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [detailModal, setDetailModal] = useState(false);
  const [buktiPembayaranModal, setBuktiPembayaranModal] = useState(false);
  const [selectedPembayaran, setSelectedPembayaran] = useState<PermintaanPembayaranData | null>(null);

  // Mock data - replace with actual API calls
  const mockPembayaranData: PermintaanPembayaranData[] = [
    {
      id: '1',
      invoiceNumber: '008/INV/GNS/2025',
      tanggalDibuat: '2025-11-05',
      namaVendor: 'PT Mekatronik Jaya',
      noKontrak: '123/KTR/GENSET/25',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      nilaiTotal: 'Rp 3.250.900.000',
      status: 'menunggu-verifikasi',
      termin: 1,
      progress: 25,
      paymentTerm: 'Net 45',
      vendorInfo: {
        supplier: 'PT Mekatronik Jaya',
        shipFrom: 'Jl. Industri No. 5, Kendari',
        billTo: 'PT BANK SULTRA (Alamat Kantor Pusat)'
      },
      totals: {
        linesNetTotal: 'Rp 2.955.363.636',
        linesTaxTotal: 'Rp 325.090.909',
        totalDibayar: 'Rp 3.250.454.545'
      },
      dokumenPendukung: [
        { nama: 'Invoice Scan', file: '008-Invoice-Genset-2025.pdf', tipe: 'invoice' },
        { nama: 'BAST (Berita Acara Serah Terima)', file: 'BAST-Genset-2025.pdf', tipe: 'bast', required: true },
        { nama: 'Surat Permintaan Pembayaran', file: 'SPP-Genset-2025.pdf', tipe: 'spp' }
      ]
    },
    {
      id: '2',
      invoiceNumber: '007/INV/RANS/2025',
      tanggalDibuat: '2025-10-28',
      namaVendor: 'CV Solusi Cyber',
      noKontrak: '098/KTR/RANSOM/25',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      nilaiTotal: 'Rp 4.510.000.000',
      status: 'approved',
      termin: 2,
      progress: 50,
      paymentTerm: 'Net 30',
      vendorInfo: {
        supplier: 'CV Solusi Cyber',
        shipFrom: 'Jl. Teknologi No. 12, Makassar',
        billTo: 'PT BANK SULTRA (Alamat Kantor Pusat)'
      },
      totals: {
        linesNetTotal: 'Rp 4.063.063.063',
        linesTaxTotal: 'Rp 446.936.937',
        totalDibayar: 'Rp 4.510.000.000'
      },
      dokumenPendukung: [
        { nama: 'Invoice Scan', file: '007-Invoice-Ransomware-2025.pdf', tipe: 'invoice' },
        { nama: 'BAST (Berita Acara Serah Terima)', file: 'BAST-Ransomware-2025.pdf', tipe: 'bast', required: true },
        { nama: 'Surat Permintaan Pembayaran', file: 'SPP-Ransomware-2025.pdf', tipe: 'spp' }
      ],
      tanggalApproval: '2025-11-01',
      approvalBy: 'Admin Procurement'
    },
    {
      id: '3',
      invoiceNumber: '006/INV/LDS/2024',
      tanggalDibuat: '2024-11-02',
      namaVendor: 'PT Asri Indah',
      noKontrak: '045/KTR/LANDS/24',
      namaPaket: 'PEKERJAAN PENATAAN LANDSCAPE GEDUNG TOWER BANK SULTRA',
      nilaiTotal: 'Rp 7.500.000.000',
      status: 'paid',
      termin: 3,
      progress: 100,
      paymentTerm: 'Net 30',
      vendorInfo: {
        supplier: 'PT Asri Indah',
        shipFrom: 'Jl. Taman No. 8, Kendari',
        billTo: 'PT BANK SULTRA (Alamat Kantor Pusat)'
      },
      totals: {
        linesNetTotal: 'Rp 6.756.756.757',
        linesTaxTotal: 'Rp 743.243.243',
        totalDibayar: 'Rp 7.500.000.000'
      },
      dokumenPendukung: [
        { nama: 'Invoice Scan', file: '006-Invoice-Landscape-2024.pdf', tipe: 'invoice' },
        { nama: 'BAST (Berita Acara Serah Terima)', file: 'BAST-Landscape-2024.pdf', tipe: 'bast', required: true },
        { nama: 'Surat Permintaan Pembayaran', file: 'SPP-Landscape-2024.pdf', tipe: 'spp' }
      ],
      tanggalPembayaran: '2024-11-15',
      buktiPembayaran: 'Transfer-Receipt-Landscape-2024.pdf'
    },
    {
      id: '4',
      invoiceNumber: '005/INV/MBL/2023',
      tanggalDibuat: '2023-09-01',
      namaVendor: '[Vendor Anda]',
      noKontrak: '010/KTR/MEUBL/23',
      namaPaket: 'PENGADAAN FURNITURE KANTOR',
      nilaiTotal: 'Rp 14.547.000.000',
      status: 'ditolak',
      termin: 1,
      progress: 25,
      paymentTerm: 'Net 60',
      vendorInfo: {
        supplier: '[Vendor Anda]',
        shipFrom: 'Alamat Vendor',
        billTo: 'PT BANK SULTRA (Alamat Kantor Pusat)'
      },
      totals: {
        linesNetTotal: 'Rp 13.104.504.505',
        linesTaxTotal: 'Rp 1.441.495.495',
        totalDibayar: 'Rp 14.547.000.000'
      },
      dokumenPendukung: [
        { nama: 'Invoice Scan', file: '005-Invoice-Furniture-2023.pdf', tipe: 'invoice' },
        { nama: 'BAST (Berita Acara Serah Terima)', file: '', tipe: 'bast', required: true },
        { nama: 'Surat Permintaan Pembayaran', file: 'SPP-Furniture-2023.pdf', tipe: 'spp' }
      ],
      tanggalPenolakan: '2023-09-05',
      alasanPenolakan: 'Dokumen BAST belum lengkap dan tidak sesuai dengan ketentuan kontrak'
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
        p.namaVendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.noKontrak.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handleTinjauVerifikasi = (pembayaran: PermintaanPembayaranData) => {
    setSelectedPembayaran(pembayaran);
    setDetailModal(true);
  };

  const handleLihatBuktiPembayaran = (pembayaran: PermintaanPembayaranData) => {
    setSelectedPembayaran(pembayaran);
    setBuktiPembayaranModal(true);
  };

  const handleApprovalPembayaran = async (data: any) => {
    try {
      console.log('Approval pembayaran:', data);
      // API call here
      
      // Update local state
      setPembayaranList(prev => 
        prev.map(p => 
          p.id === selectedPembayaran?.id 
            ? {
                ...p,
                status: data.approved ? 'approved' : 'ditolak',
                tanggalApproval: data.approved ? new Date().toISOString() : undefined,
                tanggalPenolakan: !data.approved ? new Date().toISOString() : undefined,
                alasanPenolakan: !data.approved ? data.alasanPenolakan : undefined,
                approvalBy: data.approved ? 'Admin Procurement' : undefined
              }
            : p
        )
      );
      
      setDetailModal(false);
    } catch (error) {
      console.error('Error processing approval:', error);
    }
  };

  const menungguVerifikasiCount = pembayaranList.filter(p => p.status === 'menunggu-verifikasi').length;
  const approvedCount = pembayaranList.filter(p => p.status === 'approved').length;
  const paidCount = pembayaranList.filter(p => p.status === 'paid').length;
  const ditolakCount = pembayaranList.filter(p => p.status === 'ditolak').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Receipt className="h-8 w-8" />
            Kelola Pengajuan Pembayaran
          </h2>
          <p className="text-gray-600 mt-2">
            Tinjau dan verifikasi invoice yang diajukan oleh vendor
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-orange-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-orange-800">Menunggu Verifikasi</p>
                <p className="text-2xl font-bold text-orange-900">{menungguVerifikasiCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Approved</p>
                <p className="text-2xl font-bold text-blue-900">{approvedCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <DollarSign className="h-5 w-5 text-green-600" />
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
                placeholder="Cari nomor invoice, vendor, atau nomor kontrak..."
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
                <SelectItem value="menunggu-verifikasi">Menunggu Verifikasi</SelectItem>
                <SelectItem value="approved">Approved (Procurement)</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="ditolak">Ditolak</SelectItem>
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
            <PermintaanPembayaranCard
              key={pembayaran.id}
              pembayaran={pembayaran}
              onTinjauVerifikasi={handleTinjauVerifikasi}
              onLihatBuktiPembayaran={handleLihatBuktiPembayaran}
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
                : 'Belum ada invoice yang diajukan vendor'}
            </p>
          </div>
        )}

        {/* Modals */}
        <DetailPermintaanModal
          isOpen={detailModal}
          onClose={() => setDetailModal(false)}
          pembayaran={selectedPembayaran}
          onApproval={handleApprovalPembayaran}
        />

        <BuktiPembayaranModal
          isOpen={buktiPembayaranModal}
          onClose={() => setBuktiPembayaranModal(false)}
          pembayaran={selectedPembayaran}
        />
      </div>
    </AdminLayout>
  );
};

export default PermintaanPembayaran;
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
  History,
  RefreshCw,
  Trophy,
  XCircle,
  Clock,
  FileText,
  TrendingUp,
  Calendar,
  Download
} from 'lucide-react';
import { 
  RiwayatPengadaanCard,
  DetailRiwayatModal,
  StatistikRiwayatCard 
} from '@/components/riwayat-pengadaan';
import { RiwayatPengadaanData, FilterRiwayat, StatistikRiwayat } from '@/types/riwayat-pengadaan';

const RiwayatPengadaan: React.FC = () => {
  const navigate = useNavigate();
  const [riwayatList, setRiwayatList] = useState<RiwayatPengadaanData[]>([]);
  const [filteredList, setFilteredList] = useState<RiwayatPengadaanData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Filter states
  const [filters, setFilters] = useState<FilterRiwayat>({
    search: '',
    status: 'all',
    tanggalMulai: '',
    tanggalSelesai: ''
  });

  // Modal states
  const [detailModal, setDetailModal] = useState(false);
  const [selectedRiwayat, setSelectedRiwayat] = useState<RiwayatPengadaanData | null>(null);

  // Mock data - replace with actual API calls
  const mockRiwayatData: RiwayatPengadaanData[] = [
    {
      id: '1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      nomorPengadaan: 'PKG/001/GNS/2025',
      hps: 'Rp 13.003.800.000',
      klasifikasi: 'Kecil',
      periodePendaftaran: {
        mulai: '2025-02-19',
        selesai: '2025-02-25'
      },
      status: 'selesai',
      hasil: 'menang',
      nilaiPenawaran: 'Rp 12.800.000.000',
      nilaiKontrak: 'Rp 12.600.000.000',
      catatan: 'Kontrak telah ditandatangani (Rp 12.600.000.000)',
      catatanAdmin: 'Vendor memenuhi seluruh persyaratan teknis dan harga sesuai negosiasi akhir.',
      tanggalSelesai: '2025-03-05',
      dokumen: [
        { nama: 'Penawaran Teknis', file: 'uploaded_tech.pdf', tipe: 'penawaran-teknis' },
        { nama: 'Penawaran Harga', file: 'uploaded_price.pdf', tipe: 'penawaran-harga' },
        { nama: 'Kontrak Final', file: 'contract_signed.pdf', tipe: 'kontrak' }
      ],
      riwayatProses: [
        { tahap: 'Pendaftaran & Upload Dokumen', status: 'completed', tanggal: '2025-02-20' },
        { tahap: 'Review Dokumen', status: 'completed', tanggal: '2025-02-22' },
        { tahap: 'Submit Quotation', status: 'completed', tanggal: '2025-02-24' },
        { tahap: 'Aanwijzing', status: 'completed', tanggal: '2025-02-26' },
        { tahap: 'Evaluasi Harga', status: 'completed', tanggal: '2025-02-28' },
        { tahap: 'Negosiasi & Kontrak', status: 'completed', tanggal: '2025-03-05' }
      ]
    },
    {
      id: '2',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      nomorPengadaan: 'PKG/002/RAN/2025',
      hps: 'Rp 9.221.540.000',
      klasifikasi: 'Kecil',
      periodePendaftaran: {
        mulai: '2025-02-05',
        selesai: '2025-02-11'
      },
      status: 'selesai',
      hasil: 'kalah',
      nilaiPenawaran: 'Rp 9.500.000.000',
      catatan: 'Penawaran lebih tinggi dari vendor pemenang.',
      tanggalSelesai: '2025-02-20',
      dokumen: [
        { nama: 'Penawaran Harga', file: 'penawaran_ransomware.pdf', tipe: 'penawaran-harga' }
      ],
      riwayatProses: [
        { tahap: 'Pendaftaran & Upload Dokumen', status: 'completed', tanggal: '2025-02-06' },
        { tahap: 'Review Dokumen', status: 'completed', tanggal: '2025-02-08' },
        { tahap: 'Submit Quotation', status: 'completed', tanggal: '2025-02-10' },
        { tahap: 'Evaluasi Harga', status: 'completed', tanggal: '2025-02-15' },
        { tahap: 'Pengumuman Hasil', status: 'completed', tanggal: '2025-02-20' }
      ]
    },
    {
      id: '3',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      nomorPengadaan: 'PKG/003/RAN/2025',
      hps: 'Rp 9.304.630.000',
      klasifikasi: 'Kecil',
      periodePendaftaran: {
        mulai: '2025-01-14',
        selesai: '2025-01-20'
      },
      status: 'batal',
      catatan: 'Pengadaan dibatalkan oleh Admin Procurement.',
      alasanPembatalan: 'Anggaran dialihkan untuk prioritas lain sesuai kebijakan perusahaan.',
      dokumen: [],
      riwayatProses: [
        { tahap: 'Pendaftaran & Upload Dokumen', status: 'completed', tanggal: '2025-01-15' },
        { tahap: 'Review Dokumen', status: 'in-progress', tanggal: '2025-01-18' },
        { tahap: 'Pembatalan', status: 'completed', tanggal: '2025-01-22' }
      ]
    },
    {
      id: '4',
      namaPaket: 'PEKERJAAN PENATAAN LANDSCAPE GEDUNG TOWER BANK SULTRA',
      nomorPengadaan: 'PKG/004/LAN/2024',
      hps: 'Rp 7.790.900.000',
      klasifikasi: 'Kecil',
      periodePendaftaran: {
        mulai: '2024-09-25',
        selesai: '2024-10-02'
      },
      status: 'selesai',
      hasil: 'menang',
      nilaiPenawaran: 'Rp 7.500.000.000',
      nilaiKontrak: 'Rp 7.500.000.000',
      tanggalSelesai: '2024-10-15',
      dokumen: [
        { nama: 'Kontrak Final', file: 'kontrak_landscape.pdf', tipe: 'kontrak' },
        { nama: 'Evaluasi Teknis', file: 'evaluasi_landscape.pdf', tipe: 'evaluasi' }
      ],
      riwayatProses: [
        { tahap: 'Pendaftaran & Upload Dokumen', status: 'completed', tanggal: '2024-09-26' },
        { tahap: 'Review Dokumen', status: 'completed', tanggal: '2024-09-28' },
        { tahap: 'Submit Quotation', status: 'completed', tanggal: '2024-10-01' },
        { tahap: 'Evaluasi Teknis & Harga', status: 'completed', tanggal: '2024-10-08' },
        { tahap: 'Kontrak', status: 'completed', tanggal: '2024-10-15' }
      ]
    },
    {
      id: '5',
      namaPaket: 'PENGADAAN MEUBELAIR TOWER PT BANK PEMBANGUNAN DAERAH SULAWESI TENGGARA',
      nomorPengadaan: 'PKG/005/MEU/2023',
      hps: 'Rp 14.547.000.000',
      klasifikasi: 'Mikro',
      periodePendaftaran: {
        mulai: '2023-06-07',
        selesai: '2023-06-13'
      },
      status: 'selesai',
      hasil: 'kalah',
      nilaiPenawaran: 'Rp 15.000.000.000',
      tanggalSelesai: '2023-06-25',
      dokumen: [
        { nama: 'Penawaran Harga', file: 'penawaran_meubelair.pdf', tipe: 'penawaran-harga' }
      ],
      riwayatProses: [
        { tahap: 'Pendaftaran & Upload Dokumen', status: 'completed', tanggal: '2023-06-08' },
        { tahap: 'Review Dokumen', status: 'completed', tanggal: '2023-06-10' },
        { tahap: 'Submit Quotation', status: 'completed', tanggal: '2023-06-12' },
        { tahap: 'Evaluasi Harga', status: 'completed', tanggal: '2023-06-20' },
        { tahap: 'Pengumuman Hasil', status: 'completed', tanggal: '2023-06-25' }
      ]
    }
  ];

  useEffect(() => {
    loadRiwayatData();
  }, []);

  useEffect(() => {
    filterRiwayat();
  }, [filters, riwayatList]);

  const loadRiwayatData = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setRiwayatList(mockRiwayatData);
    } catch (error) {
      console.error('Error loading riwayat data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterRiwayat = () => {
    let filtered = riwayatList;

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(r => 
        r.namaPaket.toLowerCase().includes(filters.search.toLowerCase()) ||
        r.nomorPengadaan.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter(r => r.status === filters.status);
    }

    // Date range filter
    if (filters.tanggalMulai && filters.tanggalSelesai) {
      filtered = filtered.filter(r => {
        const tanggalMulai = new Date(r.periodePendaftaran.mulai);
        const filterMulai = new Date(filters.tanggalMulai);
        const filterSelesai = new Date(filters.tanggalSelesai);
        return tanggalMulai >= filterMulai && tanggalMulai <= filterSelesai;
      });
    }

    setFilteredList(filtered);
  };

  const handleLihatDetail = (riwayat: RiwayatPengadaanData) => {
    setSelectedRiwayat(riwayat);
    setDetailModal(true);
  };

  const handleExportExcel = () => {
    console.log('Export to Excel');
    // Implement export functionality
  };

  // Calculate statistics
  const statistik: StatistikRiwayat = {
    totalPengadaan: riwayatList.length,
    menang: riwayatList.filter(r => r.hasil === 'menang').length,
    kalah: riwayatList.filter(r => r.hasil === 'kalah').length,
    batal: riwayatList.filter(r => r.status === 'batal').length,
    dalamProses: riwayatList.filter(r => r.status === 'dalam-proses').length
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <History className="h-8 w-8" />
            Riwayat Pengadaan
          </h2>
          <p className="text-gray-600 mt-2">
            Daftar semua paket pengadaan yang pernah Anda ikuti
          </p>
        </div>

        {/* Statistics Cards */}
        <StatistikRiwayatCard statistik={statistik} />

        {/* Filters */}
        <div className="mb-6 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
          <h3 className="font-medium text-gray-900 mb-4">🔍 Filter Pencarian</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Nama Paket / Nomor Pengadaan
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Cari paket atau nomor..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Status</label>
              <Select 
                value={filters.status} 
                onValueChange={(value) => setFilters(prev => ({ ...prev, status: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="selesai">🟢 Selesai</SelectItem>
                  <SelectItem value="dalam-proses">🟡 Dalam Proses</SelectItem>
                  <SelectItem value="batal">🔴 Batal</SelectItem>
                  <SelectItem value="draft">⚪ Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Range */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Tanggal Awal</label>
              <Input
                type="date"
                value={filters.tanggalMulai}
                onChange={(e) => setFilters(prev => ({ ...prev, tanggalMulai: e.target.value }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Tanggal Akhir</label>
              <Input
                type="date"
                value={filters.tanggalSelesai}
                onChange={(e) => setFilters(prev => ({ ...prev, tanggalSelesai: e.target.value }))}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-4">
            <Button onClick={filterRiwayat} className="bg-blue-600 hover:bg-blue-700">
              <Search className="h-4 w-4 mr-2" />
              🔎 Tampilkan
            </Button>
            <Button variant="outline" onClick={loadRiwayatData} disabled={isLoading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline" onClick={handleExportExcel}>
              <Download className="h-4 w-4 mr-2" />
              Export Excel
            </Button>
          </div>
        </div>

        {/* Riwayat List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredList.map((riwayat) => (
            <RiwayatPengadaanCard
              key={riwayat.id}
              riwayat={riwayat}
              onLihatDetail={handleLihatDetail}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <History className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada riwayat</h3>
            <p className="mt-1 text-sm text-gray-500">
              {filters.search || filters.status !== 'all' || filters.tanggalMulai || filters.tanggalSelesai
                ? 'Tidak ada riwayat yang sesuai dengan filter' 
                : 'Belum ada pengadaan yang pernah diikuti'}
            </p>
          </div>
        )}

        {/* Detail Modal */}
        <DetailRiwayatModal
          isOpen={detailModal}
          onClose={() => setDetailModal(false)}
          riwayat={selectedRiwayat}
        />
      </div>
    </AdminLayout>
  );
};

export default RiwayatPengadaan;
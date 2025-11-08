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
  BarChart3,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock
} from 'lucide-react';
import { 
  VendorEvaluasiHargaCard,
  UploadKlarifikasiModal,
  LihatLaporanEvaluasiModal 
} from '@/components/evaluasi-harga/vendor';
import { VendorEvaluasiHargaData } from '@/types/evaluasi-harga';

const EvaluasiHargaVendor: React.FC = () => {
  const navigate = useNavigate();
  const [evaluasiList, setEvaluasiList] = useState<VendorEvaluasiHargaData[]>([]);
  const [filteredList, setFilteredList] = useState<VendorEvaluasiHargaData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [uploadKlarifikasiModal, setUploadKlarifikasiModal] = useState(false);
  const [lihatLaporanModal, setLihatLaporanModal] = useState(false);
  const [selectedEvaluasi, setSelectedEvaluasi] = useState<VendorEvaluasiHargaData | null>(null);

  // Mock data - replace with actual API calls
  const mockEvaluasiData: VendorEvaluasiHargaData[] = [
    {
      id: '1',
      pengadaanId: 'pengadaan-1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 13.003.800.000',
      hargaPenawaran: 'Rp 12.800.000.000',
      selisihHPS: -1.6,
      submitDate: '2025-02-23T09:45:00Z',
      evaluasiDate: '2025-02-25T14:30:00Z',
      statusEvaluasi: 'lolos',
      catatanAdmin: 'Harga wajar dan dokumen valid. Dapat lanjut ke klarifikasi teknis final.',
      dokumenEvaluasi: [
        { nama: 'Laporan Evaluasi Harga', file: 'laporan-evaluasi-genset.pdf' }
      ]
    },
    {
      id: '2',
      pengadaanId: 'pengadaan-2',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      hps: 'Rp 9.221.540.000',
      hargaPenawaran: 'Rp 13.200.000.000',
      selisihHPS: 43.2,
      submitDate: '2025-02-08T14:30:00Z',
      evaluasiDate: '2025-02-10T16:20:00Z',
      statusEvaluasi: 'klarifikasi',
      catatanAdmin: 'Mohon kirim revisi penjelasan kapasitas perangkat dan justifikasi harga yang melebihi HPS.',
      dokumenEvaluasi: [
        { nama: 'Form Klarifikasi', file: 'form-klarifikasi-antivirus.pdf' }
      ],
      klarifikasiRequired: true,
      deadlineKlarifikasi: '2025-02-15T23:59:59Z'
    },
    {
      id: '3',
      pengadaanId: 'pengadaan-3',
      namaPaket: 'PEKERJAAN PENATAAN LANDSCAPE GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 7.790.900.000',
      hargaPenawaran: 'Rp 13.500.000.000',
      selisihHPS: 73.3,
      submitDate: '2024-09-26T16:20:00Z',
      evaluasiDate: '2024-09-28T11:15:00Z',
      statusEvaluasi: 'tidak-lolos',
      catatanAdmin: 'Harga melebihi HPS secara signifikan, tidak sesuai syarat tender.',
      dokumenEvaluasi: [
        { nama: 'Laporan Evaluasi Harga', file: 'laporan-evaluasi-landscape.pdf' }
      ]
    },
    {
      id: '4',
      pengadaanId: 'pengadaan-4',
      namaPaket: 'PENGADAAN SERVER DAN STORAGE SISTEM INFORMASI',
      hps: 'Rp 15.500.000.000',
      hargaPenawaran: 'Rp 14.800.000.000',
      selisihHPS: -4.5,
      submitDate: '2025-01-15T10:30:00Z',
      statusEvaluasi: 'menunggu-evaluasi',
      catatanAdmin: '',
      dokumenEvaluasi: []
    }
  ];

  useEffect(() => {
    loadEvaluasiData();
  }, []);

  useEffect(() => {
    filterEvaluasi();
  }, [searchTerm, statusFilter, evaluasiList]);

  const loadEvaluasiData = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEvaluasiList(mockEvaluasiData);
    } catch (error) {
      console.error('Error loading evaluasi data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterEvaluasi = () => {
    let filtered = evaluasiList;

    if (searchTerm) {
      filtered = filtered.filter(e => 
        e.namaPaket.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(e => e.statusEvaluasi === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handleUploadKlarifikasi = (evaluasi: VendorEvaluasiHargaData) => {
    setSelectedEvaluasi(evaluasi);
    setUploadKlarifikasiModal(true);
  };

  const handleLihatLaporan = (evaluasi: VendorEvaluasiHargaData) => {
    setSelectedEvaluasi(evaluasi);
    setLihatLaporanModal(true);
  };

  const handleSimpanKlarifikasi = async (data: any) => {
    try {
      console.log('Upload klarifikasi:', data);
      // API call here
      
      // Update local state
      setEvaluasiList(prev => 
        prev.map(e => 
          e.id === selectedEvaluasi?.id 
            ? {
                ...e,
                dokumenKlarifikasi: data.dokumenFiles,
                uploadKlarifikasiDate: new Date().toISOString(),
                statusEvaluasi: 'menunggu-review-klarifikasi' as any
              }
            : e
        )
      );
      
      setUploadKlarifikasiModal(false);
    } catch (error) {
      console.error('Error uploading klarifikasi:', error);
    }
  };

  const handleDownloadLaporan = (evaluasi: VendorEvaluasiHargaData) => {
    console.log('Download laporan evaluasi:', evaluasi.id);
    // Implement download logic
  };

  const lolosCount = evaluasiList.filter(e => e.statusEvaluasi === 'lolos').length;
  const klarifikasiCount = evaluasiList.filter(e => e.statusEvaluasi === 'klarifikasi').length;
  const tidakLolosCount = evaluasiList.filter(e => e.statusEvaluasi === 'tidak-lolos').length;
  const menungguCount = evaluasiList.filter(e => e.statusEvaluasi === 'menunggu-evaluasi').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <BarChart3 className="h-8 w-8" />
            Evaluasi Harga
          </h2>
          <p className="text-gray-600 mt-2">
            Hasil evaluasi harga penawaran Anda dari Admin Procurement
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Lolos</p>
                <p className="text-2xl font-bold text-green-900">{lolosCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">Klarifikasi</p>
                <p className="text-2xl font-bold text-yellow-900">{klarifikasiCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <XCircle className="h-5 w-5 text-red-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">Tidak Lolos</p>
                <p className="text-2xl font-bold text-red-900">{tidakLolosCount}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Menunggu</p>
                <p className="text-2xl font-bold text-blue-900">{menungguCount}</p>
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
                <SelectItem value="menunggu-evaluasi">Menunggu Evaluasi</SelectItem>
                <SelectItem value="lolos">Lolos</SelectItem>
                <SelectItem value="klarifikasi">Perlu Klarifikasi</SelectItem>
                <SelectItem value="tidak-lolos">Tidak Lolos</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              onClick={loadEvaluasiData}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Evaluasi Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredList.map((evaluasi) => (
            <VendorEvaluasiHargaCard
              key={evaluasi.id}
              evaluasi={evaluasi}
              onUploadKlarifikasi={handleUploadKlarifikasi}
              onLihatLaporan={handleLihatLaporan}
              onDownloadLaporan={handleDownloadLaporan}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada evaluasi harga</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada evaluasi yang sesuai dengan filter' 
                : 'Belum ada evaluasi harga yang perlu ditindaklanjuti'}
            </p>
          </div>
        )}

        {/* Modals */}
        <UploadKlarifikasiModal
          isOpen={uploadKlarifikasiModal}
          onClose={() => setUploadKlarifikasiModal(false)}
          evaluasi={selectedEvaluasi}
          onSimpan={handleSimpanKlarifikasi}
        />

        <LihatLaporanEvaluasiModal
          isOpen={lihatLaporanModal}
          onClose={() => setLihatLaporanModal(false)}
          evaluasi={selectedEvaluasi}
        />
      </div>
    </AdminLayout>
  );
};

export default EvaluasiHargaVendor;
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
  Upload,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { 
  VendorQuotationCard,
  UploadQuotationModal,
  LihatDokumenModal 
} from '@/components/quotation/vendor';
import { VendorQuotationData } from '@/types/quotation';

const QuotationVendor: React.FC = () => {
  const navigate = useNavigate();
  const [quotationList, setQuotationList] = useState<VendorQuotationData[]>([]);
  const [filteredList, setFilteredList] = useState<VendorQuotationData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [uploadQuotationModal, setUploadQuotationModal] = useState(false);
  const [lihatDokumenModal, setLihatDokumenModal] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState<VendorQuotationData | null>(null);

  // Mock data - replace with actual API calls
  const mockQuotationData: VendorQuotationData[] = [
    {
      id: '1',
      pengadaanId: 'pengadaan-1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 13.003.800.000',
      hargaPenawaran: 'Rp 12.800.000.000',
      submitDate: '2025-02-23T09:45:00Z',
      status: 'diterima',
      catatanAdmin: 'Dokumen lengkap dan valid.',
      dokumenFiles: [
        { nama: 'Surat Penawaran', file: 'surat-penawaran.pdf' },
        { nama: 'Rincian Harga', file: 'rincian-harga.pdf' }
      ]
    },
    {
      id: '2',
      pengadaanId: 'pengadaan-2',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      hps: 'Rp 9.221.540.000',
      hargaPenawaran: 'Rp 13.200.000.000',
      submitDate: '2025-02-08T14:30:00Z',
      status: 'ditolak',
      catatanAdmin: 'Belum melampirkan rincian harga.',
      dokumenFiles: [
        { nama: 'Surat Penawaran', file: 'surat-penawaran-antivirus.pdf' }
      ]
    },
    {
      id: '3',
      pengadaanId: 'pengadaan-3',
      namaPaket: 'PEKERJAAN PENATAAN LANDSCAPE GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 7.790.900.000',
      hargaPenawaran: 'Rp 7.750.000.000',
      submitDate: '2024-09-26T16:20:00Z',
      status: 'menunggu-review',
      dokumenFiles: [
        { nama: 'Surat Penawaran', file: 'surat-penawaran-landscape.pdf' },
        { nama: 'Rincian Harga', file: 'rincian-harga-landscape.pdf' }
      ]
    }
  ];

  useEffect(() => {
    loadQuotationData();
  }, []);

  useEffect(() => {
    filterQuotation();
  }, [searchTerm, statusFilter, quotationList]);

  const loadQuotationData = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setQuotationList(mockQuotationData);
    } catch (error) {
      console.error('Error loading quotation data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterQuotation = () => {
    let filtered = quotationList;

    if (searchTerm) {
      filtered = filtered.filter(q => 
        q.namaPaket.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(q => q.status === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handleUploadQuotation = (quotation: VendorQuotationData) => {
    setSelectedQuotation(quotation);
    setUploadQuotationModal(true);
  };

  const handleLihatDokumen = (quotation: VendorQuotationData) => {
    setSelectedQuotation(quotation);
    setLihatDokumenModal(true);
  };

  const handleSimpanUpload = async (data: any) => {
    try {
      console.log('Upload quotation:', data);
      // API call here
      
      // Update local state
      setQuotationList(prev => 
        prev.map(q => 
          q.id === selectedQuotation?.id 
            ? {
                ...q, 
                hargaPenawaran: data.hargaPenawaran,
                submitDate: new Date().toISOString(),
                status: 'menunggu-review',
                dokumenFiles: data.dokumenFiles,
                catatanAdmin: undefined
              }
            : q
        )
      );
      
      setUploadQuotationModal(false);
    } catch (error) {
      console.error('Error uploading quotation:', error);
    }
  };

  const menungguReviewCount = quotationList.filter(q => q.status === 'menunggu-review').length;
  const diterimaCount = quotationList.filter(q => q.status === 'diterima').length;
  const ditolakCount = quotationList.filter(q => q.status === 'ditolak').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="h-8 w-8" />
            Quotation
          </h2>
          <p className="text-gray-600 mt-2">
            Kelola dan pantau status dokumen quotation Anda
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">Menunggu Review</p>
                <p className="text-2xl font-bold text-yellow-900">{menungguReviewCount}</p>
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
                <SelectItem value="menunggu-review">Menunggu Review</SelectItem>
                <SelectItem value="diterima">Diterima</SelectItem>
                <SelectItem value="ditolak">Ditolak</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              onClick={loadQuotationData}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Quotation Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredList.map((quotation) => (
            <VendorQuotationCard
              key={quotation.id}
              quotation={quotation}
              onUploadQuotation={handleUploadQuotation}
              onLihatDokumen={handleLihatDokumen}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada quotation</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada quotation yang sesuai dengan filter' 
                : 'Belum ada quotation yang perlu dikelola'}
            </p>
          </div>
        )}

        {/* Modals */}
        <UploadQuotationModal
          isOpen={uploadQuotationModal}
          onClose={() => setUploadQuotationModal(false)}
          quotation={selectedQuotation}
          onSimpan={handleSimpanUpload}
        />

        <LihatDokumenModal
          isOpen={lihatDokumenModal}
          onClose={() => setLihatDokumenModal(false)}
          quotation={selectedQuotation}
        />
      </div>
    </AdminLayout>
  );
};

export default QuotationVendor;
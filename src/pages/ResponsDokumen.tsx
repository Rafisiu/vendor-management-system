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
  Bell
} from 'lucide-react';
import { ResponsDokumenCard } from '@/components/pengambilan-dokumen/vendor';
import { ResponsDokumenVendor } from '@/types/pengambilan-dokumen';

const ResponsDokumen: React.FC = () => {
  const navigate = useNavigate();
  const [responsDokumenList, setResponsDokumenList] = useState<ResponsDokumenVendor[]>([]);
  const [filteredList, setFilteredList] = useState<ResponsDokumenVendor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - replace with actual API calls
  const mockResponsDokumenData: ResponsDokumenVendor[] = [
    {
      id: '1',
      pengadaanId: 'pengadaan-1',
      namaPaket: 'PENGADAAN GENSET GEDUNG TOWER BANK SULTRA',
      hps: 'Rp 13.003.800.000',
      uploadDate: '2025-02-22T09:32:00Z',
      status: 'diterima',
      catatanAdmin: 'Dokumen lengkap dan valid.',
      canUploadQuotation: true
    },
    {
      id: '2',
      pengadaanId: 'pengadaan-2',
      namaPaket: 'PENGADAAN PERANGKAT ANTI RANSOMWARE',
      hps: 'Rp 9.221.540.000',
      uploadDate: '2025-02-08T14:20:00Z',
      status: 'ditolak',
      catatanAdmin: 'Tidak melampirkan surat pernyataan kesediaan tender.',
      canUploadQuotation: false
    },
    {
      id: '3',
      pengadaanId: 'pengadaan-3',
      namaPaket: 'PENGADAAN MEUBELAIR TOWER PT BANK PEMBANGUNAN DAERAH SULAWESI TENGGARA',
      hps: 'Rp 14.547.000.000',
      uploadDate: '2025-06-09T16:45:00Z',
      status: 'menunggu-review',
      canUploadQuotation: false
    }
  ];

  useEffect(() => {
    loadResponsDokumenData();
  }, []);

  useEffect(() => {
    filterResponsDokumen();
  }, [searchTerm, statusFilter, responsDokumenList]);

  const loadResponsDokumenData = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setResponsDokumenList(mockResponsDokumenData);
    } catch (error) {
      console.error('Error loading respon dokumen data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterResponsDokumen = () => {
    let filtered = responsDokumenList;

    if (searchTerm) {
      filtered = filtered.filter(r => 
        r.namaPaket.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(r => r.status === statusFilter);
    }

    setFilteredList(filtered);
  };

  const handleUploadQuotation = (pengadaanId: string) => {
    navigate(`/vendor/pengadaan/${pengadaanId}/quotation`);
  };

  const handleUploadUlang = (pengadaanId: string) => {
    navigate(`/vendor/pengadaan/${pengadaanId}/upload-dokumen`);
  };

  const handleLihatDokumen = (pengadaanId: string) => {
    navigate(`/vendor/pengadaan/${pengadaanId}/dokumen`);
  };

  const pendingReviewCount = responsDokumenList.filter(r => r.status === 'menunggu-review').length;
  const approvedCount = responsDokumenList.filter(r => r.status === 'diterima').length;
  const rejectedCount = responsDokumenList.filter(r => r.status === 'ditolak').length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="h-8 w-8" />
            Respons Dokumen
          </h2>
          <p className="text-gray-600 mt-2">
            Lihat hasil verifikasi dokumen dari Admin Procurement
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <Bell className="h-5 w-5 text-yellow-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">Menunggu Review</p>
                <p className="text-2xl font-bold text-yellow-900">{pendingReviewCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Diterima</p>
                <p className="text-2xl font-bold text-green-900">{approvedCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-red-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">Ditolak</p>
                <p className="text-2xl font-bold text-red-900">{rejectedCount}</p>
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
              onClick={loadResponsDokumenData}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Respon Dokumen Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredList.map((responsDokumen) => (
            <ResponsDokumenCard
              key={responsDokumen.id}
              responsDokumen={responsDokumen}
              onUploadQuotation={handleUploadQuotation}
              onUploadUlang={handleUploadUlang}
              onLihatDokumen={handleLihatDokumen}
            />
          ))}
        </div>

        {filteredList.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada data</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada dokumen yang sesuai dengan filter.' 
                : 'Belum ada respons dokumen.'}
            </p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ResponsDokumen;
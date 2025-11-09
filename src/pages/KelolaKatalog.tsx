import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Package,
  Search,
  Filter,
  RefreshCw,
  Plus,
  FileSpreadsheet,
  Download
} from 'lucide-react';
import { KelolaKatalogTable } from '@/components/kelola-katalog';
import { KatalogData, FilterKatalog } from '@/types/kelola-katalog';

const KelolaKatalog: React.FC = () => {
  const [katalogList, setKatalogList] = useState<KatalogData[]>([]);
  const [filteredList, setFilteredList] = useState<KatalogData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Filter states
  const [filters, setFilters] = useState<FilterKatalog>({
    search: '',
    tipeKatalog: 'all',
    grupAtribut: '',
    status: 'all'
  });

  // Mock data - replace with actual API calls
  const mockKatalogData: KatalogData[] = [
    {
      id: 1,
      nama: 'Laptop Dell Latitude 5520',
      tipeKatalog: 'barang',
      grupAtribut: 'Elektronik & IT',
      harga: 'Rp 15.500.000',
      satuan: 'Unit',
      nomorKontrak: 'KTR/2024/IT/001',
      status: 'aktif',
      createdDate: '2024-01-15',
      updatedDate: '2024-11-01',
      deskripsi: 'Laptop untuk keperluan kantor dengan spesifikasi tinggi',
      spesifikasi: 'Intel Core i5, 8GB RAM, 256GB SSD'
    },
    {
      id: 2,
      nama: 'Jasa Cleaning Service',
      tipeKatalog: 'jasa',
      grupAtribut: 'Kebersihan & Maintenance',
      harga: 'Rp 2.500.000',
      satuan: 'Bulan',
      nomorKontrak: 'KTR/2024/CS/002',
      status: 'aktif',
      createdDate: '2024-02-10',
      updatedDate: '2024-10-15',
      deskripsi: 'Layanan kebersihan harian untuk gedung perkantoran'
    },
    {
      id: 3,
      nama: 'Konstruksi Gedung Kantor',
      tipeKatalog: 'konstruksi',
      grupAtribut: 'Bangunan & Infrastruktur',
      harga: 'Rp 2.500.000.000',
      satuan: 'Paket',
      nomorKontrak: 'KTR/2024/KST/003',
      status: 'pending',
      createdDate: '2024-03-20',
      updatedDate: '2024-11-05',
      deskripsi: 'Pembangunan gedung kantor 3 lantai'
    },
    {
      id: 4,
      nama: 'Printer Canon iX6770',
      tipeKatalog: 'barang',
      grupAtribut: 'Elektronik & IT',
      harga: 'Rp 3.200.000',
      satuan: 'Unit',
      nomorKontrak: 'KTR/2024/IT/004',
      status: 'aktif',
      createdDate: '2024-04-05',
      updatedDate: '2024-10-20',
      deskripsi: 'Printer A3+ untuk keperluan percetakan dokumen',
      spesifikasi: 'A3+, Wireless, Duplex'
    },
    {
      id: 5,
      nama: 'Jasa Konsultan IT',
      tipeKatalog: 'jasa',
      grupAtribut: 'Konsultasi & Advisory',
      harga: 'Rp 25.000.000',
      satuan: 'Bulan',
      nomorKontrak: 'KTR/2024/KSL/005',
      status: 'non-aktif',
      createdDate: '2024-01-30',
      updatedDate: '2024-09-15',
      deskripsi: 'Konsultasi sistem informasi dan digitalisasi'
    },
    {
      id: 6,
      nama: 'Meja Kerja Executive',
      tipeKatalog: 'barang',
      grupAtribut: 'Furniture & Perabotan',
      harga: 'Rp 4.500.000',
      satuan: 'Unit',
      nomorKontrak: 'KTR/2024/FUR/006',
      status: 'aktif',
      createdDate: '2024-05-12',
      updatedDate: '2024-11-02',
      deskripsi: 'Meja kerja kayu jati untuk executive'
    },
    {
      id: 7,
      nama: 'Renovasi Ruang Meeting',
      tipeKatalog: 'konstruksi',
      grupAtribut: 'Renovasi & Maintenance',
      harga: 'Rp 75.000.000',
      satuan: 'Paket',
      nomorKontrak: 'KTR/2024/RNV/007',
      status: 'expired',
      createdDate: '2023-11-20',
      updatedDate: '2024-08-30',
      deskripsi: 'Renovasi ruang meeting lantai 2'
    },
    {
      id: 8,
      nama: 'AC Split 1.5 PK',
      tipeKatalog: 'barang',
      grupAtribut: 'Elektronik & Pendingin',
      harga: 'Rp 6.800.000',
      satuan: 'Unit',
      nomorKontrak: 'KTR/2024/AC/008',
      status: 'aktif',
      createdDate: '2024-06-08',
      updatedDate: '2024-11-03',
      deskripsi: 'AC untuk ruangan berukuran 20-30m²'
    }
  ];

  useEffect(() => {
    loadKatalogData();
  }, []);

  useEffect(() => {
    filterKatalog();
  }, [filters, katalogList]);

  const loadKatalogData = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setKatalogList(mockKatalogData);
    } catch (error) {
      console.error('Error loading katalog data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterKatalog = () => {
    let filtered = katalogList;

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(item => 
        item.nama.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.nomorKontrak.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.grupAtribut.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Type filter
    if (filters.tipeKatalog !== 'all') {
      filtered = filtered.filter(item => item.tipeKatalog === filters.tipeKatalog);
    }

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter(item => item.status === filters.status);
    }

    // Group filter
    if (filters.grupAtribut) {
      filtered = filtered.filter(item => 
        item.grupAtribut.toLowerCase().includes(filters.grupAtribut.toLowerCase())
      );
    }

    setFilteredList(filtered);
  };

  const handleAdd = () => {
    console.log('Add new katalog');
    // Navigate to add form or open modal
  };

  const handleEdit = (id: number) => {
    console.log('Edit katalog:', id);
    // Navigate to edit form or open modal
  };

  const handleDelete = (id: number) => {
    console.log('Delete katalog:', id);
    // Show confirmation dialog and delete
    setKatalogList(prev => prev.filter(item => item.id !== id));
  };

  const handleExportExcel = () => {
    console.log('Export to Excel');
    // Implement export functionality
  };

  const handleImportTemplate = () => {
    console.log('Download import template');
    // Download Excel template
  };

  // Get unique group attributes for filter
  const grupAtributOptions = Array.from(
    new Set(katalogList.map(item => item.grupAtribut))
  ).sort();

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Package className="h-8 w-8" />
            Kelola Katalog
          </h2>
          <p className="text-gray-600 mt-2">
            Kelola katalog produk dan jasa perusahaan
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
          <h3 className="font-medium text-gray-900 mb-4">🔍 Filter & Pencarian</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Cari Katalog
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Nama, kontrak, atau grup..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Tipe Katalog</label>
              <Select 
                value={filters.tipeKatalog} 
                onValueChange={(value) => setFilters(prev => ({ ...prev, tipeKatalog: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih Tipe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Tipe</SelectItem>
                  <SelectItem value="barang">📦 Barang</SelectItem>
                  <SelectItem value="jasa">🛠️ Jasa</SelectItem>
                  <SelectItem value="konstruksi">🏗️ Konstruksi</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Group Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Grup Atribut</label>
              <Input
                placeholder="Filter grup atribut..."
                value={filters.grupAtribut}
                onChange={(e) => setFilters(prev => ({ ...prev, grupAtribut: e.target.value }))}
              />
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
                  <SelectItem value="aktif">🟢 Aktif</SelectItem>
                  <SelectItem value="non-aktif">🔴 Non-Aktif</SelectItem>
                  <SelectItem value="pending">🟡 Pending</SelectItem>
                  <SelectItem value="expired">⚫ Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-4">
            <Button onClick={filterKatalog} className="bg-blue-600 hover:bg-blue-700">
              <Search className="h-4 w-4 mr-2" />
              🔎 Cari
            </Button>
            <Button variant="outline" onClick={loadKatalogData} disabled={isLoading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline" onClick={handleExportExcel}>
              <Download className="h-4 w-4 mr-2" />
              Export Excel
            </Button>
            <Button variant="outline" onClick={handleImportTemplate}>
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              Template Import
            </Button>
          </div>
        </div>

        {/* Katalog Table */}
        <KelolaKatalogTable
          data={filteredList}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAdd={handleAdd}
          isLoading={isLoading}
        />
      </div>
    </AdminLayout>
  );
};

export default KelolaKatalog;
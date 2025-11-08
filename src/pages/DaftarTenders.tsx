import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { 
  Package,
  Plus,
  Download,
  Filter,
  Search,
  Calendar,
  ArrowDown,
  ArrowUp,
  Eye,
  Edit
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import AdminLayout from '@/components/layout/AdminLayout';

// Mock data for tenders
const categories = [
  { id: 'it', name: 'Teknologi Informasi' },
  { id: 'infrastruktur', name: 'Infrastruktur' },
  { id: 'keamanan', name: 'Keamanan' },
  { id: 'support', name: 'IT Support' },
];

const tenders = [
  {
    id: '1',
    referenceNumber: 'TDR-001/2025',
    title: 'Pengadaan Sistem Cloud Storage',
    description: 'Pengadaan layanan cloud storage untuk kebutuhan perusahaan dengan kapasitas 10TB',
    categoryId: 'it',
    quantity: '10TB',
    unit: 'Storage',
    deadline: '2025-11-15',
    createdAt: '2025-11-01',
    buyerName: 'PT. Bank Sultra',
    buyerLocation: 'Kendari',
    bidsCount: 5,
    status: 'active',
    requiresAudit: true,
    estimatedValue: 'Rp 500.000.000'
  },
  {
    id: '2',
    referenceNumber: 'TDR-002/2025',
    title: 'Maintenance Server Infrastructure',
    description: 'Layanan maintenance dan support untuk server infrastructure selama 1 tahun',
    categoryId: 'support',
    quantity: '12',
    unit: 'Bulan',
    deadline: '2025-11-20',
    createdAt: '2025-11-03',
    buyerName: 'PT. Bank Sultra',
    buyerLocation: 'Kendari',
    bidsCount: 3,
    status: 'active',
    requiresAudit: false,
    estimatedValue: 'Rp 200.000.000'
  },
  {
    id: '3',
    referenceNumber: 'TDR-003/2025',
    title: 'Instalasi CCTV Area Gedung',
    description: 'Pengadaan dan instalasi sistem CCTV untuk monitoring area gedung kantor',
    categoryId: 'keamanan',
    quantity: '50',
    unit: 'Unit',
    deadline: '2025-11-25',
    createdAt: '2025-11-05',
    buyerName: 'PT. Bank Sultra',
    buyerLocation: 'Kendari',
    bidsCount: 8,
    status: 'active',
    requiresAudit: true,
    estimatedValue: 'Rp 1.200.000.000'
  }
];

const DaftarTenders: React.FC = () => {
  const { user } = useAuth();
  const userRole = user?.user_metadata?.role || 'vendor';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('deadline');
  const [sortOrder, setSortOrder] = useState('asc');
  const [filters, setFilters] = useState({
    auditRequired: false,
    activeOnly: true,
  });

  // Filter tenders based on search and filters
  const filteredTenders = tenders.filter(tender => {
    // Search term filter
    if (searchTerm && !tender.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !tender.description.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Category filter
    if (selectedCategory !== 'all' && tender.categoryId !== selectedCategory) {
      return false;
    }
    
    // Audit requirement filter
    if (filters.auditRequired && !tender.requiresAudit) {
      return false;
    }
    
    // Active only filter
    if (filters.activeOnly && tender.status !== 'active') {
      return false;
    }
    
    return true;
  });

  // Sort tenders
  const sortedTenders = [...filteredTenders].sort((a, b) => {
    if (sortBy === 'deadline') {
      const dateA = new Date(a.deadline).getTime();
      const dateB = new Date(b.deadline).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    } else if (sortBy === 'createdAt') {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    } else if (sortBy === 'bids') {
      return sortOrder === 'asc' ? a.bidsCount - b.bidsCount : b.bidsCount - a.bidsCount;
    }
    
    return 0;
  });

  const stats = [
    { 
      title: 'Total Tender', 
      value: tenders.length, 
      description: 'Semua tender aktif'
    },
    { 
      title: 'Tender Saya', 
      value: tenders.filter(t => t.bidsCount > 0).length, 
      description: 'Tender yang diikuti'
    },
    { 
      title: 'Butuh Audit', 
      value: tenders.filter(t => t.requiresAudit).length, 
      description: 'Memerlukan audit'
    },
  ];

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Package className="h-8 w-8" />
                Daftar Tender
              </h2>
              <p className="text-gray-600 mt-2">
                {userRole === 'procurement' || userRole === 'admin_procurement' 
                  ? 'Kelola semua tender pengadaan yang tersedia'
                  : 'Jelajahi tender aktif dari pembeli terverifikasi'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              {(userRole === 'procurement' || userRole === 'admin_procurement') && (
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Buat Tender Baru
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters and Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <Label htmlFor="search" className="mb-2 block">Cari Tender</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Cari berdasarkan judul atau deskripsi"
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="category" className="mb-2 block">Filter Kategori</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Semua Kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Kategori</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="sort" className="mb-2 block">Urutkan</Label>
                <div className="flex space-x-2">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger id="sort" className="flex-1">
                      <SelectValue placeholder="Urutkan berdasarkan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="deadline">Batas Waktu</SelectItem>
                      <SelectItem value="createdAt">Tanggal Dibuat</SelectItem>
                      <SelectItem value="bids">Jumlah Penawaran</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  >
                    {sortOrder === 'asc' ? (
                      <ArrowUp className="h-4 w-4" />
                    ) : (
                      <ArrowDown className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="auditRequired"
                  checked={filters.auditRequired}
                  onCheckedChange={(checked) => 
                    setFilters({...filters, auditRequired: !!checked})
                  }
                />
                <Label htmlFor="auditRequired">Memerlukan Audit Kualitas</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="activeOnly"
                  checked={filters.activeOnly}
                  onCheckedChange={(checked) => 
                    setFilters({...filters, activeOnly: !!checked})
                  }
                />
                <Label htmlFor="activeOnly">Hanya Tender Aktif</Label>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Results */}
        <div className="mb-4 text-sm text-muted-foreground">
          Ditemukan {sortedTenders.length} tender sesuai kriteria Anda
        </div>
        
        {sortedTenders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedTenders.map((tender) => (
              <Card key={tender.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <Badge variant="outline">
                      {categories.find(c => c.id === tender.categoryId)?.name}
                    </Badge>
                    {tender.requiresAudit && (
                      <Badge variant="secondary">
                        Audit Required
                      </Badge>
                    )}
                    <Badge variant="default">
                      {tender.status === 'active' ? 'Aktif' : 'Tutup'}
                    </Badge>
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2">{tender.title}</h3>
                  <p className="text-sm font-medium text-blue-600 mb-2">{tender.referenceNumber}</p>
                  <p className="text-muted-foreground mb-4 text-sm line-clamp-2">{tender.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                    <div>
                      <p className="font-medium">Kuantitas</p>
                      <p>{tender.quantity} {tender.unit}</p>
                    </div>
                    <div>
                      <p className="font-medium">Nilai Estimasi</p>
                      <p className="text-green-600 font-medium">{tender.estimatedValue}</p>
                    </div>
                    <div>
                      <p className="font-medium">Batas Waktu</p>
                      <p className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(tender.deadline).toLocaleDateString('id-ID')}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium">Penawaran</p>
                      <p className="text-blue-600 font-medium">{tender.bidsCount} penawaran</p>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center text-sm mb-3">
                      <div>
                        <p className="font-medium">{tender.buyerName}</p>
                        <p className="text-muted-foreground">{tender.buyerLocation}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Link to={`/pengadaan/tender/${tender.id}`} className="flex-1">
                        <Button className="w-full flex items-center gap-2">
                          <Eye className="h-4 w-4" />
                          Lihat Detail
                        </Button>
                      </Link>
                      {(userRole === 'procurement' || userRole === 'admin_procurement') && (
                        <Button variant="outline" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <div className="mb-4">
                <Search className="h-12 w-12 mx-auto text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">Tidak ada tender ditemukan</h3>
              <p className="text-muted-foreground mb-6">
                Coba sesuaikan pencarian atau kriteria filter Anda
              </p>
              <Button onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setFilters({ auditRequired: false, activeOnly: true });
              }}>
                Reset Filter
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
};

export default DaftarTenders;
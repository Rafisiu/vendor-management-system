import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { 
  Search, 
  Filter, 
  Eye, 
  Check, 
  X, 
  MoreHorizontal,
  FileText,
  Calendar,
  User,
  Package
} from 'lucide-react';
import { ProsesPemesanan } from '@/types/proses-pemesanan';
import DetailPemesananModal from './DetailPemesananModal';
import KonfirmasiDialog from './KonfirmasiDialog';
import { useToast } from '@/hooks/use-toast';

interface ProsesPemesananTableProps {
  data: ProsesPemesanan[];
}

const ProsesPemesananTable: React.FC<ProsesPemesananTableProps> = ({ data: initialData }) => {
  const [data, setData] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedDetail, setSelectedDetail] = useState<ProsesPemesanan | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
  // Konfirmasi Dialog States
  const [konfirmasiDialog, setKonfirmasiDialog] = useState({
    isOpen: false,
    type: 'terima' as 'terima' | 'tolak',
    data: null as ProsesPemesanan | null
  });

  const { toast } = useToast();

  // Filter data based on search and status
  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.nomorPO.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.namaBarang.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.namaVendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: ProsesPemesanan['status']) => {
    const variants = {
      pending: { variant: 'secondary' as const, label: 'Pending', icon: '⏳' },
      disetujui: { variant: 'default' as const, label: 'Disetujui', icon: '✅' },
      ditolak: { variant: 'destructive' as const, label: 'Ditolak', icon: '❌' },
      menunggu_konfirmasi: { variant: 'outline' as const, label: 'Menunggu Konfirmasi', icon: '⏰' }
    };

    const config = variants[status];
    return (
      <Badge variant={config.variant}>
        <span className="mr-1">{config.icon}</span>
        {config.label}
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleDetail = (item: ProsesPemesanan) => {
    setSelectedDetail(item);
    setIsDetailModalOpen(true);
  };

  const handleTerima = (item: ProsesPemesanan) => {
    setKonfirmasiDialog({
      isOpen: true,
      type: 'terima',
      data: item
    });
  };

  const handleTolak = (item: ProsesPemesanan) => {
    setKonfirmasiDialog({
      isOpen: true,
      type: 'tolak',
      data: item
    });
  };

  const handleKonfirmasiTerima = (keterangan?: string) => {
    if (!konfirmasiDialog.data) return;

    // Update data status
    setData(prevData => 
      prevData.map(item => 
        item.id === konfirmasiDialog.data?.id 
          ? { 
              ...item, 
              status: 'disetujui' as const,
              statusPengadaan: 'selesai' as const,
              komentar: keterangan || item.komentar 
            }
          : item
      )
    );

    // Show success toast
    toast({
      title: "✅ Pesanan Berhasil Diterima",
      description: `Pesanan ${konfirmasiDialog.data.nomorPO} telah disetujui dan akan diproses.`,
      duration: 5000,
    });

    // Close dialog
    setKonfirmasiDialog({
      isOpen: false,
      type: 'terima',
      data: null
    });
  };

  const handleKonfirmasiTolak = (alasanPenolakan?: string) => {
    if (!konfirmasiDialog.data) return;

    // Update data status
    setData(prevData => 
      prevData.map(item => 
        item.id === konfirmasiDialog.data?.id 
          ? { 
              ...item, 
              status: 'ditolak' as const,
              statusPengadaan: 'batal' as const,
              komentar: alasanPenolakan || 'Pesanan ditolak tanpa keterangan'
            }
          : item
      )
    );

    // Show error toast
    toast({
      title: "❌ Pesanan Ditolak",
      description: `Pesanan ${konfirmasiDialog.data.nomorPO} telah ditolak. Alasan: ${alasanPenolakan}`,
      variant: "destructive",
      duration: 6000,
    });

    // Close dialog
    setKonfirmasiDialog({
      isOpen: false,
      type: 'tolak',
      data: null
    });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Respon Proses Pemesanan
          </CardTitle>
          <CardDescription>
            Kelola dan respon permintaan pemesanan dari vendor
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari berdasarkan nomor PO, nama barang, atau vendor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Status: {statusFilter === 'all' ? 'Semua' : statusFilter}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setStatusFilter('all')}>
                  Semua Status
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter('pending')}>
                  Pending
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter('disetujui')}>
                  Disetujui
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter('ditolak')}>
                  Ditolak
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter('menunggu_konfirmasi')}>
                  Menunggu Konfirmasi
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg border">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">Total Pesanan</span>
              </div>
              <p className="text-2xl font-bold text-blue-600 mt-1">{data.length}</p>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg border">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-900">Pending</span>
              </div>
              <p className="text-2xl font-bold text-yellow-600 mt-1">
                {data.filter(item => item.status === 'pending').length}
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg border">
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-green-900">Disetujui</span>
              </div>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {data.filter(item => item.status === 'disetujui').length}
              </p>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg border">
              <div className="flex items-center gap-2">
                <X className="h-5 w-5 text-red-600" />
                <span className="text-sm font-medium text-red-900">Ditolak</span>
              </div>
              <p className="text-2xl font-bold text-red-600 mt-1">
                {data.filter(item => item.status === 'ditolak').length}
              </p>
            </div>
          </div>

          {/* Data Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="font-semibold">No</TableHead>
                  <TableHead className="font-semibold">Nomor PO</TableHead>
                  <TableHead className="font-semibold">Nama Barang</TableHead>
                  <TableHead className="font-semibold text-center">Jumlah</TableHead>
                  <TableHead className="font-semibold text-right">Total (Rp.)</TableHead>
                  <TableHead className="font-semibold">Tanggal</TableHead>
                  <TableHead className="font-semibold text-center">Status</TableHead>
                  <TableHead className="font-semibold text-center">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      <Package className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p>Tidak ada data pemesanan ditemukan</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredData.map((item, index) => (
                    <TableRow key={item.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium">{index + 1}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-blue-600">{item.nomorPO}</p>
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {item.namaVendor}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-48">
                          <p className="font-medium truncate" title={item.namaBarang}>
                            {item.namaBarang}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {item.deskripsi}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline">
                          {item.jumlah} unit
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(item.totalHarga)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          {formatDate(item.tanggal)}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        {getStatusBadge(item.status)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDetail(item)}
                            className="h-8 w-8 p-0"
                            title="Lihat Detail"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          
                          {item.status === 'pending' && (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleTerima(item)}
                                className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                                title="Terima Pesanan"
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleTolak(item)}
                                className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                title="Tolak Pesanan"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                          
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleDetail(item)}>
                                <Eye className="h-4 w-4 mr-2" />
                                Lihat Detail
                              </DropdownMenuItem>
                              {item.status === 'pending' && (
                                <>
                                  <DropdownMenuItem onClick={() => handleTerima(item)}>
                                    <Check className="h-4 w-4 mr-2" />
                                    Terima Pesanan
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    onClick={() => handleTolak(item)}
                                    className="text-red-600"
                                  >
                                    <X className="h-4 w-4 mr-2" />
                                    Tolak Pesanan
                                  </DropdownMenuItem>
                                </>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Summary */}
          {filteredData.length > 0 && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center text-sm">
                <span>Menampilkan {filteredData.length} dari {data.length} pesanan</span>
                <span className="font-medium">
                  Total Nilai: {formatCurrency(
                    filteredData.reduce((sum, item) => sum + item.totalHarga, 0)
                  )}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Modal */}
      {selectedDetail && (
        <DetailPemesananModal
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedDetail(null);
          }}
          data={selectedDetail}
        />
      )}

      {/* Konfirmasi Dialog */}
      {konfirmasiDialog.data && (
        <KonfirmasiDialog
          isOpen={konfirmasiDialog.isOpen}
          onClose={() => setKonfirmasiDialog({
            isOpen: false,
            type: 'terima',
            data: null
          })}
          type={konfirmasiDialog.type}
          data={konfirmasiDialog.data}
          onConfirm={konfirmasiDialog.type === 'terima' ? handleKonfirmasiTerima : handleKonfirmasiTolak}
        />
      )}
    </>
  );
};

export default ProsesPemesananTable;
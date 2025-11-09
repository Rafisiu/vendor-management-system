import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  PlusCircle, 
  Search, 
  Edit, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  Package,
  DollarSign
} from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { KatalogData } from '@/types/kelola-katalog';
import { useParams, Link } from "react-router-dom";

interface KelolaKatalogTableProps {
    data: KatalogData[];
    onEdit: (id: number) => void;
    onDelete: (id: number) => void;
    onAdd: () => void;
    isLoading?: boolean;
}

const KelolaKatalogTable: React.FC<KelolaKatalogTableProps> = ({ 
    data, 
    onEdit, 
    onDelete, 
    onAdd,
    isLoading = false
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Filter dan pagination logic
    const filteredData = useMemo(() => {
        return data.filter(item => 
            item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.tipeKatalog.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.grupAtribut.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.nomorKontrak.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.satuan.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [data, searchTerm]);

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    // Reset page when search changes
    React.useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, itemsPerPage]);

    const getTipeKatalogBadge = (tipe: string) => {
        switch (tipe) {
            case 'barang':
                return (
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        📦 Barang
                    </Badge>
                );
            case 'jasa':
                return (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        🛠️ Jasa
                    </Badge>
                );
            case 'konstruksi':
                return (
                    <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                        🏗️ Konstruksi
                    </Badge>
                );
            default:
                return <Badge variant="secondary">{tipe}</Badge>;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'aktif':
                return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">🟢 Aktif</Badge>;
            case 'non-aktif':
                return <Badge variant="destructive">🔴 Non-Aktif</Badge>;
            case 'pending':
                return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">🟡 Pending</Badge>;
            case 'expired':
                return <Badge variant="secondary">⚫ Expired</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const handleView = (id: number) => {
        console.log('View katalog:', id);
        // Navigate to detail view
    };

    if (isLoading) {
        return (
            <Card>
                <CardContent className="p-6">
                    <div className="flex items-center justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        <span className="ml-2">Memuat data katalog...</span>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        Data Katalog
                    </CardTitle>
                    <CardDescription>
                        Kelola katalog produk dan jasa perusahaan
                    </CardDescription>
                </div>
                <Link to="/tambah-katalog">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                        <PlusCircle className="h-4 w-4 mr-2" />
                        Tambah Katalog
                    </Button>
                </Link>
            </CardHeader>
            <CardContent>
                {/* Search and Controls */}
                <div className="mb-6 space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4 justify-between">
                        {/* Search */}
                        <div className="relative flex-1 max-w-sm">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input
                                placeholder="Cari katalog..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>

                        {/* Items per page */}
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Show</span>
                            <Select value={itemsPerPage.toString()} onValueChange={(value) => setItemsPerPage(Number(value))}>
                                <SelectTrigger className="w-20">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="5">5</SelectItem>
                                    <SelectItem value="10">10</SelectItem>
                                    <SelectItem value="15">15</SelectItem>
                                    <SelectItem value="20">20</SelectItem>
                                    <SelectItem value="25">25</SelectItem>
                                </SelectContent>
                            </Select>
                            <span className="text-sm text-muted-foreground">entries</span>
                        </div>
                    </div>

                    <div className="text-sm text-muted-foreground">
                        Showing {filteredData.length > 0 ? startIndex + 1 : 0} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} entries
                    </div>
                </div>

                {/* Table */}
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[50px]">No</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Tipe Katalog</TableHead>
                                <TableHead>Grup Atribut</TableHead>
                                <TableHead className="text-right">Harga</TableHead>
                                <TableHead>Satuan</TableHead>
                                <TableHead>Nomor Kontrak</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedData.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                                        {searchTerm ? 
                                            `Tidak ada data yang ditemukan untuk "${searchTerm}"` :
                                            'Belum ada data katalog. Klik "Tambah Katalog" untuk menambahkan data.'
                                        }
                                    </TableCell>
                                </TableRow>
                            ) : (
                                paginatedData.map((katalog, index) => (
                                    <TableRow key={katalog.id} className="hover:bg-gray-50">
                                        <TableCell className="font-medium">{startIndex + index + 1}</TableCell>
                                        <TableCell>
                                            <div>
                                                <div className="font-medium text-gray-900">{katalog.nama}</div>
                                                {katalog.deskripsi && (
                                                    <div className="text-sm text-gray-500 truncate max-w-[200px]">
                                                        {katalog.deskripsi}
                                                    </div>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {getTipeKatalogBadge(katalog.tipeKatalog)}
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-gray-700">{katalog.grupAtribut}</span>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <DollarSign className="h-3 w-3 text-green-600" />
                                                <span className="font-medium text-green-600">{katalog.harga}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="text-xs">
                                                {katalog.satuan}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <span className="font-mono text-sm text-gray-600">{katalog.nomorKontrak}</span>
                                        </TableCell>
                                        <TableCell>
                                            {getStatusBadge(katalog.status)}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-1">
                                                <Button 
                                                    variant="outline" 
                                                    size="sm"
                                                    onClick={() => handleView(katalog.id)}
                                                    className="h-8 w-8 p-0"
                                                    title="Lihat Detail"
                                                >
                                                    <Eye className="h-3 w-3" />
                                                </Button>
                                                <Button 
                                                    variant="outline" 
                                                    size="sm"
                                                    onClick={() => onEdit(katalog.id)}
                                                    className="h-8 w-8 p-0"
                                                    title="Edit"
                                                >
                                                    <Edit className="h-3 w-3" />
                                                </Button>
                                                <Button 
                                                    variant="outline" 
                                                    size="sm"
                                                    onClick={() => onDelete(katalog.id)}
                                                    className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                                                    title="Hapus"
                                                >
                                                    <Trash2 className="h-3 w-3" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between mt-4">
                        <div className="text-sm text-muted-foreground">
                            Page {currentPage} of {totalPages}
                        </div>
                        
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                            >
                                <ChevronLeft className="h-4 w-4" />
                                Previous
                            </Button>

                            {/* Page numbers */}
                            <div className="flex gap-1">
                                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                    const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                                    if (pageNum > totalPages) return null;
                                    
                                    return (
                                        <Button
                                            key={pageNum}
                                            variant={pageNum === currentPage ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setCurrentPage(pageNum)}
                                            className="w-8 h-8 p-0"
                                        >
                                            {pageNum}
                                        </Button>
                                    );
                                })}
                            </div>

                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                            >
                                Next
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                )}

                {/* Summary Info */}
                <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                        <div>
                            Total: {data.length} katalog
                        </div>
                        <div className="flex gap-4">
                            <span>Aktif: {data.filter(k => k.status === 'aktif').length}</span>
                            <span>Pending: {data.filter(k => k.status === 'pending').length}</span>
                            <span>Non-Aktif: {data.filter(k => k.status === 'non-aktif').length}</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default KelolaKatalogTable;
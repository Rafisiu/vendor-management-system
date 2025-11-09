import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Eye, 
  Check, 
  X, 
  FileText, 
  ChevronLeft, 
  ChevronRight, 
  Mail,
  Edit
} from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Vendor } from '@/types/list-vendor';

interface VendorTableProps {
    data: Vendor[];
    onDetail: (vendor: Vendor) => void;
    onApprove: (vendor: Vendor) => void;
    onReject: (vendor: Vendor) => void;
    onRequestRevision: (vendor: Vendor) => void;
    onSendReminder: (vendor: Vendor) => void;
}

const VendorTable: React.FC<VendorTableProps> = ({ 
    data, 
    onDetail,
    onApprove,
    onReject,
    onRequestRevision,
    onSendReminder
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [jenisUsahaFilter, setJenisUsahaFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Filter data
    const filteredData = useMemo(() => {
        return data.filter(vendor => {
            const matchesSearch = 
                vendor.namaPerusahaan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vendor.npwp.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vendor.pic.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vendor.bidangUsaha.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesStatus = statusFilter === 'all' || vendor.statusApproval === statusFilter;
            const matchesJenisUsaha = jenisUsahaFilter === 'all' || vendor.jenisUsaha === jenisUsahaFilter;
            
            return matchesSearch && matchesStatus && matchesJenisUsaha;
        });
    }, [data, searchTerm, statusFilter, jenisUsahaFilter]);

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    // Reset page when filters change
    React.useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter, jenisUsahaFilter, itemsPerPage]);

    const getStatusVerifikasiBadge = (status: Vendor['statusVerifikasi']) => {
        const variants = {
            lengkap: { variant: 'default' as const, label: '🟢 Lengkap', color: 'bg-green-100 text-green-800' },
            kurang_dokumen: { variant: 'secondary' as const, label: '🟠 Kurang Dokumen', color: 'bg-yellow-100 text-yellow-800' },
            belum_upload: { variant: 'destructive' as const, label: '🔴 Belum Upload', color: 'bg-red-100 text-red-800' }
        };
        const config = variants[status];
        return (
            <Badge className={config.color}>
                {config.label}
            </Badge>
        );
    };

    const getStatusApprovalBadge = (status: Vendor['statusApproval']) => {
        const variants = {
            disetujui: { variant: 'default' as const, label: '✅ Disetujui', color: 'bg-blue-100 text-blue-800' },
            ditolak: { variant: 'destructive' as const, label: '❌ Ditolak', color: 'bg-red-100 text-red-800' },
            menunggu_review: { variant: 'secondary' as const, label: '⏳ Menunggu Review', color: 'bg-gray-100 text-gray-800' },
            menunggu_upload: { variant: 'outline' as const, label: '⏳ Menunggu Upload', color: 'bg-orange-100 text-orange-800' }
        };
        const config = variants[status];
        return (
            <Badge className={config.color}>
                {config.label}
            </Badge>
        );
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getActionButtons = (vendor: Vendor) => {
        const buttons = [
            <Button
                key="detail"
                variant="outline"
                size="sm"
                onClick={() => onDetail(vendor)}
                title="Lihat Detail"
            >
                <Eye className="h-3 w-3" />
            </Button>
        ];

        switch (vendor.statusApproval) {
            case 'menunggu_review':
                if (vendor.statusVerifikasi === 'lengkap') {
                    buttons.push(
                        <Button
                            key="approve"
                            variant="outline"
                            size="sm"
                            onClick={() => onApprove(vendor)}
                            className="text-green-600 hover:text-green-700"
                            title="Setujui Vendor"
                        >
                            <Check className="h-3 w-3" />
                        </Button>
                    );
                }
                buttons.push(
                    <Button
                        key="reject"
                        variant="outline"
                        size="sm"
                        onClick={() => onReject(vendor)}
                        className="text-red-600 hover:text-red-700"
                        title="Tolak Vendor"
                    >
                        <X className="h-3 w-3" />
                    </Button>
                );
                break;

            case 'ditolak':
                if (vendor.statusVerifikasi === 'kurang_dokumen') {
                    buttons.push(
                        <Button
                            key="revision"
                            variant="outline"
                            size="sm"
                            onClick={() => onRequestRevision(vendor)}
                            className="text-blue-600 hover:text-blue-700"
                            title="Minta Revisi Dokumen"
                        >
                            <Edit className="h-3 w-3" />
                        </Button>
                    );
                }
                break;

            case 'menunggu_upload':
                buttons.push(
                    <Button
                        key="reminder"
                        variant="outline"
                        size="sm"
                        onClick={() => onSendReminder(vendor)}
                        className="text-orange-600 hover:text-orange-700"
                        title="Kirim Pengingat"
                    >
                        <Mail className="h-3 w-3" />
                    </Button>
                );
                break;

            case 'disetujui':
                buttons.push(
                    <Button
                        key="documents"
                        variant="outline"
                        size="sm"
                        onClick={() => onDetail(vendor)}
                        className="text-blue-600 hover:text-blue-700"
                        title="Lihat Dokumen"
                    >
                        <FileText className="h-3 w-3" />
                    </Button>
                );
                break;
        }

        return buttons;
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Daftar Vendor Terdaftar</CardTitle>
                <CardDescription>
                    Kelola vendor yang terdaftar dalam sistem procurement
                </CardDescription>
            </CardHeader>
            <CardContent>
                {/* Search and Filters */}
                <div className="mb-6 space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input
                                placeholder="Cari nama vendor, NPWP, atau PIC..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex gap-2">
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder="Status Approval" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Semua Status</SelectItem>
                                    <SelectItem value="menunggu_upload">Menunggu Upload</SelectItem>
                                    <SelectItem value="menunggu_review">Menunggu Review</SelectItem>
                                    <SelectItem value="disetujui">Disetujui</SelectItem>
                                    <SelectItem value="ditolak">Ditolak</SelectItem>
                                </SelectContent>
                            </Select>

                            <Select value={jenisUsahaFilter} onValueChange={setJenisUsahaFilter}>
                                <SelectTrigger className="w-40">
                                    <SelectValue placeholder="Jenis Usaha" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Semua Jenis</SelectItem>
                                    <SelectItem value="mikro">Mikro</SelectItem>
                                    <SelectItem value="kecil">Kecil</SelectItem>
                                    <SelectItem value="menengah">Menengah</SelectItem>
                                    <SelectItem value="besar">Besar</SelectItem>
                                </SelectContent>
                            </Select>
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
                                </SelectContent>
                            </Select>
                            <span className="text-sm text-muted-foreground">entries</span>
                        </div>
                    </div>

                    <div className="text-sm text-muted-foreground">
                        Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} entries
                    </div>
                </div>

                {/* Table */}
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-gray-50">
                                <TableHead className="w-[50px]">No</TableHead>
                                <TableHead className="min-w-[200px]">Nama Perusahaan</TableHead>
                                <TableHead>NPWP</TableHead>
                                <TableHead>Jenis Usaha</TableHead>
                                <TableHead>Bidang Usaha</TableHead>
                                <TableHead className="text-center">Status Verifikasi</TableHead>
                                <TableHead>Tanggal Daftar</TableHead>
                                <TableHead>PIC</TableHead>
                                <TableHead className="text-center">Status Approval</TableHead>
                                <TableHead className="text-center">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedData.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={10} className="text-center py-8 text-muted-foreground">
                                        {searchTerm || statusFilter !== 'all' || jenisUsahaFilter !== 'all' ? 
                                            'Tidak ada vendor yang sesuai dengan filter yang dipilih' :
                                            'Belum ada vendor terdaftar dalam sistem'
                                        }
                                    </TableCell>
                                </TableRow>
                            ) : (
                                paginatedData.map((vendor, index) => (
                                    <TableRow key={vendor.id} className="hover:bg-gray-50">
                                        <TableCell className="font-medium">{startIndex + index + 1}</TableCell>
                                        <TableCell>
                                            <div>
                                                <p className="font-medium text-blue-600">{vendor.namaPerusahaan}</p>
                                                <p className="text-xs text-gray-500">{vendor.email}</p>
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-mono text-sm">{vendor.npwp}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="capitalize">
                                                {vendor.jenisUsaha}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="max-w-32">
                                            <div className="truncate" title={vendor.bidangUsaha}>
                                                {vendor.bidangUsaha}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            {getStatusVerifikasiBadge(vendor.statusVerifikasi)}
                                        </TableCell>
                                        <TableCell className="text-sm">
                                            {formatDate(vendor.tanggalPendaftaran)}
                                        </TableCell>
                                        <TableCell>
                                            <div>
                                                <p className="font-medium">{vendor.pic}</p>
                                                <p className="text-xs text-gray-500">{vendor.telepon}</p>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            {getStatusApprovalBadge(vendor.statusApproval)}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex justify-center gap-1">
                                                {getActionButtons(vendor)}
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
            </CardContent>
        </Card>
    );
};

export default VendorTable;
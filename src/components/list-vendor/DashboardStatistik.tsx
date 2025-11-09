import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, FileCheck, FileX, Upload, Clock, CheckCircle, XCircle } from 'lucide-react';
import { VendorStats } from '@/types/list-vendor';

interface VendorStatsCardProps {
    stats: VendorStats;
}

const VendorStatsCard: React.FC<VendorStatsCardProps> = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {/* Total Vendor */}
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-600 text-sm font-medium">Total Vendor Terdaftar</p>
                            <p className="text-3xl font-bold text-blue-900">{stats.totalVendor}</p>
                        </div>
                        <Users className="h-8 w-8 text-blue-600" />
                    </div>
                </CardContent>
            </Card>

            {/* Status Verifikasi */}
            <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-green-200">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                        <div>
                            <p className="text-green-600 text-sm font-medium">Status Verifikasi</p>
                            <div className="flex items-center gap-2 mt-2">
                                <FileCheck className="h-5 w-5 text-green-600" />
                                <span className="text-lg font-semibold text-green-900">Dokumen</span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-green-700">🟢 Lengkap:</span>
                            <Badge variant="outline" className="bg-green-100 text-green-800">
                                {stats.lengkap}
                            </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-yellow-700">🟠 Kurang:</span>
                            <Badge variant="outline" className="bg-yellow-100 text-yellow-800">
                                {stats.kurangDokumen}
                            </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-red-700">🔴 Belum:</span>
                            <Badge variant="outline" className="bg-red-100 text-red-800">
                                {stats.belumUpload}
                            </Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Status Approval - Disetujui */}
            <Card className="bg-gradient-to-br from-emerald-50 to-teal-100 border-emerald-200">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-emerald-600 text-sm font-medium">Vendor Disetujui</p>
                            <p className="text-3xl font-bold text-emerald-900">{stats.disetujui}</p>
                            <p className="text-xs text-emerald-600 mt-1">
                                Siap ikut pengadaan
                            </p>
                        </div>
                        <CheckCircle className="h-8 w-8 text-emerald-600" />
                    </div>
                </CardContent>
            </Card>

            {/* Status Approval - Pending */}
            <Card className="bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                        <div>
                            <p className="text-orange-600 text-sm font-medium">Menunggu Proses</p>
                            <div className="flex items-center gap-2 mt-2">
                                <Clock className="h-5 w-5 text-orange-600" />
                                <span className="text-lg font-semibold text-orange-900">Review</span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-orange-700">⏳ Review:</span>
                            <Badge variant="outline" className="bg-gray-100 text-gray-800">
                                {stats.menungguReview}
                            </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-red-700">❌ Ditolak:</span>
                            <Badge variant="outline" className="bg-red-100 text-red-800">
                                {stats.ditolak}
                            </Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default VendorStatsCard;
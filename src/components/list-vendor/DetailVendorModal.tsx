import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Check, X, Edit, Building2, User, Mail, Phone, MapPin, Calendar, Users, DollarSign } from 'lucide-react';
import { Vendor } from '@/types/list-vendor';

interface VendorDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  vendor: Vendor;
  onApprove?: () => void;
  onReject?: () => void;
  onRequestRevision?: () => void;
}

const VendorDetailModal: React.FC<VendorDetailModalProps> = ({
  isOpen,
  onClose,
  vendor,
  onApprove,
  onReject,
  onRequestRevision
}) => {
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
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusVerifikasiBadge = (status: Vendor['statusVerifikasi']) => {
    const variants = {
      lengkap: { label: '🟢 Lengkap', color: 'bg-green-100 text-green-800' },
      kurang_dokumen: { label: '🟠 Kurang Dokumen', color: 'bg-yellow-100 text-yellow-800' },
      belum_upload: { label: '🔴 Belum Upload', color: 'bg-red-100 text-red-800' }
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
      disetujui: { label: '✅ Disetujui', color: 'bg-blue-100 text-blue-800' },
      ditolak: { label: '❌ Ditolak', color: 'bg-red-100 text-red-800' },
      menunggu_review: { label: '⏳ Menunggu Review', color: 'bg-gray-100 text-gray-800' },
      menunggu_upload: { label: '⏳ Menunggu Upload', color: 'bg-orange-100 text-orange-800' }
    };
    const config = variants[status];
    return (
      <Badge className={config.color}>
        {config.label}
      </Badge>
    );
  };

  const getActionButtons = () => {
    const buttons = [];

    if (vendor.statusApproval === 'menunggu_review' && vendor.statusVerifikasi === 'lengkap' && onApprove) {
      buttons.push(
        <Button
          key="approve"
          onClick={onApprove}
          className="bg-green-600 hover:bg-green-700"
        >
          <Check className="h-4 w-4 mr-2" />
          Setujui Vendor
        </Button>
      );
    }

    if (onRequestRevision && (vendor.statusApproval === 'ditolak' || vendor.statusVerifikasi === 'kurang_dokumen')) {
      buttons.push(
        <Button
          key="revision"
          variant="outline"
          onClick={onRequestRevision}
          className="text-blue-600 hover:text-blue-700"
        >
          <Edit className="h-4 w-4 mr-2" />
          Minta Revisi Dokumen
        </Button>
      );
    }

    if (onReject && vendor.statusApproval === 'menunggu_review') {
      buttons.push(
        <Button
          key="reject"
          variant="outline"
          onClick={onReject}
          className="text-red-600 hover:text-red-700"
        >
          <X className="h-4 w-4 mr-2" />
          Tolak Pendaftaran
        </Button>
      );
    }

    return buttons;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Detail Profil Vendor
          </DialogTitle>
          <DialogDescription>
            Informasi lengkap vendor yang terdaftar dalam sistem
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{vendor.namaPerusahaan}</CardTitle>
                  <CardDescription className="text-base mt-1">
                    NPWP: {vendor.npwp}
                  </CardDescription>
                </div>
                <div className="text-right space-y-2">
                  {getStatusVerifikasiBadge(vendor.statusVerifikasi)}
                  {getStatusApprovalBadge(vendor.statusApproval)}
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Informasi Perusahaan */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Informasi Perusahaan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Jenis Usaha</label>
                  <p className="font-medium capitalize">{vendor.jenisUsaha}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Bidang Usaha</label>
                  <p className="font-medium">{vendor.bidangUsaha}</p>
                </div>
                {vendor.tanggalBerdiri && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Tanggal Berdiri</label>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <p className="font-medium">{formatDate(vendor.tanggalBerdiri)}</p>
                    </div>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-gray-500">Tanggal Pendaftaran</label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <p className="font-medium">{formatDate(vendor.tanggalPendaftaran)}</p>
                  </div>
                </div>
                {vendor.modalDisetor && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Modal Disetor</label>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-gray-400" />
                      <p className="font-medium">{formatCurrency(vendor.modalDisetor)}</p>
                    </div>
                  </div>
                )}
                {vendor.jumlahKaryawan && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Jumlah Karyawan</label>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-gray-400" />
                      <p className="font-medium">{vendor.jumlahKaryawan} orang</p>
                    </div>
                  </div>
                )}
              </div>

              {vendor.deskripsiPerusahaan && (
                <>
                  <Separator />
                  <div>
                    <label className="text-sm font-medium text-gray-500">Deskripsi Perusahaan</label>
                    <p className="mt-1 text-gray-700">{vendor.deskripsiPerusahaan}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Kontak & Alamat */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="h-5 w-5" />
                Informasi Kontak
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Person in Charge (PIC)</label>
                  <p className="font-medium">{vendor.pic}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <p className="font-medium">{vendor.email}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Telepon</label>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <p className="font-medium">{vendor.telepon}</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <label className="text-sm font-medium text-gray-500">Alamat</label>
                <div className="flex items-start gap-2 mt-1">
                  <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                  <p className="text-gray-700">{vendor.alamat}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          {getActionButtons().length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tindakan</CardTitle>
                <CardDescription>
                  Pilih tindakan yang akan dilakukan untuk vendor ini
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {getActionButtons()}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Close Button */}
          <div className="flex justify-end pt-4">
            <Button variant="outline" onClick={onClose}>
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VendorDetailModal;
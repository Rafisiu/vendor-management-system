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
import { Separator } from '@/components/ui/separator';
import { 
  FileText, 
  Package, 
  Calendar, 
  User, 
  DollarSign, 
  Hash,
  MessageSquare,
  Printer,
  X
} from 'lucide-react';
import { ProsesPemesanan } from '@/types/proses-pemesanan';

interface DetailPemesananModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ProsesPemesanan;
}

const DetailPemesananModal: React.FC<DetailPemesananModalProps> = ({
  isOpen,
  onClose,
  data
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
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status: ProsesPemesanan['status']) => {
    const variants = {
      pending: { variant: 'secondary' as const, label: 'Pending', icon: '⏳' },
      disetujui: { variant: 'default' as const, label: 'Disetujui', icon: '✅' },
      ditolak: { variant: 'destructive' as const, label: 'Ditolak', icon: '❌' },
      menunggu_konfirmasi: { variant: 'outline' as const, label: 'Menunggu Konfirmasi', icon: '⏰' }
    };

    const config = variants[status];
    return (
      <Badge variant={config.variant} className="text-sm">
        <span className="mr-2">{config.icon}</span>
        {config.label}
      </Badge>
    );
  };

  const getStatusPengadaanBadge = (status: ProsesPemesanan['statusPengadaan']) => {
    const variants = {
      draft: { variant: 'secondary' as const, label: 'Draft', color: 'bg-gray-100 text-gray-800' },
      proses: { variant: 'outline' as const, label: 'Sedang Proses', color: 'bg-blue-100 text-blue-800' },
      selesai: { variant: 'default' as const, label: 'Selesai', color: 'bg-green-100 text-green-800' },
      batal: { variant: 'destructive' as const, label: 'Dibatalkan', color: 'bg-red-100 text-red-800' }
    };

    const config = variants[status];
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const handlePrint = () => {
    // Create print content
    const printContent = `
      <html>
        <head>
          <title>Detail Pemesanan - ${data.nomorPO}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 20px; }
            .section { margin-bottom: 20px; }
            .label { font-weight: bold; color: #333; }
            .value { margin-left: 10px; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
            .total { font-size: 18px; font-weight: bold; background: #f5f5f5; padding: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>DETAIL PEMESANAN</h1>
            <p>Nomor PO: ${data.nomorPO}</p>
          </div>
          
          <div class="grid">
            <div>
              <div class="section">
                <span class="label">Nama Barang:</span>
                <span class="value">${data.namaBarang}</span>
              </div>
              <div class="section">
                <span class="label">Deskripsi:</span>
                <p class="value">${data.deskripsi}</p>
              </div>
              <div class="section">
                <span class="label">Jumlah Dipesan:</span>
                <span class="value">${data.jumlah} unit</span>
              </div>
              <div class="section">
                <span class="label">Harga Satuan:</span>
                <span class="value">${formatCurrency(data.hargaSatuan)}</span>
              </div>
            </div>
            
            <div>
              <div class="section">
                <span class="label">Tanggal Pengajuan:</span>
                <span class="value">${formatDate(data.tanggalPengajuan)}</span>
              </div>
              <div class="section">
                <span class="label">Nama Vendor:</span>
                <span class="value">${data.namaVendor}</span>
              </div>
              <div class="section">
                <span class="label">Status:</span>
                <span class="value">${data.status}</span>
              </div>
              <div class="section">
                <span class="label">Status Pengadaan:</span>
                <span class="value">${data.statusPengadaan}</span>
              </div>
            </div>
          </div>
          
          <div class="total">
            <span class="label">Total Harga: ${formatCurrency(data.totalHarga)}</span>
          </div>
          
          ${data.catatan ? `
            <div class="section">
              <span class="label">Catatan:</span>
              <p class="value">${data.catatan}</p>
            </div>
          ` : ''}
          
          ${data.komentar ? `
            <div class="section">
              <span class="label">Komentar:</span>
              <p class="value">${data.komentar}</p>
            </div>
          ` : ''}
          
          <div style="margin-top: 40px; text-align: center; font-size: 12px; color: #666;">
            Dicetak pada: ${new Date().toLocaleString('id-ID')}
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <FileText className="h-6 w-6 text-blue-600" />
            Detail Pemesanan
          </DialogTitle>
          <DialogDescription>
            Informasi lengkap pemesanan {data.nomorPO}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="bg-blue-50 p-4 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-blue-900">{data.nomorPO}</h3>
                <p className="text-blue-700">{data.namaBarang}</p>
              </div>
              <div className="text-right">
                {getStatusBadge(data.status)}
              </div>
            </div>
          </div>

          {/* Main Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Hash className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">No PO</p>
                  <p className="text-gray-600">{data.nomorPO}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Package className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Nama Barang</p>
                  <p className="text-gray-600">{data.namaBarang}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Deskripsi</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{data.deskripsi}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Package className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Jumlah Dipesan</p>
                  <p className="text-gray-600">
                    <Badge variant="outline" className="text-base px-3 py-1">
                      {data.jumlah} unit
                    </Badge>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <DollarSign className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Harga Satuan</p>
                  <p className="text-gray-600 font-semibold">{formatCurrency(data.hargaSatuan)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <DollarSign className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Total Harga</p>
                  <p className="text-lg font-bold text-green-600">{formatCurrency(data.totalHarga)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Tanggal Pengajuan</p>
                  <p className="text-gray-600">{formatDate(data.tanggalPengajuan)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <User className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Nama Vendor</p>
                  <p className="text-gray-600">{data.namaVendor}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Status Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 mb-2">Status Pengadaan</p>
                {getStatusPengadaanBadge(data.statusPengadaan)}
              </div>
            </div>
          </div>

          {/* Notes Section */}
          {(data.catatan || data.komentar) && (
            <>
              <Separator />
              <div className="space-y-4">
                {data.catatan && (
                  <div className="flex items-start gap-3">
                    <MessageSquare className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Catatan/Komentar</p>
                      <div className="bg-gray-50 p-3 rounded-md mt-2">
                        <p className="text-gray-700 text-sm">{data.catatan}</p>
                      </div>
                    </div>
                  </div>
                )}

                {data.komentar && data.komentar !== data.catatan && (
                  <div className="flex items-start gap-3">
                    <MessageSquare className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Komentar Tambahan</p>
                      <div className="bg-blue-50 p-3 rounded-md mt-2 border border-blue-200">
                        <p className="text-blue-800 text-sm">{data.komentar}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Action Buttons */}
          <Separator />
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={onClose} className="flex items-center gap-2">
              <X className="h-4 w-4" />
              Tutup
            </Button>
            
            <Button onClick={handlePrint} className="flex items-center gap-2">
              <Printer className="h-4 w-4" />
              Cetak Detail
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DetailPemesananModal;
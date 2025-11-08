import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  DollarSign,
  TrendingDown,
  Trophy,
  Building2,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  FileText
} from 'lucide-react';
import { EvaluasiHargaPengadaan } from '@/types/evaluasi-harga';

interface HasilEvaluasiModalProps {
  isOpen: boolean;
  onClose: () => void;
  pengadaan: EvaluasiHargaPengadaan | null;
}

const HasilEvaluasiModal: React.FC<HasilEvaluasiModalProps> = ({
  isOpen,
  onClose,
  pengadaan,
}) => {
  if (!pengadaan) return null;

  const getVendorStatusBadge = (status: string) => {
    switch (status) {
      case "lolos":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Lolos
          </Badge>
        );
      case "tidak-lolos":
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Tidak Lolos
          </Badge>
        );
      case "klarifikasi":
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
            <Clock className="h-3 w-3 mr-1" />
            Perlu Klarifikasi
          </Badge>
        );
      default:
        return null;
    }
  };

  const vendorLolos = pengadaan.vendorEvaluasi.filter(
    (v) => v.statusEvaluasi === "lolos"
  );
  const vendorKlarifikasi = pengadaan.vendorEvaluasi.filter(
    (v) => v.statusEvaluasi === "klarifikasi"
  );
  const vendorTidakLolos = pengadaan.vendorEvaluasi.filter(
    (v) => v.statusEvaluasi === "tidak-lolos"
  );

  const handleDownloadLaporan = () => {
    console.log("Download laporan evaluasi");
    // Implement download logic
  };

  const formatCurrency = (amount: string) => {
    return amount;
  };

  const getSelisihColor = (selisih: number) => {
    if (selisih > 0) return "text-red-600";
    if (selisih < 0) return "text-green-600";
    return "text-gray-600";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Hasil Evaluasi Harga
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">
                Detail Paket Pengadaan:
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              {pengadaan.namaPaket}
            </h3>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                <span>
                  HPS:{" "}
                  <span className="font-semibold text-gray-900">
                    {pengadaan.hps}
                  </span>
                </span>
              </div>
              <div>
                <span>
                  {pengadaan.jadwalPendaftaran.mulai} -{" "}
                  {pengadaan.jadwalPendaftaran.selesai}
                </span>
              </div>
              <div>
                <span>Status: Evaluasi Selesai</span>
              </div>
              <div>
                <span>Vendor: {pengadaan.vendorEvaluasi.length}</span>
              </div>
            </div>
          </div>

          {/* Rekap Evaluasi Keseluruhan */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Rekap Evaluasi:
            </h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {vendorLolos.length}
                </p>
                <p className="text-sm text-green-700">Vendor Lolos</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-600">
                  {vendorKlarifikasi.length}
                </p>
                <p className="text-sm text-orange-700">Vendor Klarifikasi</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">
                  {vendorTidakLolos.length}
                </p>
                <p className="text-sm text-red-700">Vendor Tidak Lolos</p>
              </div>
            </div>
          </div>

          {/* Vendor Lolos */}
          {vendorLolos.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Vendor Lolos ({vendorLolos.length}):
              </h4>
              <div className="space-y-3">
                {vendorLolos.map((vendor, index) => (
                  <div
                    key={vendor.id}
                    className="p-4 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <Building2 className="h-4 w-4 text-gray-500" />
                          <h3 className="font-semibold text-gray-900">
                            {vendor.nama}
                          </h3>
                          {getVendorStatusBadge(vendor.statusEvaluasi)}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600 mb-2">
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4" />
                            <span>
                              Penawaran:{" "}
                              <span className="font-semibold text-gray-900">
                                {vendor.hargaPenawaran}
                              </span>
                            </span>
                          </div>
                          <div>
                            <span>
                              Selisih HPS:{" "}
                              <span
                                className={`font-semibold ${getSelisihColor(
                                  vendor.selisihHPS
                                )}`}
                              >
                                {vendor.selisihHPS > 0 ? "+" : ""}
                                {vendor.selisihHPS}%
                              </span>
                            </span>
                          </div>
                          <div>
                            <span>
                              Dokumen:{" "}
                              <span className="font-semibold text-green-600">
                                Lengkap
                              </span>
                            </span>
                          </div>
                        </div>

                        {vendor.catatanEvaluator && (
                          <div className="p-2 bg-white rounded text-sm text-green-700">
                            <span className="font-medium">Catatan:</span>{" "}
                            {vendor.catatanEvaluator}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Vendor Klarifikasi */}
          {vendorKlarifikasi.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4 text-orange-600" />
                Vendor Perlu Klarifikasi ({vendorKlarifikasi.length}):
              </h4>
              <div className="space-y-3">
                {vendorKlarifikasi.map((vendor) => (
                  <div
                    key={vendor.id}
                    className="p-4 bg-orange-50 border border-orange-200 rounded-lg"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Building2 className="h-4 w-4 text-gray-500" />
                          <h3 className="font-semibold text-gray-900">
                            {vendor.nama}
                          </h3>
                          {getVendorStatusBadge(vendor.statusEvaluasi)}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600 mb-2">
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4" />
                            <span>
                              Penawaran:{" "}
                              <span className="font-semibold text-gray-900">
                                {vendor.hargaPenawaran}
                              </span>
                            </span>
                          </div>
                          <div>
                            <span>
                              Selisih HPS:{" "}
                              <span
                                className={`font-semibold ${getSelisihColor(
                                  vendor.selisihHPS
                                )}`}
                              >
                                {vendor.selisihHPS > 0 ? "+" : ""}
                                {vendor.selisihHPS}%
                              </span>
                            </span>
                          </div>
                          <div>
                            <span>
                              Status:{" "}
                              <span className="font-semibold text-orange-600">
                                Perlu Klarifikasi
                              </span>
                            </span>
                          </div>
                        </div>

                        {vendor.catatanEvaluator && (
                          <div className="p-2 bg-white rounded text-sm text-orange-700">
                            <span className="font-medium">Catatan:</span>{" "}
                            {vendor.catatanEvaluator}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Vendor Tidak Lolos */}
          {vendorTidakLolos.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <XCircle className="h-4 w-4 text-red-600" />
                Vendor Tidak Lolos ({vendorTidakLolos.length}):
              </h4>
              <div className="space-y-3">
                {vendorTidakLolos.map((vendor) => (
                  <div
                    key={vendor.id}
                    className="p-4 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Building2 className="h-4 w-4 text-gray-500" />
                          <h3 className="font-semibold text-gray-900">
                            {vendor.nama}
                          </h3>
                          {getVendorStatusBadge(vendor.statusEvaluasi)}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600 mb-2">
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4" />
                            <span>
                              Penawaran:{" "}
                              <span className="font-semibold text-gray-900">
                                {vendor.hargaPenawaran}
                              </span>
                            </span>
                          </div>
                          <div>
                            <span>
                              Selisih HPS:{" "}
                              <span
                                className={`font-semibold ${getSelisihColor(
                                  vendor.selisihHPS
                                )}`}
                              >
                                {vendor.selisihHPS > 0 ? "+" : ""}
                                {vendor.selisihHPS}%
                              </span>
                            </span>
                          </div>
                          <div>
                            <span>
                              Alasan:{" "}
                              <span className="font-semibold text-red-600">
                                {vendor.catatanTeknis}
                              </span>
                            </span>
                          </div>
                        </div>

                        {vendor.catatanEvaluator && (
                          <div className="p-2 bg-white rounded text-sm text-red-700">
                            <span className="font-medium">Catatan:</span>{" "}
                            {vendor.catatanEvaluator}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-6 border-t">
            <Button
              onClick={handleDownloadLaporan}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Download Laporan Evaluasi Harga
            </Button>

            <div className="flex gap-2">
              <Button variant="outline" onClick={onClose}>
                Tutup
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HasilEvaluasiModal;
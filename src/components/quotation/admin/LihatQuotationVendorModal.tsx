import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Package, 
  Users, 
  DollarSign,
  Calendar,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  Building2,
  FileText
} from 'lucide-react';
import { QuotationPengadaan, VendorQuotation } from '@/types/quotation';

interface LihatQuotationVendorModalProps {
  isOpen: boolean;
  onClose: () => void;
  pengadaan: QuotationPengadaan | null;
  onUpdateStatus: (vendorId: string, status: 'diterima' | 'ditolak', catatan: string) => Promise<void>;
}

const LihatQuotationVendorModal: React.FC<LihatQuotationVendorModalProps> = ({
  isOpen,
  onClose,
  pengadaan,
  onUpdateStatus
}) => {
  const [reviewingVendor, setReviewingVendor] = useState<string | null>(null);
  const [reviewStatus, setReviewStatus] = useState<'diterima' | 'ditolak' | null>(null);
  const [catatan, setCatatan] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getVendorStatusBadge = (status: string) => {
    switch (status) {
      case 'diterima':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Diterima
          </Badge>
        );
      case 'ditolak':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Ditolak
          </Badge>
        );
      case 'menunggu-review':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <Clock className="h-3 w-3 mr-1" />
            Menunggu Review
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleStartReview = (vendor: VendorQuotation) => {
    setReviewingVendor(vendor.id);
    setReviewStatus(null);
    setCatatan(vendor.catatanAdmin || '');
  };

  const handleCancelReview = () => {
    setReviewingVendor(null);
    setReviewStatus(null);
    setCatatan('');
  };

  const handleSubmitReview = async () => {
    if (!reviewingVendor || !reviewStatus) return;

    setIsSubmitting(true);
    try {
      await onUpdateStatus(reviewingVendor, reviewStatus, catatan);
      handleCancelReview();
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadQuotation = (dokumen: string) => {
    console.log('Download quotation:', dokumen);
    // Implement download logic
  };

  if (!pengadaan) return null;

  const formatCurrency = (amount: string) => {
    // Remove non-digits and format as currency
    const number = parseInt(amount.replace(/\D/g, ''));
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number).replace('IDR', 'Rp');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const diterimaCount = pengadaan.vendorQuotations.filter(v => v.status === 'diterima').length;
  const ditolakCount = pengadaan.vendorQuotations.filter(v => v.status === 'ditolak').length;
  const menungguCount = pengadaan.vendorQuotations.filter(v => v.status === 'menunggu-review').length;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Review Quotation Vendor
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Info Pengadaan */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-700">Paket:</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{pengadaan.namaPaket}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                <span>HPS: {pengadaan.hps}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{pengadaan.jadwalPendaftaran.mulai} - {pengadaan.jadwalPendaftaran.selesai}</span>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
              <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-green-900">{diterimaCount}</p>
              <p className="text-sm text-green-800">Diterima</p>
            </div>
            
            <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
              <XCircle className="h-6 w-6 text-red-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-red-900">{ditolakCount}</p>
              <p className="text-sm text-red-800">Ditolak</p>
            </div>
            
            <div className="text-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <Clock className="h-6 w-6 text-yellow-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-yellow-900">{menungguCount}</p>
              <p className="text-sm text-yellow-800">Menunggu Review</p>
            </div>
          </div>

          {/* Daftar Vendor Quotation */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Daftar Quotation Vendor:
            </h4>
            <div className="space-y-4">
              {pengadaan.vendorQuotations.map((vendor) => (
                <div key={vendor.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Building2 className="h-4 w-4 text-gray-500" />
                        <h3 className="font-semibold text-gray-900">{vendor.nama}</h3>
                        {getVendorStatusBadge(vendor.status)}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4" />
                          <span className="font-medium">Harga Penawaran:</span>
                          <span className="font-semibold text-gray-900">{vendor.hargaPenawaran}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>Submit: {formatDate(vendor.submitDate)}</span>
                        </div>
                      </div>

                      {vendor.catatanAdmin && (
                        <div className="mt-2 p-2 bg-blue-50 rounded text-sm text-blue-700">
                          <span className="font-medium">Catatan Admin:</span> {vendor.catatanAdmin}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 ml-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDownloadQuotation(vendor.dokumenQuotation)}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      
                      {vendor.status === 'menunggu-review' && reviewingVendor !== vendor.id && (
                        <Button
                          size="sm"
                          onClick={() => handleStartReview(vendor)}
                        >
                          Review
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Review Form */}
                  {reviewingVendor === vendor.id && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg border-t">
                      <div className="space-y-4">
                        <div>
                          <Label>Status Review:</Label>
                          <div className="flex gap-2 mt-2">
                            <Button
                              size="sm"
                              variant={reviewStatus === 'diterima' ? 'default' : 'outline'}
                              onClick={() => setReviewStatus('diterima')}
                              className="flex-1"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Terima
                            </Button>
                            <Button
                              size="sm"
                              variant={reviewStatus === 'ditolak' ? 'destructive' : 'outline'}
                              onClick={() => setReviewStatus('ditolak')}
                              className="flex-1"
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Tolak
                            </Button>
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="catatan">Catatan Admin:</Label>
                          <Textarea
                            id="catatan"
                            value={catatan}
                            onChange={(e) => setCatatan(e.target.value)}
                            placeholder={reviewStatus === 'ditolak' 
                              ? 'Berikan alasan penolakan...' 
                              : 'Catatan tambahan (opsional)...'
                            }
                            rows={3}
                          />
                        </div>

                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={handleCancelReview}
                            disabled={isSubmitting}
                          >
                            Batal
                          </Button>
                          <Button
                            size="sm"
                            onClick={handleSubmitReview}
                            disabled={!reviewStatus || isSubmitting}
                          >
                            {isSubmitting ? 'Menyimpan...' : 'Simpan Review'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end pt-4 border-t">
            <Button onClick={onClose}>
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LihatQuotationVendorModal;
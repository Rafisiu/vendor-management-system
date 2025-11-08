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
  BarChart3
} from 'lucide-react';
import { QuotationPengadaan } from '@/types/quotation';

interface EvaluasiHargaModalProps {
  isOpen: boolean;
  onClose: () => void;
  pengadaan: QuotationPengadaan | null;
}

const EvaluasiHargaModal: React.FC<EvaluasiHargaModalProps> = ({
  isOpen,
  onClose,
  pengadaan
}) => {
  if (!pengadaan) return null;

  const approvedVendors = pengadaan.vendorQuotations
    .filter(v => v.status === 'diterima')
    .map(v => ({
      ...v,
      hargaNumber: parseInt(v.hargaPenawaran.replace(/\D/g, ''))
    }))
    .sort((a, b) => a.hargaNumber - b.hargaNumber);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount).replace('IDR', 'Rp');
  };

  const getRankBadge = (index: number) => {
    const colors = [
      'bg-yellow-100 text-yellow-800 border-yellow-300', // 1st
      'bg-gray-100 text-gray-800 border-gray-300',       // 2nd  
      'bg-orange-100 text-orange-800 border-orange-300'  // 3rd
    ];
    
    return (
      <Badge className={`${colors[index] || 'bg-blue-100 text-blue-800 border-blue-300'} border`}>
        {index === 0 && <Trophy className="h-3 w-3 mr-1" />}
        Rank {index + 1}
      </Badge>
    );
  };

  const hpsNumber = parseInt(pengadaan.hps.replace(/\D/g, ''));
  const lowestPrice = approvedVendors[0]?.hargaNumber || 0;
  const savings = hpsNumber - lowestPrice;
  const savingsPercentage = hpsNumber > 0 ? ((savings / hpsNumber) * 100).toFixed(2) : '0';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Evaluasi Harga Quotation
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
                <span>HPS: <span className="font-semibold text-gray-900">{pengadaan.hps}</span></span>
              </div>
            </div>
          </div>

          {/* Summary Evaluasi */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
              <TrendingDown className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-green-800 mb-1">Harga Terendah</p>
              <p className="text-xl font-bold text-green-900">{formatCurrency(lowestPrice)}</p>
            </div>
            
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
              <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-blue-800 mb-1">Penghematan</p>
              <p className="text-xl font-bold text-blue-900">{formatCurrency(savings)}</p>
            </div>
            
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg text-center">
              <BarChart3 className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-purple-800 mb-1">Efisiensi</p>
              <p className="text-xl font-bold text-purple-900">{savingsPercentage}%</p>
            </div>
          </div>

          {/* Ranking Vendor */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Ranking Berdasarkan Harga:
            </h4>
            <div className="space-y-3">
              {approvedVendors.map((vendor, index) => (
                <div 
                  key={vendor.id} 
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    index === 0 
                      ? 'border-yellow-300 bg-yellow-50' 
                      : 'border-gray-200 bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index === 0 
                          ? 'bg-yellow-500 text-white' 
                          : 'bg-gray-300 text-gray-700'
                      }`}>
                        {index + 1}
                      </div>
                      <Building2 className="h-4 w-4 text-gray-500" />
                      <div>
                        <h3 className="font-semibold text-gray-900">{vendor.nama}</h3>
                        <p className="text-sm text-gray-600">
                          Submit: {new Date(vendor.submitDate).toLocaleDateString('id-ID')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        {getRankBadge(index)}
                      </div>
                      <p className="text-lg font-bold text-gray-900">
                        {formatCurrency(vendor.hargaNumber)}
                      </p>
                      <p className="text-sm text-gray-600">
                        {((vendor.hargaNumber / hpsNumber) * 100).toFixed(1)}% dari HPS
                      </p>
                    </div>
                  </div>
                  
                  {vendor.catatanAdmin && (
                    <div className="mt-3 p-2 bg-blue-50 rounded text-sm text-blue-700">
                      <span className="font-medium">Catatan:</span> {vendor.catatanAdmin}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Rekomendasi */}
          {approvedVendors.length > 0 && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">Rekomendasi:</h4>
              <p className="text-sm text-green-800">
                <span className="font-semibold">{approvedVendors[0].nama}</span> memberikan penawaran terbaik dengan harga{' '}
                <span className="font-semibold">{formatCurrency(approvedVendors[0].hargaNumber)}</span>, 
                menghemat <span className="font-semibold">{formatCurrency(savings)}</span> ({savingsPercentage}%) dari HPS.
              </p>
              <p className="text-sm text-green-700 mt-1">
                Selanjutnya dapat dilanjutkan ke tahap Undangan Aanwijzing untuk semua vendor yang lolos.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Tutup
            </Button>
            <Button 
              className="bg-green-600 hover:bg-green-700"
              onClick={() => {
                console.log('Lanjut ke Aanwijzing');
                // Navigate to aanwijzing or trigger next step
                onClose();
              }}
            >
              Lanjut ke Aanwijzing
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EvaluasiHargaModal;
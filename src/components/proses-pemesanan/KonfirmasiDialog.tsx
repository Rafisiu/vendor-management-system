import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Check, X, AlertTriangle } from 'lucide-react';
import { ProsesPemesanan } from '@/types/proses-pemesanan';

interface KonfirmasiDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'terima' | 'tolak';
  data: ProsesPemesanan;
  onConfirm: (keterangan?: string) => void;
}

const KonfirmasiDialog: React.FC<KonfirmasiDialogProps> = ({
  isOpen,
  onClose,
  type,
  data,
  onConfirm
}) => {
  const [keterangan, setKeterangan] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirm = async () => {
    setIsProcessing(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onConfirm(keterangan);
    setIsProcessing(false);
    handleClose();
  };

  const handleClose = () => {
    setKeterangan('');
    setIsProcessing(false);
    onClose();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {type === 'terima' ? (
              <>
                <Check className="h-5 w-5 text-green-600" />
                Konfirmasi Terima Pesanan
              </>
            ) : (
              <>
                <X className="h-5 w-5 text-red-600" />
                Konfirmasi Tolak Pesanan
              </>
            )}
          </DialogTitle>
          <DialogDescription>
            {type === 'terima' 
              ? 'Apakah Anda yakin ingin menerima pesanan ini?'
              : 'Apakah Anda yakin ingin menolak pesanan ini?'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Info Pesanan */}
          <div className={`p-4 rounded-lg border ${
            type === 'terima' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
          }`}>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Nomor PO:</span>
                <Badge variant="outline">{data.nomorPO}</Badge>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium">Nama Barang:</span>
                <span className="text-sm text-right max-w-48 truncate" title={data.namaBarang}>
                  {data.namaBarang}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Jumlah:</span>
                <span className="text-sm">{data.jumlah} unit</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Total:</span>
                <span className="text-sm font-semibold">{formatCurrency(data.totalHarga)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Vendor:</span>
                <span className="text-sm">{data.namaVendor}</span>
              </div>
            </div>
          </div>

          {/* Warning untuk tolak */}
          {type === 'tolak' && (
            <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div className="text-sm text-yellow-800">
                <p className="font-medium">Perhatian!</p>
                <p>Tindakan ini akan menolak pesanan dan tidak dapat dibatalkan. Pastikan Anda memberikan alasan yang jelas.</p>
              </div>
            </div>
          )}

          {/* Input Keterangan */}
          <div>
            <Label htmlFor="keterangan">
              {type === 'terima' ? 'Catatan (Opsional)' : 'Alasan Penolakan *'}
            </Label>
            <Textarea
              id="keterangan"
              placeholder={
                type === 'terima' 
                  ? 'Tambahkan catatan untuk pesanan ini...'
                  : 'Jelaskan alasan penolakan pesanan...'
              }
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              rows={3}
              className="mt-1"
            />
            {type === 'tolak' && (
              <p className="text-xs text-gray-500 mt-1">
                Alasan penolakan akan dikirim ke vendor
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-4">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={isProcessing}
              className="flex-1"
            >
              Batal
            </Button>
            
            <Button
              onClick={handleConfirm}
              disabled={isProcessing || (type === 'tolak' && !keterangan.trim())}
              className={`flex-1 ${
                type === 'terima' 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Memproses...
                </>
              ) : (
                <>
                  {type === 'terima' ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Terima Pesanan
                    </>
                  ) : (
                    <>
                      <X className="h-4 w-4 mr-2" />
                      Tolak Pesanan
                    </>
                  )}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default KonfirmasiDialog;
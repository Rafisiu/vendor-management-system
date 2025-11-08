import React, { useState, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Package, 
  DollarSign, 
  User,
  Calendar,
  MapPin,
  FileText,
  Upload,
  Send,
  Eye,
  RefreshCw,
  X
} from 'lucide-react';
import { PengadaanKontrak, KirimDraftKontrakData } from '@/types/negosiasi-kontrak';

interface NegosiasiKontrakModalProps {
  isOpen: boolean;
  onClose: () => void;
  kontrak: PengadaanKontrak | null;
  onSimpan: (data: KirimDraftKontrakData) => Promise<void>;
}

const NegosiasiKontrakModal: React.FC<NegosiasiKontrakModalProps> = ({
  isOpen,
  onClose,
  kontrak,
  onSimpan
}) => {
  const [formData, setFormData] = useState<KirimDraftKontrakData>({
    tanggalNegosiasi: '',
    tempatMeeting: '',
    catatanNegosiasi: '',
    nilaiKontrakDisepakati: '',
    tanggalKontrakEfektif: '',
    draftKontrak: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (kontrak && kontrak.negosiasi) {
      setFormData({
        tanggalNegosiasi: kontrak.negosiasi.tanggalNegosiasi || '',
        tempatMeeting: kontrak.negosiasi.tempatMeeting || '',
        catatanNegosiasi: kontrak.negosiasi.catatanNegosiasi || '',
        nilaiKontrakDisepakati: kontrak.negosiasi.nilaiKontrakDisepakati || '',
        tanggalKontrakEfektif: kontrak.negosiasi.tanggalKontrakEfektif || '',
        draftKontrak: null
      });
    } else {
      setFormData({
        tanggalNegosiasi: '',
        tempatMeeting: '',
        catatanNegosiasi: '',
        nilaiKontrakDisepakati: '',
        tanggalKontrakEfektif: '',
        draftKontrak: null
      });
    }
  }, [kontrak, isOpen]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatCurrency = (value: string) => {
    // Remove non-numeric characters
    const numericValue = value.replace(/[^\d]/g, '');
    if (numericValue === '') return '';
    
    // Format as currency
    return 'Rp ' + new Intl.NumberFormat('id-ID').format(parseInt(numericValue));
  };

  const handleInputChange = (field: keyof KirimDraftKontrakData, value: string | File | null) => {
    if (field === 'nilaiKontrakDisepakati' && typeof value === 'string') {
      setFormData(prev => ({
        ...prev,
        [field]: formatCurrency(value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      draftKontrak: file
    }));
  };

  const handleSimpan = async () => {
    setIsSubmitting(true);
    try {
      await onSimpan(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKirimUlang = async () => {
    setIsSubmitting(true);
    try {
      console.log('Kirim ulang draft kontrak');
      // API call untuk kirim ulang
      await new Promise(resolve => setTimeout(resolve, 1000));
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBatalkanNegosiasi = async () => {
    setIsSubmitting(true);
    try {
      console.log('Batalkan negosiasi');
      // API call untuk batalkan negosiasi
      await new Promise(resolve => setTimeout(resolve, 1000));
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!kontrak) return null;

  // Render different view based on status
  const renderContent = () => {
    if (kontrak.status === 'menunggu-persetujuan') {
      return (
        <div className="space-y-6">
          {/* Status Draft Dikirim */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Send className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-800 mb-2">📄 Draft Kontrak: Dikirim ke Vendor</h4>
                <div className="text-sm text-blue-700 space-y-1">
                  <p>📅 Tanggal Kirim: {kontrak.negosiasi?.tanggalKirimDraft ? formatDate(kontrak.negosiasi.tanggalKirimDraft) : '-'}</p>
                  <p>💰 Nilai Kontrak: {kontrak.negosiasi?.nilaiKontrakDisepakati}</p>
                  <p>🕓 Status: Menunggu Persetujuan Vendor</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              onClick={() => console.log('Lihat draft')}
              variant="outline"
              className="flex-1"
            >
              <Eye className="h-4 w-4 mr-2" />
              Lihat Draft Kontrak
            </Button>
            <Button 
              onClick={handleKirimUlang}
              disabled={isSubmitting}
              className="flex-1"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isSubmitting ? 'animate-spin' : ''}`} />
              Kirim Ulang
            </Button>
            <Button 
              onClick={handleBatalkanNegosiasi}
              variant="destructive"
              disabled={isSubmitting}
            >
              <X className="h-4 w-4 mr-2" />
              Batalkan Negosiasi
            </Button>
          </div>
        </div>
      );
    }

    // Form negosiasi untuk status dalam-negosiasi atau belum-proses-kontrak
    return (
      <div className="space-y-6">
        {/* Form Negosiasi Kontrak */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 flex items-center gap-2">
            <FileText className="h-4 w-4" />
            🧩 Form Negosiasi Kontrak
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="tanggalNegosiasi">🗓️ Tanggal Negosiasi</Label>
              <Input
                id="tanggalNegosiasi"
                type="date"
                value={formData.tanggalNegosiasi}
                onChange={(e) => handleInputChange('tanggalNegosiasi', e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="tanggalKontrakEfektif">📅 Tanggal Kontrak Efektif</Label>
              <Input
                id="tanggalKontrakEfektif"
                type="date"
                value={formData.tanggalKontrakEfektif}
                onChange={(e) => handleInputChange('tanggalKontrakEfektif', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="tempatMeeting">📍 Tempat / Link Meeting</Label>
            <Input
              id="tempatMeeting"
              value={formData.tempatMeeting}
              onChange={(e) => handleInputChange('tempatMeeting', e.target.value)}
              placeholder="Ruang Rapat 2 Gedung Tower Bank Sultra atau https://meet.bank-sultra.co.id/kontrak"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="nilaiKontrakDisepakati">💰 Nilai Kontrak Disepakati</Label>
            <Input
              id="nilaiKontrakDisepakati"
              value={formData.nilaiKontrakDisepakati}
              onChange={(e) => handleInputChange('nilaiKontrakDisepakati', e.target.value)}
              placeholder="Rp 12.600.000.000"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="catatanNegosiasi">💬 Catatan Negosiasi</Label>
            <Textarea
              id="catatanNegosiasi"
              value={formData.catatanNegosiasi}
              onChange={(e) => handleInputChange('catatanNegosiasi', e.target.value)}
              placeholder="Nilai negosiasi disepakati Rp 12.600.000.000 dengan revisi spesifikasi teknis."
              rows={3}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="draftKontrak">📎 Upload Draft Kontrak (PDF)</Label>
            <Input
              id="draftKontrak"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="mt-1"
            />
            {formData.draftKontrak && (
              <p className="text-sm text-green-600 mt-1">
                File terpilih: {formData.draftKontrak.name}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="flex-1"
            disabled={isSubmitting}
          >
            Batal
          </Button>
          <Button 
            onClick={handleSimpan}
            disabled={isSubmitting || !formData.tanggalNegosiasi || !formData.tempatMeeting}
            className="flex-1"
          >
            <Send className="h-4 w-4 mr-2" />
            {formData.draftKontrak ? 'Kirim Draft Kontrak ke Vendor' : 'Simpan Negosiasi'}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {kontrak.status === 'menunggu-persetujuan' ? 'Status Draft Kontrak' : 'Negosiasi Kontrak'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informasi Paket */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Package className="h-4 w-4" />
              📋 Informasi Paket
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-gray-500" />
                <span className="font-medium">📦 Paket:</span>
                <span className="text-gray-900">{kontrak.namaPaket}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-gray-500" />
                <span className="font-medium">👥 Vendor Pemenang:</span>
                <span className="text-blue-600 font-medium">{kontrak.vendorPemenang.nama}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-500" />
                <span className="font-medium">💰 HPS:</span>
                <span className="text-gray-700">{kontrak.hps}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-500" />
                <span className="font-medium">💰 Penawaran Vendor:</span>
                <span className="text-green-600 font-medium">{kontrak.vendorPemenang.hargaPenawaran}</span>
              </div>
              
              <div className="flex items-center gap-2 md:col-span-2">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="font-medium">📄 Status:</span>
                <span className="text-orange-600">{kontrak.status === 'dalam-negosiasi' ? 'Dalam Negosiasi' : 'Menunggu Persetujuan'}</span>
              </div>
            </div>
          </div>

          {renderContent()}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NegosiasiKontrakModal;
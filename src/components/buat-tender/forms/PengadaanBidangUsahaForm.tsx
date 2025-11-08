import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import BaseForm from './BaseForm';
import { PengadaanBidangUsahaData } from '@/types/buat-tender';

interface PengadaanKatalogFormProps {
  data: Partial<PengadaanBidangUsahaData>;
  onChange: (field: string, value: any) => void;
  onFileChange: (field: string, files: FileList | null) => void;
}

const PengadaanBidangUsahaForm: React.FC<PengadaanKatalogFormProps> = ({ 
  data, 
  onChange, 
  onFileChange 
}) => {
  // Mock data bidang usaha
  const bidangUsahaOptions = [
    { id: 'it-infrastruktur', name: 'IT Infrastruktur' },
    { id: 'konstruksi', name: 'Konstruksi' },
    { id: 'konsultan', name: 'Konsultan' },
    { id: 'security', name: 'Keamanan & Security' },
    { id: 'cleaning-service', name: 'Cleaning Service' },
    { id: 'catering', name: 'Catering & Food Service' },
    { id: 'maintenance', name: 'Maintenance & Repair' },
    { id: 'transportation', name: 'Transportasi' },
  ];

  const sertifikasiOptions = [
    { id: 'iso-9001', name: 'ISO 9001 (Quality Management)' },
    { id: 'iso-27001', name: 'ISO 27001 (Information Security)' },
    { id: 'tkdn', name: 'TKDN (Tingkat Komponen Dalam Negeri)' },
    { id: 'siup', name: 'SIUP (Surat Izin Usaha Perdagangan)' },
    { id: 'nib', name: 'NIB (Nomor Induk Berusaha)' },
    { id: 'sbu', name: 'SBU (Sertifikat Badan Usaha)' },
    { id: 'skt', name: 'SKT (Surat Keterangan Terdaftar)' },
  ];

  const handleBidangUsahaToggle = (bidangUsahaId: string) => {
    const currentBidangUsaha = data.bidangUsahaTarget || [];
    const isSelected = currentBidangUsaha.includes(bidangUsahaId);
    
    if (isSelected) {
      onChange('bidangUsahaTarget', currentBidangUsaha.filter(id => id !== bidangUsahaId));
    } else {
      onChange('bidangUsahaTarget', [...currentBidangUsaha, bidangUsahaId]);
    }
  };

  return (
    <div className="space-y-6">
      <BaseForm data={data} onChange={onChange} onFileChange={onFileChange} />
      
      {/* Form Khusus Pengadaan Bidang Usaha */}
      <Card>
        <CardHeader>
          <CardTitle>Pengaturan Bidang Usaha Tertentu</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Bidang Usaha Target *</Label>
            <p className="text-sm text-gray-500 mb-3">
              Pilih bidang usaha yang sesuai dengan kebutuhan pengadaan
            </p>
            <div className="border rounded-lg p-4 max-h-60 overflow-y-auto">
              {bidangUsahaOptions.map((bidangUsaha) => (
                <div key={bidangUsaha.id} className="flex items-center space-x-3 py-2">
                  <Checkbox
                    id={`bidang-${bidangUsaha.id}`}
                    checked={(data.bidangUsahaTarget || []).includes(bidangUsaha.id)}
                    onCheckedChange={() => handleBidangUsahaToggle(bidangUsaha.id)}
                  />
                  <Label htmlFor={`bidang-${bidangUsaha.id}`} className="flex-1 cursor-pointer">
                    {bidangUsaha.name}
                  </Label>
                </div>
              ))}
            </div>
            {(data.bidangUsahaTarget || []).length > 0 && (
              <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">
                  {(data.bidangUsahaTarget || []).length} bidang usaha dipilih
                </p>
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="sertifikasiDiperlukan">Sertifikasi yang Diperlukan</Label>
            <p className="text-sm text-gray-500 mb-2">
              Pilih sertifikasi yang harus dimiliki vendor
            </p>
            <Select 
              value={data.sertifikasiDiperlukan || 'none'} 
              onValueChange={(value) => onChange('sertifikasiDiperlukan', value === 'none' ? '' : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih sertifikasi yang diperlukan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Tidak Ada Persyaratan Khusus</SelectItem>
                {sertifikasiOptions.map((sertifikasi) => (
                  <SelectItem key={sertifikasi.id} value={sertifikasi.id}>
                    {sertifikasi.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="filterKlasifikasi">Filter Klasifikasi Vendor</Label>
            <p className="text-sm text-gray-500 mb-2">
              Batasi berdasarkan klasifikasi vendor (opsional)
            </p>
            <Select 
              value={data.filterKlasifikasi || 'all'} 
              onValueChange={(value) => onChange('filterKlasifikasi', value === 'all' ? '' : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Semua klasifikasi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Klasifikasi</SelectItem>
                <SelectItem value="mikro">Mikro</SelectItem>
                <SelectItem value="kecil">Kecil</SelectItem>
                <SelectItem value="menengah">Menengah</SelectItem>
                <SelectItem value="besar">Besar</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {(data.bidangUsahaTarget && data.bidangUsahaTarget.length > 0) && (
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-900 mb-2">Ringkasan Filter</h4>
              <div className="text-sm text-green-700 space-y-1">
                <p><strong>Bidang Usaha:</strong> {data.bidangUsahaTarget.length} kategori dipilih</p>
                {data.sertifikasiDiperlukan && data.sertifikasiDiperlukan !== 'none' && (
                  <p><strong>Sertifikasi:</strong> {sertifikasiOptions.find(s => s.id === data.sertifikasiDiperlukan)?.name}</p>
                )}
                {data.filterKlasifikasi && data.filterKlasifikasi !== 'all' && (
                  <p><strong>Klasifikasi:</strong> {data.filterKlasifikasi}</p>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PengadaanBidangUsahaForm;
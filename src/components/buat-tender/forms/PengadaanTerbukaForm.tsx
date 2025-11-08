import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import BaseForm from './BaseForm';
import { PengadaanTerbukaData } from '@/types/buat-tender';

interface PengadaanTerbukaFormProps {
  data: Partial<PengadaanTerbukaData>; // Use Partial to make all fields optional
  onChange: (field: string, value: any) => void;
  onFileChange: (field: string, files: FileList | null) => void;
}

const PengadaanTerbukaForm: React.FC<PengadaanTerbukaFormProps> = ({ 
  data, 
  onChange, 
  onFileChange 
}) => {
  return (
    <div className="space-y-6">
      <BaseForm data={data} onChange={onChange} onFileChange={onFileChange} />
      
      {/* Form Khusus Pengadaan Terbuka */}
      <Card>
        <CardHeader>
          <CardTitle>Pengaturan Pengadaan Terbuka</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="jenisTender">Jenis Tender *</Label>
            <Select value={data.jenisTender || ''} onValueChange={(value) => onChange('jenisTender', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih jenis tender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="barang">Barang</SelectItem>
                <SelectItem value="jasa">Jasa</SelectItem>
                <SelectItem value="konstruksi">Konstruksi</SelectItem>
                <SelectItem value="lainnya">Lainnya</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="syaratKualifikasi">Syarat Kualifikasi *</Label>
            <Textarea
              id="syaratKualifikasi"
              value={data.syaratKualifikasi || ''}
              onChange={(e) => onChange('syaratKualifikasi', e.target.value)}
              placeholder="Syarat umum yang harus dipenuhi vendor"
              rows={4}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="publikasiPortal">Publikasi ke Portal Vendor</Label>
              <p className="text-sm text-gray-500">Tampilkan pengadaan ini di portal vendor publik</p>
            </div>
            <Switch
              id="publikasiPortal"
              checked={data.publikasiPortal || false}
              onCheckedChange={(checked) => onChange('publikasiPortal', checked)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PengadaanTerbukaForm;
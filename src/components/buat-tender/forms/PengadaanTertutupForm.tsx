import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import BaseForm from './BaseForm';
import { PengadaanTertutupData } from '@/types/buat-tender';

interface PengadaanTertutupFormProps {
  data: Partial<PengadaanTertutupData>;
  onChange: (field: string, value: any) => void;
  onFileChange: (field: string, files: FileList | null) => void;
}

// Mock data vendor
const availableVendors = [
  { id: '1', name: 'PT. Teknologi Maju', email: 'admin@teknologimaju.com' },
  { id: '2', name: 'CV. Solusi Digital', email: 'info@solusidgital.co.id' },
  { id: '3', name: 'PT. Infrastruktur Prima', email: 'contact@infraprima.com' },
  { id: '4', name: 'UD. Mandiri Sejahtera', email: 'mandiri@sejahtera.net' },
];

const PengadaanTertutupForm: React.FC<PengadaanTertutupFormProps> = ({ 
  data, 
  onChange, 
  onFileChange 
}) => {
  const handleVendorToggle = (vendorId: string) => {
    const currentVendors = data.vendorUndangan || [];
    const isSelected = currentVendors.includes(vendorId);
    
    if (isSelected) {
      onChange('vendorUndangan', currentVendors.filter(id => id !== vendorId));
    } else {
      onChange('vendorUndangan', [...currentVendors, vendorId]);
    }
  };

  return (
    <div className="space-y-6">
      <BaseForm data={data} onChange={onChange} onFileChange={onFileChange} />
      
      {/* Form Khusus Pengadaan Tertutup */}
      <Card>
        <CardHeader>
          <CardTitle>Pengaturan Pengadaan Tertutup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Pilih Vendor Undangan *</Label>
            <p className="text-sm text-gray-500 mb-3">
              Pilih vendor yang akan diundang untuk mengikuti pengadaan ini
            </p>
            <div className="border rounded-lg p-4 max-h-60 overflow-y-auto">
              {availableVendors.map((vendor) => (
                <div key={vendor.id} className="flex items-center space-x-3 py-2">
                  <input
                    type="checkbox"
                    id={`vendor-${vendor.id}`}
                    checked={(data.vendorUndangan || []).includes(vendor.id)}
                    onChange={() => handleVendorToggle(vendor.id)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor={`vendor-${vendor.id}`} className="flex-1 cursor-pointer">
                    <div className="font-medium">{vendor.name}</div>
                    <div className="text-sm text-gray-500">{vendor.email}</div>
                  </label>
                </div>
              ))}
            </div>
            {(data.vendorUndangan || []).length > 0 && (
              <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">
                  {(data.vendorUndangan || []).length} vendor dipilih untuk diundang
                </p>
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="alasanPenunjukan">Alasan Penunjukan Langsung *</Label>
            <Textarea
              id="alasanPenunjukan"
              value={data.alasanPenunjukan || ''}
              onChange={(e) => onChange('alasanPenunjukan', e.target.value)}
              placeholder="Jelaskan alasan pemilihan vendor secara langsung..."
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="suratUndangan">Upload Surat Undangan *</Label>
            <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
              <div className="mt-4">
                <Label htmlFor="suratUndangan" className="cursor-pointer">
                  <span className="mt-2 block text-sm font-medium text-gray-900">
                    Klik untuk upload atau drag & drop
                  </span>
                  <span className="mt-1 block text-sm text-gray-500">
                    Dokumen undangan resmi (PDF, DOC, DOCX)
                  </span>
                </Label>
                <Input
                  id="suratUndangan"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => onFileChange('suratUndangan', e.target.files)}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PengadaanTertutupForm;
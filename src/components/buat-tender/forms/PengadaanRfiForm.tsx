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
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import BaseForm from './BaseForm';
import { PengadaanRfiData } from '@/types/buat-tender';

interface PengadaanRfiFormProps {
  data: Partial<PengadaanRfiData>;
  onChange: (field: string, value: any) => void;
  onFileChange: (field: string, files: FileList | null) => void;
}

// Mock data RFI
const availableRfi = [
  { 
    id: 'RFI-001/2025', 
    title: 'RFI Layanan Cloud Storage',
    vendorsCount: 5,
    completedDate: '2025-11-05'
  },
  { 
    id: 'RFI-002/2025', 
    title: 'RFI Maintenance Server Infrastructure',
    vendorsCount: 3,
    completedDate: '2025-11-03'
  },
  { 
    id: 'RFI-003/2025', 
    title: 'RFI Pengadaan CCTV Area Gedung',
    vendorsCount: 8,
    completedDate: '2025-11-01'
  },
];

// Mock vendor lolos RFI
const getVendorLolosRfi = (rfiId: string) => {
  const vendorsByRfi = {
    'RFI-001/2025': [
      { id: '1', name: 'PT. Teknologi Maju', score: 85 },
      { id: '2', name: 'CV. Solusi Digital', score: 78 },
      { id: '3', name: 'PT. Infrastruktur Prima', score: 82 },
    ],
    'RFI-002/2025': [
      { id: '4', name: 'UD. Mandiri Sejahtera', score: 88 },
      { id: '1', name: 'PT. Teknologi Maju', score: 75 },
    ],
    'RFI-003/2025': [
      { id: '5', name: 'PT. Keamanan Terpadu', score: 90 },
      { id: '6', name: 'CV. Security Pro', score: 84 },
      { id: '7', name: 'PT. Surveillance Tech', score: 79 },
    ],
  };
  
  return vendorsByRfi[rfiId as keyof typeof vendorsByRfi] || [];
};

const PengadaanRfiForm: React.FC<PengadaanRfiFormProps> = ({ 
  data, 
  onChange, 
  onFileChange 
}) => {
  const selectedRfi = availableRfi.find(rfi => rfi.id === data.nomorRfiTerkait);
  const vendorLolos = data.nomorRfiTerkait ? getVendorLolosRfi(data.nomorRfiTerkait) : [];

  const handleRfiChange = (rfiId: string) => {
    onChange('nomorRfiTerkait', rfiId);
    // Auto populate vendor lolos
    const vendors = getVendorLolosRfi(rfiId);
    onChange('vendorLolosRfi', vendors.map(v => v.id));
  };

  return (
    <div className="space-y-6">
      <BaseForm data={data} onChange={onChange} onFileChange={onFileChange} />
      
      {/* Form Khusus Pengadaan RFI */}
      <Card>
        <CardHeader>
          <CardTitle>Pengaturan Vendor Lolos RFI</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="nomorRfiTerkait">Nomor RFI Terkait *</Label>
            <Select value={data.nomorRfiTerkait || ''} onValueChange={handleRfiChange}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih RFI yang sudah diselesaikan" />
              </SelectTrigger>
              <SelectContent>
                {availableRfi.map((rfi) => (
                  <SelectItem key={rfi.id} value={rfi.id}>
                    <div>
                      <div className="font-medium">{rfi.id}</div>
                      <div className="text-sm text-gray-500">{rfi.title}</div>
                      <div className="text-xs text-gray-400">
                        {rfi.vendorsCount} vendor • Selesai: {rfi.completedDate}
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedRfi && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Informasi RFI Terpilih</h4>
              <div className="text-sm text-blue-700">
                <p><strong>Nomor:</strong> {selectedRfi.id}</p>
                <p><strong>Judul:</strong> {selectedRfi.title}</p>
                <p><strong>Jumlah Vendor:</strong> {selectedRfi.vendorsCount}</p>
                <p><strong>Tanggal Selesai:</strong> {selectedRfi.completedDate}</p>
              </div>
            </div>
          )}

          {vendorLolos.length > 0 && (
            <div>
              <Label>Vendor Lolos RFI</Label>
              <p className="text-sm text-gray-500 mb-3">
                Daftar vendor yang lolos evaluasi RFI terpilih
              </p>
              <div className="border rounded-lg p-4 max-h-60 overflow-y-auto">
                {vendorLolos.map((vendor) => (
                  <div key={vendor.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                    <div>
                      <div className="font-medium">{vendor.name}</div>
                      <div className="text-sm text-gray-500">ID: {vendor.id}</div>
                    </div>
                    <Badge variant="default">
                      Score: {vendor.score}
                    </Badge>
                  </div>
                ))}
              </div>
              <div className="mt-3 p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-700">
                  {vendorLolos.length} vendor otomatis terpilih berdasarkan hasil RFI
                </p>
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="dokumenTambahan">Dokumen Tambahan (Opsional)</Label>
            <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
              <div className="mt-4">
                <Label htmlFor="dokumenTambahan" className="cursor-pointer">
                  <span className="mt-2 block text-sm font-medium text-gray-900">
                    Klik untuk upload atau drag & drop
                  </span>
                  <span className="mt-1 block text-sm text-gray-500">
                    Tambahan spesifikasi pekerjaan (PDF, DOC, DOCX)
                  </span>
                </Label>
                <Input
                  id="dokumenTambahan"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => onFileChange('dokumenTambahan', e.target.files)}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PengadaanRfiForm;
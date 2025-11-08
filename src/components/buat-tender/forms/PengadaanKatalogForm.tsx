import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import BaseForm from './BaseForm';
import { PengadaanKatalogData } from '@/types/buat-tender';

interface PengadaanKatalogFormProps {
  data: Partial<PengadaanKatalogData>;
  onChange: (field: string, value: any) => void;
  onFileChange: (field: string, files: FileList | null) => void;
}

// Mock data katalog
const kategoriKatalogOptions = [
  { id: 'komputer-laptop', name: 'Komputer & Laptop' },
  { id: 'printer-scanner', name: 'Printer & Scanner' },
  { id: 'network-equipment', name: 'Peralatan Jaringan' },
  { id: 'office-furniture', name: 'Furniture Kantor' },
  { id: 'office-supplies', name: 'Alat Tulis Kantor' },
  { id: 'cleaning-supplies', name: 'Perlengkapan Kebersihan' },
];

const katalogItems = {
  'komputer-laptop': [
    { kode: 'KTG-001', nama: 'Laptop Business i5 8GB RAM', harga: 12000000, satuan: 'Unit' },
    { kode: 'KTG-002', nama: 'Desktop PC Core i7 16GB RAM', harga: 15000000, satuan: 'Unit' },
  ],
  'printer-scanner': [
    { kode: 'KTG-003', nama: 'Printer Laser A4 Monokrom', harga: 3500000, satuan: 'Unit' },
    { kode: 'KTG-004', nama: 'Scanner Dokumen A4', harga: 2500000, satuan: 'Unit' },
  ],
  'network-equipment': [
    { kode: 'KTG-005', nama: 'Switch 24 Port Gigabit', harga: 8000000, satuan: 'Unit' },
    { kode: 'KTG-006', nama: 'Wireless Access Point', harga: 1500000, satuan: 'Unit' },
  ],
};

const vendorKatalogOptions = [
  { id: 'vendor-1', name: 'PT. Teknologi Maju' },
  { id: 'vendor-2', name: 'CV. Solusi Digital' },
  { id: 'vendor-3', name: 'PT. Komputer Nusa' },
];

const PengadaanKatalogForm: React.FC<PengadaanKatalogFormProps> = ({ 
  data, 
  onChange, 
  onFileChange 
}) => {
  // Get available items based on selected category
  const availableItems = data.kategoriBarangJasa 
    ? katalogItems[data.kategoriBarangJasa as keyof typeof katalogItems] || []
    : [];

  // Get selected item details
  const selectedItem = availableItems.find(item => item.kode === data.kodeItemKatalog);

  // Auto calculate total when jumlah or harga changes
  useEffect(() => {
    if (data.jumlah && data.hargaPerUnit) {
      const jumlah = parseFloat(data.jumlah.toString()) || 0;
      const harga = parseFloat(data.hargaPerUnit.toString().replace(/[^\d]/g, '')) || 0;
      const total = jumlah * harga;
      onChange('totalNilaiTransaksi', `Rp ${total.toLocaleString('id-ID')}`);
    }
  }, [data.jumlah, data.hargaPerUnit, onChange]);

  const handleKategoriChange = (kategori: string) => {
    onChange('kategoriBarangJasa', kategori);
    // Reset dependent fields
    onChange('kodeItemKatalog', '');
    onChange('hargaPerUnit', '');
    onChange('satuan', '');
    onChange('totalNilaiTransaksi', '');
  };

  const handleItemChange = (kodeItem: string) => {
    onChange('kodeItemKatalog', kodeItem);
    const item = availableItems.find(i => i.kode === kodeItem);
    if (item) {
      onChange('hargaPerUnit', `Rp ${item.harga.toLocaleString('id-ID')}`);
      onChange('satuan', item.satuan);
    }
  };

  const handleJumlahChange = (jumlah: string) => {
    onChange('jumlah', parseInt(jumlah) || 0);
  };

  return (
    <div className="space-y-6">
      <BaseForm data={data} onChange={onChange} onFileChange={onFileChange} />
      
      {/* Form Khusus Pengadaan Katalog */}
      <Card>
        <CardHeader>
          <CardTitle>Pengaturan e-Katalog</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="kategoriBarangJasa">Kategori Barang/Jasa *</Label>
            <Select 
              value={data.kategoriBarangJasa || ''} 
              onValueChange={handleKategoriChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih kategori item katalog" />
              </SelectTrigger>
              <SelectContent>
                {kategoriKatalogOptions.map((kategori) => (
                  <SelectItem key={kategori.id} value={kategori.id}>
                    {kategori.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {data.kategoriBarangJasa && (
            <div>
              <Label htmlFor="kodeItemKatalog">Kode Item Katalog *</Label>
              <Select 
                value={data.kodeItemKatalog || ''} 
                onValueChange={handleItemChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih item dari katalog" />
                </SelectTrigger>
                <SelectContent>
                  {availableItems.map((item) => (
                    <SelectItem key={item.kode} value={item.kode}>
                      <div>
                        <div className="font-medium">{item.kode}</div>
                        <div className="text-sm text-gray-500">{item.nama}</div>
                        <div className="text-xs text-gray-400">
                          Rp {item.harga.toLocaleString('id-ID')} / {item.satuan}
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {selectedItem && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Detail Item Terpilih</h4>
              <div className="text-sm text-blue-700 space-y-1">
                <p><strong>Kode:</strong> {selectedItem.kode}</p>
                <p><strong>Nama:</strong> {selectedItem.nama}</p>
                <p><strong>Harga:</strong> Rp {selectedItem.harga.toLocaleString('id-ID')}</p>
                <p><strong>Satuan:</strong> {selectedItem.satuan}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="jumlah">Jumlah *</Label>
              <Input
                id="jumlah"
                type="number"
                min="1"
                value={data.jumlah || ''}
                onChange={(e) => handleJumlahChange(e.target.value)}
                placeholder="Masukkan jumlah"
              />
            </div>
            <div>
              <Label htmlFor="satuan">Satuan</Label>
              <Input
                id="satuan"
                value={data.satuan || ''}
                readOnly
                placeholder="Otomatis dari katalog"
                className="bg-gray-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="hargaPerUnit">Harga per Unit</Label>
              <Input
                id="hargaPerUnit"
                value={data.hargaPerUnit || ''}
                readOnly
                placeholder="Otomatis dari katalog"
                className="bg-gray-50"
              />
            </div>
            <div>
              <Label htmlFor="totalNilaiTransaksi">Total Nilai Transaksi</Label>
              <Input
                id="totalNilaiTransaksi"
                value={data.totalNilaiTransaksi || ''}
                readOnly
                placeholder="Perhitungan otomatis"
                className="bg-gray-50 font-semibold"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="vendorPenyedia">Vendor Penyedia *</Label>
            <Select 
              value={data.vendorPenyedia || ''} 
              onValueChange={(value) => onChange('vendorPenyedia', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih vendor katalog terdaftar" />
              </SelectTrigger>
              <SelectContent>
                {vendorKatalogOptions.map((vendor) => (
                  <SelectItem key={vendor.id} value={vendor.id}>
                    {vendor.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {data.totalNilaiTransaksi && (
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-900 mb-2">Ringkasan Pemesanan</h4>
              <div className="text-sm text-green-700 space-y-1">
                <p><strong>Item:</strong> {selectedItem?.nama}</p>
                <p><strong>Jumlah:</strong> {data.jumlah} {data.satuan}</p>
                <p><strong>Harga Satuan:</strong> {data.hargaPerUnit}</p>
                <p><strong>Total:</strong> {data.totalNilaiTransaksi}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PengadaanKatalogForm;
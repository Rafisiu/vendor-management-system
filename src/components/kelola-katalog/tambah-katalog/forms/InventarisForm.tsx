import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Package2 } from 'lucide-react';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface InventarisFormProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const InventarisForm: React.FC<InventarisFormProps> = ({ data, setData }) => {
  const handleInputChange = (field: string, value: string) => {
    setData(prev => ({
      ...prev,
      inventaris: {
        ...prev.inventaris,
        [field]: value
      }
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package2 className="h-5 w-5" />
          Inventaris
        </CardTitle>
        <CardDescription>
          Informasi stok dan lokasi penyimpanan produk
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Lokasi */}
          <div>
            <Label htmlFor="lokasi">Lokasi *</Label>
            <Input
              id="lokasi"
              value={data.inventaris.lokasi}
              onChange={(e) => handleInputChange('lokasi', e.target.value)}
              placeholder="Contoh: Gudang Jakarta, Toko Surabaya"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Lokasi penyimpanan atau ketersediaan produk/jasa
            </p>
          </div>

          {/* Stok */}
          <div>
            <Label htmlFor="stok">Stok *</Label>
            <Input
              id="stok"
              value={data.inventaris.stok}
              onChange={(e) => handleInputChange('stok', e.target.value)}
              placeholder="100"
              type="number"
              min="0"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Jumlah stok yang tersedia saat ini
            </p>
          </div>

          {/* Kemampuan Pasokan */}
          <div className="md:col-span-2">
            <Label htmlFor="kemampuanPasokan">Kemampuan Pasokan</Label>
            <Input
              id="kemampuanPasokan"
              value={data.inventaris.kemampuanPasokan}
              onChange={(e) => handleInputChange('kemampuanPasokan', e.target.value)}
              placeholder="Contoh: 50 unit/bulan, 100 layanan/hari"
            />
            <p className="text-xs text-gray-500 mt-1">
              Kapasitas maksimal pasokan per periode waktu
            </p>
          </div>
        </div>

        {/* Status Card */}
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="font-medium text-green-800">Status Ketersediaan</span>
          </div>
          <p className="text-sm text-green-700">
            {data.inventaris.stok && parseInt(data.inventaris.stok) > 0 
              ? `✅ Stok tersedia: ${data.inventaris.stok} unit`
              : '⚠️ Masukkan jumlah stok untuk menampilkan status'
            }
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default InventarisForm;
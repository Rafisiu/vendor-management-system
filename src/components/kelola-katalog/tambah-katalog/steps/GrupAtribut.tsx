import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Package, Laptop, Camera, Bike, Wrench } from 'lucide-react';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface GrupAtributStepProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const GrupAtributStep: React.FC<GrupAtributStepProps> = ({ data, setData }) => {
  const handleGrupAtributChange = (value: string) => {
    setData(prev => ({
      ...prev,
      grupAtribut: value as any,
      spesifikasi: null // Reset spesifikasi when group changes
    }));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'laptop':
        return <Laptop className="h-6 w-6" />;
      case 'kamera':
        return <Camera className="h-6 w-6" />;
      case 'motorcycle':
        return <Bike className="h-6 w-6" />;
      case 'jasa':
        return <Wrench className="h-6 w-6" />;
      default:
        return <Package className="h-6 w-6" />;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Pilih Grup Atribut
          </CardTitle>
          <CardDescription>
            Pilih kategori produk atau jasa yang akan ditambahkan ke katalog
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="grupAtribut">Grup Atribut *</Label>
              <Select value={data.grupAtribut} onValueChange={handleGrupAtributChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih grup atribut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="laptop">
                    <div className="flex items-center gap-2">
                      <Laptop className="h-4 w-4" />
                      💻 Laptop
                    </div>
                  </SelectItem>
                  <SelectItem value="kamera">
                    <div className="flex items-center gap-2">
                      <Camera className="h-4 w-4" />
                      📷 Kamera
                    </div>
                  </SelectItem>
                  <SelectItem value="motorcycle">
                    <div className="flex items-center gap-2">
                      <Bike className="h-4 w-4" />
                      🏍️ Motorcycle
                    </div>
                  </SelectItem>
                  <SelectItem value="jasa">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4" />
                      🛠️ Jasa
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {data.grupAtribut && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  {getIcon(data.grupAtribut)}
                  <h4 className="font-medium text-blue-900">
                    {data.grupAtribut === 'laptop' && '💻 Laptop'}
                    {data.grupAtribut === 'kamera' && '📷 Kamera'}
                    {data.grupAtribut === 'motorcycle' && '🏍️ Motorcycle'}
                    {data.grupAtribut === 'jasa' && '🛠️ Jasa'}
                  </h4>
                </div>
                <p className="text-sm text-blue-700">
                  {data.grupAtribut === 'laptop' && 'Anda akan mengisi spesifikasi untuk produk laptop seperti RAM, SSD, fitur, dll.'}
                  {data.grupAtribut === 'kamera' && 'Anda akan mengisi spesifikasi untuk produk kamera seperti tipe kamera, warna, dll.'}
                  {data.grupAtribut === 'motorcycle' && 'Anda akan mengisi spesifikasi untuk produk motor seperti tipe rem, kapasitas mesin, transmisi, dll.'}
                  {data.grupAtribut === 'jasa' && 'Anda akan mengisi informasi layanan jasa yang ditawarkan.'}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GrupAtributStep;
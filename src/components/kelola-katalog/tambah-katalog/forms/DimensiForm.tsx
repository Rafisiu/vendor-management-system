import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Ruler } from 'lucide-react';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface DimensiFormProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const DimensiForm: React.FC<DimensiFormProps> = ({ data, setData }) => {
  const handleInputChange = (field: string, value: string) => {
    setData(prev => ({
      ...prev,
      dimensi: {
        ...prev.dimensi,
        [field]: value
      }
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Ruler className="h-5 w-5" />
          Dimensi
        </CardTitle>
        <CardDescription>
          Masukkan dimensi produk (opsional untuk jasa)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Panjang */}
          <div>
            <Label htmlFor="panjang">Panjang</Label>
            <div className="flex gap-2">
              <Input
                id="panjang"
                value={data.dimensi.panjang}
                onChange={(e) => handleInputChange('panjang', e.target.value)}
                placeholder="0"
                type="number"
                className="flex-1"
              />
              <Select value={data.dimensi.satuanPanjang} onValueChange={(value) => handleInputChange('satuanPanjang', value)}>
                <SelectTrigger className="w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cm">cm</SelectItem>
                  <SelectItem value="m">m</SelectItem>
                  <SelectItem value="mm">mm</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Lebar */}
          <div>
            <Label htmlFor="lebar">Lebar</Label>
            <div className="flex gap-2">
              <Input
                id="lebar"
                value={data.dimensi.lebar}
                onChange={(e) => handleInputChange('lebar', e.target.value)}
                placeholder="0"
                type="number"
                className="flex-1"
              />
              <Select value={data.dimensi.satuanLebar} onValueChange={(value) => handleInputChange('satuanLebar', value)}>
                <SelectTrigger className="w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cm">cm</SelectItem>
                  <SelectItem value="m">m</SelectItem>
                  <SelectItem value="mm">mm</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Tinggi */}
          <div>
            <Label htmlFor="tinggi">Tinggi</Label>
            <div className="flex gap-2">
              <Input
                id="tinggi"
                value={data.dimensi.tinggi}
                onChange={(e) => handleInputChange('tinggi', e.target.value)}
                placeholder="0"
                type="number"
                className="flex-1"
              />
              <Select value={data.dimensi.satuanTinggi} onValueChange={(value) => handleInputChange('satuanTinggi', value)}>
                <SelectTrigger className="w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cm">cm</SelectItem>
                  <SelectItem value="m">m</SelectItem>
                  <SelectItem value="mm">mm</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DimensiForm;
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Truck } from 'lucide-react';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface ShippingCostFormProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const ShippingCostForm: React.FC<ShippingCostFormProps> = ({ data, setData }) => {
  const handleInputChange = (field: string, value: string) => {
    setData(prev => ({
      ...prev,
      shippingCost: {
        ...prev.shippingCost,
        [field]: value
      }
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Truck className="h-5 w-5" />
          Shipping Cost
        </CardTitle>
        <CardDescription>
          Informasi biaya dan estimasi pengiriman (opsional)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shipping Destination */}
          <div className="md:col-span-2">
            <Label htmlFor="destination">Shipping Destination</Label>
            <Input
              id="destination"
              value={data.shippingCost.destination}
              onChange={(e) => handleInputChange('destination', e.target.value)}
              placeholder="Contoh: Jakarta, Surabaya, Seluruh Indonesia"
            />
          </div>

          {/* Harga Pengiriman */}
          <div>
            <Label htmlFor="hargaPengiriman">Harga Pengiriman</Label>
            <div className="flex gap-2">
              <Select 
                value={data.shippingCost.mataUangPengiriman} 
                onValueChange={(value) => handleInputChange('mataUangPengiriman', value)}
              >
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IDR">IDR</SelectItem>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                </SelectContent>
              </Select>
              <Input
                id="hargaPengiriman"
                value={data.shippingCost.hargaPengiriman}
                onChange={(e) => handleInputChange('hargaPengiriman', e.target.value)}
                placeholder="0"
                type="number"
                className="flex-1"
              />
            </div>
          </div>

          {/* Estimated Delivery */}
          <div>
            <Label htmlFor="estimatedDelivery">Estimated Delivery</Label>
            <div className="flex gap-2">
              <Input
                id="estimatedDelivery"
                value={data.shippingCost.estimatedDelivery}
                onChange={(e) => handleInputChange('estimatedDelivery', e.target.value)}
                placeholder="1-3"
                type="number"
                className="flex-1"
              />
              <Select 
                value={data.shippingCost.satuanDelivery} 
                onValueChange={(value) => handleInputChange('satuanDelivery', value)}
              >
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hari">Hari</SelectItem>
                  <SelectItem value="minggu">Minggu</SelectItem>
                  <SelectItem value="bulan">Bulan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            💡 <strong>Tips:</strong> Informasi shipping cost membantu pembeli memahami total biaya yang akan dikeluarkan termasuk ongkos kirim.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ShippingCostForm;
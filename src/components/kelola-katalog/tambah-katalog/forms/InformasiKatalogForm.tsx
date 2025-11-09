import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Package, Upload, Link } from 'lucide-react';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface InformasiKatalogFormProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const InformasiKatalogForm: React.FC<InformasiKatalogFormProps> = ({ data, setData }) => {
  const handleInputChange = (field: string, value: string) => {
    setData(prev => ({
      ...prev,
      informasiKatalog: {
        ...prev.informasiKatalog,
        [field]: value
      }
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (25MB)
      if (file.size > 25 * 1024 * 1024) {
        alert('File size must be less than 25MB');
        return;
      }

      // Validate file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        alert('File must be PDF, JPG, or DOC format');
        return;
      }

      setData(prev => ({
        ...prev,
        informasiKatalog: {
          ...prev.informasiKatalog,
          sertifikatTKDN: {
            file,
            name: file.name,
            size: file.size,
            type: file.type
          }
        }
      }));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          Informasi Katalog
        </CardTitle>
        <CardDescription>
          Lengkapi informasi dasar produk atau jasa
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Kode */}
          <div>
            <Label htmlFor="kode">Kode *</Label>
            <Input
              id="kode"
              value={data.informasiKatalog.kode}
              onChange={(e) => handleInputChange('kode', e.target.value)}
              placeholder="Masukkan kode katalog"
              required
            />
          </div>

          {/* Nama */}
          <div>
            <Label htmlFor="nama">Nama *</Label>
            <Input
              id="nama"
              value={data.informasiKatalog.nama}
              onChange={(e) => handleInputChange('nama', e.target.value)}
              placeholder="Masukkan nama produk/jasa"
              required
            />
          </div>

          {/* Deskripsi */}
          <div className="md:col-span-2">
            <Label htmlFor="deskripsi">Deskripsi</Label>
            <Textarea
              id="deskripsi"
              value={data.informasiKatalog.deskripsi}
              onChange={(e) => handleInputChange('deskripsi', e.target.value)}
              placeholder="Masukkan deskripsi produk/jasa"
              rows={3}
            />
          </div>

          {/* Kategori */}
          <div>
            <Label htmlFor="kategori">Kategori *</Label>
            <Select value={data.informasiKatalog.kategori} onValueChange={(value) => handleInputChange('kategori', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="elektronik">Elektronik</SelectItem>
                <SelectItem value="otomotif">Otomotif</SelectItem>
                <SelectItem value="konstruksi">Konstruksi</SelectItem>
                <SelectItem value="konsultasi">Konsultasi</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="lainnya">Lainnya</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Harga */}
          <div>
            <Label htmlFor="harga">Harga *</Label>
            <div className="flex gap-2">
              <Select value={data.informasiKatalog.mataUang} onValueChange={(value) => handleInputChange('mataUang', value)}>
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
                id="harga"
                value={data.informasiKatalog.harga}
                onChange={(e) => handleInputChange('harga', e.target.value)}
                placeholder="0"
                type="number"
                required
                className="flex-1"
              />
            </div>
          </div>

          {/* Satuan */}
          <div>
            <Label htmlFor="satuan">Satuan *</Label>
            <Select value={data.informasiKatalog.satuan} onValueChange={(value) => handleInputChange('satuan', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih satuan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unit">Unit</SelectItem>
                <SelectItem value="set">Set</SelectItem>
                <SelectItem value="buah">Buah</SelectItem>
                <SelectItem value="pcs">Pcs</SelectItem>
                <SelectItem value="paket">Paket</SelectItem>
                <SelectItem value="bulan">Bulan</SelectItem>
                <SelectItem value="tahun">Tahun</SelectItem>
                <SelectItem value="hari">Hari</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* TKDN */}
          <div>
            <Label htmlFor="tkdn">TKDN (%)</Label>
            <Input
              id="tkdn"
              value={data.informasiKatalog.tkdnPersen}
              onChange={(e) => handleInputChange('tkdnPersen', e.target.value)}
              placeholder="0"
              type="number"
              min="0"
              max="100"
            />
          </div>

          {/* BMP */}
          <div>
            <Label htmlFor="bmp">BMP (%)</Label>
            <Input
              id="bmp"
              value={data.informasiKatalog.bmpPersen}
              onChange={(e) => handleInputChange('bmpPersen', e.target.value)}
              placeholder="0"
              type="number"
              min="0"
              max="100"
            />
          </div>

          {/* Upload Sertifikat TKDN */}
          <div className="md:col-span-2">
            <Label htmlFor="sertifikat">Unggah Sertifikat TKDN</Label>
            <div className="mt-2">
              <input
                id="sertifikat"
                type="file"
                onChange={handleFileUpload}
                accept=".pdf,.jpg,.jpeg,.doc,.docx"
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => document.getElementById('sertifikat')?.click()}
                className="w-full"
              >
                <Upload className="h-4 w-4 mr-2" />
                {data.informasiKatalog.sertifikatTKDN ? 
                  `File terpilih: ${data.informasiKatalog.sertifikatTKDN.name}` : 
                  'Pilih file (PDF, JPG, DOC - Max 25MB)'
                }
              </Button>
            </div>
          </div>

          {/* Link Sertifikat */}
          <div className="md:col-span-2">
            <Label htmlFor="linkSertifikat">Link Sertifikat</Label>
            <div className="relative">
              <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                id="linkSertifikat"
                value={data.informasiKatalog.linkSertifikat}
                onChange={(e) => handleInputChange('linkSertifikat', e.target.value)}
                placeholder="https://"
                className="pl-10"
              />
            </div>
          </div>

          {/* Berat */}
          <div>
            <Label htmlFor="berat">Berat</Label>
            <div className="flex gap-2">
              <Input
                id="berat"
                value={data.informasiKatalog.berat}
                onChange={(e) => handleInputChange('berat', e.target.value)}
                placeholder="0"
                type="number"
                className="flex-1"
              />
              <Select value={data.informasiKatalog.satuanBerat} onValueChange={(value) => handleInputChange('satuanBerat', value)}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">Kg</SelectItem>
                  <SelectItem value="gram">Gram</SelectItem>
                  <SelectItem value="ton">Ton</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InformasiKatalogForm;
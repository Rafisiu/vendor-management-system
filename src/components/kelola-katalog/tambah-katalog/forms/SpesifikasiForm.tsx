import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Settings, Laptop, Camera, Bike, Wrench } from 'lucide-react';
import { KatalogWizardData, SpesifikasiLaptop, SpesifikasiKamera, SpesifikasiMotorcycle, SpesifikasiJasa } from '@/types/tambah-katalog-wizard';

interface SpesifikasiFormProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const SpesifikasiForm: React.FC<SpesifikasiFormProps> = ({ data, setData }) => {
  const updateSpesifikasi = (field: string, value: any) => {
    setData(prev => ({
      ...prev,
      spesifikasi: {
        ...prev.spesifikasi,
        [field]: value
      } as any
    }));
  };

  const initializeSpesifikasi = () => {
    if (data.spesifikasi) return;

    let initialSpesifikasi: any = {};

    switch (data.grupAtribut) {
      case 'laptop':
        initialSpesifikasi = {
          tahunRilis: '',
          keunggulan: '',
          fitur: [],
          ram: '4',
          ssd: 'tidak',
          warna: ''
        } as SpesifikasiLaptop;
        break;
      case 'kamera':
        initialSpesifikasi = {
          tipeKamera: 'DSLR',
          warna: ''
        } as SpesifikasiKamera;
        break;
      case 'motorcycle':
        initialSpesifikasi = {
          tipeRem: '',
          kapasitasMesin: '',
          transmisi: '',
          warna: ''
        } as SpesifikasiMotorcycle;
        break;
      case 'jasa':
        initialSpesifikasi = {
          jasa: ''
        } as SpesifikasiJasa;
        break;
    }

    setData(prev => ({
      ...prev,
      spesifikasi: initialSpesifikasi
    }));
  };

  React.useEffect(() => {
    initializeSpesifikasi();
  }, [data.grupAtribut]);

  const renderLaptopForm = () => {
    const spesifikasi = data.spesifikasi as SpesifikasiLaptop;
    if (!spesifikasi) return null;

    const handleFiturChange = (fitur: string, checked: boolean) => {
      let newFitur = [...(spesifikasi.fitur || [])];
      if (checked) {
        if (!newFitur.includes(fitur)) {
          newFitur.push(fitur);
        }
      } else {
        newFitur = newFitur.filter(f => f !== fitur);
      }
      updateSpesifikasi('fitur', newFitur);
    };

    return (
      <div className="space-y-6">
        {/* Tahun Rilis */}
        <div>
          <Label htmlFor="tahunRilis">Tahun Rilis *</Label>
          <Input
            id="tahunRilis"
            type="date"
            value={spesifikasi.tahunRilis}
            onChange={(e) => updateSpesifikasi('tahunRilis', e.target.value)}
            required
          />
        </div>

        {/* Keunggulan */}
        <div>
          <Label htmlFor="keunggulan">Keunggulan</Label>
          <Textarea
            id="keunggulan"
            value={spesifikasi.keunggulan}
            onChange={(e) => updateSpesifikasi('keunggulan', e.target.value)}
            placeholder="Jelaskan keunggulan produk laptop ini..."
            rows={3}
          />
        </div>

        {/* Fitur */}
        <div>
          <Label>Fitur</Label>
          <div className="space-y-3 mt-2">
            {['webcam', 'touchscreen', 'nfc'].map((fitur) => (
              <div key={fitur} className="flex items-center space-x-2">
                <Checkbox
                  id={fitur}
                  checked={spesifikasi.fitur?.includes(fitur) || false}
                  onCheckedChange={(checked) => handleFiturChange(fitur, checked as boolean)}
                />
                <Label htmlFor={fitur} className="capitalize">
                  {fitur === 'nfc' ? 'NFC' : fitur}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* RAM */}
        <div>
          <Label>RAM *</Label>
          <RadioGroup 
            value={spesifikasi.ram} 
            onValueChange={(value) => updateSpesifikasi('ram', value)}
            className="flex gap-6 mt-2"
          >
            {['4', '8', '16'].map((ram) => (
              <div key={ram} className="flex items-center space-x-2">
                <RadioGroupItem value={ram} id={`ram-${ram}`} />
                <Label htmlFor={`ram-${ram}`}>{ram} GB</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* SSD */}
        <div>
          <Label>SSD *</Label>
          <RadioGroup 
            value={spesifikasi.ssd} 
            onValueChange={(value) => updateSpesifikasi('ssd', value)}
            className="flex gap-6 mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="ya" id="ssd-ya" />
              <Label htmlFor="ssd-ya">Ya</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="tidak" id="ssd-tidak" />
              <Label htmlFor="ssd-tidak">Tidak</Label>
            </div>
          </RadioGroup>
        </div>

        {/* Warna */}
        <div>
          <Label htmlFor="warna">Warna *</Label>
          <Select value={spesifikasi.warna} onValueChange={(value) => updateSpesifikasi('warna', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Pilih warna" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hitam">⚫ Hitam</SelectItem>
              <SelectItem value="putih">⚪ Putih</SelectItem>
              <SelectItem value="abu-abu">🔘 Abu-abu</SelectItem>
              <SelectItem value="perak">🔵 Perak</SelectItem>
              <SelectItem value="biru">🔵 Biru</SelectItem>
              <SelectItem value="merah">🔴 Merah</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    );
  };

  const renderKameraForm = () => {
    const spesifikasi = data.spesifikasi as SpesifikasiKamera;
    if (!spesifikasi) return null;

    return (
      <div className="space-y-6">
        {/* Tipe Kamera */}
        <div>
          <Label>Tipe Kamera</Label>
          <RadioGroup 
            value={spesifikasi.tipeKamera} 
            onValueChange={(value) => updateSpesifikasi('tipeKamera', value)}
            className="flex gap-6 mt-2"
          >
            {['SLR', 'DSLR', 'Analog'].map((tipe) => (
              <div key={tipe} className="flex items-center space-x-2">
                <RadioGroupItem value={tipe} id={`tipe-${tipe}`} />
                <Label htmlFor={`tipe-${tipe}`}>{tipe}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Warna */}
        <div>
          <Label htmlFor="warna">Warna *</Label>
          <Select value={spesifikasi.warna} onValueChange={(value) => updateSpesifikasi('warna', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Pilih warna" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hitam">⚫ Hitam</SelectItem>
              <SelectItem value="putih">⚪ Putih</SelectItem>
              <SelectItem value="abu-abu">🔘 Abu-abu</SelectItem>
              <SelectItem value="perak">🔵 Perak</SelectItem>
              <SelectItem value="biru">🔵 Biru</SelectItem>
              <SelectItem value="merah">🔴 Merah</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    );
  };

  const renderMotorcycleForm = () => {
    const spesifikasi = data.spesifikasi as SpesifikasiMotorcycle;
    if (!spesifikasi) return null;

    return (
      <div className="space-y-6">
        {/* Tipe Rem */}
        <div>
          <Label htmlFor="tipeRem">Tipe Rem *</Label>
          <Input
            id="tipeRem"
            value={spesifikasi.tipeRem}
            onChange={(e) => updateSpesifikasi('tipeRem', e.target.value)}
            placeholder="Contoh: Cakram depan, Tromol belakang"
            required
          />
        </div>

        {/* Kapasitas Mesin */}
        <div>
          <Label htmlFor="kapasitasMesin">Kapasitas Mesin *</Label>
          <Input
            id="kapasitasMesin"
            value={spesifikasi.kapasitasMesin}
            onChange={(e) => updateSpesifikasi('kapasitasMesin', e.target.value)}
            placeholder="Contoh: 150cc, 250cc"
            required
          />
        </div>

        {/* Transmisi */}
        <div>
          <Label htmlFor="transmisi">Transmisi *</Label>
          <Input
            id="transmisi"
            value={spesifikasi.transmisi}
            onChange={(e) => updateSpesifikasi('transmisi', e.target.value)}
            placeholder="Contoh: Manual 6 speed, Otomatis CVT"
            required
          />
        </div>

        {/* Warna */}
        <div>
          <Label htmlFor="warna">Warna *</Label>
          <Select value={spesifikasi.warna} onValueChange={(value) => updateSpesifikasi('warna', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Pilih warna" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hitam">⚫ Hitam</SelectItem>
              <SelectItem value="putih">⚪ Putih</SelectItem>
              <SelectItem value="merah">🔴 Merah</SelectItem>
              <SelectItem value="biru">🔵 Biru</SelectItem>
              <SelectItem value="hijau">🟢 Hijau</SelectItem>
              <SelectItem value="kuning">🟡 Kuning</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    );
  };

  const renderJasaForm = () => {
    const spesifikasi = data.spesifikasi as SpesifikasiJasa;
    if (!spesifikasi) return null;

    return (
      <div className="space-y-6">
        {/* Jasa */}
        <div>
          <Label htmlFor="jasa">Jasa *</Label>
          <Textarea
            id="jasa"
            value={spesifikasi.jasa}
            onChange={(e) => updateSpesifikasi('jasa', e.target.value)}
            placeholder="Jelaskan detail layanan jasa yang ditawarkan..."
            rows={4}
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Deskripsikan secara detail layanan jasa yang Anda tawarkan
          </p>
        </div>
      </div>
    );
  };

  const getIcon = () => {
    switch (data.grupAtribut) {
      case 'laptop':
        return <Laptop className="h-5 w-5" />;
      case 'kamera':
        return <Camera className="h-5 w-5" />;
      case 'motorcycle':
        return <Bike className="h-5 w-5" />;
      case 'jasa':
        return <Wrench className="h-5 w-5" />;
      default:
        return <Settings className="h-5 w-5" />;
    }
  };

  const getTitle = () => {
    switch (data.grupAtribut) {
      case 'laptop':
        return 'Spesifikasi Laptop';
      case 'kamera':
        return 'Spesifikasi Kamera';
      case 'motorcycle':
        return 'Spesifikasi Motorcycle';
      case 'jasa':
        return 'Detail Jasa';
      default:
        return 'Spesifikasi Produk';
    }
  };

  if (!data.grupAtribut) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">Pilih grup atribut terlebih dahulu</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {getIcon()}
          {getTitle()}
        </CardTitle>
        <CardDescription>
          Lengkapi spesifikasi detail sesuai dengan tipe produk/jasa yang dipilih
        </CardDescription>
      </CardHeader>
      <CardContent>
        {data.grupAtribut === 'laptop' && renderLaptopForm()}
        {data.grupAtribut === 'kamera' && renderKameraForm()}
        {data.grupAtribut === 'motorcycle' && renderMotorcycleForm()}
        {data.grupAtribut === 'jasa' && renderJasaForm()}
      </CardContent>
    </Card>
  );
};

export default SpesifikasiForm;
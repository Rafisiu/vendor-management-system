export interface WizardStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  tabValue: string;
}

export interface FileData {
  file: File | null;
  preview?: string;
  name: string;
  size: number;
  type: string;
}

// Informasi Katalog Data
export interface InformasiKatalogData {
  kode: string;
  nama: string;
  deskripsi: string;
  kategori: string;
  harga: string;
  mataUang: 'IDR' | 'USD' | 'EUR';
  satuan: string;
  tkdnPersen: string;
  bmpPersen: string;
  sertifikatTKDN: FileData | null;
  linkSertifikat: string;
  berat: string;
  satuanBerat: 'kg' | 'gram' | 'ton';
}

// Dimensi Data
export interface DimensiData {
  panjang: string;
  satuanPanjang: 'cm' | 'm' | 'mm';
  lebar: string;
  satuanLebar: 'cm' | 'm' | 'mm';
  tinggi: string;
  satuanTinggi: 'cm' | 'm' | 'mm';
}

// Shipping Cost Data
export interface ShippingCostData {
  destination: string;
  hargaPengiriman: string;
  mataUangPengiriman: 'IDR' | 'USD' | 'EUR';
  estimatedDelivery: string;
  satuanDelivery: 'hari' | 'minggu' | 'bulan';
}

// Inventaris Data
export interface InventarisData {
  lokasi: string;
  stok: string;
  kemampuanPasokan: string;
}

// Gambar Data
export interface GambarData {
  gambar: FileData[];
}

// Spesifikasi Data berdasarkan grup atribut
export interface SpesifikasiLaptop {
  tahunRilis: string;
  keunggulan: string;
  fitur: string[]; // webcam, touchscreen, nfc
  ram: '4' | '8' | '16';
  ssd: 'ya' | 'tidak';
  warna: string;
}

export interface SpesifikasiKamera {
  tipeKamera: 'SLR' | 'DSLR' | 'Analog';
  warna: string;
}

export interface SpesifikasiMotorcycle {
  tipeRem: string;
  kapasitasMesin: string;
  transmisi: string;
  warna: string;
}

export interface SpesifikasiJasa {
  jasa: string;
}

export type SpesifikasiData = SpesifikasiLaptop | SpesifikasiKamera | SpesifikasiMotorcycle | SpesifikasiJasa;

// Main Wizard Data
export interface KatalogWizardData {
  grupAtribut: 'laptop' | 'kamera' | 'motorcycle' | 'jasa' | '';
  informasiKatalog: InformasiKatalogData;
  dimensi: DimensiData;
  shippingCost: ShippingCostData;
  inventaris: InventarisData;
  gambar: GambarData;
  spesifikasi: SpesifikasiData | null;
}

// Initial state
export const initialKatalogWizardData: KatalogWizardData = {
  grupAtribut: '',
  informasiKatalog: {
    kode: '',
    nama: '',
    deskripsi: '',
    kategori: '',
    harga: '',
    mataUang: 'IDR',
    satuan: '',
    tkdnPersen: '',
    bmpPersen: '',
    sertifikatTKDN: null,
    linkSertifikat: '',
    berat: '',
    satuanBerat: 'kg'
  },
  dimensi: {
    panjang: '',
    satuanPanjang: 'cm',
    lebar: '',
    satuanLebar: 'cm',
    tinggi: '',
    satuanTinggi: 'cm'
  },
  shippingCost: {
    destination: '',
    hargaPengiriman: '',
    mataUangPengiriman: 'IDR',
    estimatedDelivery: '',
    satuanDelivery: 'hari'
  },
  inventaris: {
    lokasi: '',
    stok: '',
    kemampuanPasokan: ''
  },
  gambar: {
    gambar: []
  },
  spesifikasi: null
};
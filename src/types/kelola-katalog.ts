export interface KatalogData {
  id: number;
  nama: string;
  tipeKatalog: 'barang' | 'jasa' | 'konstruksi';
  grupAtribut: string;
  harga: string;
  satuan: string;
  nomorKontrak: string;
  status: 'aktif' | 'non-aktif' | 'pending' | 'expired';
  createdDate: string;
  updatedDate: string;
  deskripsi?: string;
  spesifikasi?: string;
}

export interface FilterKatalog {
  search: string;
  tipeKatalog: 'all' | 'barang' | 'jasa' | 'konstruksi';
  grupAtribut: string;
  status: 'all' | 'aktif' | 'non-aktif' | 'pending' | 'expired';
}

export interface VendorEvaluasi {
  id: string;
  nama: string;
  hargaPenawaran: string;
  selisihHPS: number; // percentage difference from HPS
  statusDokumen: 'lengkap' | 'kurang';
  catatanTeknis: string;
  statusEvaluasi: 'belum-dievaluasi' | 'lolos' | 'tidak-lolos' | 'klarifikasi';
  catatanEvaluator: string;
  evaluatedDate?: string;
}
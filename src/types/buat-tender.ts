export interface BaseFormData {
  namaPaket: string;
  nomorPengadaan: string;
  deskripsiPekerjaan: string;
  nilaiHps: string;
  klasifikasiVendor: string;
  satuanKerja: string;
  jadwalPendaftaranMulai: string;
  jadwalPendaftaranSelesai: string;
  lokasiPekerjaan: string;
  metodePengadaan: string;
  jenisKontrak: string;
  dokumenPengadaan: File[];
  catatanInternal?: string;
  lampiranTambahan?: File[];
  publishSekarang: boolean;
  jadwalPublish?: string;
}

export interface PengadaanTerbukaData extends BaseFormData {
  jenisTender: string;
  syaratKualifikasi: string;
  publikasiPortal: boolean;
}

export interface PengadaanTertutupData extends BaseFormData {
  vendorUndangan: string[];
  alasanPenunjukan: string;
  suratUndangan: File[];
}

export interface PengadaanRfiData extends BaseFormData {
  nomorRfiTerkait: string;
  vendorLolosRfi: string[];
  dokumenTambahan: File[];
}

export interface PengadaanBidangUsahaData extends BaseFormData {
  bidangUsahaTarget: string[];
  sertifikasiDiperlukan: string;
  filterKlasifikasi: string;
}

export interface PengadaanKatalogData extends BaseFormData {
  kategoriBarangJasa: string;
  kodeItemKatalog: string;
  jumlah: number;
  satuan: string;
  hargaPerUnit: string;
  totalNilaiTransaksi: string;
  vendorPenyedia: string;
}

export type TipePengadaan = 'terbuka' | 'tertutup' | 'rfi' | 'bidang-usaha' | 'katalog';
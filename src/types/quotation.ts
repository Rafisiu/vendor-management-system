// Existing quotation types...

export interface VendorQuotation {
  id: string;
  nama: string;
  hargaPenawaran: string;
  submitDate: string;
  status: 'menunggu-review' | 'diterima' | 'ditolak';
  dokumenQuotation: string;
  catatanAdmin?: string;
  reviewDate?: string;
}

export interface QuotationPengadaan {
  id: string;
  namaPaket: string;
  hps: string;
  klasifikasi: string;
  jadwalPendaftaran: {
    mulai: string;
    selesai: string;
  };
  status: 'menunggu-review' | 'semua-diterima' | 'ada-revisi' | 'dibatalkan';
  vendorQuotations: VendorQuotation[];
}

export interface ReviewQuotationData {
  vendorId: string;
  status: 'diterima' | 'ditolak';
  catatanAdmin: string;
}

// Existing interfaces...
export interface VendorUndangan {
  id: string;
  nama: string;
  status: 'belum-konfirmasi' | 'akan-hadir' | 'tidak-hadir';
  alasanTidakHadir?: string;
  konfirmasiDate?: string;
}

export interface JadwalAanwijzing {
  tanggal: string;
  waktu: string;
  lokasi: string;
}

export interface AanwijzingPengadaan {
  id: string;
  namaPaket: string;
  hps: string;
  klasifikasi: string;
  jadwalPendaftaran: {
    mulai: string;
    selesai: string;
  };
  status: 'belum-dikirim' | 'undangan-dikirim' | 'selesai' | 'dibatalkan';
  vendorLolos: VendorUndangan[];
  jadwalAanwijzing?: JadwalAanwijzing;
  catatanTambahan?: string;
  dokumenPenjelasan?: string;
  notulenFile?: string;
  uploadNotulenDate?: string;
}

export interface KirimUndanganData {
  tanggal: string;
  waktu: string;
  lokasi: string;
  dokumenFile?: File;
  catatan: string;
}

export interface VendorAanwijzingUndangan {
  id: string;
  pengadaanId: string;
  namaPaket: string;
  hps: string;
  jadwalAanwijzing: JadwalAanwijzing;
  status: 'belum-konfirmasi' | 'akan-hadir' | 'tidak-hadir';
  catatanAdmin?: string;
  dokumenPenjelasan?: string;
  notulenFile?: string;
  konfirmasiDate?: string;
  alasanTidakHadir?: string;
}

export interface KonfirmasiKehadiranData {
  pengadaanId: string;
  status: 'akan-hadir' | 'tidak-hadir';
  alasanTidakHadir?: string;
}

export interface DokumenFile {
  nama: string;
  file: string;
}

export interface VendorQuotationData {
  id: string;
  pengadaanId: string;
  namaPaket: string;
  hps: string;
  hargaPenawaran: string;
  submitDate: string;
  status: "menunggu-review" | "diterima" | "ditolak";
  catatanAdmin?: string;
  reviewDate?: string;
  dokumenFiles: DokumenFile[];
}

export interface UploadQuotationData {
  hargaPenawaran: string;
  dokumenFiles: DokumenFile[];
}
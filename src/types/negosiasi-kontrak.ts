export interface VendorPemenang {
  id: string;
  nama: string;
  hargaPenawaran: string;
}

export interface NegosiasiData {
  tanggalNegosiasi?: string;
  tempatMeeting?: string;
  catatanNegosiasi?: string;
  nilaiKontrakDisepakati?: string;
  tanggalKontrakEfektif?: string;
  draftKontrak?: string | null;
  statusDraft?: 'belum-dikirim' | 'menunggu-persetujuan' | 'disetujui-vendor' | 'ditolak-vendor';
  tanggalKirimDraft?: string;
  tanggalPersetujuan?: string;
  catatanVendor?: string;
}

export interface JadwalPendaftaran {
  mulai: string;
  selesai: string;
}

export interface PengadaanKontrak {
  id: string;
  namaPaket: string;
  hps: string;
  klasifikasi: string;
  jadwalPendaftaran?: JadwalPendaftaran;
  status: 'belum-proses-kontrak' | 'dalam-negosiasi' | 'menunggu-persetujuan' | 'kontrak-ditandatangani';
  vendorPemenang: VendorPemenang;
  negosiasi?: NegosiasiData;
}

export interface KirimDraftKontrakData {
  tanggalNegosiasi: string;
  tempatMeeting: string;
  catatanNegosiasi: string;
  nilaiKontrakDisepakati: string;
  tanggalKontrakEfektif: string;
  draftKontrak: File | null;
}

export interface VendorKontrakData {
  id: string;
  namaPaket: string;
  nilaiPenawaran: string;
  nilaiKontrak?: string;
  tanggalEfektif?: string;
  status: 'menunggu-persetujuan' | 'disetujui-vendor' | 'ditolak-vendor' | 'kontrak-aktif';
  dokumenDraft?: string;
  dokumenFinal?: string;
  catatanAdmin?: string;
  catatanVendor?: string;
  tanggalKirimDraft?: string;
  tanggalPersetujuan?: string;
  negosiasi?: NegosiasiData;
}

export interface PersetujuanKontrakData {
  persetujuan: 'setuju' | 'tolak';
  catatanVendor?: string;
  dokumenRevisi?: File | null;
}
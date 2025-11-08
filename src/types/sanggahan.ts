export interface SangganhanVendor {
  id: string;
  vendorId: string;
  namaVendor: string;
  nomorSurat: string;
  tanggalSurat: string;
  isiSanggahan: string;
  dokumenLampiran?: string;
  status: 'baru' | 'dalam-proses' | 'diterima' | 'ditolak';
  tanggapanAdmin?: string;
  suratBalasan?: string;
  tanggalTanggapan?: string;
  adminId?: string;
  evaluatedDate?: string;
}

export interface PengadaanSanggahan {
  id: string;
  namaPaket: string;
  hps: string;
  klasifikasi: 'Mikro' | 'Kecil' | 'Menengah' | 'Besar';
  jadwalPendaftaran: {
    mulai: string;
    selesai: string;
  };
  status: 'sanggahan-baru' | 'sanggahan-ditangani' | 'tidak-ada-sanggahan';
  sanggahan: SangganhanVendor[];
  jumlahSangganhanBaru: number;
  totalSanggahan: number;
}

export interface TanggapanSangganhanData {
  sangganhanId: string;
  tanggapanAdmin: string;
  status: 'diterima' | 'ditolak' | 'dalam-proses';
  suratBalasan?: File;
}

export interface VendorEvaluasiHargaData {
  id: string;
  pengadaanId: string;
  namaPaket: string;
  hps: string;
  hargaPenawaran: string;
  status: 'lolos' | 'klarifikasi' | 'tidak-lolos';
  catatanAdmin?: string;
  evaluatedDate: string;
  dokumenKlarifikasi?: DokumenFile[];
  nextStep?: string;
}

export interface DokumenFile {
  nama: string;
  file: string;
}

export interface UploadKlarifikasiData {
  dokumenFiles: DokumenFile[];
  catatanVendor: string;
}

export interface VendorSangganhanData {
  id: string;
  pengadaanId: string;
  namaPaket: string;
  nomorSurat: string;
  tanggalKirim: string;
  status: 'baru' | 'dalam-proses' | 'diterima' | 'ditolak';
  dokumenSanggahan: string;
  isiSanggahan: string;
  catatanVendor?: string;
  tanggapanAdmin?: string;
  suratBalasan?: string;
  tanggalTanggapan?: string;
  nextStep?: string;
}
export interface DokumenRiwayat {
  nama: string;
  file: string;
  tipe: 'penawaran-teknis' | 'penawaran-harga' | 'kontrak' | 'evaluasi' | 'sanggahan' | 'lainnya';
}

export interface RiwayatProses {
  tahap: string;
  status: 'completed' | 'in-progress' | 'pending' | 'skipped';
  tanggal?: string;
  keterangan?: string;
}

export interface RiwayatPengadaanData {
  id: string;
  namaPaket: string;
  nomorPengadaan: string;
  hps: string;
  klasifikasi: 'Mikro' | 'Kecil' | 'Menengah' | 'Besar';
  periodePendaftaran: {
    mulai: string;
    selesai: string;
  };
  status: 'selesai' | 'dalam-proses' | 'batal' | 'draft';
  hasil?: 'menang' | 'kalah';
  nilaiPenawaran?: string;
  nilaiKontrak?: string;
  catatan?: string;
  catatanAdmin?: string;
  alasanPembatalan?: string;
  dokumen: DokumenRiwayat[];
  riwayatProses: RiwayatProses[];
  tanggalSelesai?: string;
}

export interface FilterRiwayat {
  search: string;
  status: 'all' | 'selesai' | 'dalam-proses' | 'batal' | 'draft';
  tanggalMulai: string;
  tanggalSelesai: string;
}

export interface StatistikRiwayat {
  totalPengadaan: number;
  menang: number;
  kalah: number;
  batal: number;
  dalamProses: number;
}
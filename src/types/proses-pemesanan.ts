export interface DokumenRiwayat {
  nama: string;
  file: string;
  tipe: 'penawaran-teknis' | 'penawaran-harga' | 'kontrak' | 'evaluasi' | 'sanggahan' | 'lainnya';
}

export interface ProsesPemesanan {
  id: string;
  nomorPO: string;
  namaBarang: string;
  deskripsi: string;
  jumlah: number;
  hargaSatuan: number;
  totalHarga: number;
  tanggal: string;
  tanggalPengajuan: string;
  namaVendor: string;
  status: 'pending' | 'disetujui' | 'ditolak' | 'menunggu_konfirmasi';
  statusPengadaan: 'draft' | 'proses' | 'selesai' | 'batal';
  catatan?: string;
  komentar?: string;
}

// Dummy data
export const dummyProsesPemesanan: ProsesPemesanan[] = [
  {
    id: '1',
    nomorPO: 'PO-2024-001',
    namaBarang: 'Laptop Dell Inspiron 15 3000',
    deskripsi: 'Laptop Dell Inspiron 15 3000 dengan processor Intel Core i5-1135G7, RAM 8GB DDR4, SSD 512GB, layar 15.6" FHD, Windows 11 Home, warna hitam. Cocok untuk kebutuhan perkantoran dan produktivitas.',
    jumlah: 5,
    hargaSatuan: 8500000,
    totalHarga: 42500000,
    tanggal: '2024-11-08',
    tanggalPengajuan: '2024-11-05',
    namaVendor: 'PT Teknologi Digital Indonesia',
    status: 'pending',
    statusPengadaan: 'proses',
    catatan: 'Pesanan laptop untuk divisi IT perusahaan',
    komentar: 'Mohon konfirmasi ketersediaan stok dan estimasi pengiriman'
  },
  {
    id: '2',
    nomorPO: 'PO-2024-002',
    namaBarang: 'Kamera Canon EOS R6 Mark II',
    deskripsi: 'Kamera mirrorless Canon EOS R6 Mark II dengan sensor full-frame 24.2MP, video 4K 60p, stabilisasi image IBIS 8-stop, autofocus Dual Pixel CMOS AF II, LCD touchscreen 3.0", WiFi & Bluetooth.',
    jumlah: 2,
    hargaSatuan: 35000000,
    totalHarga: 70000000,
    tanggal: '2024-11-07',
    tanggalPengajuan: '2024-11-03',
    namaVendor: 'CV Kamera Profesional',
    status: 'disetujui',
    statusPengadaan: 'selesai',
    catatan: 'Pembelian kamera untuk dokumentasi event perusahaan',
    komentar: 'Pesanan telah disetujui dan sedang dalam proses pengiriman'
  }
];
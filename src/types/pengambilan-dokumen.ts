export interface PengadaanDokumen {
  id: string;
  namaPaket: string;
  hps: string;
  klasifikasi: 'Mikro' | 'Kecil' | 'Menengah' | 'Besar';
  jadwalPendaftaran: {
    mulai: string;
    selesai: string;
  };
  status: 'menunggu-review' | 'diverifikasi' | 'dibatalkan' | 'selesai';
  jumlahVendorUpload: number;
  totalVendor?: number;
}

export interface DokumenVendor {
  id: string;
  vendorId: string;
  vendorName: string;
  pengadaanId: string;
  dokumenList: {
    nama: string;
    url: string;
    uploaded: boolean;
  }[];
  status: 'menunggu-review' | 'diterima' | 'ditolak' | 'tidak-lengkap';
  uploadDate: string;
  reviewDate?: string;
  catatanAdmin?: string;
  reviewedBy?: string;
}

export interface ResponsDokumenVendor {
  id: string;
  pengadaanId: string;
  namaPaket: string;
  hps: string;
  uploadDate: string;
  status: 'menunggu-review' | 'diterima' | 'ditolak';
  catatanAdmin?: string;
  canUploadQuotation?: boolean;
}

export type StatusBadgeType = {
  variant: 'default' | 'success' | 'warning' | 'destructive';
  text: string;
  icon: string;
};
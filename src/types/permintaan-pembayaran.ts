export interface VendorInfo {
  supplier: string;
  shipFrom: string;
  billTo: string;
}

export interface TotalsInfo {
  linesNetTotal: string;
  linesTaxTotal: string;
  totalDibayar: string;
}

export interface DokumenPendukung {
  nama: string;
  file: string;
  tipe: 'invoice' | 'bast' | 'spp' | 'other';
  required?: boolean;
}

export interface PermintaanPembayaranData {
  id: string;
  invoiceNumber: string;
  tanggalDibuat: string;
  namaVendor: string;
  noKontrak: string;
  namaPaket: string;
  nilaiTotal: string;
  status: 'menunggu-verifikasi' | 'approved' | 'paid' | 'ditolak';
  termin: number;
  progress: number;
  paymentTerm: string;
  vendorInfo: VendorInfo;
  totals: TotalsInfo;
  dokumenPendukung: DokumenPendukung[];
  tanggalApproval?: string;
  tanggalPembayaran?: string;
  tanggalPenolakan?: string;
  approvalBy?: string;
  alasanPenolakan?: string;
  buktiPembayaran?: string;
}

export interface ApprovalPembayaranData {
  approved: boolean;
  alasanPenolakan?: string;
  catatan?: string;
}

// New interfaces for Vendor
export interface VendorPembayaranData {
  id: string;
  invoiceNumber: string;
  namaPaket: string;
  tanggalDibuat: string;
  nilaiTotal: string;
  status: 'menunggu-verifikasi-admin' | 'approved-lanjut-keuangan' | 'paid' | 'ditolak-keuangan';
  noKontrak: string;
  termin: number;
  progress: number;
  paymentTerm: string;
  dokumenPendukung: DokumenPendukung[];
  tanggalApproval?: string;
  tanggalPembayaran?: string;
  tanggalPenolakan?: string;
  approvalBy?: string;
  alasanPenolakan?: string;
  buktiPembayaran?: string;
  catatanRevisi?: string;
}

export interface AjukanUlangData {
  catatanRevisi: string;
  dokumenPendukung?: DokumenPendukung[];
}
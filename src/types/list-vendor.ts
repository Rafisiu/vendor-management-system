export interface Vendor {
  id: string;
  namaPerusahaan: string;
  npwp: string;
  jenisUsaha: 'mikro' | 'kecil' | 'menengah' | 'besar';
  bidangUsaha: string;
  statusVerifikasi: 'belum_upload' | 'kurang_dokumen' | 'lengkap';
  tanggalPendaftaran: string;
  pic: string;
  statusApproval: 'menunggu_upload' | 'menunggu_review' | 'disetujui' | 'ditolak';
  email: string;
  telepon: string;
  alamat: string;
  deskripsiPerusahaan?: string;
  tanggalBerdiri?: string;
  modalDisetor?: number;
  jumlahKaryawan?: number;
}

// Dummy data
export const dummyVendors: Vendor[] = [
  {
    id: '1',
    namaPerusahaan: 'PT Genset Powerindo Nusantara',
    npwp: '71.223.998.5-412.000',
    jenisUsaha: 'kecil',
    bidangUsaha: 'Energi & Infrastruktur',
    statusVerifikasi: 'lengkap',
    tanggalPendaftaran: '2025-01-05',
    pic: 'Budi Santoso',
    statusApproval: 'menunggu_review',
    email: 'budi@gensetpowerindo.com',
    telepon: '021-55667788',
    alamat: 'Jl. Industri Raya No. 45, Jakarta Timur',
    deskripsiPerusahaan: 'Perusahaan yang bergerak di bidang penyediaan genset dan peralatan listrik industrial',
    tanggalBerdiri: '2018-03-15',
    modalDisetor: 2500000000,
    jumlahKaryawan: 85
  },
  {
    id: '2',
    namaPerusahaan: 'CV Cybertech Solusi Mandiri',
    npwp: '02.884.552.1-517.000',
    jenisUsaha: 'kecil',
    bidangUsaha: 'Teknologi Informasi',
    statusVerifikasi: 'kurang_dokumen',
    tanggalPendaftaran: '2025-01-08',
    pic: 'Sinta Wulandari',
    statusApproval: 'ditolak',
    email: 'sinta@cybertechsolusi.com',
    telepon: '021-33445566',
    alamat: 'Jl. Teknologi No. 12, Tangerang Selatan',
    deskripsiPerusahaan: 'Penyedia solusi IT dan software development',
    tanggalBerdiri: '2020-06-10',
    modalDisetor: 500000000,
    jumlahKaryawan: 25
  },
  {
    id: '3',
    namaPerusahaan: 'PT Arsitek Hijau Lestari',
    npwp: '03.112.007.2-412.000',
    jenisUsaha: 'menengah',
    bidangUsaha: 'Konstruksi & Desain',
    statusVerifikasi: 'lengkap',
    tanggalPendaftaran: '2024-12-28',
    pic: 'Agus Wibowo',
    statusApproval: 'disetujui',
    email: 'agus@arsitekhijau.com',
    telepon: '021-77889900',
    alamat: 'Jl. Arsitektur No. 88, Jakarta Selatan',
    deskripsiPerusahaan: 'Konsultan arsitektur dan desain interior dengan fokus green building',
    tanggalBerdiri: '2015-09-20',
    modalDisetor: 5000000000,
    jumlahKaryawan: 120
  },
  {
    id: '4',
    namaPerusahaan: 'PT Meubel Sejahtera Abadi',
    npwp: '05.221.441.3-517.000',
    jenisUsaha: 'mikro',
    bidangUsaha: 'Furnitur & Interior',
    statusVerifikasi: 'lengkap',
    tanggalPendaftaran: '2024-11-10',
    pic: 'Rini Sulastri',
    statusApproval: 'disetujui',
    email: 'rini@meubelsejahtera.com',
    telepon: '021-11223344',
    alamat: 'Jl. Furniture No. 25, Depok',
    deskripsiPerusahaan: 'Produsen furniture kantor dan rumah tangga berkualitas tinggi',
    tanggalBerdiri: '2012-04-05',
    modalDisetor: 750000000,
    jumlahKaryawan: 45
  },
  {
    id: '5',
    namaPerusahaan: 'CV Kolaka Jaya Teknik',
    npwp: '08.557.234.2-515.000',
    jenisUsaha: 'mikro',
    bidangUsaha: 'Mekanikal & Elektrikal',
    statusVerifikasi: 'belum_upload',
    tanggalPendaftaran: '2024-10-02',
    pic: 'Andi Saputra',
    statusApproval: 'menunggu_upload',
    email: 'andi@kolakajaya.com',
    telepon: '021-99887766',
    alamat: 'Jl. Teknik No. 77, Bekasi',
    deskripsiPerusahaan: 'Kontraktor mekanikal dan elektrikal untuk bangunan komersial',
    tanggalBerdiri: '2019-11-12',
    modalDisetor: 300000000,
    jumlahKaryawan: 18
  }
];

export interface VendorStats {
  totalVendor: number;
  lengkap: number;
  kurangDokumen: number;
  belumUpload: number;
  disetujui: number;
  ditolak: number;
  menungguReview: number;
}

export const getVendorStats = (vendors: Vendor[]): VendorStats => {
  return {
    totalVendor: vendors.length,
    lengkap: vendors.filter(v => v.statusVerifikasi === 'lengkap').length,
    kurangDokumen: vendors.filter(v => v.statusVerifikasi === 'kurang_dokumen').length,
    belumUpload: vendors.filter(v => v.statusVerifikasi === 'belum_upload').length,
    disetujui: vendors.filter(v => v.statusApproval === 'disetujui').length,
    ditolak: vendors.filter(v => v.statusApproval === 'ditolak').length,
    menungguReview: vendors.filter(v => v.statusApproval === 'menunggu_review').length,
  };
};
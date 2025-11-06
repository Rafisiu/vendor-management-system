# 4. Modul: Manajemen Pengadaan (Sourcing) - Detailed Requirements

Dokumen ini menjelaskan persyaratan fungsionalitas dan struktur data yang harus dipahami oleh Agentic Agent untuk mengelola seluruh siklus hidup pengadaan/tender.

---

## 4.1. Pendaftaran Pengadaan (Siklus Tender Formal)

Modul ini menyediakan daftar paket pengadaan terbuka dan *interface* pendaftaran bagi Vendor.

### A. Daftar Paket Tender (Tampilan Vendor)
| Field Data | Tipe Data | Keterangan | Sumber |
| :--- | :--- | :--- | :--- |
| **Kode Tender** | String | ID unik paket tender. | |
| **Nama Paket** | String | Judul paket pengadaan. (Contoh: PENGADAAN GENSET GEDUNG TOWER BANK SULTRA) | |
| **HPS** | Numerik (IDR) | Harga Perkiraan Sendiri (Contoh: 13.023.090.000). | |
| **Jenis Pengadaan** | Enum | Klasifikasi pengadaan (Contoh: Pengadaan Barang, Jasa Konsultasi). | |
| **Tanggal Mulai Tender** | DateTime | Tanggal/waktu dimulainya proses tender. | |
| **Tanggal Selesai Tender** | DateTime | Batas akhir tender (Deadline). | |
| **Klasifikasi** | Enum | Skala pengadaan (Contoh: Kecil, Menengah). | |
| **Status Tender** | Enum | Status saat ini (Contoh: Siap Jual, Dibuka). | |

### B. Aksi Pendaftaran
| Aksi Vendor | Keterangan untuk Agen | Validasi Agen |
| :--- | :--- | :--- |
| **Tombol "Daftar"** | Vendor mengklik untuk mengkonfirmasi partisipasi. | Agen harus mencatat `Tender.StatusVendor = REGISTERED` hanya jika `CurrentDateTime <= TanggalSelesaiTender`. |
| **Filtering** | Vendor dapat memfilter daftar berdasarkan kriteria seperti Bidang Usaha yang sesuai. | Agen harus memastikan filter kompatibel dengan data `Vendor.BidangUsaha` (2.4 Profil Perusahaan). |

---

## 4.2. Pelacakan Respon Proses (RFI/RFQ Tracking)

Modul ini mengelola proses non-tender formal seperti RFI (*Request for Information*) atau RFQ (*Request for Quotation*).

| Field Data | Tipe Data | Keterangan | Validasi Agen | Sumber |
| :--- | :--- | :--- | :--- | :--- |
| **Nomor Referensi** | String | ID unik permintaan (Contoh: RFI-001/2025). | Digunakan untuk korelasi dengan dokumen respons vendor. | |
| **Judul** | String | Deskripsi permintaan (Contoh: Layanan Cloud Storage). | | |
| **Tipe** | Enum | Klasifikasi permintaan (Contoh: RFI, RFQ). | | |
| **Batas Waktu Respon** | DateTime | *Deadline* pengiriman respons vendor. | Agen harus memastikan `CurrentDateTime <= BatasWaktuRespon` untuk pengiriman baru. | |
| **Status** | Enum | Status pelacakan saat ini (Contoh: **Menunggu Evaluasi**, **Selesai**, **Dalam Proses Evaluasi**, **Closed**). | Agen harus memicu *state change* berdasarkan aksi tim *Procurement*. | |
| **Aksi** | Tombol Aksi | Mengarahkan ke *interface* detail (Contoh: Lihat Respon, Laporan Evaluasi). | Agen harus memvalidasi hak akses (*User Role*) sebelum mengizinkan `Aksi` (misal, *Vendor* hanya boleh `Lihat Respon`). | |

---

## 4.3. Submit Quotation (Surat Penawaran)

Proses pengiriman penawaran harga dan dokumen teknis/administrasi oleh vendor.

### A. Mekanisme Submit
| Fungsionalitas | Keterangan | Validasi Agen | Sumber |
| :--- | :--- | :--- | :--- |
| **Upload File** | Vendor menggunakan tombol `Choose File` untuk mengunggah dokumen penawaran. | Agen harus memastikan hanya dokumen formal yang terunggah (PDF/DOC/ZIP) dan melakukan *scanning* virus/format. | |
| **Deadline** | Penawaran harus dikirim sebelum `Tanggal Selesai Tender`. | Agen harus mencatat `TimestampSubmission` dan memvalidasi `TimestampSubmission <= Deadline`. |

### B. Hasil Evaluasi (*Output* Procurement)
| Field Data | Tipe Data | Keterangan (Dilihat oleh Procurement) | Sumber |
| :--- | :--- | :--- | :--- |
| **Administrasi** | Boolean (Checklist) | Status kelulusan/kegagalan administrasi. | |
| **Teknis** | Boolean (Checklist) | Status kelulusan/kegagalan teknis. | |
| **Harga/Biaya** | Boolean (Checklist) | Status kelulusan/kegagalan harga. | |
| **Urutan** | Numerik (Rank) | Peringkat penawaran vendor (Contoh: 1, 2, 3). | |

---

## 4.4. Aanwijzing

Penyampaian informasi dan klarifikasi pekerjaan/tender.

| Fungsionalitas | Keterangan | Data Kritis Agen | Sumber |
| :--- | :--- | :--- | :--- |
| **Undangan Card** | Notifikasi *High Priority* yang muncul sebagai *card* (Contoh: "Winner Announcement..." atau "Notification Of Evaluation Results..."). | Agen harus memprioritaskan notifikasi ini di *Dashboard*. | |
| **Detail Undangan** | Berisi detail *Aanwijzing* (Judul, Waktu, Tempat/Link). | Agen harus mengekstrak: `Aanwijzing.DateTime`, `Aanwijzing.Location/Link`. |
| **Tracking Partisipasi** | Vendor mengkonfirmasi kehadiran. | Agen mencatat *Log Event*: `AANWIJZING_CONFIRMATION(Status: Hadir/TidakHadir)`. |

---

## 4.5. Evaluasi Harga & Pengumuman

Tahapan penentuan pemenang berdasarkan penawaran.

### A. Data Harga Peserta (Tampilan Procurement)
| Field Data | Tipe Data | Keterangan | Sumber |
| :--- | :--- | :--- | :--- |
| **Nama Peserta** | String | Nama vendor yang mengikuti tender. | |
| **Harga Penawaran (Rp)** | Numerik (IDR) | Harga awal yang diajukan vendor. | |
| **Harga Terkoreksi** | Numerik (IDR) | Harga setelah koreksi aritmatika/administrasi. | |
| **Harga Negosiasi** | Numerik (IDR) | Harga final yang disepakati setelah negosiasi. | |

### B. Status & Pengumuman
| Fungsionalitas | Keterangan | Validasi Agen |
| :--- | :--- | :--- |
| **Pengumuman Pemenang** | Notifikasi resmi mengenai hasil evaluasi. | Agen harus memastikan notifikasi (misal: "Winner Announcement...") dikirim ke vendor yang menang dan yang kalah. | |
| **Invisibility** | Data harga detail vendor lain harus disembunyikan dari vendor. | Agen harus memvalidasi *User Role* sebelum menampilkan data pada 4.5.A. |

---

## 4.6. Sanggahan

Mekanisme protes formal setelah pengumuman hasil evaluasi/pemenang.

| Fungsionalitas | Keterangan | Validasi Agen | Sumber |
| :--- | :--- | :--- | :--- |
| **Akses Sanggahan** | *Interface* untuk mengajukan keberatan. | Agen harus membatasi akses ini hanya selama periode **Masa Sanggah** yang telah ditetapkan. | |
| **Form Input** | Membutuhkan alasan sanggahan (*Text Area*) dan **Upload Surat Resmi** (PDF). | Agen harus mencatat `AlasanSanggahan` dan memvalidasi `FileSanggahan.Format = PDF`. | |
| **Status Pelacakan** | Status sanggahan (Diajukan, Diproses, Diterima, Ditolak). | Agen harus memperbarui `Sanggahan.Status` dan menyimpan `RejectionReason` jika ditolak. | |

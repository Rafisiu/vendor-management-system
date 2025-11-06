# MENU_UTAMA_VMS.md - Navigasi Setelah Login (Vendor Portal)

Dokumen ini memetakan semua modul menu navigasi tingkat atas yang harus dikenali oleh Agentic AI. Modul ini merupakan *Top-Level Navigation* dalam Vendor Management System (VMS).

| No. | Nama Modul | Tipe Modul | Keterangan Fungsionalitas Kunci | Ketergantungan Data Kritis |
| :--- | :--- | :--- | :--- | :--- |
| **1.** | **Dashboard** | Monitoring | Halaman ringkasan. Menampilkan Notifikasi Prioritas Tinggi (Aanwijzing, Deadline Submit) dan status umum (Aktivitas Tender, Status Pembayaran). | Ambil data dari Modul 7 & 10. |
| **2.** | **Pengaturan Akun** | Konfigurasi | Pengelolaan kredensial login (Ubah Password) dan informasi kontak akun pengguna utama/PIC Vendor. | Data Mandiri. |
| **3.** | **Katalog** | Opsional | Melihat katalog produk/jasa (TKDN/BMP) dari perspektif *Buyer* atau vendor lain. | Data dari Modul 4. |
| **4.** | **Kelola Katalog** | Opsional | *Interface* bagi vendor untuk memasukkan, mengedit, dan mempublikasikan daftar produk dan harga mereka untuk e-Katalog (jika ada). | Data dari Profil Perusahaan (2.4 Bidang Usaha). |
| **5.** | **Respon Proses...** | Pengadaan | Modul untuk melacak dan merespons permintaan pengadaan Non-Tender: **RFI** (*Request for Information*) dan **RFQ** (*Request for Quotation*). | Data dari Admin Procurement. |
| **6.** | **Profil Perusahaan** | Registrasi | **Modul Inti E-REGISTRASI (12 Sub-Tab).** Merupakan Prasyarat wajib. Status akhir harus **"Vendor Aktif"**. | Memberi validasi (`Vendor.IsVerified=TRUE`) untuk Modul 7 & 8. |
| **7.** | **Manajemen... / Sourcing**| Pengadaan | Modul Tender/Lelang. Meliputi **Pendaftaran Pengadaan**, **Submit Quotation**, **Aanwijzing**, dan pelacakan **Evaluasi Harga**. | Tergantung pada Status Vendor Aktif (Modul 6). |
| **8.** | **Manajemen Kontrak** | Pasca-Pengadaan | Pengelolaan Kontrak yang dimenangkan. Meliputi **Negosiasi** finalisasi kontrak dan pelacakan status masa berlaku kontrak. | Membutuhkan *Output* Tender Dimenangkan dari Modul 7. |
| **9.** | **Pemesanan &....** | Transaksional | Modul untuk penerimaan dan konfirmasi **Purchase Order (PO)** yang diterbitkan *Buyer* terhadap kontrak atau item katalog. | Tergantung pada Modul 8 atau 4. |
| **10.** | **Pembayaran** | Keuangan | Pengajuan dan pelacakan *Invoice* (**Pembayaran Tagihan**). Melacak siklus status *Invoice* hingga *Dibayar*. | Membutuhkan `ContractID` (Modul 8) dan data Rekening Bank (Modul 6, Sub-tab Bank). |
| **11.** | **Riwayat** | Arsip/Log | Repositori data historis. Berisi daftar lengkap **Riwayat Pengadaan**, **Riwayat Kontrak**, dan **Riwayat Pembayaran** untuk *Audit Trail*. | Data kompilasi dari Modul 7, 8, dan 10. |

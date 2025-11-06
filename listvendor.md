5. Modul: List Vendor - Admin Procurement (Verification & Approval)
Dokumen ini menjelaskan struktur tabel, status, dan alur kerja logis yang diperlukan oleh User Role: Admin Procurement untuk meninjau dan mengelola vendor baru yang terdaftar. Data ini adalah output langsung dari Modul Profil Perusahaan (6).
5.1. Struktur Tabel Vendor (Admin View)
Tabel ini adalah interface utama bagi Admin untuk melacak dan mengendalikan proses E-Registrasi.
Field	Nama Kolom	Tipe Data	Keterangan Fungsionalitas	Sumber Data Agent
1.	No	Integer	Nomor Urut Baris (Otomatis).	System Generated.
2.	Nama Perusahaan	String	Nama Badan Usaha vendor yang terdaftar.	Profil Perusahaan (2.1).
3.	NPWP	String	Nomor Pokok Wajib Pajak vendor.	Profil Perusahaan (2.1).
4.	Bidang Usaha	String	Bidang Usaha utama vendor (dapat menampilkan hingga 2 bidang teratas).	Profil Perusahaan (2.4).
5.	Kota	String	Kota Domisili Perusahaan (diambil dari alamat resmi).	Profil Perusahaan (2.1 Alamat).
6.	Status Dokumen	Enum/String	Indikator kelengkapan semua file yang di-upload dan data isian wajib.	Kompilasi dari Profil Perusahaan (2.5 & 2.12).
7.	Status Approval	Enum/String	Status verifikasi vendor saat ini dalam siklus Approval Admin.	Status System Workflow (Lihat 5.2.B).
8.	Tanggal Daftar	Date	Tanggal Vendor menyelesaikan proses pengajuan awal (Submit Profil).	System Timestamp.
9.	Aksi	Tombol Aksi	Opsi tindakan yang dapat dieksekusi Admin (Lihat 5.2.C).	User Action oleh Admin.
Export to Sheets
5.2. Detail Status & Logika Aksi (Critical Logic)
Agentic AI harus memodelkan state machine berdasarkan Status dan Aksi berikut untuk memicu workflow yang benar.
A. Status Dokumen (Logic)
Status ini menentukan kelayakan vendor untuk dilanjutkan ke proses Approval.
Nilai Status (Contoh)	Indikator Visual	Kondisi Logika (Agent Check)	Implikasi Terhadap Aksi Admin
✅ Lengkap	Hijau	Semua 12 sub-tab Profil Perusahaan telah terisi dan semua dokumen wajib ter-upload (2.12 = 100% checklist terpenuhi).	Memungkinkan Aksi ✅ Approve dan ❌ Tolak.
⚠️ Tidak Lengkap	Kuning	Ada data/dokumen Non-Kritis yang kurang, tetapi data legalitas utama sudah valid.	Memungkinkan Aksi 🔍 Detail, ✏️ Minta Revisi.
❌ Tidak Lengkap	Merah	Dokumen Legalitas Utama (SIUP, Akta Pendirian, Laporan Keuangan) hilang/tidak valid.	Hanya Memungkinkan Aksi 🔍 Detail, ✏️ Minta Revisi.
Export to Sheets
B. Status Approval (Workflow State)
Status ini mencerminkan posisi vendor dalam Verification Flow (Merujuk pada Flow Modul 2).
Nilai Status (Contoh)	Indikator Visual	Tahapan Workflow	Aksi Admin Terakhir
🟠 Menunggu Verifikasi	Oranye	Vendor baru mengajukan data (Submit Profile), menunggu peninjauan awal.	None
🟢 Siap Diapprove	Hijau	Data telah ditinjau (Audited) oleh Admin dan dianggap valid serta memenuhi syarat untuk diaktifkan.	Aksi terakhir adalah 🔍 Detail oleh Admin.
🔴 Revisi Diperlukan	Merah	Admin telah mengirim Catatan Koreksi spesifik ke vendor karena ketidaklengkapan/ketidakvalidan data.	Aksi terakhir adalah ✏️ Minta Revisi oleh Admin.
✅ Approved	Hijau Tebal	Proses verifikasi Selesai. Vendor secara resmi Aktif (Final State).	Aksi terakhir adalah ✅ Approve oleh Admin.
Export to Sheets
C. Aksi (Triggers for Agent)
Setiap tombol adalah pemicu perubahan status workflow.
Aksi	Fungsi Pemicu	Target Status Approval Selanjutnya	Data Kritis yang Diperlukan
🔍 Detail	Membuka interface Profil Perusahaan (Modul 6) vendor dalam mode Read-Only / Audit.	Status tidak berubah.	VendorID
✅ Approve	Mengesahkan vendor dan mengaktifkannya di sistem.	✅ Approved(Final).	Pengecekan Status Dokumen harus ✅ Lengkap.
❌ Tolak	Menolak pendaftaran vendor secara permanen.	❌ Rejected(Final).	Memerlukan input RejectionReason(TextArea) dari Admin.
✏️ Minta Revisi	Mengirim notifikasi dan Catatan Koreksispesifik per field ke vendor.	🔴 Revisi Diperlukan.	Memerlukan input CorrectionNotes(Structured Data) per field yang salah/kurang.


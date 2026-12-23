# SASE Portal

Fase 12 development aplikasi sensus, kelas pengajian, absensi, ketuntasan Hasda/ASAD, rekap, dan penggabungan data duplikat.

## Fitur utama

- Login Superadmin dan Admin/Wali Kelas menggunakan Supabase Auth.
- Satu Admin dapat mengampu beberapa kelas dengan pembatasan Row Level Security.
- Data sensus dengan tanggal lahir opsional dan ekspor daftar sensus ke PDF siap cetak (satu halaman lanskap, dikelompokkan per kategori dan jenis kelamin).
- Rekap absensi per warga dapat disaring per bulan, kelas, dan status, serta diurutkan dari tanggal terlama atau terbaru.
- Satu jamaah dapat mengikuti banyak kelas pengajian.
- Jadwal pengajian terhubung langsung ke absensi.
- Absensi default Alpa dan Pengajian Umum dikelompokkan berdasarkan kategori sensus.
- Target Hasda dan ASAD per bulan beserta penyusulan mandiri.
- Rekap seluruh sesi, persentase kehadiran, detail, edit, hapus, dan ekspor Excel.
- Pengelolaan akun Admin dan penugasan kelas.
- Sinkronisasi realtime antarperangkat.

## Fase 4: kesiapan operasional

- Progressive Web App yang dapat dipasang di layar utama smartphone.
- Service worker dan app shell untuk membuka aplikasi yang sudah pernah dimuat ketika offline.
- Cache data terakhir dipisahkan per akun pengguna.
- Indikator koneksi dan waktu sinkronisasi terakhir.
- Draft absensi tersimpan otomatis di perangkat dan dipulihkan ketika halaman dibuka kembali.
- Pengiriman final absensi tetap membutuhkan koneksi agar data masuk ke Supabase.
- Backup lengkap dalam format JSON melalui Pengaturan Admin.
- Riwayat aktivitas untuk perubahan jamaah, jadwal, sesi absensi, ketuntasan materi, dan penugasan Admin.
- Konfigurasi SPA redirect untuk Cloudflare Pages/Netlify melalui `public/_redirects`.

## Fase 5: pemantauan kehadiran dan tindak lanjut

- Deteksi jamaah dengan persentase hadir di bawah 70%, Alpa dua kali, atau Alpa berturut-turut.
- Prioritas otomatis untuk kehadiran di bawah 50% atau Alpa tiga sesi berturut-turut.
- Catatan tindak lanjut per jamaah, kelas, dan bulan.
- Status: belum ditindaklanjuti, sudah dihubungi, perlu kunjungan, dan selesai.
- Tanggal tindak lanjut berikutnya dan indikator jatuh tempo.
- Tombol WhatsApp bagi jamaah yang memiliki nomor telepon.
- Ringkasan jamaah perlu perhatian pada Dashboard.

## Fase 6: laporan bulanan dan tutup periode

- Laporan evaluasi per kelas dan per bulan.
- Ringkasan sesi, kehadiran, Hasda, ASAD, dan tindak lanjut terbuka.
- Ekspor ringkasan kelas dan detail per jamaah ke PDF.
- Checklist kesiapan sebelum periode ditutup.
- Superadmin dapat menutup atau membuka kembali periode.
- Periode tertutup dikunci pada aplikasi dan database.


## Fase 7: kenaikan kelas dan histori keanggotaan

- Kenaikan atau mutasi banyak jamaah sekaligus.
- Rekomendasi alur Playgroup sampai Pra Nikah.
- Kelas tambahan seperti Pengajian Umum, Pengajian Ibu-Ibu, Usia Istimewa, dan 5 Unsur tetap dipertahankan.
- Kategori sensus dapat disesuaikan otomatis berdasarkan kelas tujuan.
- Setiap perubahan menyimpan tanggal efektif, jenis perubahan, catatan, dan pengguna yang memproses.
- Riwayat dapat dicari, difilter, dan diekspor ke Excel.
- Laporan bulanan merekonstruksi keanggotaan kelas sesuai akhir bulan agar kenaikan kelas tidak mengubah laporan lama.


## Fase 8: status aktif dan arsip jamaah

- Jamaah dapat dipindahkan ke arsip tanpa menghapus data absensi, ketuntasan materi, atau laporan lama.
- Alasan nonaktif mencakup pindah domisili, berhenti mengikuti pengajian, selesai pembinaan, meninggal dunia, data ganda, dan lainnya.
- Kelas aktif dilepas saat jamaah diarsipkan agar tidak muncul pada absensi baru.
- Jamaah dapat diaktifkan kembali sekaligus dipilihkan kelas yang akan diikuti.
- Setiap perubahan menyimpan tanggal efektif, alasan, catatan, kelas terkait, dan pengguna yang memproses.
- Laporan bulanan merekonstruksi status aktif serta keanggotaan pada akhir bulan, sehingga pengarsipan baru tidak mengubah laporan lama.
- Perubahan status langsung dari form sensus dibatasi; seluruh perubahan harus melalui menu Status & Arsip.


## Fase 9: data keluarga dan kontak wali

- Mengelompokkan beberapa jamaah dalam satu data keluarga tanpa menggandakan data sensus.
- Menyimpan nama keluarga, alamat, catatan, hubungan anggota, dan kontak keluarga utama.
- Menyimpan beberapa kontak wali untuk setiap jamaah dengan satu kontak utama.
- Wali ditautkan ke data warga yang sudah ada sehingga nama dan nomor WhatsApp mengikuti Data Sensus.
- Kepala keluarga, suami, atau ayah dapat ditetapkan sebagai wali dirinya sendiri.
- Admin dapat melihat keluarga dan kontak wali hanya untuk jamaah dari kelas yang diampunya.
- Superadmin dapat menambah, mengubah, dan menghapus keluarga serta kontak wali.
- Tombol WhatsApp pada Tindak Lanjut otomatis memakai nomor wali utama ketika nomor jamaah kosong.
- Data keluarga dan wali ikut masuk backup JSON, cache offline, Realtime, dan Riwayat Aktivitas.


## Fase 10: navigasi, pagination, materi, dan PDF

- Sidebar dikelompokkan menjadi subnavigasi agar lebih ringkas.
- Pagination 10/15 baris pada tabel data utama.
- Materi jadwal dapat ditambah secara dinamis beserta keterangan.
- Form absensi memiliki filter Laki-laki/Perempuan dan kolom materi sambung/keterangan.
- Admin dapat menambahkan jadwal hanya untuk kelas yang diampunya.
- Daftar warga yang belum tuntas Hasda/ASAD dapat dijadikan pesan follow-up siap tempel ke grup WhatsApp.
- Jadwal ditampilkan sebagai kalender bulanan: tiap tanggal menunjukkan titik per jadwal, dan memilih tanggal membuka daftar jadwal hari itu di panel samping.
- Jadwal dapat diisi jam mulai dan jam selesai. Keduanya opsional; jadwal lama yang dibuat sebelum kolom ini ada tetap tampil tanpa jam.
- Jadwal dapat diubah dan dibatalkan, termasuk jadwal yang sudah lewat agar tidak terus muncul sebagai belum diabsen.
- Ambang Tindak Lanjut menggunakan minimal 4 kali Alpa.
- Laporan Bulanan dapat diunduh sebagai PDF rapi.
- Ringkasan kategori sensus per jenis kelamin tampil sebagai infografis batang bertumpuk pada Data Sensus dan Laporan Bulanan; PDF bulanan tetap memakai tabel.


## Fase 12: penggabungan data duplikat

Tombol **Data Duplikat** pada halaman Data Sensus dapat menggabungkan dua data yang terdeteksi mirip. Superadmin memilih data utama, memeriksa profil akhir, lalu sistem memindahkan kelas, absensi, ketuntasan materi, tindak lanjut, kontak wali, serta histori dalam satu transaksi.

Aturan konflik utama:

- Absensi pada sesi yang sama mempertahankan status terbaik: Hadir → Sakit → Izin → Alpa.
- Kelas dari kedua data digabung tanpa duplikasi.
- Ketuntasan Hasda/ASAD pada bulan yang sama digabung satu kali.
- Tindak lanjut yang belum selesai tidak tertimpa status selesai.
- Jika kedua data berada di keluarga berbeda, keluarga data utama dipertahankan dan konflik dicatat.
- Snapshot lengkap data yang dihapus disimpan pada Riwayat Penggabungan.

## Fase 11: pilot dan hardening

- Deteksi kandidat data duplikat dari nama, tanggal lahir, dan nomor WhatsApp tanpa menggabungkan data secara otomatis.
- Absensi memakai nomor revisi agar dua Admin tidak saling menimpa sesi yang sama.
- Penyimpanan sesi dan seluruh status jamaah dilakukan dalam satu transaksi database.
- Draft absensi langsung diamankan saat tab disembunyikan, halaman ditutup, atau filter sesi diganti.
- Tombol simpan sticky pada smartphone dan peringatan ketika ada perubahan dari perangkat lain.
- Jamaah yang sudah pindah kelas atau diarsipkan tetap dipertahankan saat sesi historis diedit.

## Menjalankan project

```bash
npm install
cp .env.example .env
npm run dev
```

Untuk Windows Command Prompt:

```bat
copy .env.example .env
```

Project menyertakan `.npmrc` yang mengarah ke registry publik:

```text
https://registry.npmjs.org/
```

## Menghubungkan Supabase

Pastikan `.env` berisi:

```env
VITE_DEMO_MODE=false
VITE_SUPABASE_URL=https://PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Jalankan migration secara berurutan:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_enable_realtime.sql`
3. `supabase/migrations/003_bulk_import_jamaah.sql`
4. `supabase/migrations/004_optional_birth_date.sql`
5. `supabase/migrations/005_operational_reliability.sql`
6. `supabase/migrations/006_attendance_follow_up.sql`
7. `supabase/migrations/007_monthly_reporting.sql`
8. `supabase/migrations/008_class_progression.sql`
9. `supabase/migrations/009_jamaah_lifecycle.sql`
10. `supabase/migrations/010_family_guardian_contacts.sql`
11. `supabase/migrations/011_navigation_pagination_material_pdf.sql`
12. `supabase/migrations/012_pilot_hardening.sql`
13. `supabase/migrations/013_duplicate_merge.sql`
14. `supabase/migrations/014_admin_account_management.sql`
15. `supabase/migrations/015_admin_schedule_creation.sql`
16. `supabase/migrations/016_integrity_hardening.sql`
17. `supabase/migrations/017_link_guardians_to_jamaah.sql`
18. `supabase/migrations/018_general_attendance_breakdown.sql`
19. `supabase/migrations/019_general_attendance_weekday_statuses.sql`

Untuk project yang sudah menjalankan migration 001–017, jalankan migration 018 lalu 019. Jika migration 018 sudah aktif, cukup jalankan migration 019.

Migration 021 memberi Admin izin mengubah dan membatalkan jadwal kelas yang diampunya, melengkapi migration 015 yang sebelumnya hanya mengizinkan pembuatan. Migration 018 menambahkan relasi sesi otomatis, sedangkan migration 019 membatasi pembuatannya pada Pengajian Umum hari Senin/Rabu dan menyalin status lengkap Hadir, Izin, Sakit, serta Alpa ke rekap Pra Remaja, Remaja, dan Pra Nikah. Migration 017 tetap diperlukan untuk relasi wali antarwarga, migration 016 untuk penyimpanan warga dan absensi transaksional, migration 015 agar Admin dapat membuat jadwal kelasnya sendiri, migration 013 untuk penggabungan data duplikat, dan migration 012 untuk perlindungan konflik edit absensi.

## Edge Function pembuatan Admin

```bash
supabase functions deploy invite-admin --no-verify-jwt
```

Function tetap memeriksa access token dan role Superadmin di dalam function.

## Build produksi

```bash
npm run typecheck
npm run build
npm run preview
```

Folder hasil build berada di `dist/`.

## Catatan PWA dan offline

- Service worker hanya didaftarkan pada production build, bukan saat `npm run dev`.
- Uji instalasi PWA melalui `npm run build` lalu `npm run preview`, atau setelah deploy melalui HTTPS.
- Data terakhir dapat dibaca saat offline setelah aplikasi pernah berhasil dimuat oleh akun tersebut.
- Cache itu juga menjadi **tampilan pertama saat online**: isi halaman langsung terisi dari data terakhir, lalu diperbarui diam-diam setelah bootstrap selesai. Sebelumnya cache hanya dipakai bila pengambilan gagal, jadi pembukaan pertama selalu menampilkan halaman kosong selama seluruh tabel diunduh.
- Draft absensi disimpan lokal, tetapi tombol Simpan Absensi membutuhkan koneksi untuk mengirim ke Supabase.
- Cache lokal menggunakan kunci berbeda untuk setiap user agar data Superadmin tidak tampil pada akun Admin di perangkat yang sama.

## Struktur penting

```text
src/
  components/      layout dan komponen UI
  contexts/        autentikasi dan state data
  data/            demo store dan repository Supabase
  hooks/           status koneksi dan instalasi PWA
  lib/             utility, cache offline, PWA, Supabase client
  pages/           halaman aplikasi
  types/           domain TypeScript
public/
  manifest.webmanifest
  sw.js
  offline.html
supabase/
  migrations/
  functions/
```

## Batas fase saat ini

- Draft offline belum dikirim otomatis sebagai antrean background; pengguna menekan Simpan setelah koneksi kembali.
- Keadaan itu dinyatakan langsung di layar: saat offline tombol berbunyi `Simpan nanti · offline`, dan setelah koneksi pulih muncul ajakan `Kirim sekarang`. Pengiriman sengaja tetap manual agar `expectedRevision` selalu segar dan absensi pengguna lain tidak tertimpa.
- Backup JSON dapat diunduh, tetapi restore otomatis belum tersedia.
- Perubahan kelas sebelum migration 008 dijalankan tidak memiliki histori otomatis dan tidak dapat direkonstruksi.
- Status nonaktif yang dibuat sebelum migration 009 tidak memiliki alasan, tanggal efektif, atau kelas terakhir otomatis.
- Data keluarga dan kontak wali baru tersedia setelah migration 010; data lama perlu dilengkapi secara bertahap.
- Materi kustom dan keterangan sesi baru tersimpan di Supabase setelah migration 011.
- PDF Laporan Bulanan dibuat langsung di browser; tabel yang sangat besar dapat menghasilkan beberapa halaman.
- Penggabungan kandidat duplikat belum tersedia; fase 11 hanya mendeteksi dan membandingkan agar histori tidak terhapus secara keliru.
- Belum ada automated end-to-end test dan deployment produksi karena membutuhkan akun hosting pengguna.

## Fase 13 — Manajemen Akun Admin

Setelah migration 001–013 aktif, jalankan `supabase/migrations/014_admin_account_management.sql`, lalu deploy Edge Function `invite-admin` dan `manage-admin`.

Fitur fase ini mencakup status aktif/nonaktif Admin, login terakhir, reset password sementara, kewajiban ganti password, pemindahan penugasan kelas, dan perlindungan agar kelas tidak kehilangan wali.

## Perubahan istilah versi 0.13.2

- Nama aplikasi yang tampil ke pengguna: **SASE Portal**.
- Data utama menggunakan istilah **Warga**.
- Pada konteks kelas digunakan istilah **Anggota Kelas**.
- Pada konteks absensi dan laporan sesi digunakan istilah **Peserta**.
- Nama tabel, tipe TypeScript, route, dan migration yang masih memakai `jamaah` tidak diubah agar kompatibilitas Supabase tetap terjaga.
- Laporan Pencapaian KBM bulanan: grafik kehadiran per generus untuk pertemuan dengan orang tua, dapat diekspor PDF dan diterbitkan sebagai tautan publik `/kbm/<token>`.
- Metadata Open Graph untuk WhatsApp/media sosial berada di `index.html`, dan gambar previewnya memakai `public/logo.jpg` — berkas yang sama dengan favicon, ikon PWA, dan lencana di sidebar.

## Penyesuaian operasional Admin

- Filter absensi dapat dibatasi ke Laki-laki atau Perempuan tanpa menyembunyikan data gender lain dari sesi yang sama.
- Materi sambung/keterangan dapat dicatat saat mengisi absensi dan ikut tersimpan pada rekap historis.
- Admin dapat membuat jadwal hanya untuk kelas aktif yang ditugaskan kepadanya.
- Admin juga dapat mengubah dan membatalkan jadwal kelas yang diampunya, selama bulan tersebut belum ditutup.
- Halaman **Keluarga & Wali** menjadi daftar lengkap warga aktif pada kelas Admin, termasuk profil, kelas, keluarga, dan kontak.
- Komposisi sensus pada Laporan Bulanan Admin mengikuti cakupan kelas yang diampu; laporan global tetap hanya tersedia bagi Superadmin.

## Fase 23 — Musyawarah

Setelah migration 001–022 aktif, jalankan `supabase/migrations/023_musyawarah.sql`.

- Notulensi diisi sebagai daftar bahasan, bukan karangan bebas: tiap bahasan punya kolom **Bahasan**, **Keputusan**, lalu baris tugas dengan penanggung jawab dan batas tanggal.
- Penanggung jawab wajib diisi dan dipilih dari data warga, supaya tugasnya dapat ditagih kepada orang tertentu.
- Daftar **Tugas Belum Selesai** menghimpun tugas dari seluruh musyawarah, dapat disaring per penanggung jawab dan dicentang langsung. Batas tanggal terdekat di atas, yang lewat batas ditandai terlambat, yang tanpa batas tanggal di paling bawah.
- Menyunting notulensi tidak menghapus centang "selesai" yang dibuat setelahnya.
- Periode yang sudah ditutup mengunci isi notulensi bulan itu, tetapi tidak mengunci pencentangan tugasnya — tugas dari musyawarah bulan lalu masih dikerjakan bulan ini.
- **Daftar Notulensi** adalah tabel 10 baris per halaman: chip tanggal, judul, penanda **Hari ini** / **Kemarin** / **3 hari lalu**, jumlah bahasan, dan hitungan tugas selesai. Klik judulnya untuk membuka modal **Detail Notulensi** beserta bahasan, keputusan, dan centang tugasnya.
- Tombol **Ekspor PDF** (di baris tabel maupun di modal detail) mengunduh satu berkas berisi seluruh bahasan, keputusan, dan tugasnya lengkap dengan penanggung jawab, batas tanggal, dan status, untuk dibagikan lewat WhatsApp. Tidak ada tautan publik untuk notulensi: isinya nama warga beserta tugasnya, bukan laporan yang memang ditujukan ke luar seperti Laporan KBM.
- Seluruh menu terbatas untuk Superadmin, dan datanya ikut masuk backup JSON, cache offline, Realtime, serta Riwayat Aktivitas.
- Modul Notulensi lama (fase 20) sudah dihapus permanen oleh migration 022; fase ini membuat modul baru, bukan memulihkan data lama.


## Fase 26 — Akses Wali

Setelah migration 001–025 aktif, jalankan `supabase/migrations/026_akses_wali.sql`.

- Orang tua melihat absensi tanggungannya sendiri lewat tautan rahasia `/wali/<token>`, **tanpa akun dan tanpa login**.
- Tanggungan diambil dari kontak wali (`guardian_contacts.guardian_jamaah_id`), bukan dari tabel Keluarga. Satu wali cukup satu tautan walaupun anaknya tiga, dan dirinya sendiri ikut ditampilkan.
- Tombol **Aktifkan Akses**, **Tautan Baru**, dan **Cabut** ada di kolom Aksi halaman Keluarga & Wali, hanya untuk Superadmin dan hanya pada warga yang tercatat sebagai wali warga lain.
- Begitu diaktifkan, modal **Tautan Akses Wali** menampilkan alamat lengkapnya dengan tombol Salin dan Kirim via WhatsApp.
- Tautan dikirim lewat tombol WhatsApp yang sudah memakai nomor wali. Token tidak pernah ikut bootstrap, jadi mengirim ulang berarti membuat tautan baru dan mematikan tautan lama.
- Halaman wali hanya menampilkan anggota aktif, tidak memuat bootstrap, dan tidak membuka kanal Realtime.
- Tautan adalah kuncinya: siapa pun yang menerima tautannya dapat melihat data keluarga itu. Pakai tombol Cabut bila tautan tersebar.

## Fase 27 — Rentang tampilan Akses Wali

Setelah migration 001-027 aktif, jalankan `supabase/migrations/028_wali_rentang_tampilan.sql`.

- Rentang absensi yang dilihat wali dapat diatur **per tautan**: Bulan ini, Bulan lalu, 3 bulan terakhir (bawaan), 6 bulan terakhir, atau Rentang sendiri (bulan awal sampai bulan akhir).
- Empat pilihan pertama **ikut berjalan tiap bulan**. Tautan ber-"Bulan lalu" yang dikirim bulan Oktober menampilkan September, dan pada Desember menampilkan November dengan sendirinya — tidak ada yang perlu diperbarui.
- Tombol **Rentang** di kolom Aksi halaman Keluarga & Wali mengubah rentang tautan yang sudah tersebar **tanpa mematikannya**. Orang tua melihat perubahannya saat membuka tautan itu lagi.
- Pilihan rentangnya juga tampil di modal **Tautan Akses Wali** begitu tautan dibuat, lengkap dengan pratinjau bulan yang akan terlihat.
- Semua rentang dipotong per **bulan penuh**, jadi bulan tertua tidak lagi tampil separuh seperti pada batas 3 bulan versi sebelumnya.
- Rentangnya ikut bootstrap, tokennya tetap tidak. Tautan yang dibuat sebelum migration ini tetap berjalan dengan bawaan 3 bulan terakhir.

## Fase 28 — Rekap grafik di halaman wali

Tidak ada migration baru; seluruh perubahan di sisi tampilan.

- Tiap anggota keluarga dibuka dengan **bar bertumpuk Hadir/Izin/Sakit/Alpa** beserta angka dan persentasenya, bukan daftar tanggal.
- Daftar tanggal per bulan tetap ada, **terlipat** di balik judul bulannya yang sudah memuat ringkasan ("4 pengajian · 3 hadir · 1 izin"). Orang tua tetap bisa menanyakan ketidakhadiran pada tanggal tertentu.
- Grafiknya memakai `.composition-split` yang sudah dipakai komposisi gender dan `attendanceCounts()` dari `src/lib/utils.ts`, jadi tidak ada penghitung status kedua di projek ini.
- Nama dan angka selalu ikut ditulis di legenda: empat bidang warna saja tidak terbedakan pada layar monokrom maupun bagi pengguna buta warna.

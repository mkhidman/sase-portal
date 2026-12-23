## Belum dirilis

- **Daftar Notulensi jadi tabel ringkas, bukan kartu yang membuka seluruh isinya sekaligus**: satu baris per musyawarah berisi chip tanggal (angka + bulan), judul, penanda **Hari ini** / **Kemarin** / **3 hari lalu**, jumlah bahasan, dan hitungan tugas selesai. Klik judulnya untuk membuka modal **Detail Notulensi** beserta bahasan, keputusan, centang tugas, dan tombol Ekspor PDF / Edit / Hapus. Mengikuti pola yang sudah dipakai Daftar Keluarga: 10 baris per halaman, jadi tinggi halaman tidak lagi bergantung berapa bahasan tiap musyawarah.
- Sebelumnya tanggalnya hanya satu baris kecil yang menyatu dengan jumlah bahasan dan tugas, dan seluruh bahasan tiap musyawarah terender sekaligus di halaman — dua musyawarah berdekatan tampak sama persis, dan daftarnya tidak bisa dipindai.
- Pengambilan bahasan beserta tugasnya dipusatkan di satu `topicsOf()` yang dipakai bersama modal detail, formulir edit, dan ekspor PDF — ketiganya dulu menyalin urutan `sortOrder` yang sama masing-masing.
- `relativeDayLabel()` ditaruh di `src/lib/calendar.ts` beserta tesnya. Perbandingannya per tanggal kalender (`differenceInCalendarDays`), bukan selisih 24 jam — dua catatan yang terpaut beberapa jam melewati tengah malam tetap harus terbaca "Kemarin".
- **Tombol Ekspor PDF pada tiap notulensi**: satu berkas berisi seluruh bahasan, keputusan, dan tugasnya beserta penanggung jawab, batas tanggal, dan status centangnya, siap dibagikan lewat WhatsApp. Memakai penulis PDF yang sudah ada, tanpa dependensi baru.
- PDF-nya disusun sebagai **blok teks mengalir, bukan tabel**: sel tabel di penulis PDF ini memotong isinya pada baris ketiga dengan elipsis, dan yang terpotong justru keputusan musyawarahnya. Blok mengalir ikut berpindah halaman sendiri.
- `wrapText` dan pengunduhan berkas PDF kini dibagi dari `monthlyReportPdf.ts` (`downloadPdfBytes`), bukan disalin untuk ketiga kalinya — laporan bulanan dan laporan KBM ikut memakainya.
- **Tidak ada tautan publik untuk notulensi**, berbeda dari Laporan KBM. Isi notulensi adalah nama warga beserta tugas yang dibebankan kepadanya; itu catatan internal pengurus, bukan laporan yang memang ditujukan ke orang tua. Tidak ada tabel, migration, atau RPC baru.

- **Kalimat pengantar dan kotak keterangan dihapus** di tiga halaman atas permintaan pemakainya. Jadwal Pengajian kehilangan kalimat di bawah judul; Absensi Kelas kehilangan empat teks (status awal Alpa, materi reguler, pemantauan bulanan Hasda/ASAD, dan penyalinan otomatis Pengajian Umum Senin/Rabu); Ketuntasan Hasda & ASAD kehilangan kalimat di bawah judul beserta kotak daftar kategorinya.
- Blok notice materi di Absensi Kelas dihapus seluruhnya, bukan hanya teksnya: isinya adalah ternary dua cabang, dan membuang salah satu teks saja menyisakan kotak kosong yang tetap terender. `isMandatoryMaterial` jadi menganggur di berkas itu dan ikut dilepas dari importnya; fungsinya sendiri masih dipakai di tempat lain.
- Yang hilang hanya penjelasan di layar — seluruh aturannya tetap berjalan. Penyalinan otomatis Pengajian Umum Senin/Rabu, penandaan tuntas Hasda/ASAD, dan batasan Admin yang hanya boleh menjadwalkan kelas yang diampunya kini berlaku tanpa satu pun keterangan yang memberitahukannya.

- **Warga yang belum terikat keluarga atau wali kini terbaca langsung dari daftarnya**, tanpa membuka detail satu per satu: tabel Data Warga dan Wali menampilkan lencana **Tanpa keluarga** dan **Tanpa wali**, dan centang **Hanya yang belum lengkap** menyaring daftarnya beserta hitungan di kaki tabel.
- Sebelum ini tidak ada penanda sama sekali. Lencana **Belum ada kontak** yang sudah ada menjawab pertanyaan lain: ia hanya menyala ketika warga tidak punya nomor sendiri **dan** tidak punya wali bernomor, jadi warga yang nomornya terisi tapi belum masuk keluarga manapun tampil persis seperti yang sudah lengkap. Kartu statistik "Warga Terhubung" memberi angkanya, tidak pernah namanya.
- Keduanya dibaca dari data yang sudah ada di halaman: `membershipByJamaah` untuk keluarga, dan satu `Set` baru dari `guardianContacts` untuk wali. Tidak ada kueri, tabel, atau kolom baru.
- Lencananya dibungkus `.row-badges` yang lebih kecil dari `.badge` umum dan berjarak dari baris di atasnya. Aturannya sengaja dibatasi pada tabel itu — `.badge` dipakai di hampir seluruh halaman dan mengecilkannya di satu tempat akan mengecilkannya di semua tempat.
- Untuk Admin kelas, tabel ini hanya memuat warga dari kelas yang diampunya, jadi saringan ini tidak pernah menampilkan warga di luar itu. Hitungan lengkapnya hanya terlihat oleh Superadmin.

- **Halaman Laporan Pencapaian KBM** (`/laporan-kbm`), menggantikan penyusunan manual tiap bulan untuk pertemuan dengan orang tua: per kelas pembinaan generus ditampilkan jumlah pertemuan, grafik batang kehadiran tiap generus, dan rata-rata kelas. Bisa diekspor PDF dan diterbitkan sebagai tautan publik.
- **Penyebut persentase adalah sesi yang nama generusnya tercatat, bukan jumlah pertemuan kelas.** Generus yang baru masuk pertengahan bulan tidak hadir pada sesi sebelum ia terdaftar; menghitungnya sebagai mangkir tidak memunculkan error apa pun, hanya angka yang jauh lebih buruk dari kenyataan — dan angka itu dibacakan di depan orang tuanya. Aturannya ada di `src/lib/kbmReport.ts` beserta tesnya.
- Daftar generus memakai potret akhir bulan (`jamaahSnapshotsAsOfDate`), jadi yang naik kelas sesudahnya tetap muncul di kelas lamanya pada laporan bulan itu.
- Kelas yang dilaporkan diturunkan dari **alur kenaikan kelas yang sudah ada** (`CLASS_PROGRESSION`), bukan daftar nama yang ditulis ulang — menambah kelas ke alurnya otomatis ikut terbawa. Ada centang untuk ikut menampilkan Pengajian Umum, 5 Unsur, dan kelas lain. Kelas tanpa pertemuan pada bulan itu tidak dicetak.
- PDF-nya memakai penulis PDF yang sudah ada, tanpa dependensi baru. Lebar batang menyesuaikan jumlah generus dan kelasnya dipecah jadi beberapa blok kalau sudah mentok — Pra Nikah berisi 30-an generus dan tanpa itu batangnya menjorok keluar halaman tanpa peringatan.
- **Tautan publik menyimpan hasil laporan, bukan izin membaca tabel** (migration `031_tautan_laporan_kbm.sql`). Dua sebabnya: aturan perhitungannya hidup di `src/lib` dan menulis ulangnya dalam SQL berarti dua salinan yang pasti berbeda suatu saat; dan angka yang sudah dibagikan ke orang tua tidak boleh berubah sendiri ketika absensi bulan itu dikoreksi kemudian. Menerbitkan ulang adalah tindakan sadar, dan tokennya dipertahankan supaya tautan yang sudah tersebar tetap hidup.
- Halaman publiknya (`/kbm/<token>`) di luar `ProtectedRoute` dan **tidak memakai `useData`**, sama seperti halaman wali: lewat bootstrap, satu kunjungan orang tua mengunduh seluruh tabel ke HP-nya. Isinya hanya nama generus dan persentase kehadiran — tidak ada nomor telepon, alamat, atau tanggal lahir.
- Payload publiknya juga **tanpa pengenal internal**: `jamaahId` dan `classId` dibuang saat menerbitkan. Keduanya hanya dipakai sebagai kunci daftar di layar, dan pembuangannya dilakukan di `repository.ts` — batas tempat data meninggalkan aplikasi — supaya pemanggil berikutnya tidak perlu ingat membersihkannya sendiri.

- **Tiga tabel disederhanakan dengan pola yang sama**: baris ringkas, klik nama untuk detail, aksi rapat di tepi kanan. Data Sensus (Warga, Kategori → Warga, Aksi dan hanya warga aktif), Status & Arsip (Kategori dan Kelas aktif/terakhir dibuang), serta Keluarga & Wali.
- **Daftar Keluarga** dari kartu yang membuka seluruh anggotanya sekaligus menjadi tabel 10 baris per halaman; anggotanya pindah ke modal **Detail Keluarga** beserta tombol Edit dan Hapus. Dengan 30 keluarga, tinggi halaman kini tetap dan tidak lagi bergantung berapa anggota tiap keluarga. `membersOfFamily()` dipakai bersama tabel dan modal supaya hitungan "5 orang" tidak bisa berbeda dari isi modalnya.
- **Data Warga dan Wali** turun dari enam kolom ke tiga. Profil, kelas, keluarga, dan daftar kontak wali pindah ke modal **Detail Warga & Wali**, bersama empat tombol pengelolaan akses wali yang dulu berjejal di tiap baris. WhatsApp sengaja tetap di baris: itu satu-satunya aksi yang dipakai berurutan untuk banyak orang.
- Status wali kini terbaca tanpa membaca daftarnya: warga tanpa wali menampilkan lencana **Belum ada wali** dan tombol primer **Tambah Wali**, yang sudah punya menampilkan tombol redup **Tambah Wali Lain**. Tombolnya **tidak** disembunyikan ketika wali sudah ada — ia satu-satunya jalan menambah wali kedua, dan kartu Daftar Keluarga sendiri menjanjikan satu warga boleh punya beberapa kontak wali.
- Kalimat pengantar di Data Sensus, Status & Arsip, dan Keluarga & Wali dihapus, begitu juga tombol **Ekspor Riwayat** serta **Ekspor Ringkasan** beserta fungsi, ikon, dan `personMap` yang jadi menganggur karenanya.
- CSS kartu keluarga yang ikut mati dibuang: `.family-card-grid`, `.family-card`, headernya, `.family-card-actions`, `.family-empty`, `.family-icon`, dan satu aturan media query.

- **"Lepas dari kelas" pada Kenaikan & Mutasi** (migration `030_lepas_kelas_dan_kategori.sql`): melepas warga dari satu kelas **tanpa kelas tujuan**, sekaligus menetapkan kategori sensusnya, lengkap dengan tanggal efektif dan riwayat. Kasus yang memaksanya ada adalah warga Pra Nikah yang menikah — kelas Pra Nikah-nya lepas, ia hanya ikut Pengajian Umum, kategorinya jadi Menikah.
- Sebelum ini satu-satunya jalan adalah mengubah kategori lewat form Data Sensus, dan **itu tidak menulis riwayat apa pun**. Akibatnya `jamaahSnapshotsAsOfDate()` tidak punya apa-apa untuk diputar mundur: kategori Menikah dikecualikan dari target Hasda/ASAD, jadi penyebut ketuntasan bulan-bulan yang sudah dicetak ikut bergeser tanpa satu pun pesan di layar. Menutup periode tidak melindungi — penjaga periode tertutup tidak dipasang pada tabel `jamaah`.
- Memindahkan warga ke kelas Pengajian Umum sebagai "kelas tujuan" sengaja **tidak** dipakai: kelas itu diikuti semua kategori, dan mencatatnya sebagai tujuan membuat riwayatnya berbohong — seolah warga itu baru masuk Pengajian Umum hari itu. Model datanya sudah mendukung pelepasan apa adanya: `to_class_id` boleh null, check constraint hanya menuntut salah satu dari from/to terisi, dan pemutar-mundur di klien sudah menjaga null.
- Aturannya ditegakkan di dua tempat seperti biasa: RPC menolak pelepasan tanpa kategori tujuan, dan DataContext menolak hal yang sama sebelum memanggilnya. Jalur demo ikut diperbarui supaya kedua mode berperilaku sama.
- Tesnya menjaga hal yang tidak memunculkan error: potret sebelum tanggal efektif harus mengembalikan kategori lama **dan** kelas yang dilepas, sementara potret sesudahnya tidak.
- `change_type` bertambah nilai `release`. Nama check constraint-nya dicari dari katalog, bukan ditebak — menebak lalu meleset membuat `drop if exists` lewat tanpa keluhan dan setiap pelepasan gagal dengan "violates check constraint".

- **Pemilih tanggal dan bulan sendiri** (`MonthField`, `DateField`), menggantikan seluruh 16 `<input type="date">` dan `type="month"`. Panel bawaan browser tidak bisa ditata dari CSS sama sekali — hanya kotak isiannya — jadi satu-satunya cara menyeragamkannya dengan aplikasi adalah menggambar sendiri.
- `DateField` punya **tiga tampilan bertingkat**: hari, bulan, tahun (12 tahun sekaligus). Kalender yang hanya bisa maju-mundur per bulan membuat tanggal lahir praktis tidak terjangkau — dari tahun ini ke 1987 hampir 500 ketukan; dengan tampilan tahun jadi 6 klik. Grid harinya memakai `buildMonthGrid()` yang sudah ada beserta tesnya, bukan kalender baru.
- `min`/`max` diteruskan apa adanya dan **menonaktifkan** selnya, bukan menyembunyikan. Batas itu memikul aturan projek — tanggal lahir dan tanggal efektif tidak boleh di masa depan — jadi pemilih yang longgar akan meloloskan tanggal mustahil tanpa satu pun pesan di layar. Tombol **Hari ini** dan **Kosongkan** ikut disediakan; beberapa kolom memang boleh kosong.
- Panelnya digambar lewat **portal ke `<body>`** dengan posisi dihitung dari pemicunya. Ada tiga pemotong di aplikasi ini yang tidak bisa dihindari dari dalam: `overflow: auto` milik `.modal-card`, transform sisa animasi `riseIn` yang menjadikan tiap anak `.app-main` konteks penumpukan sendiri, dan wadah bergulir tabel panjang. Panel bersarang akan terpotong salah satunya tergantung halaman, dan itu baru ketahuan satu per satu.
- **Baris Warga Perlu Perhatian dapat diklik**, membuka modal Catatan Tindak Lanjut langsung. Tombol Kelola per baris dihapus — "Kelola semua" di kepala kartu sudah menanganinya. Yang bisa diklik hanya blok namanya dan itu `<button>` sungguhan, bukan `<div>` ber-`onClick`: tautan WhatsApp tidak boleh bersarang di dalam tombol, dan baris harus bisa dicapai Tab.
- **Tugas musyawarah bisa dicentang dari Dashboard.** Mencentang membuat barisnya langsung lenyap dari daftar, jadi di bawahnya muncul konfirmasi beserta tombol **Batalkan** — satu klik meleset akan menandai tugas selesai, dan di Dashboard tidak tersisa tempat untuk membatalkannya.
- **Fitur Import Excel dihapus seluruhnya**: tombol, modal, pratinjau baris, unduhan template, `src/lib/sheetImport.ts` beserta tesnya, `importJamaah`, pemanggil RPC `bulk_import_jamaah`, 16 aturan CSS, dan dependensi `read-excel-file`. RPC-nya sendiri dibiarkan di database — menghapusnya butuh migration, sementara fungsi menganggur tidak memakan apa pun.
- **Ekspor Excel pada Data Sensus diganti Ekspor PDF**: satu halaman lanskap berisi kotak per kategori sensus, tiap kotak dipisah Laki-laki/Perempuan, bernomor, dengan tahun lahir — mengikuti format lembar sensus yang selama ini dipakai untuk pelaporan. Tanpa dependensi baru: primitif penulis PDF di `src/lib/monthlyReportPdf.ts` diekspor dan dipakai bersama `src/lib/censusPdf.ts`.
- Kategori yang terlalu panjang untuk satu kolom dipotong ke kolom berikutnya dan **judul jenis kelaminnya diulang**; tanpa itu kolom sambungan melanjutkan penomoran tanpa penanda warga siapa yang didaftar. Aturan pengelompokannya ada di `src/lib/` beserta tesnya — salah saring tidak memunculkan error, hanya daftar cetak yang isinya beda dari kenyataan dan baru ketahuan setelah dibagikan.
- **Catatan kecil di seluruh kartu statistik dihapus** — 33 teks di 9 halaman. Prop `note` dibuang dari `StatCard` itu sendiri supaya TypeScript yang memastikan tidak ada pemanggil yang terlewat, bukan pencarian manual per halaman. Dua aturan CSS yang ikut mati dibuang.
- Data Sensus dirapikan: subjudul halaman, kalimat pengantar Ringkasan Kategori, dan tombol Ekspor Ringkasan dihapus. Judul halaman kini kembali satu baris sejajar dengan empat tombolnya.

- **Dashboard dirapikan dari teks yang hanya menamai ulang isinya.** Catatan kecil di tiga kartu statistik dan kalimat pengantar di empat kartu dihapus, begitu juga "Target ketuntasan bulanan" pada bar progress — yang terakhir ini ikut hilang di halaman Hasda & ASAD dan Rekap karena tinggal di `ProgressBlock`. `PageHeader` dan `StatCard` kini menerima teks opsional dan tidak merender elemen kosong, supaya tidak ada sisa jarak.
- **Warga Perlu Perhatian jadi bisa ditindaklanjuti dari Dashboard**, bukan sekadar daftar: tiap baris punya tombol **WhatsApp** dan **Kelola**. Nomornya dicari `preferredContactForJamaah()` yang sudah ada — nomor warga dulu, baru nomor wali — dan tombolnya tidak muncul kalau dua-duanya kosong.
- Lencana kanan diganti **jumlah Alpa**, menggantikan persentase kehadiran yang terbaca "0%" pada baris yang muncul tanpa satu pun sesi di bulan itu. Lencananya duduk di blok nama supaya panjang nama tidak menggesernya antarbaris. Halaman Tindak Lanjut ikut: kotak "Kehadiran %" dibuang, menyisakan Hadir `x/y`, Alpa, dan Beruntun yang sudah ada di sana.
- **Modal Catatan Tindak Lanjut dipindah ke `src/components/FollowUpModal.tsx`** dan dipakai bersama kedua halaman. Tombol Kelola di Dashboard membuka modal itu langsung, tanpa pindah halaman. Aturan simpannya — status, tanggal berikutnya, `triggerType`, penguncian periode tertutup, konfirmasi hapus — tetap hidup di satu tempat; menyalinnya ke Dashboard berarti dua halaman bisa menyimpan catatan dengan aturan berbeda tanpa satu pun error muncul.
- Formulir di modal itu direset berdasarkan **identitas orangnya**, bukan objek `risk`-nya. Objek itu disusun ulang setiap kali halaman induk render, dan Dashboard ikut render tiap kali Realtime menyegarkan data — menggantungkan reset pada objeknya berarti catatan yang sedang diketik terhapus sendiri saat admin lain menekan Simpan.
- Pesan WhatsApp-nya **sudah terisi**, menyebut kelas, bulan, jumlah Alpa, dan berapa di antaranya berturut-turut. Penyusunnya tinggal di `src/lib/followUpMessage.ts` beserta tesnya: angkanya ikut terkirim ke wali, jadi kalau hitungannya keliru yang menerima koreksi adalah orang tua, bukan pengurus. Satu tes menjaga hal yang mudah luput — baris ini bisa muncul hanya karena ada catatan tindak lanjut tanpa satu pun alpa, dan pesannya tidak boleh berbunyi "Alpa 0 kali". Tautan WhatsApp di halaman Tindak Lanjut ikut memakai pesan yang sama; sebelumnya hanya membuka percakapan kosong.
- Kartu **Target Materi Bulanan** diberi tombol ke halaman Hasda & ASAD. Sebelumnya kartu itu hanya menampilkan angka tanpa jalan keluar untuk menindaklanjutinya.

- **Palet aplikasi mengikuti logo baru.** Warna utama pindah dari hijau tua `#0b8059` ke biru `#1a6fd5`, dan hijau muda logo masuk sebagai aksen (`--accent-bright`, isian progress dan bar pemuatan). Dua warna logonya sendiri terlalu terang untuk menanggung teks putih — `#8dc1ff` hanya 1,8:1 — jadi yang diambil **hue**-nya, bukan nilainya.
- Nilai barunya **dipilih dari ambang kontras, bukan dari selera**, mengikuti catatan yang sudah ada di berkasnya: `--primary` 4,91:1 terhadap putih, `--muted` 4,59:1, `--text` 14,12:1, tint mint 5,08:1 dan sky 4,73:1 terhadap latarnya masing-masing.
- 25 warna hijau yang ditulis langsung di luar blok token (abu-abu kehijauan untuk label tabel, border hover, latar chip) ikut digeser ke hue biru **dengan luminansi yang dipertahankan**, dicari secara numerik. Rasio kontras tiap warna tetap sama sampai dua angka di belakang koma — menggeser hue dengan mata akan menaikkan sebagian dan menurunkan sebagian tanpa ada yang menangkapnya.
- **Token status tidak disentuh.** Hadir/Izin/Sakit/Alpa memakai hijau, biru, kuning, merah sebagai pembeda arti, dan border `.status-button` ditulis manual mengikat ke nilai itu. Tiga border hijau yang berpasangan dengan `--success-bg` sengaja dikecualikan dari penggeseran.
- **Warna seri grafik juga tidak disentuh.** Keempatnya dipilih agar tetap terbedakan pada buta warna deutan; mengubahnya mengikuti logo berarti menebak ulang pemeriksaan itu dengan mata. Hanya `--chart-track` yang dinetralkan ke abu-abu kebiruan.
- `theme_color` manifest, `<meta name="theme-color">`, dan palet halaman offline ikut berganti supaya bilah atas browser dan layar splash PWA tidak lagi hijau tua.

- **Logo lembaga menggantikan lencana "SP"** di sidebar, halaman Masuk, halaman wali, dan halaman offline, sekaligus menjadi favicon, ikon PWA, dan gambar preview Open Graph. Satu berkas `public/logo.jpg` dipakai semuanya — tidak ada varian ukuran yang bisa ketinggalan saat logonya berganti lagi.
- `public/icons/icon-192.png`, `icon-512.png`, dan `og-image.png` dihapus karena tidak ada lagi yang menunjuknya. Ketiganya memuat lencana "SP" yang sudah tidak dipakai di mana pun, dan `og-image.png` masih mencantumkan subjudul "Administrasi warga pengajian" yang sudah dibuang dari sidebar.
- `twitter:card` turun dari `summary_large_image` ke `summary`. Logonya persegi 1080×1080; kartu lebar akan memotongnya menjadi 1200×630 dan memangkas bagian atas-bawah lingkaran.
- `CACHE_NAME` service worker dinaikkan ke `v15-0` supaya shell lama yang masih memuat dua berkas ikon yang kini tidak ada ikut dibuang saat `activate`.

- Membuang subjudul **"Administrasi warga pengajian"** di sidebar dan pengantar **"Ringkasan operasional kelas, kehadiran, dan target materi."** di Dashboard. Keduanya hanya menamai ulang hal yang sudah terbaca dari menu dan judulnya sendiri. `PageHeader` kini menerima `description` opsional dan tidak merender `<p>` kosong, supaya tidak ada sisa jarak di bawah judul.
- **Pilih bulan di Dashboard berlaku untuk seluruh halaman**, dipindah dari dalam kartu Target Materi Bulanan ke sebelah tombol Isi Absensi. Rata-rata kehadiran dan Warga Perlu Perhatian dulu dipaku ke bulan berjalan, jadi mengganti bulan hanya menggerakkan satu kartu dari tiga yang sebenarnya bergantung bulan — dan tidak ada petunjuk bahwa dua kartu lainnya tidak ikut. Jadwal Terdekat dan peringatan belum diabsen tetap relatif terhadap hari ini, bukan bulan.

- **Pembukaan pertama tidak lagi menampilkan halaman kosong.** Cache bootstrap yang sudah ada di perangkat dipakai sebagai tampilan pertama, lalu diperbarui diam-diam begitu bootstrap selesai. Sebelumnya cache itu hanya dibaca di dalam `catch` — artinya satu-satunya cara melihat data tersimpan adalah dengan gagal mengambil data, dan pada koneksi yang sekadar lambat semua halaman tampil nol sampai 17 tabel selesai diunduh.
- `usingCachedData` sengaja **tidak** dinyalakan pada tampilan pertama itu. Flag tersebut berarti "pengambilan gagal" dan memunculkan tombol Ulangi; tombol itu tidak ada gunanya selama pengambilannya masih jalan, dan pelabelan "Menggunakan cache" akan berkedip di setiap pembukaan. Yang ditampilkan hanya waktu sinkron terakhir, yang memang jujur.
- `record_current_login` tidak lagi ditunggu sebelum aplikasi dirender. Hasilnya tidak dibaca aplikasi, tetapi `setLoading(false)` menunggunya — satu perjalanan ke server penuh dengan layar "Memuat aplikasi…". Efek sampingnya ikut hilang: RPC yang gagal tidak lagi membuat pengguna ter-logout, karena pemanggilannya dulu berada di dalam `try` yang menutup dengan `signOut()`.
- **Policy baca dievaluasi sekali per statement, bukan sekali per baris** (migration `029_rls_sekali_per_statement.sql`). Helper RLS yang ada semuanya `stable` tetapi berparameter, jadi Postgres memanggilnya untuk setiap baris: satu baris `attendance_records` memicu satu subquery ke `attendance_sessions` plus satu lookup ke `profiles`, dan policy `jamaah` memanggil tiga helper bersarang per warga. Pada bootstrap yang menarik tabel penuh, inilah biaya terbesarnya.
- Bentuk penggantinya memakai subquery tanpa acuan ke baris luar (`(select public.is_superadmin())`, `class_id in (select unnest(public.managed_class_ids()))`) sehingga direncanakan sebagai InitPlan: dihitung sekali, lalu dipakai sebagai hash. **Aturan aksesnya tidak berubah** — tiap policy di migration itu setara logis dengan pendahulunya, dan kesetaraan itu ditulis sebagai komentar di atas masing-masing.
- Helper lamanya **dibiarkan hidup**: masih dipakai policy tulis dan beberapa RPC. Yang dibuat ulang hanya policy `select` pada tabel yang ikut bootstrap.
- Menambah indeks `attendance_records(jamaah_id)`. Primary key tabel itu `(session_id, jamaah_id)`, jadi tidak ada indeks pada `jamaah_id` sendiri, padahal policy `jamaah` memindainya untuk mengumpulkan warga yang pernah diabsen.

- Garis hijau pemuatan di puncak halaman tidak lagi menyala untuk penyegaran latar. Aplikasi berlangganan Realtime pada 20 tabel, termasuk `audit_logs` yang terisi trigger pada hampir setiap penyimpanan — jadi satu klik Simpan oleh admin mana pun membuat garis itu lewat di layar semua orang yang sedang membuka aplikasi, dan sekali lagi di layar orang yang menyimpannya.
- Membuang kotak **"Memuat data…"** di bawah judul Dashboard. Itu penanda kedua untuk hal yang sama dengan bar hijau di puncak layar, hanya ada di satu halaman dari lima belas, dan karena ia menempati ruang di dalam halaman, isi Dashboard tersentak turun lalu naik lagi setiap kali data selesai dimuat.
- Penyegaran dari Realtime kini memakai `reload({ silent: true })`: datanya tetap diperbarui, hanya indikatornya yang diam. Bar tetap menyala untuk hal yang memang ditunggu — pemuatan pertama, tombol "Coba lagi", dan penyegaran setelah kembali online.

- Membubarkan **topbar** dan mengembalikan isinya ke dasar sidebar: status koneksi, waktu sinkron terakhir, tombol pasang aplikasi, penanda mode demo, profil, dan tombol keluar. Baris selebar layar itu memakan 60px tinggi ditambah jarak di **setiap** halaman untuk empat hal yang jarang disentuh, sementara sidebar punya ruang kosong menganggur di bawah menunya. Topbar itu sendiri lahir dari re-skin sebelumnya, bukan dari kebutuhan: isinya memang berasal dari dasar sidebar.
- Tombol keluar kini menempel di baris profil, bukan berdiri sendiri, dan nama yang terlalu panjang dipotong elipsis — sidebar menyusut jadi 228px pada layar 845px.
- **Hanya daftar menu yang menggulung**, bukan seluruh sidebar. Tanpa itu, membuka grup menu pada layar pendek mendorong blok akun keluar dari pandangan dan tombol keluar jadi tidak terjangkau tanpa menggulung.
- Tidak ada yang berubah di bawah 820px: sidebar memang tidak dipakai di sana, dan isinya sudah tersedia lewat banner offline serta menu Lainnya.

- Halaman wali kini dibuka dengan **rekap per orang**: satu bar bertumpuk Hadir/Izin/Sakit/Alpa beserta angka dan persentasenya, menggantikan daftar tanggal yang langsung mengular begitu halaman dibuka. Pada rentang enam bulan, daftar lamanya bisa puluhan baris sebelum orang tua sampai ke satu angka yang dicarinya.
- Daftar tanggalnya **dilipat per bulan, bukan dihapus** (`<details>` bawaan, tanpa JavaScript tambahan). Angka rekap tidak bisa dipakai orang tua untuk menanyakan ketidakhadiran tertentu ke pengurus, dan halaman ini satu-satunya tempat data itu terlihat. Ringkasan tiap bulan ada di judul lipatannya: "4 pengajian · 3 hadir · 1 izin".
- Memakai `.composition-split` dan `.composition-legend` yang sudah dipakai komposisi gender, bukan komponen grafik baru, dan hitungannya memakai `attendanceCounts()` yang sudah ada. Menyalin penghitung status ke halaman ini berarti dua halaman bisa menampilkan angka berbeda untuk absensi yang sama.
- Menambah `--chart-series-3` dan `--chart-series-4` untuk dua status sisanya. Warnanya sengaja bukan token status: `--warning` dan `--danger` terlalu mirip sebagai bidang isian dan tidak terbedakan pada buta warna deutan. Seperti grafik lain di projek ini, nama dan angkanya selalu ikut ditulis di legenda, jadi bar-nya tidak pernah jadi satu-satunya sumber informasi.
- Lencana persentase di kepala kartu tetap netral, dan lencana status per tanggal tetap memakai nada lama — keduanya tidak berubah.

- Rentang absensi yang dilihat wali kini **diatur per tautan**, tidak lagi dipaku tiga bulan terakhir: Bulan ini, Bulan lalu, 3 bulan terakhir (bawaan), 6 bulan terakhir, atau Rentang sendiri (bulan awal sampai bulan akhir). Migration `028_wali_rentang_tampilan.sql`.
- Empat pilihan pertama **ikut berjalan tiap bulan**, dan itu sebabnya rentangnya disimpan sebagai pilihan, bukan sepasang tanggal. Tautan ber-"Bulan lalu" yang dikirim Oktober menampilkan September, lalu pada Desember menampilkan November dengan sendirinya. Rentang paku akan memaksa pengurus memperbarui tautan tiap bulan, padahal satu-satunya alasan menyimpan rentang per tautan adalah supaya tidak perlu kirim ulang.
- Tombol **Rentang** di kolom Aksi halaman Keluarga & Wali mengubah rentang tautan yang **sudah tersebar tanpa mematikannya** — lewat RPC baru `set_wali_window`, yang sengaja tidak menyentuh kolom token. `set_wali_access` dibiarkan apa adanya: tombol Tautan Baru memang harus memutar token, dan mencampur keduanya dalam satu fungsi berarti satu salah tekan mematikan semua tautan yang sudah dikirim.
- Aturan rentangnya tinggal di `waliWindowRange()` pada `src/lib/wali.ts` beserta tesnya, dan dicerminkan `wali_attendance`. Rentang yang keliru tidak memunculkan error apa pun di layar admin — halaman orang tua hanya menampilkan periode yang berbeda dari yang dikira pengurus, dan "Bulan lalu" yang meleset satu bulan terbaca seperti anaknya tidak pernah hadir.
- `custom` yang setengah terisi (hanya bulan awal, misalnya) **jatuh ke bawaan tiga bulan**, bukan dibiarkan tanpa batas, di frontend maupun RPC. Tanpa itu rentang separuh membuka seluruh riwayat absensi ke halaman yang dibuka tanpa login. Rentang terbalik dibetulkan `least`/`greatest`, bukan ditolak.
- Semua rentang dipotong per **bulan penuh**. Batas tiga bulan versi sebelumnya memakai tanggal yang sama tiga bulan lalu, jadi bulan tertua selalu tampil separuh padahal halamannya mengelompokkan absensi per bulan.
- Rentangnya ikut bootstrap, **tokennya tetap tidak**: yang rahasia hanya tokennya, dan tanpa rentangnya halaman admin tidak bisa menampilkan pilihan yang sedang berlaku. Query `wali_access` menoleransi `42703` supaya instance yang belum menjalankan migration ini tetap terbuka.
- Tautan yang dibuat sebelum migration ini tetap berjalan dengan bawaan `3-bulan`, dan tombol **Tautan Baru** mempertahankan rentang yang sudah dipilih.

- Memperbaiki tombol **Aktifkan Akses Wali** yang selalu gagal dengan `42883 function gen_random_bytes(integer) does not exist` (migration `027_wali_token_tanpa_pgcrypto.sql`). `pgcrypto` aktif, tetapi Supabase memasangnya di schema `extensions`, sementara fungsinya memakai `set search_path = public`. Token kini disusun dari dua `gen_random_uuid()` — fungsi bawaan inti Postgres, jadi tidak ada lagi asumsi tentang di schema mana sebuah ekstensi dipasang.
- Tautan wali kini tampil di modal **Tautan Akses Wali** begitu dibuat: alamat lengkapnya terbaca, ada tombol Salin dan Kirim via WhatsApp, plus peringatan bahwa tautan itu adalah kuncinya. Sebelumnya tautannya hanya hidup di dalam tombol WhatsApp di kolom Aksi — tidak ada cara mengambil alamat mentahnya, dan tombolnya terdorong keluar batas tabel.
- Klik yang gagal pada dua tombol wali tidak lagi senyap. Keduanya ditekan dari dalam tabel panjang sementara `InlineMessage` ada di puncak halaman; aksi lain di halaman itu selalu lewat modal yang menutup, jadi pandangan kembali ke atas dengan sendirinya.

- Menambahkan **Akses Wali**: orang tua membuka absensi tanggungannya sendiri lewat tautan rahasia di `/wali/<token>`, tanpa akun dan tanpa login. Satu wali cukup satu tautan walaupun anaknya tiga. Tombolnya ada di kolom Aksi halaman Keluarga & Wali, dan hanya muncul pada warga yang memang tercatat sebagai wali warga lain.
- Halaman wali sengaja **di luar `ProtectedRoute` dan tidak memakai `useData`**. Kalau orang tua masuk lewat aplikasi biasa, `loadBootstrap` akan mengirimkan 16 tabel penuh ke HP-nya — nomor seluruh warga, catatan tindak lanjut, notulensi musyawarah, dan audit log — lalu mengendapkannya di cache offline. Itu kebocoran yang tidak bisa diperbaiki RLS tanpa membongkar bootstrap.
- Token disimpan di tabel terpisah `wali_access`, **bukan** sebagai kolom di `jamaah`. Pemicu audit pada migration 013 menyimpan `to_jsonb(new)` seluruh baris dan `merge_jamaah_duplicates` menyimpan `select *` sebagai snapshot; kolom baru di `jamaah` berarti token ikut mendarat di Riwayat Aktivitas dan backup JSON yang bisa diunduh admin.
- Token tidak pernah ikut bootstrap, jadi tidak ada salinan yang bisa dikirim ulang: tombol **Tautan Baru** selalu membuat tautan baru dan mematikan tautan sebelumnya. Tombol **Cabut** menghentikan tautan seketika.
- Daftar tanggungan dibatasi di `src/lib/wali.ts` beserta tesnya, dipakai bersama jalur demo dan dicerminkan RPC `wali_attendance`. Halaman ini dibuka tanpa login: kalau penyaringnya longgar, orang luar melihat absensi warga yang bukan keluarganya — tanpa error dan tanpa satu pun angka yang berubah di layar admin.
- Tampilan dibatasi **tiga bulan terakhir** dan hanya memuat warga aktif. Persentase kehadirannya memakai lencana netral, bukan hijau/merah: di aplikasi ini warna persentase berasal dari tingkat risiko (hitungan alpa), dan mewarnainya di sini akan jadi definisi kedua tentang "kehadiran buruk".
- `wali_access` sengaja **tidak** didaftarkan ke publication `supabase_realtime`: tidak ada klien yang berlangganan, dan menyiarkan baris berisi token tidak ada gunanya.

- Mengganti istilah **Masalah** dan **Solusi** pada Musyawarah menjadi **Bahasan** dan **Keputusan**. Yang dibahas dalam musyawarah tidak selalu masalah — bisa penjadwalan, rencana kegiatan, atau pengumuman — dan menamainya "masalah" memaksa penulis notulensi membingkai ulang hal yang bukan masalah.
- Ikut berubah: judul bagian ("Bahasan yang dibahas"), tombol "Tambah Bahasan", penomoran kartu ("Bahasan 1"), hitungan pada daftar notulensi ("2 bahasan · 2 dari 3 tugas selesai"), kalimat kosong ("Keputusan belum dicatat.", "Bahasan ini belum punya tugas."), deskripsi halaman, kalimat konfirmasi hapus, dan placeholder kedua kolom.
- Dua pesan galat ikut disesuaikan di **dua tempat sekaligus**: `DataContext.saveMeeting` dan RPC `save_meeting_record` lewat migration `025_meeting_topic_wording.sql`. Kalau hanya satu yang diganti, pengguna melihat dua kalimat berlainan untuk kesalahan yang sama, tergantung validasi mana yang kebetulan menangkapnya lebih dulu.
- Kolom `problem` dan `solution` di database **tidak** diganti nama. Identifier internal memang tetap Inggris di projek ini, dan mengganti nama kolom berarti menyentuh tabel, RPC, serta seluruh pemetaan di `repository.ts` untuk hasil yang tidak terlihat sedikit pun di layar.

- Menambahkan tombol **Pesan WhatsApp** pada halaman Ketuntasan Hasda & ASAD. Tombol itu menyusun pesan follow-up berisi daftar bernomor warga yang belum tuntas pada bulan, materi, dan kelompok yang sedang dipilih, lengkap dengan kalimat permintaan konfirmasi dan penyusulan. Teksnya tampil di modal, boleh disunting dulu, lalu disalin satu tombol untuk ditempel ke grup.
- Penyaringan namanya tinggal di `src/lib/followUpMessage.ts` beserta tesnya, bukan di dalam halaman. Daftar ini keluar dari aplikasi dan dibaca orang banyak: kalau penyaringnya terbalik, warga yang sudah tuntas ikut ditagih di grup, dan di layar tidak ada satu pun angka yang berubah sebagai penanda.
- Tombolnya mati saat tidak ada yang belum tuntas. Periode yang sudah ditutup tidak mematikannya: menyusun pesan hanya membaca data, bukan mengubahnya.
- Memakai salin-ke-papan-klip, bukan tautan `wa.me`. Tautan `wa.me` tidak bisa menyasar grup, dan daftar panjang berisiko terpotong di URL.

- Mengganti daftar **Jadwal Pengajian** dengan kalender bulanan: tujuh kolom Senin-Minggu, titik berwarna per jadwal pada tiap tanggal (hijau untuk materi yang dipantau 100%, biru untuk reguler, merah untuk yang belum diabsen), dan panel samping berisi jadwal tanggal yang dipilih beserta tombol Isi Absensi, ubah, dan batalkan.
- Menambahkan **jam mulai** dan **jam selesai** pada jadwal. Keduanya opsional: ribuan jadwal lama dibuat tanpa jam, dan memberi default `00:00` akan menampilkan jam palsu. Jadwal tanpa jam tidak menampilkan baris jam sama sekali.
- Jam selesai yang mendahului jam mulai ditolak di dua tempat: `DataContext.saveSchedule` dan constraint `schedules_time_range_valid` pada migration `024_schedule_time_range.sql`.
- Kalender hanya memperlihatkan satu bulan, jadi panel samping pada tanggal kosong menampilkan tiga **jadwal terdekat berikutnya** — tanpa itu jadwal yang jatuh di bulan depan tidak terlihat sama sekali, padahal daftar lama selalu menampilkannya.
- Kartu **Belum diabsen** dipertahankan di atas kalender, tidak dilebur ke dalamnya: titik merah pada sel tanggal tidak cukup menagih absensi yang bolong.
- `buildMonthGrid()` di `src/lib/calendar.ts` beserta tesnya. Kalender ini Senin-pertama sementara `Date.getDay()` Minggu-pertama; kalau pergeserannya salah tidak ada error apa pun — tanggalnya tetap lengkap, hanya meleset satu kolom sehingga jadwal terbaca di hari yang keliru.

- Menambahkan lapisan gerak pada seluruh tampilan: isi halaman masuk bertahap (naik + memudar, judul halaman dengan blur), angka statistik dan lencana muncul dengan efek pop, stat tile terangkat saat hover, tombol mengecil sedikit saat ditekan, tombol utama dilintasi kilau saat hover, dan modal muncul dengan skala. Animasi masuk terulang tiap pindah halaman lewat `key={location.pathname}` pada `<main>`.
- Ditulis sebagai CSS murni di `src/styles.css`, bukan memasang Magic UI. Pustaka itu mensyaratkan Tailwind v4 + `motion` (framer-motion) + komponen berbasis kelas Tailwind, sementara projek ini CSS murni tanpa Tailwind — biayanya dua dependensi baru, satu plugin build, dan penulisan ulang tiap komponen, untuk efek yang sudah bisa dilakukan CSS. Tidak ada dependensi baru; bundel CSS naik ~2 kB (gzip +0,4 kB).
- Semua animasi masuk memakai `animation-fill-mode: both` supaya blok `prefers-reduced-motion: reduce` yang sudah ada (yang memotong durasi ke .01ms) mendudukkan elemen pada keadaan akhir, bukan menyembunyikannya pada `opacity: 0`.
- Blur dan angkat-saat-hover sengaja tidak dipasang pada kartu berisi tabel: keduanya memaksa repaint seluruh kartu, dan kartu terbesar memuat ratusan baris. Tidak ada animasi yang berjalan menerus, supaya layar yang dibuka berjam-jam tidak menguras baterai.

- Memindahkan kolom **Aksi** ke paling kiri pada tabel Status & Arsip Warga, sebelum kolom Warga.
- Memperbaiki penyebabnya sekalian: tabel itu dipaksa selebar 1120px padahal isinya hanya butuh 712px, sehingga 225px terakhir — tepat kolom Aksi — terdorong keluar layar pada laptop 1280px dan baru terlihat setelah digeser ke kanan.
- Menyamakan lebar minimum empat tabel lebar lain yang bergejala sama: Keluarga & Wali (1180px, terpotong 285px), Riwayat Kenaikan & Mutasi (1120px, terpotong 225px), Laporan Bulanan (1080px, terpotong 205px), dan Anggota Kelas Asal (980px, terpotong 85px). Semuanya kini 860px, yaitu lebar isi terluas yang masih muat pada laptop 1280px bersama sidebar. Di jendela yang lebih sempit tabelnya tetap bisa digeser seperti sebelumnya.
- Konsekuensinya baris bisa sedikit lebih tinggi karena isi kolom membungkus ke bawah, bukan mendorong tabel ke samping. Yang paling terasa di Keluarga & Wali: tinggi baris 103px menjadi 131px.

- Menghapus **Daftar Temuan** pada halaman Kualitas Data beserta tujuh pemeriksaan otomatisnya (tanpa kelas, tanpa kontak, anak tanpa wali, tanggal lahir kosong, nomor terlalu pendek, kategori/kelas tidak selaras, usia 55+ di luar Pengajian Usia Istimewa), kartu ringkasan kelengkapan, dan keempat angka di atasnya. Bagian itu hanya memberi saran dan tidak pernah mengubah data; dalam pemakaian nyata tidak dipakai.
- Sisanya — deteksi duplikat, penggabungan, dan riwayatnya — dipertahankan utuh karena itulah satu-satunya jalan menggabungkan warga yang tercatat dua kali, dan duplikat yang dibiarkan diam-diam menggelembungkan seluruh angka laporan.
- Halaman berganti nama menjadi **Data Duplikat** (`/data-duplikat`), keluar dari menu samping, dan dibuka lewat tombol baru pada halaman Data Sensus.
- Mengganti `src/lib/dataQuality.ts` (181 baris) dengan `src/lib/duplicates.ts` (69 baris) yang hanya berisi pencarian kandidat duplikat. Ambang kemiripan, bobot, dan alasannya tidak diubah sama sekali.
- Tidak ada migration Supabase yang disentuh: tabel `merge_history` dan RPC `merge_jamaah_duplicates` tetap seperti semula.

- Memperbaiki kartu antarbagian yang menempel tanpa sela: jarak antarblok halaman kini diatur sekali di `.app-main` lewat `gap: var(--card-gap)`, bukan `margin-bottom` yang ditulis ulang per halaman. Kualitas Data (Daftar Temuan, Potensi Data Duplikat, Riwayat Penggabungan) adalah yang paling terlihat karena ketiga kartunya tidak pernah diberi margin sama sekali.
- Menghapus 18 aturan `margin-bottom: 15px` dan `margin-top: 15px` yang masing-masing halaman tambahkan sendiri untuk keperluan yang sama. Jaraknya sekarang ikut kerapatan halaman: 20px pada halaman lapang, 12px pada halaman kerja harian — sebelumnya 15px di mana-mana, tidak peduli kerapatannya.
- Hasil ukur di browser untuk 15 rute: tiap halaman kini punya satu nilai jarak yang seragam. Sebelumnya campur 0px, 12px, 14px, 15px, 20px, 26px, dan 35px pada halaman yang sama.
- Margin `.notice`, `.card-heading`, dan ringkasan di dalam modal sengaja dipertahankan: ketiganya berada di dalam kartu atau modal, bukan antarblok halaman.

- Menambahkan saringan dan pengurutan pada **Rekap Absensi Warga** (tombol Absensi di Data Sensus): saring per bulan, per kelas, dan per status kehadiran, lalu urutkan dari tanggal terbaru atau terlama dengan menekan judul kolom Tanggal. Sebelumnya seluruh riwayat warga tertumpuk pada satu daftar panjang tanpa cara mempersempitnya.
- Persentase kehadiran dan keempat angka Hadir/Izin/Sakit/Alpa pada jendela itu kini mengikuti saringan yang sedang aktif, dan keterangannya berubah menjadi "N pencatatan terpilih" supaya tidak terbaca sebagai angka seumur hidup warga.
- Pilihan bulan dan kelas hanya memuat bulan dan kelas yang benar-benar ada pada warga tersebut, dan selalu dikosongkan ketika jendela dibuka untuk warga lain — filter warga sebelumnya akan membuat tabel warga berikutnya tampak kosong.
- Memperbaiki kolom Status yang terpotong pada tabel itu. Tabel di dalam modal ikut memakai lebar minimum 820px milik tabel halaman penuh, padahal hanya punya empat kolom sempit.
- Memindahkan `monthLabel` ke `src/lib/utils.ts` karena sekarang dipakai Laporan Bulanan dan Data Sensus.

- Mengubah **Ringkasan Kategori Sensus** (Data Sensus) dan **Komposisi Kelas Pengajian** (Laporan Bulanan) dari daftar batang menjadi tabel: angka laki-laki, perempuan, dan total berdiri sebagai kolom yang sejajar ke bawah, batang komposisi tinggal pendamping di kolom terakhir. Bentuk lama menaruh ketiga angka pada satu teks 11px di ujung kanan tiap baris, jadi membandingkan satu kategori dengan kategori lain harus dibaca satu per satu.
- Menaikkan ukuran teksnya dari 11px ke 13px dan menambahkan baris Total di kaki tabel.
- Menulis angka nol apa adanya, bukan mengosongkan selnya, supaya kolom angka tetap terbaca sebagai kolom angka.
- Menyembunyikan kolom batang pada layar di bawah 560px; angkanya tetap lengkap dan batang proporsi keseluruhan di atas tabel tetap tampil.
- Warna hijau/biru tidak diubah — pasangan itu sudah lolos pemeriksaan keterbacaan untuk buta warna, dan angkanya tetap ditulis di sebelah batang.

- Mengganti seluruh ekspor dan import CSV dengan Excel (`.xlsx`): Data Sensus, ringkasan kategori sensus, template import, Rekap Sesi, Riwayat Kenaikan & Mutasi Kelas, dan Riwayat Status Warga. File CSV membuka kolom bergabung jadi satu di Excel berlokal Indonesia karena pemisahnya koma, dan nomor WhatsApp yang berawalan nol ikut hilang.
- Import sensus kini membaca sel apa adanya dari Excel: tanggal lahir yang diisi sebagai tanggal asli terbaca sebagai tanggal, bukan teks acak, dan sel angka atau sel kosong tidak lagi membatalkan barisnya. Penebak pemisah koma/titik koma beserta pembaca CSV manual (±70 baris) dihapus, diganti pembacaan file oleh `read-excel-file`.
- Nomor WhatsApp yang diketik sebagai angka di Excel tetap kehilangan angka nol di depan — itu terjadi di Excel sebelum file dibaca. Isi kolom itu sebagai teks, atau perbaiki nomornya setelah import.
- Menambahkan dependency `write-excel-file` dan `read-excel-file`. Keduanya ikut ter-bundle (bukan diunduh saat diklik) supaya ekspor tetap jalan saat aplikasi dipakai tanpa sinyal.
- Mengganti nama `src/lib/csvImport.ts` menjadi `src/lib/sheetImport.ts` dan `downloadCsv` menjadi `downloadSheet`.
- Menambahkan tiga tes untuk pembacaan sel Excel: kalau aturan ini rusak tidak ada error apa pun — barisnya tetap terimpor, hanya tanggal lahirnya hilang sehingga usia dan kategori sensus pada laporan ikut salah.
- Tidak memerlukan migration Supabase baru.

- Mengubah kartu **Rata-Rata Kehadiran** di Dashboard agar hanya menghitung sesi bulan yang sedang berjalan, bukan seluruh sesi yang pernah tersimpan. Angka seumur aplikasi tidak pernah bergerak dari bulan ke bulan sehingga tidak bisa dipakai menilai keadaan sekarang. Keterangan di bawahnya ikut berubah menjadi "N sesi bulan ini".

- Menghapus dua kartu dari Dashboard: ringkasan "Kualitas data XX%" dan catatan "Ketuntasan materi tidak sama dengan kehadiran sesi". Keduanya hanya berisi keterangan, tanpa pekerjaan yang bisa ditindaklanjuti dari sana.
- Menggantinya dengan kartu **Hasil Musyawarah Belum Selesai**: lima tugas teratas yang belum dicentang dari seluruh musyawarah, lengkap dengan penanggung jawab dan batas tanggal, dan diklik langsung menuju halaman Musyawarah. Kartu ini hanya tampil untuk Superadmin, mengikuti hak akses halamannya.
- Urutan dan penandaan terlambatnya memakai `openMeetingTaskRows` yang sama dengan halaman Musyawarah, jadi kedua tempat tidak bisa menampilkan urutan berbeda untuk hal yang sama.
- Halaman Kualitas Data sendiri tidak diubah dan tetap dapat dibuka dari menu Data Warga.
- Tidak memerlukan migration Supabase baru.

- Menambahkan modul Musyawarah: notulensi yang diisi sebagai daftar masalah, bukan karangan bebas. Tiap bahasan punya kolom Masalah, Solusi, lalu baris tugas dengan penanggung jawab dan batas tanggal. Modul Notulensi lama (migration 020, dihapus 022) memakai empat kotak teks bebas sehingga hasilnya tidak bisa ditagih.
- Menghimpun seluruh tugas dari semua musyawarah pada satu daftar "Tugas Belum Selesai" yang dapat disaring per penanggung jawab dan dicentang langsung. Batas tanggal terdekat berada di urutan atas, tugas yang lewat batas ditandai terlambat, tugas tanpa batas tanggal berada paling bawah.
- Menyimpan status selesai sebagai waktu pencentangan (`done_at`), bukan enum tiga status seperti versi lama. Satu kolom sekaligus mencatat kapan dan oleh siapa tugas dicentang.
- Memperbarui notulensi tidak lagi menghapus lalu menyisipkan ulang tugas-tugasnya. Dengan cara lama, menyunting notulensi akan menghapus centang "selesai" yang dibuat setelahnya tanpa ada yang menyadarinya.
- Mengunci isi notulensi pada periode yang sudah ditutup, tetapi sengaja tidak mengunci pencentangan tugasnya: tugas dari musyawarah bulan lalu masih dikerjakan bulan ini, dan menutup buku bulan itu tidak boleh membekukan pekerjaan yang masih berjalan.
- Mewajibkan setiap tugas memiliki penanggung jawab yang dipilih dari data warga. Tugas tanpa penanggung jawab tidak dapat ditagih kepada siapa pun.
- Membuang daftar peserta musyawarah yang ada pada modul lama. Satu-satunya gunanya adalah mengharuskan penanggung jawab merupakan peserta, sehingga daftar hadir harus diisi lebih dulu sebelum tugas boleh dibagikan.
- Menyertakan notulensi musyawarah pada backup JSON (`Pengaturan → Unduh Backup`). Modul lama tidak pernah tercakup backup, dan itulah sebabnya datanya hilang tanpa salinan saat dihapus migration 022.
- Seluruh menu Musyawarah terbatas untuk Superadmin, di frontend maupun pada RLS dan RPC.
- Menambahkan `openMeetingTaskRows` dan `meetingSummary` di `src/lib/meetingTasks.ts` beserta lima tes: urutan penagihan tugas dan penandaan terlambat kalau rusak tidak memunculkan error apa pun, hanya tugas yang sudah lewat batas tenggelam di bawah dan tidak pernah ditagih.
- Memerlukan migration Supabase baru `023_musyawarah.sql`.

- Membuat service worker versi baru menunggu sampai seluruh tab ditutup, tidak lagi mengambil alih tab yang sedang terbuka. Sebelumnya halaman yang sudah terbuka tetap menjalankan kode lama sementara potongan halamannya baru saja dihapus dari cache, sehingga menu yang ditekan tepat sesudah deploy bisa gagal dimuat.
- Menghentikan pemuatan ulang seluruh data ketika yang berubah pada profil hanya waktu login terakhir. Setiap kali masuk, data 13 tabel sempat diunduh dua kali.
- Mengembalikan tanda garis bawah saat kursor melintas di atas nama warga pada Data Sensus. Aturannya sudah ada sejak lama tetapi menargetkan kelas yang tidak pernah ada di tampilan, jadi tidak pernah terlihat.
- Mengeluarkan `supabase/.temp/linked-project.json` dari pelacakan git. Berkas itu sudah tercakup `.gitignore` tetapi terlanjur ikut sebelum aturannya ada.
- Mengumpulkan ketuntasan materi bulan berjalan satu kali di Laporan Bulanan dan Hasda & ASAD, menggantikan tiga dan satu pemindaian penuh yang dijalankan untuk tiap peserta. Di Hasda & ASAD pemindaian itu berada di dalam pembanding pengurutan, sehingga terpanggil ratusan kali setiap layar digambar.
- Menyimpan hasil potret warga di Laporan Bulanan agar tidak dihitung ulang setiap layar digambar. Sebelumnya mengetik satu huruf pada Catatan periode menjalankan ulang seluruh perhitungan halaman.
- Menyederhanakan penyimpanan absensi: peserta yang hadir dikumpulkan dulu lalu dipotret sekali jalan, sehingga `src/lib/utils.ts` cukup membuka satu fungsi potret, bukan tiga.
- Menghapus satu peta nama kelas yang masih disusun ulang di dalam penyimpanan absensi, padahal nilainya sudah tersedia dari DataContext.
- Menambahkan tes otomatis pertama di projek ini, memakai penjalan tes bawaan Node sehingga tidak ada dependency baru. Jalankan dengan `npm test`.
- Menguji 18 aturan yang kalau rusak tidak memunculkan error apa pun, hanya angka laporan yang diam-diam berubah: kenaikan kelas dan pengarsipan sesudah tanggal potret tidak boleh mengubah laporan bulan itu, rata-rata kehadiran adalah rerata persentase tiap sesi, dan ketuntasan bulan atau materi lain tidak boleh ikut terhitung.
- Menanyakan konfirmasi sebelum membuang isian absensi yang belum terkirim. Saat terjadi bentrok dengan perangkat lain, tombol Muat versi terbaru langsung menghapus isian lokal tanpa bertanya, padahal peringatan di atasnya menyatakan isian itu aman. Pengurus yang menuruti petunjuk di layar bisa kehilangan absensi satu kelas penuh.
- Mengubah kalimat peringatan bentrok agar menyatakan keadaan sebenarnya: isian belum tertimpa, tetapi juga belum terkirim, dan memuat versi server akan membuangnya.
- Mempercepat penyimpanan absensi. Sebelumnya tiap peserta yang hadir memicu pencarian linier ke seluruh daftar warga sekaligus penyapuan seluruh tabel riwayat, sehingga biayanya jumlah peserta dikali jumlah warga dikali panjang riwayat. Peta warga dan indeks riwayat kini dibangun sekali di luar perulangan.
- Mempercepat lima halaman yang memotret keadaan warga pada tanggal tertentu: Dashboard, Rekap Keseluruhan, Tindak Lanjut Absensi, Hasda & ASAD, dan Laporan Bulanan. Semuanya memakai `jamaahSnapshotsAsOfDate` yang mengelompokkan riwayat satu kali, menggantikan pemanggilan per orang yang menyapu ulang seluruh riwayat.
- Mengganti `jamaahSnapshotAsOfDate` dengan tiga fungsi: `buildJamaahHistoryIndex`, `jamaahSnapshotFromIndex` untuk pemakaian di dalam perulangan, dan `jamaahSnapshotsAsOfDate` untuk sebuah daftar warga.
- Hasil perhitungan tidak berubah sama sekali. Kesetaraan diuji dengan membandingkan implementasi lama dan baru pada 1.993 kasus: empat ukuran data, enam tanggal potret, termasuk warga tanpa riwayat dan tanggal pencatatan yang kembar. Tidak ada satu pun selisih.
- Pada 500 warga dengan 3.000 baris riwayat, pemotretan satu halaman laporan turun dari 34,8 ms menjadi 1,9 ms, dan simulasi simpan absensi 60 peserta turun dari 4,1 ms menjadi 0,7 ms. Selisihnya makin lebar seiring riwayat bertambah, karena biayanya tidak lagi berlipat.
- Membersihkan draft absensi yang ditinggalkan dan sudah lebih dari 30 hari, dijalankan sekali setiap pengguna saat data dimuat. Sebelumnya draft semacam itu tidak pernah terhapus karena satu-satunya pembersih adalah tombol Keluar, yang pada aplikasi terpasang hampir tidak pernah ditekan.
- Memberi tahu pengguna ketika data untuk mode offline gagal disimpan. Kegagalan ini sebelumnya ditelan diam-diam, sehingga kemampuan offline bisa mati tanpa tanda apa pun dan baru ketahuan saat pengurus sudah berada di lokasi tanpa sinyal.
- Membedakan penyimpanan perangkat penuh dari kegagalan lain, dengan penjelasan dan langkah yang berbeda untuk masing-masing.
- Mempertahankan cache lama ketika penulisan yang baru gagal, karena data lama masih lebih berguna daripada tidak ada data sama sekali.
- Menghapus empat potong kode yang tidak dipakai siapa pun: `CLASS_NAMES`, `classIdsAsOfDate`, `censusCategoryAsOfDate`, dan `formatShortDate`. `CLASS_NAMES` yang paling perlu hilang karena ia daftar nama kelas kedua yang menganggur di samping daftar asli di database.
- Mempersempit sembilan fungsi dan konstanta yang ternyata hanya dipakai di filenya sendiri menjadi tidak lagi diekspor. Tipe yang bernasib sama sengaja dibiarkan, karena tipe hilang saat build sehingga mengubahnya hanya menambah keramaian tanpa hasil.
- Menghapus 16 aturan CSS yang tidak lagi dimiliki elemen mana pun, sisa modul Notulensi dan pembaruan tampilan sebelumnya. Jumlah kelas CSS turun dari 355 menjadi 347 dan tidak ada lagi yang yatim.
- Menghapus aturan hover pada nama warga di Data Sensus yang selama ini tidak pernah berfungsi karena kelas yang dirujuknya tidak ada di tampilan. Tampilan tidak berubah sedikit pun, sebab aturan itu memang tidak pernah aktif.
- Menyatukan perhitungan rata-rata kehadiran dan progres ketuntasan Hasda/ASAD yang sebelumnya disalin baris per baris di Dashboard dan Rekap, menjadi `averageAttendanceRate` dan `materialProgressFor` di satu tempat. Selama ini aturannya harus diubah di dua tempat, dan kalau satu terlewat kedua halaman akan menampilkan angka berbeda untuk hal yang sama tanpa ada yang menangkapnya.
- Mempercepat perhitungan ketuntasan materi sekalian. Versi lama memindai seluruh daftar ketuntasan untuk tiap peserta; sekarang ketuntasan bulan berjalan dikumpulkan sekali lalu dicocokkan.
- Memindahkan peta nama kelas ke DataContext. Sebelumnya peta yang sama dibangun ulang sembilan kali di delapan halaman, dengan tiga nama variabel berbeda, dan di empat halaman dinamai `classMap` padahal isinya nama kelas, bukan objek kelas.
- Angka yang tampil tidak berubah. Kesetaraan diuji dengan membandingkan perhitungan lama dan baru pada 183 kasus, termasuk sesi tanpa peserta dan kelas tanpa anggota. Tidak ada selisih.
- Memindahkan komposisi jumlah warga per kelas ke Laporan Bulanan dan menghapus halaman Kelas Pengajian beserta entri menunya. Halaman itu hanya memuat satu grafik tanpa aksi apa pun, sedangkan datanya dibutuhkan sekitar tiga bulan sekali, sehingga satu slot menu tetap terpakai sepanjang waktu untuk sesuatu yang jarang dibuka.
- Mengubah angkanya menjadi posisi akhir bulan yang dipilih, bukan keadaan hari ini, mengikuti seluruh isi Laporan Bulanan. Dengan begitu komposisi bulan-bulan sebelumnya dapat ditengok tanpa menunggu tanggalnya lewat.
- Mempertahankan pengelompokan kelas nonaktif dan catatan keanggotaan 5 Unsur. Kelas nonaktif hanya muncul ketika filter kelas sedang kosong, dan tetap dibatasi hak akses pengguna.
- Menampilkan komposisi ini juga kepada Admin, terbatas pada kelas yang diampunya, mengikuti perilaku Laporan Bulanan yang sudah ada. Sebelumnya hanya Superadmin yang dapat melihatnya.
- Isi PDF Laporan Bulanan sengaja tidak diubah.
- Tidak memerlukan migration Supabase baru.

## 0.14.0

- Memperbarui seluruh dependency ke versi terbaru: React dan React DOM 19.3.1, Vite 8.3.5, `@supabase/supabase-js` 2.118.0, `lucide-react` 1.61.0, `react-router-dom` 7.18.4, `@vitejs/plugin-react` 6.1.2, beserta paket tipe pendampingnya.
- Menutup empat kerentanan dependency (satu sedang, tiga tinggi) yang seluruhnya berasal dari perkakas build lama dan hilang begitu Vite ikut diperbarui.
- Mencatat bahwa bundle utama bertambah dari 551,90 kB menjadi 591,41 kB (gzip 158,19 kB menjadi 169,94 kB). Penyebab terbesarnya React 19.3.1 sendiri (sekitar 9 kB gzip), sisanya `@supabase/supabase-js` dan `lucide-react`. Pembaruan Vite justru mengecilkan keluaran sekitar 4 kB, dan tidak ada ikon `lucide-react` yang berubah nama sehingga tidak ada penyesuaian kode.
- Menghapus `prototype-notulensi.html` beserta rujukannya di dokumentasi. File itu sisa prototipe modul Notulensi Musyawarah yang sudah dibongkar pada migration 022 dan tidak pernah menjadi bagian build.
- Memperbarui tampilan seluruh aplikasi: sidebar menjadi panel putih mengambang, latar memakai gradasi lembut, dan kartu melepas garis tepi dengan bayangan berjenjang sebagai penggantinya.
- Memindahkan status koneksi, waktu sinkron terakhir, tombol pasang aplikasi, profil, dan tombol keluar dari dasar sidebar ke topbar baru. Isinya tidak bertambah, hanya berpindah tempat, dan topbar hanya muncul pada layar desktop karena di mobile semuanya sudah tersedia lewat banner offline dan menu Lainnya.
- Menggeser warna utama dari hijau tua `#1f6f4a` ke `#0b8059` yang lebih cerah. Nilainya dibatasi kontras: `#0f9b6c` yang semula dipertimbangkan hanya mencapai 3,62:1 terhadap teks putih sehingga tidak lolos WCAG AA. Mint cerah `#10b981` tetap dipakai sebagai `--accent-bright`, khusus bidang dekoratif tanpa teks seperti isian progress dan bar pemuatan.
- Mengubah stat tile menjadi ikon bertint di sebelah kiri angka, dengan empat nada warna. Amber hanya dipakai untuk metrik yang menuntut tindakan, sehingga angka netral tidak terbaca sebagai peringatan.
- Menambahkan dua tingkat kerapatan: halaman ringkasan tetap lapang, sedangkan halaman kerja harian merapat agar satu layar tetap memuat banyak warga. Keduanya memakai satu set CSS yang sama dan hanya berbeda pada tiga variabel.
- Memperbaiki penanda fokus keyboard pada navigasi bawah di layar mobile, yang sebelumnya memakai warna untuk latar gelap sehingga nyaris tidak terlihat di atas bar putih.
- Memperbaiki empat kombinasi warna yang gagal uji kontras setelah palet bergeser: tombol lembut, sorotan daftar peserta, label alur kenaikan kelas, dan item aktif pada menu Lainnya.
- Memperbaiki stat tile yang terhimpit pada layar sempit (tiga kolom di bawah 1120px): blok teks kini turun ke bawah ikon ketika ruang di sampingnya habis, dan sidebar dirampingkan pada rentang lebar tersebut.
- Tidak memerlukan migration Supabase baru.
- Menghapus modul Notulensi Musyawarah beserta halaman Notulensi, Tindak Lanjut Keputusan, ekspor PDF notulensi, dan editor teks kaya yang hanya dipakai modul tersebut.
- Menambahkan migration `022_drop_meeting_notes.sql` yang menghapus tabel, RPC, dan enum notulensi secara permanen.
- Memindahkan pemilih bulan Dashboard ke kartu Target Materi Bulanan.
- Mengubah Ringkasan Kategori Sensus, Komposisi Sensus pada Laporan Bulanan, dan halaman Kelas Pengajian menjadi infografis batang bertumpuk, dengan angka Laki-laki, Perempuan, dan total tetap tertulis pada tiap baris.
- Menyatukan ketiganya pada komponen `GenderComposition` sehingga panjang batang dapat dibandingkan antar baris.
- Memisahkan kelas nonaktif ke kelompok tersendiri pada halaman Kelas Pengajian dan menegaskan bahwa totalnya adalah keanggotaan, bukan jumlah warga, karena satu warga dapat mengikuti lebih dari satu kelas.
- Menambahkan pengubahan dan pembatalan jadwal pengajian, termasuk untuk jadwal yang sudah lewat agar jadwal keliru tidak selamanya muncul sebagai belum diabsen.
- Menambahkan migration `021_schedule_update_delete.sql` agar Admin dapat mengubah dan membatalkan jadwal kelas yang diampunya.
- Menegaskan keadaan offline pada Absensi Kelas: tombol simpan berubah menjadi `Simpan nanti · offline`, dan setelah koneksi kembali muncul ajakan `Kirim sekarang` karena pengiriman tetap perlu ditekan pengguna.
- Memindahkan hasil penyimpanan absensi ke bar simpan yang melayang di layar mobile supaya konfirmasi terlihat tanpa perlu menggulir ke dasar daftar peserta.
- Menutup pesan sukses absensi secara otomatis setelah 10 detik agar tidak menetap dan menyesatkan.
- Tidak memerlukan migration Supabase baru.
- Mengubah seluruh tabel menjadi tampilan kartu pada layar mobile (lebar 820px ke bawah) agar tidak perlu digeser ke samping.
- Menyeragamkan tampilan seluruh textarea agar mengikuti gaya isian lain, termasuk kolom Materi sambung / keterangan pada Absensi Kelas dan Catatan periode pada Laporan Bulanan.
- Menambahkan tombol lihat/sembunyikan password pada halaman login dan menghapus catatan development build.
- Menambahkan pengurutan daftar peserta Hasda & ASAD dengan warga yang belum tuntas berada di atas secara bawaan, beserta jumlah belum/sudah tuntas pada judul daftar.
- Menambahkan rekap detail absensi per warga yang dapat dibuka langsung dari Data Sensus.
- Membuat rekap status lengkap Pra Remaja, Remaja, dan Pra Nikah secara otomatis khusus dari absensi Pengajian Umum hari Senin dan Rabu.
- Menjaga sesi otomatis tetap hanya-baca dan tersinkron dengan sesi sumber Pengajian Umum.
- Menambahkan migration `018_general_attendance_breakdown.sql`.
- Menambahkan migration `019_general_attendance_weekday_statuses.sql`.
- Menautkan wali ke data warga agar nama dan nomor WhatsApp tidak perlu diketik ulang.
- Menambahkan pencarian warga pada formulir wali dan mendukung hubungan `Diri Sendiri`.
- Menjaga tautan wali ketika profil warga diperbarui atau data duplikat digabung.
- Menambahkan migration `017_link_guardians_to_jamaah.sql`.
- Menyatukan penyimpanan profil dan kelas warga dalam satu transaksi database.
- Menyatukan absensi dan ketuntasan Hasda/ASAD dalam satu transaksi serta melindungi ketuntasan sesi utama dari pembatalan manual.
- Mempertahankan default seluruh peserta sebagai Alpa dan melarang penyimpanan absensi sebelum tanggal pelaksanaan.
- Menggunakan snapshot historis pada progres materi, rekap, dashboard, dan tindak lanjut.
- Menolak tanggal lahir serta tanggal efektif kelas/status yang berada di masa depan.
- Membatasi cache data lokal selama 24 jam dan membersihkannya ketika pengguna keluar.
- Memuat data Supabase secara bertahap agar tidak terpotong pada batas respons.
- Mengubah konfigurasi produksi menjadi fail-closed ketika Supabase belum tersedia.
- Memperkuat validasi Edge Function pengelolaan akun Admin.
- Menambahkan migration `016_integrity_hardening.sql`.
- Menambahkan filter Laki-laki/Perempuan pada pengisian absensi dan membuat aksi massal mengikuti gender yang dipilih.
- Menambahkan kolom materi sambung/keterangan langsung pada formulir absensi.
- Mengizinkan Admin membuat jadwal hanya untuk kelas yang diampunya melalui validasi frontend dan RLS.
- Melengkapi daftar warga pada halaman Keluarga & Wali dengan gender, kategori sensus, kelas, tanggal lahir, usia, dan nomor pribadi.
- Memperjelas bahwa komposisi sensus pada Laporan Bulanan Admin hanya mencakup kelas yang diampu.
- Menambahkan migration `015_admin_schedule_creation.sql`.

## 0.13.2

- Mengganti istilah antarmuka utama dari “Jamaah” menjadi “Warga”, “Anggota Kelas”, atau “Peserta” sesuai konteks.
- Mengubah identitas aplikasi yang tampil ke pengguna menjadi SASE Portal.
- Menambahkan metadata Open Graph dan Twitter Card untuk pratinjau WhatsApp/media sosial.
- Menambahkan gambar berbagi sosial khusus berukuran 1200×630.
- Nama tabel, tipe data, route, dan migration Supabase tetap dipertahankan agar kompatibilitas database tidak berubah.

## 0.13.1

- Menambahkan ringkasan ketuntasan Hasda dan ASAD per jenis kelamin.
- Menampilkan jumlah Laki-laki dan Perempuan yang tuntas dibanding total peserta.
- Menambahkan ringkasan yang sama ke Laporan Bulanan dan PDF.
- Tidak memerlukan migration Supabase baru.

## 0.13.0

- Menambahkan status aktif/nonaktif akun Admin dan pengamanan akses pada RLS.
- Menambahkan reset password sementara serta kewajiban ganti password saat login berikutnya.
- Menambahkan halaman ganti password sebelum Admin dapat membuka aplikasi.
- Menampilkan waktu login terakhir Admin.
- Menambahkan pemindahan penugasan kelas antar-Admin.
- Mencegah kelas kehilangan wali saat Admin dinonaktifkan.
- Menambahkan migration `014_admin_account_management.sql` dan Edge Function `manage-admin`.

# Changelog

## 0.12.0

- Menambahkan penggabungan data jamaah duplikat secara transaksional.
- Memindahkan kelas, absensi, ketuntasan materi, tindak lanjut, kontak wali, dan seluruh histori ke data utama.
- Menambahkan pemilihan data utama serta penyuntingan profil akhir sebelum merge.
- Menambahkan penyelesaian konflik absensi dan keluarga yang aman.
- Menyimpan snapshot data lama dan riwayat penggabungan.
- Menambahkan migration `013_duplicate_merge.sql`.

## 0.11.0

- Menambahkan halaman Kualitas Data dan indikator kelengkapan pada Dashboard Superadmin.
- Mendeteksi jamaah tanpa kelas, tanpa kontak, anak tanpa wali, tanggal lahir kosong, kategori/kelas tidak selaras, nomor pendek, dan usia 55+ yang belum masuk Pengajian Usia Istimewa.
- Menambahkan deteksi serta perbandingan kandidat duplikat tanpa penggabungan otomatis.
- Menambahkan optimistic locking pada absensi menggunakan kolom `revision`.
- Memindahkan penyimpanan sesi dan record absensi ke RPC transaksional agar tidak tersimpan setengah jalan.
- Menambahkan peringatan konflik ketika sesi diperbarui dari perangkat lain.
- Memperkuat draft absensi saat tab disembunyikan, halaman ditutup, atau filter sesi diganti.
- Menambahkan tombol simpan sticky untuk penggunaan smartphone.
- Mempertahankan peserta historis ketika sesi lama diedit setelah jamaah pindah kelas atau diarsipkan.
- Menambahkan migration `012_pilot_hardening.sql`.

## 0.10.1

- Menambahkan ringkasan jumlah Laki-laki dan Perempuan untuk setiap kategori sensus pada halaman Data Sensus.
- Menambahkan ekspor CSV khusus ringkasan kategori sensus.
- Menambahkan komposisi sensus historis per jenis kelamin pada Laporan Bulanan.
- Menambahkan tabel komposisi sensus per jenis kelamin ke output PDF bulanan.
- Tidak membutuhkan migration Supabase baru karena seluruh angka dihitung dari data jamaah yang sudah tersedia.

## 0.10.0

- Mengelompokkan sidebar menjadi subnavigasi Data Jamaah, Pengajian, Pemantauan, Laporan, dan Sistem agar navigasi lebih ringkas.
- Menambahkan pagination 10 atau 15 baris pada tabel Data Sensus, Status & Arsip, Kontak Wali, Kenaikan & Mutasi, Pengaturan Admin, Laporan Bulanan, serta daftar sesi Rekap.
- Menambahkan materi jadwal dinamis yang dapat dibuat sendiri dan digunakan kembali pada jadwal berikutnya.
- Menambahkan keterangan jadwal dan menyimpan salinannya pada sesi absensi untuk menjaga rekap historis.
- Merapikan filter dan select pada halaman Tindak Lanjut serta mengubah ambang tinjauan menjadi minimal 4 kali Alpa per bulan.
- Mengganti ekspor CSV Laporan Bulanan dengan dokumen PDF A4 landscape yang berisi ringkasan, kesiapan periode, performa kelas, dan detail jamaah.
- Menambahkan migration `011_navigation_pagination_material_pdf.sql`.

## 0.9.0

- Menambahkan halaman Keluarga & Kontak Wali untuk Superadmin dan Admin.
- Menambahkan pengelompokan jamaah dalam keluarga beserta hubungan anggota.
- Menambahkan beberapa kontak wali per jamaah dan penentuan kontak utama.
- Menggunakan kontak wali utama pada tombol WhatsApp Tindak Lanjut ketika nomor jamaah kosong.
- Menambahkan RLS agar Admin hanya membaca keluarga/wali dari kelas yang diampu.
- Menambahkan transaksi RPC, Realtime, audit, backup, dan migration `010_family_guardian_contacts.sql`.

## 0.8.0

- Menambahkan halaman Status & Arsip Jamaah untuk Superadmin.
- Menambahkan alur nonaktif tanpa menghapus absensi dan laporan lama.
- Menambahkan alasan, tanggal efektif, catatan, serta kelas terakhir pada perubahan status.
- Menambahkan reaktivasi jamaah dan pemilihan ulang kelas.
- Menambahkan riwayat status, pencarian, filter, dan ekspor CSV.
- Memperbaiki laporan bulanan agar merekonstruksi status aktif di akhir bulan.
- Menambahkan migration `009_jamaah_lifecycle.sql` dan pengamanan agar status tidak diubah langsung tanpa histori.

## 0.7.0

- Menambahkan halaman Kenaikan & Mutasi Kelas untuk Superadmin.
- Menambahkan pemindahan massal jamaah dengan tanggal efektif dan catatan.
- Menambahkan penyesuaian otomatis kategori sensus berdasarkan kelas tujuan.
- Menambahkan histori keanggotaan kelas dan ekspor CSV.
- Mempertahankan kelas tambahan ketika jamaah naik atau pindah kelas.
- Memperbaiki Laporan Bulanan agar memakai keanggotaan sesuai akhir bulan.
- Menambahkan migration `008_class_progression.sql`.

## 0.6.0

- Menambahkan halaman Laporan Bulanan untuk evaluasi per kelas.
- Menambahkan ekspor ringkasan kelas dan detail jamaah.
- Menambahkan checklist kesiapan tutup periode.
- Menambahkan status periode terbuka/ditutup dan penguncian perubahan operasional.
- Menambahkan tabel `reporting_periods` serta migration `007_monthly_reporting.sql`.


## 0.5.0

- Menambahkan halaman Pemantauan & Tindak Lanjut.
- Menambahkan deteksi otomatis kehadiran rendah dan Alpa berulang per kelas/bulan.
- Menambahkan status tindak lanjut, catatan, tanggal berikutnya, dan tautan WhatsApp.
- Menambahkan ringkasan jamaah perlu perhatian pada Dashboard.
- Menambahkan tabel `jamaah_follow_ups`, RLS, Realtime, serta migration `006_attendance_follow_up.sql`.


## 0.4.0

- Menambahkan Progressive Web App, manifest, icon, service worker, dan offline fallback.
- Menambahkan cache data terakhir per akun pengguna untuk akses baca ketika koneksi terputus.
- Menambahkan indikator online/offline dan waktu sinkronisasi terakhir.
- Menambahkan auto-save serta pemulihan draft absensi pada perangkat.
- Menambahkan backup data lengkap dalam format JSON.
- Menambahkan tabel dan halaman Riwayat Aktivitas untuk Superadmin.
- Menambahkan migration `005_operational_reliability.sql`.
- Menambahkan konfigurasi SPA redirect untuk hosting static.

## 0.3.1

- Menjadikan tanggal lahir jamaah opsional pada form tambah/edit sensus.
- Menampilkan “Belum diisi” pada usia ketika tanggal lahir kosong.
- Mengirim tanggal lahir kosong sebagai `NULL` ke Supabase.
- Mengizinkan tanggal lahir kosong pada import CSV.
- Menambahkan migration `004_optional_birth_date.sql`.

## 0.3.0

- Merapikan modal Tambah Admin/Wali Kelas.
- Menambahkan import massal data sensus dari CSV.
- Menambahkan migration `003_bulk_import_jamaah.sql`.

## 0.1.2

- Menambahkan persentase kehadiran pada detail dan ekspor rekap sesi.

## 0.1.1

- Menghapus seluruh referensi registry internal dari `package-lock.json`.
- Menambahkan `.npmrc` untuk registry publik npm.

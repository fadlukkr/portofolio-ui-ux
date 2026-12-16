import { prototypeNodeIds } from './figmaLinks';

const pembeliNavbar = [
  { x: 5.5, y: 90, w: 22.3, h: 7.2, target: '06', label: 'Tab Beranda Pembeli' },
  { x: 27.8, y: 90, w: 22.3, h: 7.2, target: '13', label: 'Tab Favorit & Notifikasi' },
  { x: 50.1, y: 90, w: 22.3, h: 7.2, target: '12', label: 'Tab Peringkat Area' },
  { x: 72.4, y: 90, w: 22.3, h: 7.2, target: '14', label: 'Tab Profil Pembeli' },
];

const penjualNavbar = [
  { x: 5.5, y: 90, w: 17.8, h: 7.2, target: '16', label: 'Tab Beranda Penjual' },
  { x: 23.3, y: 90, w: 17.8, h: 7.2, target: '17', label: 'Tab Tambah Menu' },
  { x: 41.1, y: 90, w: 17.8, h: 7.2, target: '18', label: 'Tab Atur Jadwal' },
  { x: 58.9, y: 90, w: 17.8, h: 7.2, target: '19', label: 'Tab Komunitas Penjual' },
  { x: 76.7, y: 90, w: 17.8, h: 7.2, target: '20', label: 'Tab Profil Lapak' },
];

const rawPrototypeScreens = [
  {
    id: '00',
    title: 'Splash Screen',
    role: 'Auth',
    image: '/assets/prototype/00-splash-screen.svg',
    description:
      'Layar splash pembuka terbaru (Splash_Screen_Kopi_Link 1) menampilkan riak radar lokasi, pin penjual aktif/terpilih/tutup, logo Kopi Link, dan tagline sebelum masuk ke halaman onboarding.',
    designDecision:
      'Memberikan pengenalan identitas merek dan metafora radar lokasi kopi keliling secara instan saat aplikasi dibuka sebelum pengguna memilih Masuk atau Daftar.',
    hotspots: [
      {
        x: 0,
        y: 0,
        w: 100,
        h: 100,
        target: '01',
        label: 'Ketuk layar untuk lanjut ke Onboarding (01)',
      },
    ],
  },
  {
    id: '01',
    title: 'Onboarding & Mulai',
    role: 'Auth',
    image: '/assets/prototype/01-splash.png',
    description:
      'Layar pengenalan yang menampilkan ilustrasi peta pin kopi keliling di Kota Madiun dan menyediakan dua aksi utama (Masuk atau Daftar).',
    designDecision:
      'Menggunakan peta bergaya lembut sebagai latar visual agar pengguna langsung paham fungsi aplikasi sebelum login.',
    hotspots: [
      { x: 6, y: 81, w: 88, h: 6.2, target: '02', label: 'Tombol Masuk (ke Login Pembeli)' },
      { x: 6, y: 88.5, w: 88, h: 6.2, target: '04', label: 'Tombol Daftar dulu (ke Registrasi)' },
    ],
  },
  {
    id: '02',
    title: 'Login Pembeli',
    role: 'Auth',
    image: '/assets/prototype/02-login-pembeli.png',
    description: 'Form masuk untuk peran Pembeli dengan tab pemilih peran langsung di bagian atas serta pintasan Lupa Password.',
    designDecision: 'Pemisahan peran Pembeli vs Penjual dilakukan dengan tab sejajar agar tidak terjadi salah masuk dasbor.',
    hotspots: [
      { x: 6, y: 6.5, w: 15, h: 7, target: '01', label: 'Logo Kopi Link (Kembali ke Onboarding)' },
      { x: 6, y: 25.3, w: 42, h: 6.5, target: '03', label: 'Beralih ke Tab Login Penjual' },
      { x: 66, y: 53, w: 28, h: 3.8, target: '21', label: 'Lupa password? (Reset Kata Sandi)' },
      { x: 6, y: 59.5, w: 88, h: 6.2, target: '06', label: 'Tombol Login (Masuk sebagai Pembeli)' },
      { x: 6, y: 72, w: 88, h: 6, target: '06', label: 'Masuk cepat via Google / Facebook / X' },
      { x: 45, y: 92.5, w: 38, h: 5, target: '04', label: 'Link Daftar sekarang' },
    ],
  },
  {
    id: '03',
    title: 'Login Penjual',
    role: 'Auth',
    image: '/assets/prototype/03-login-penjual.png',
    description: 'Form masuk untuk akun pemilik/penjaga lapak kopi keliling.',
    designDecision:
      'Memakai tata letak yang identik dengan Login Pembeli dengan subjudul "Lanjutkan untuk masuk ke akun lapakmu" agar konsisten.',
    hotspots: [
      { x: 6, y: 6.5, w: 15, h: 7, target: '01', label: 'Logo Kopi Link (Kembali ke Onboarding)' },
      { x: 51, y: 25.3, w: 43, h: 6.5, target: '02', label: 'Beralih ke Tab Login Pembeli' },
      { x: 66, y: 53, w: 28, h: 3.8, target: '21', label: 'Lupa password? (Reset Kata Sandi)' },
      { x: 6, y: 59.5, w: 88, h: 6.2, target: '16', label: 'Tombol Login (Masuk ke Beranda Penjual)' },
      { x: 6, y: 72, w: 88, h: 6, target: '16', label: 'Masuk cepat via Google / Facebook / X' },
      { x: 45, y: 92.5, w: 38, h: 5, target: '05', label: 'Link Daftar sekarang' },
    ],
  },
  {
    id: '04',
    title: 'Registrasi Pembeli',
    role: 'Auth',
    image: '/assets/prototype/04-registrasi-pembeli.png',
    description: 'Pendaftaran akun Pembeli baru menggunakan username, email, dan kata sandi.',
    designDecision: 'Mendukung opsi registrasi cepat dan penanda peran aktif dengan garis batas cokelat espresso.',
    hotspots: [
      { x: 6, y: 6.5, w: 15, h: 7, target: '01', label: 'Logo Kopi Link (Kembali ke Onboarding)' },
      { x: 6, y: 21.5, w: 42, h: 6.2, target: '05', label: 'Beralih ke Tab Registrasi Penjual' },
      { x: 6, y: 67.5, w: 88, h: 6.3, target: '06', label: 'Tombol Daftar (Masuk ke Beranda Pembeli)' },
      { x: 6, y: 78.5, w: 88, h: 6, target: '06', label: 'Daftar cepat via Google / Facebook / X' },
      { x: 45, y: 92.5, w: 38, h: 5, target: '02', label: 'Link Login sekarang' },
    ],
  },
  {
    id: '05',
    title: 'Registrasi Penjual',
    role: 'Auth',
    image: '/assets/prototype/05-registrasi-penjual.png',
    description: 'Pendaftaran akun Penjual baru lengkap dengan kolom Nama lapak, username, email, dan kata sandi.',
    designDecision:
      'Pada pembaruan terbaru Figma UI Kit, field "Nama lapak" sudah terpasang penuh di layar Registrasi Penjual dengan jarak vertikal seragam.',
    hotspots: [
      { x: 6, y: 6.5, w: 15, h: 7, target: '01', label: 'Logo Kopi Link (Kembali ke Onboarding)' },
      { x: 51, y: 21.5, w: 43, h: 6.2, target: '04', label: 'Beralih ke Tab Registrasi Pembeli' },
      { x: 6, y: 68.5, w: 88, h: 6.3, target: '16', label: 'Tombol Daftar (Masuk ke Beranda Penjual)' },
      { x: 6, y: 79.5, w: 88, h: 6, target: '16', label: 'Daftar cepat via Google / Facebook / X' },
      { x: 45, y: 92.5, w: 38, h: 5, target: '03', label: 'Link Login sekarang' },
    ],
  },
  {
    id: '06',
    title: 'Beranda Pembeli',
    role: 'Pembeli',
    image: '/assets/prototype/06-beranda-pembeli.png',
    description:
      'Beranda utama pembeli menampilkan pencarian cepat, rekomendasi lapak terdekat, peta mini interaktif, dan daftar penjual di sekitar.',
    designDecision:
      'Menggabungkan daftar rekomendasi horizontal dengan peta mini dalam satu viewport sehingga pembeli tidak perlu berpindah layar hanya untuk melihat status Buka.',
    hotspots: [
      { x: 83, y: 6, w: 13, h: 6, target: '13', label: 'Ikon Notifikasi' },
      { x: 4, y: 12.5, w: 92, h: 6, target: '27', label: 'Kolom Pencarian Semua Lapak' },
      { x: 74, y: 21, w: 22, h: 3.5, target: '27', label: 'Lihat semua lapak' },
      { x: 4, y: 24, w: 92, h: 19, target: '08', label: 'Kartu Rekomendasi Lapak (Teman / Aruna / More Coffee)' },
      { x: 4, y: 48.5, w: 92, h: 18, target: '07', label: 'Peta Mini (Perluas Peta Penuh)' },
      { x: 4, y: 68, w: 92, h: 19.5, target: '08', label: 'Kartu Penjual di Sekitar (More Coffee / Aruna)' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '07',
    title: 'Peta Penuh',
    role: 'Pembeli',
    image: '/assets/prototype/07-peta-penuh.png',
    description: 'Tampilan peta area penuh dengan legenda status (Buka, Terpilih, Tutup) serta preview kartu lapak di bagian bawah.',
    designDecision:
      'Kartu preview lapak di bawah peta memungkinkan pengguna langsung membaca rating (4,9) dan jarak (777 m) sebelum membuka detail.',
    hotspots: [
      { x: 83, y: 6, w: 13, h: 6, target: '13', label: 'Ikon Notifikasi' },
      { x: 4, y: 12.5, w: 92, h: 6, target: '27', label: 'Cari & Filter Semua Lapak' },
      { x: 0, y: 25, w: 100, h: 50, target: '06', label: 'Ketuk Peta / Tutup untuk kembali ke Beranda' },
      { x: 4, y: 77, w: 92, h: 9.5, target: '08', label: 'Buka Detail Lapak More Coffee' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '08',
    title: 'Detail Lapak',
    role: 'Pembeli',
    image: '/assets/prototype/08-detail-lapak.png',
    description:
      'Halaman informasi lengkap lapak: status buka, rating, lokasi peta, catatan penjual (uang kembalian), katalog menu beserta rasa, serta aksi Rute, Jadwal, Check-in, tombol Info QRIS & Pembayaran, dan Ulasan.',
    designDecision:
      'Kotak kuning "Catatan penjual" dipertahankan sebagai informasi non-interaktif di atas daftar menu, sedangkan navigasi pembayaran QRIS dipindahkan ke tombol khusus Info QRIS & Pembayaran di bagian bawah.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '06', label: 'Kembali ke Beranda' },
      { x: 84, y: 6.1, w: 12, h: 4.6, target: '13', label: 'Simpan ke Favorit' },
      { x: 23, y: 12, w: 26, h: 4.5, target: '09', label: 'Badge Rating & Ulasan' },
      { x: 75, y: 12, w: 21, h: 4.8, target: '11', label: 'Tombol Rute ke Lokasi' },
      { x: 4, y: 18, w: 92, h: 14, target: '07', label: 'Mini-Peta Lapak (Peta Penuh)' },
      { x: 4, y: 70.7, w: 45, h: 5.3, target: '10', label: 'Tombol Jadwal Mingguan' },
      { x: 51, y: 70.7, w: 45, h: 5.3, target: '15', label: 'Tombol Check-in Lokasi' },
      { x: 4, y: 76.9, w: 92, h: 5.3, target: '28', label: 'Tombol Info QRIS & Pembayaran (28)' },
      { x: 4, y: 83.1, w: 92, h: 5.3, target: '09', label: 'Tombol Tulis Ulasan' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '09',
    title: 'Ulasan & Rating',
    role: 'Pembeli',
    image: '/assets/prototype/09-ulasan.png',
    description: 'Daftar ulasan pembeli lain, deskripsi singkat lapak, serta form pemberian bintang dan komentar baru.',
    designDecision:
      'Form input ulasan ditaruh di layar yang sama dengan daftar ulasan agar pembaca langsung bisa memberi masukan setelah melihat contoh review.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '08', label: 'Kembali ke Detail Lapak' },
      {
        x: 69,
        y: 75.5,
        w: 23,
        h: 5.2,
        target: '08',
        label: 'Tombol Kirim Ulasan',
        toast: 'Ulasan terkirim! Rating lapak diperbarui.',
      },
      ...pembeliNavbar,
    ],
  },
  {
    id: '10',
    title: 'Jadwal Lapak',
    role: 'Pembeli',
    image: '/assets/prototype/10-jadwal-lapak.png',
    description: 'Jadwal operasional Senin–Minggu lengkap dengan lokasi mangkal per hari dan penanda hari aktif.',
    designDecision:
      'Menyorot hari berjalan dengan latar cokelat espresso plus banner pengingat agar pembeli memvalidasi lokasi lewat fitur Check-in.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '08', label: 'Kembali ke Detail Lapak' },
      { x: 4, y: 70.5, w: 92, h: 7.5, target: '15', label: 'Buka Check-in Lokasi Terbaru' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '11',
    title: 'Rute ke Lapak',
    role: 'Pembeli',
    image: '/assets/prototype/11-rute.png',
    description:
      'Panduan rute menuju titik lapak dilengkapi estimasi jarak (777 m), waktu jalan kaki (10 menit), jam tutup, dan pintasan Check-in saat tiba.',
    designDecision:
      'Tombol karamel "Sudah sampai? Check-in" ditempatkan menonjol di akhir rute untuk mendorong pembaruan posisi lapak berbasis komunitas.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '08', label: 'Kembali ke Detail Lapak' },
      { x: 77, y: 12, w: 19, h: 4.8, target: '08', label: 'Lihat Daftar Menu' },
      { x: 6, y: 80.5, w: 88, h: 6, target: '15', label: 'Sudah sampai? Check-in' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '12',
    title: 'Peringkat Area',
    role: 'Pembeli',
    image: '/assets/prototype/12-peringkat.png',
    description: 'Papan peringkat lapak kopi terbaik di area Kota Madiun berdasarkan rating dan jumlah ulasan.',
    designDecision: 'Memberikan panggung eksposur adil bagi penjual kecil maupun baru yang belum memiliki tim pemasaran digital.',
    hotspots: [
      { x: 83, y: 6, w: 13, h: 6, target: '13', label: 'Buka Favorit & Notifikasi' },
      { x: 4, y: 12.5, w: 92, h: 6, target: '07', label: 'Filter Area Kota Madiun (Buka Peta)' },
      { x: 4, y: 20, w: 92, h: 45, target: '08', label: 'Pilih Lapak di Peringkat (#1–#5)' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '13',
    title: 'Favorit & Notifikasi',
    role: 'Pembeli',
    image: '/assets/prototype/13-favorit-notifikasi.png',
    description: 'Pengaturan toggle notifikasi penjual favorit, kabar terbaru (buka di dekatmu / menu baru), dan daftar lapak favorit tersimpan.',
    designDecision:
      'Menggabungkan feed notifikasi dan daftar favorit dalam satu tab sehingga pengguna langsung tahu mana lapak favorit yang sedang aktif.',
    hotspots: [
      { x: 4, y: 25.5, w: 92, h: 38, target: '08', label: 'Buka Lapak dari Notifikasi / Favorit' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '14',
    title: 'Profil Pembeli',
    role: 'Pembeli',
    image: '/assets/prototype/14-profil-pembeli.png',
    description: 'Ringkasan aktivitas pembeli (jumlah ulasan, check-in, favorit), akses penuh Edit Profil, Riwayat Ulasan, Riwayat Check-in, dan keluar.',
    designDecision: 'Seluruh kartu statistik dan menu sekunder dari Information Architecture kini terhubung langsung ke layar Hi-Fi (22–24).',
    hotspots: [
      { x: 35, y: 29.5, w: 30, h: 5, target: '22', label: 'Tombol Edit Profil Pembeli (22)' },
      { x: 4, y: 34.5, w: 29, h: 8, target: '23', label: 'Kartu Statistik 12 Ulasan (23)' },
      { x: 35.5, y: 34.5, w: 29, h: 8, target: '24', label: 'Kartu Statistik 9 Check-in (24)' },
      { x: 67, y: 34.5, w: 29, h: 8, target: '13', label: 'Kartu Statistik 5 Favorit (13)' },
      { x: 4, y: 46, w: 92, h: 6.2, target: '13', label: 'Favorit saya' },
      { x: 4, y: 52.5, w: 92, h: 6.2, target: '23', label: 'Riwayat ulasan (23)' },
      { x: 4, y: 58.8, w: 92, h: 6.2, target: '24', label: 'Riwayat check-in (24)' },
      { x: 4, y: 65, w: 92, h: 6.2, target: '13', label: 'Pengaturan notifikasi' },
      { x: 4, y: 73, w: 92, h: 6, target: '02', label: 'Keluar dari Akun Pembeli', toast: 'Berhasil keluar ke halaman Login Pembeli.' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '15',
    title: 'Konfirmasi Lokasi (Check-in)',
    role: 'Pembeli',
    image: '/assets/prototype/15-konfirmasi-lokasi.png',
    description: 'Validasi kerumunan (crowdsourced check-in) menanyakan "More Coffee masih di sini?" beserta log pembeli terbaru hari ini.',
    designDecision:
      'Opsi biner tegas ("Ya, masih" vs "Sudah pindah") menjaga akurasi posisi lapak ketika penjual lupa memperbarui status.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '08', label: 'Kembali ke Detail Lapak' },
      {
        x: 4,
        y: 43,
        w: 44,
        h: 6,
        target: '08',
        label: 'Konfirmasi Ya, masih',
        toast: 'Check-in tercatat! Lokasi More Coffee terkonfirmasi masih buka.',
      },
      {
        x: 51,
        y: 43,
        w: 45,
        h: 6,
        target: '08',
        label: 'Laporkan Sudah pindah',
        toast: 'Laporan perpindahan lokasi terkirim ke sistem.',
      },
      ...pembeliNavbar,
    ],
  },
  {
    id: '16',
    title: 'Beranda Penjual',
    role: 'Penjual',
    image: '/assets/prototype/16-beranda-penjual.png',
    description:
      'Dasbor utama penjual untuk mengganti status hari ini dalam satu ketukan (Buka/Tutup/Pindah), ubah lokasi mangkal, dan mengirim catatan pelanggan.',
    designDecision:
      'Tombol status ukuran besar memudahkan penjual di lapangan, sementara aksi "Ubah" / "Pindah" langsung terhubung ke layar Ubah Lokasi Penjual (25).',
    hotspots: [
      { x: 83, y: 6, w: 13, h: 6, target: '19', label: 'Ikon Notifikasi (Komunitas Penjual)' },
      { x: 8, y: 18.5, w: 26, h: 6, target: null, label: 'Set Status Buka', toast: 'Status lapak: BUKA — tampil aktif di peta pembeli.' },
      { x: 37, y: 18.5, w: 26, h: 6, target: null, label: 'Set Status Tutup', toast: 'Status lapak: TUTUP — pin di peta berubah nonaktif.' },
      { x: 66, y: 18.5, w: 26, h: 6, target: '25', label: 'Status Pindah → Atur Lokasi (25)' },
      { x: 4, y: 34, w: 92, h: 21, target: '25', label: 'Ubah Lokasi & Peta Mangkal (25)' },
      {
        x: 69,
        y: 72,
        w: 23,
        h: 5.5,
        target: '20',
        label: 'Kirim Catatan untuk Pelanggan',
        toast: 'Catatan diperbarui dan tampil di halaman Detail Lapak pembeli!',
      },
      ...penjualNavbar,
    ],
  },
  {
    id: '17',
    title: 'Tambah Menu',
    role: 'Penjual',
    image: '/assets/prototype/17-tambah-menu.png',
    description: 'Form ringkas unggah foto minuman, nama menu, harga, pilihan chip rasa, serta tautan ke katalog menu aktif.',
    designDecision:
      'Tag rasa berbentuk chip pilihan cepat agar penjual tidak perlu mengetik deskripsi panjang dari ponsel saat di lapangan.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '16', label: 'Kembali ke Beranda Penjual' },
      { x: 4, y: 65.5, w: 36, h: 4, target: '31', label: 'Menu aktif: 3 → Kelola Katalog Menu (31)' },
      {
        x: 4,
        y: 70,
        w: 92,
        h: 6.2,
        target: '16',
        label: 'Simpan Menu Baru',
        toast: 'Menu baru tersimpan dengan badge "BARU" otomatis!',
      },
      ...penjualNavbar,
    ],
  },
  {
    id: '18',
    title: 'Atur Jadwal',
    role: 'Penjual',
    image: '/assets/prototype/18-atur-jadwal.png',
    description: 'Pengaturan jadwal operasional dan area mangkal untuk hari Senin hingga Minggu.',
    designDecision: 'Menggunakan dropdown area populer (Alun-alun, Taman Kota, Kampus, Car Free Day) untuk mempercepat pengisian jadwal.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '16', label: 'Kembali ke Beranda Penjual' },
      {
        x: 4,
        y: 70,
        w: 92,
        h: 6.2,
        target: '16',
        label: 'Simpan Jadwal Mingguan',
        toast: 'Jadwal mingguan tersimpan dan langsung sinkron ke profil pembeli!',
      },
      ...penjualNavbar,
    ],
  },
  {
    id: '19',
    title: 'Komunitas Penjual',
    role: 'Penjual',
    image: '/assets/prototype/19-komunitas.png',
    description:
      'Feed informasi antar penjual kopi keliling untuk berbagi kabar stok bahan, event Car Free Day, atau lokasi isi baterai gerobak.',
    designDecision:
      'Menjawab langsung temuan wawancara N1 dan N4 terkait kendala baterai habis dan terhubung ke layar utas Diskusi Komunitas (29).',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '16', label: 'Kembali ke Beranda Penjual' },
      { x: 4, y: 12, w: 92, h: 42, target: '29', label: 'Buka Utas Diskusi Komunitas (29)' },
      { x: 83, y: 75, w: 13, h: 6, target: '29', label: 'Kirim Info ke Diskusi Komunitas (29)' },
      ...penjualNavbar,
    ],
  },
  {
    id: '20',
    title: 'Profil Penjual',
    role: 'Penjual',
    image: '/assets/prototype/20-profil-penjual.png',
    description:
      'Pusat kendali pemilik lapak: statistik ulasan/peringkat/menu aktif, pintasan ke Edit Profil Lapak, Kelola Menu, Pengaturan, dan Poster Promo.',
    designDecision:
      'Menyatukan seluruh alat manajemen UMKM kopi keliling dalam satu profil yang langsung terhubung ke layar 26, 30, 31, dan 32.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '16', label: 'Kembali ke Beranda Penjual' },
      { x: 4, y: 23.5, w: 92, h: 5.5, target: '26', label: 'Edit profil lapak (26)' },
      { x: 4, y: 30.5, w: 29, h: 8, target: '09', label: 'Statistik 210 Ulasan (09)' },
      { x: 35.5, y: 30.5, w: 29, h: 8, target: '32', label: 'Statistik #2 Peringkat → Bagikan Promo (32)' },
      { x: 67, y: 30.5, w: 29, h: 8, target: '31', label: 'Statistik 3 Menu → Kelola Katalog (31)' },
      { x: 4, y: 41, w: 92, h: 5.5, target: '26', label: 'Foto & info lapak (26)' },
      { x: 4, y: 46.8, w: 92, h: 5.5, target: '31', label: 'Kelola menu (31)' },
      { x: 4, y: 52.5, w: 92, h: 5.5, target: '18', label: 'Jadwal mingguan (18)' },
      { x: 4, y: 58.3, w: 92, h: 5.5, target: '32', label: 'Peringkat di area saya → Poster Promo (32)' },
      { x: 4, y: 64, w: 92, h: 5.5, target: '19', label: 'Komunitas penjual (19)' },
      { x: 4, y: 69.8, w: 92, h: 5.5, target: '30', label: 'Pengaturan lapak (30)' },
      { x: 4, y: 77.5, w: 92, h: 6, target: '03', label: 'Keluar dari Akun Penjual', toast: 'Keluar ke layar Login Penjual.' },
      ...penjualNavbar,
    ],
  },
  {
    id: '21',
    title: 'Lupa Password',
    role: 'Auth',
    image: '/assets/prototype/21-lupa-password.png',
    description:
      'Halaman pemulihan kata sandi untuk akun Pembeli maupun Penjual lewat tautan reset email yang berlaku 15 menit.',
    designDecision:
      'Menyediakan pilihan peran Penjual/Pembeli dan banner pengingat cek folder Spam agar pengguna tidak bingung saat menunggu email.',
    hotspots: [
      { x: 6, y: 5.8, w: 10, h: 4.6, target: '02', label: 'Kembali ke Login' },
      { x: 6, y: 34.7, w: 42, h: 6.3, target: '03', label: 'Beralih ke Login Penjual' },
      {
        x: 6,
        y: 62.1,
        w: 88,
        h: 5.9,
        target: '02',
        label: 'Kirim Tautan Reset',
        toast: 'Tautan reset kata sandi telah dikirim ke email terdaftar!',
      },
      { x: 6, y: 69.5, w: 88, h: 5.6, target: '02', label: 'Kembali ke Login' },
      { x: 53, y: 93, w: 29, h: 3.5, target: '02', label: 'Masuk sekarang' },
    ],
  },
  {
    id: '22',
    title: 'Edit Profil Pembeli',
    role: 'Pembeli',
    image: '/assets/prototype/22-edit-profil-pembeli.png',
    description:
      'Form ubah foto profil, nama lengkap, username, email, dan area nongkrong favorit pembeli di Kota Madiun.',
    designDecision:
      'Menambahkan preferensi area favorit (Alun-alun & Taman Kota) supaya beranda memprioritaskan lapak kopi terdekat dari kebiasaan pengguna.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '14', label: 'Kembali ke Profil Pembeli' },
      {
        x: 4.1,
        y: 70.9,
        w: 91.7,
        h: 5.7,
        target: '14',
        label: 'Simpan Perubahan Profil',
        toast: 'Perubahan profil Pembeli berhasil disimpan!',
      },
      ...pembeliNavbar,
    ],
  },
  {
    id: '23',
    title: 'Riwayat Ulasan',
    role: 'Pembeli',
    image: '/assets/prototype/23-riwayat-ulasan.png',
    description:
      'Arsip seluruh ulasan dan bintang yang pernah dikirim pembeli ke lapak More Coffee, Aruna Coffee, dan Teman Coffee.',
    designDecision:
      'Ringkasan 12 ulasan (rata-rata 4,8) memicu rasa kontribusi pelanggan, dan setiap kartu menavigasi langsung ke Detail Lapak terkait.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '14', label: 'Kembali ke Profil Pembeli' },
      { x: 4.1, y: 21.8, w: 91.7, h: 15.9, target: '08', label: 'Ulasan More Coffee → Detail Lapak' },
      { x: 4.1, y: 39.1, w: 91.7, h: 15.9, target: '08', label: 'Ulasan Aruna Coffee → Detail Lapak' },
      { x: 4.1, y: 56.5, w: 91.7, h: 15.9, target: '08', label: 'Ulasan Teman Coffee → Detail Lapak' },
      { x: 4.1, y: 74.9, w: 91.7, h: 5.7, target: '09', label: 'Tulis Ulasan Baru (09)' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '24',
    title: 'Riwayat Check-in',
    role: 'Pembeli',
    image: '/assets/prototype/24-riwayat-checkin.png',
    description:
      'Log check-in lokasi yang telah dikirim pembeli (Masih di lokasi / Pindah titik) untuk menjaga keakuratan peta kopi keliling.',
    designDecision:
      'Menampilkan bukti dampak komunitas ("Membantu 40+ pembeli menemukan lapak aktif") untuk mendorong partisipasi crowdsourced check-in.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '14', label: 'Kembali ke Profil Pembeli' },
      { x: 4.1, y: 22.6, w: 91.7, h: 14.9, target: '08', label: 'Check-in More Coffee → Detail Lapak' },
      { x: 4.1, y: 38.9, w: 91.7, h: 14.9, target: '08', label: 'Check-in Aruna Coffee → Detail Lapak' },
      { x: 4.1, y: 55.2, w: 91.7, h: 14.9, target: '08', label: 'Check-in Teman Coffee → Detail Lapak' },
      { x: 4.1, y: 72.8, w: 91.7, h: 5.7, target: '15', label: 'Check-in Lokasi Baru (15)' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '25',
    title: 'Ubah Lokasi Penjual',
    role: 'Penjual',
    image: '/assets/prototype/25-ubah-lokasi-penjual.png',
    description:
      'Layar pembaruan pin lokasi mangkal penjual dengan tombol GPS saat ini, chip area populer Kota Madiun, dan sinkronisasi jadwal.',
    designDecision:
      'Chip area populer (Alun-alun, Taman Kota, Jl. Serayu, Kampus) memangkas waktu ubah lokasi ketika penjual berpindah mangkal di jam sibuk.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '16', label: 'Kembali ke Beranda Penjual' },
      {
        x: 4.1,
        y: 67.2,
        w: 91.7,
        h: 5.7,
        target: '16',
        label: 'Simpan Lokasi Lapak',
        toast: 'Lokasi mangkal baru tersimpan & tampil di peta pembeli!',
      },
      { x: 4.1, y: 74.3, w: 91.7, h: 5.2, target: '18', label: 'Atur Jadwal Mingguan (18)' },
      ...penjualNavbar,
    ],
  },
  {
    id: '26',
    title: 'Edit Profil Lapak',
    role: 'Penjual',
    image: '/assets/prototype/26-edit-profil-lapak.png',
    description:
      'Form lengkap identitas lapak: foto gerobak, nama lapak, deskripsi singkat, jam operasional, metode pembayaran (QRIS/Tunai), dan pintasan lokasi.',
    designDecision:
      'Chip QRIS/Tunai membantu menjawab HMW 2 agar calon pembeli tahu sejak awal apakah penjual menerima pembayaran non-tunai.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '20', label: 'Kembali ke Profil Penjual' },
      { x: 4.1, y: 56, w: 25, h: 4.5, target: '33', label: 'Kelola QRIS Lapak Penjual (33)' },
      { x: 4.1, y: 62.3, w: 91.7, h: 6.7, target: '25', label: 'Ubah Titik Koordinat Peta (25)' },
      {
        x: 4.1,
        y: 71.1,
        w: 91.7,
        h: 5.7,
        target: '20',
        label: 'Simpan Profil Lapak',
        toast: 'Profil lapak Aruna Coffee berhasil disimpan!',
      },
      ...penjualNavbar,
    ],
  },
  {
    id: '27',
    title: 'Pencarian & Semua Lapak',
    role: 'Pembeli',
    image: '/assets/prototype/27-pencarian-semua-lapak.png',
    description:
      'Direktori pencarian seluruh lapak kopi keliling di Madiun dilengkapi filter Semua, Terdekat, Buka, QRIS, dan Rating 4,8+.',
    designDecision:
      'Menjawab HMW 1 & HMW 2 dengan chip filter QRIS, status Buka/Pindah/Tutup yang kontras, dan tautan cepat ke Peta Penuh.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '06', label: 'Kembali ke Beranda Pembeli' },
      { x: 86.3, y: 6.1, w: 9.5, h: 4.4, target: '07', label: 'Buka Tampilan Peta Penuh (07)' },
      { x: 4.1, y: 25.7, w: 91.7, h: 10.7, target: '08', label: 'More Coffee → Detail Lapak' },
      { x: 4.1, y: 37.4, w: 91.7, h: 10.7, target: '08', label: 'Aruna Coffee → Detail Lapak' },
      { x: 4.1, y: 49.2, w: 91.7, h: 10.7, target: '08', label: 'Teman Coffee → Detail Lapak' },
      { x: 4.1, y: 60.9, w: 91.7, h: 10.7, target: '08', label: 'Kopi Saujana → Detail Lapak' },
      { x: 4.1, y: 72.6, w: 91.7, h: 10.7, target: '08', label: 'Kopi Pak Dar → Detail Lapak' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '28',
    title: 'Info QRIS & Pembayaran',
    role: 'Pembeli',
    image: '/assets/prototype/28-info-qris-pembayaran.png',
    description:
      'Tampilan QRIS statis lapak tanpa biaya admin tambahan beserta catatan tunai penjual (siapkan uang pas, tidak ada kembalian 100rb).',
    designDecision:
      'Realisasi langsung HMW 2: pembeli bisa mengecek atau memindai QRIS terlebih dahulu serta mengetahui aturan uang kembalian sebelum menghampiri gerobak.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '08', label: 'Kembali ke Detail Lapak' },
      { x: 4.1, y: 69.9, w: 91.7, h: 5.7, target: '11', label: 'Lihat Rute ke Lapak (11)' },
      { x: 4.1, y: 76.8, w: 91.7, h: 5.2, target: '08', label: 'Kembali ke Daftar Menu' },
      ...pembeliNavbar,
    ],
  },
  {
    id: '29',
    title: 'Diskusi Komunitas',
    role: 'Penjual',
    image: '/assets/prototype/29-diskusi-komunitas.png',
    description:
      'Utas balasan antar penjual kopi keliling membahas topik operasional lapangan seperti lokasi isi baterai gerobak listrik dan koordinasi lokasi.',
    designDecision:
      'Mendalamkan HMW 5 dengan thread tanya-jawab langsung antar penjual agar solidaritas lapangan (colokan listrik, stok susu, hujan) cepat terjawab.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '19', label: 'Kembali ke Feed Komunitas' },
      {
        x: 83.7,
        y: 81.0,
        w: 12.2,
        h: 5.4,
        target: '19',
        label: 'Kirim Balasan Diskusi',
        toast: 'Balasan diskusi berhasil dikirim ke Mas Pur & penjual sekitar!',
      },
      ...penjualNavbar,
    ],
  },
  {
    id: '30',
    title: 'Pengaturan Lapak',
    role: 'Penjual',
    image: '/assets/prototype/30-pengaturan-lapak.png',
    description:
      'Panel sakelar notifikasi ulasan, pengingat baterai gerobak listrik, mode libur cuaca hujan, dan tautan info QRIS/ubah sandi.',
    designDecision:
      'Menghadirkan gagasan HMW 5 ("Mode Libur karena Cuaca" & "Pengingat baterai gerobak") langsung ke kontrol profil penjual.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '20', label: 'Kembali ke Profil Penjual' },
      { x: 4.1, y: 52.9, w: 91.7, h: 6.1, target: '33', label: 'Kelola QRIS & pembayaran lapak (33)' },
      { x: 4.1, y: 59.0, w: 91.7, h: 6.1, target: '21', label: 'Ubah kata sandi akun (21)' },
      { x: 4.1, y: 65.1, w: 91.7, h: 6.1, target: '19', label: 'Pusat bantuan UMKM Kopi Link (19)' },
      {
        x: 4.1,
        y: 73.6,
        w: 91.7,
        h: 5.7,
        target: '20',
        label: 'Simpan Pengaturan',
        toast: 'Pengaturan notifikasi & operasional lapak tersimpan!',
      },
      ...penjualNavbar,
    ],
  },
  {
    id: '31',
    title: 'Kelola Katalog Menu',
    role: 'Penjual',
    image: '/assets/prototype/31-kelola-katalog-menu.png',
    description:
      'Daftar katalog menu digital milik penjual dengan statistik item aktif, badge BEST SELLER/BARU, status ketersediaan, dan tombol tambah menu.',
    designDecision:
      'Realisasi HMW 4 agar penjual tidak hanya menambah menu, tapi juga bisa memantau stok harian dan badge unggulan dari satu layar.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '20', label: 'Kembali ke Profil Penjual' },
      { x: 72.3, y: 6.3, w: 23.6, h: 4.0, target: '17', label: '+ Tambah Menu Baru (17)' },
      { x: 4.1, y: 20.7, w: 91.7, h: 13.0, target: '08', label: 'Pratinjau Butterscotch di Detail Lapak' },
      { x: 4.1, y: 35.1, w: 91.7, h: 13.0, target: '08', label: 'Pratinjau Americano di Detail Lapak' },
      { x: 4.1, y: 49.6, w: 91.7, h: 13.0, target: '08', label: 'Pratinjau Es Kopi Aren di Detail Lapak' },
      { x: 4.1, y: 64.9, w: 91.7, h: 5.7, target: '17', label: '+ Tambah Menu Baru (17)' },
      { x: 4.1, y: 72.0, w: 91.7, h: 5.2, target: '32', label: 'Bagikan Poster Promo Menu (32)' },
      ...penjualNavbar,
    ],
  },
  {
    id: '32',
    title: 'Bagikan & Promo Lapak',
    role: 'Penjual',
    image: '/assets/prototype/32-bagikan-promo-lapak.png',
    description:
      'Generator poster kartu promo lapak siap unggah + caption otomatis untuk dibagikan ke Instagram Story dan WhatsApp.',
    designDecision:
      'Realisasi HMW 3 (Templat promosi & jangkauan pelanggan) agar UMKM kopi keliling bisa mempromosikan lokasi mangkal tanpa keahlian desain.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '20', label: 'Kembali ke Profil Penjual' },
      {
        x: 4.1,
        y: 68.8,
        w: 91.7,
        h: 5.7,
        target: '16',
        label: 'Bagikan Sekarang',
        toast: 'Poster & caption promo Aruna Coffee siap dibagikan ke medsos!',
      },
      { x: 4.1, y: 75.9, w: 91.7, h: 5.2, target: '31', label: 'Kelola Katalog Menu (31)' },
      ...penjualNavbar,
    ],
  },
  {
    id: '33',
    title: 'Kelola QRIS Lapak',
    role: 'Penjual',
    image: '/assets/prototype/33-kelola-qris-lapak.png',
    description:
      'Halaman khusus Penjual untuk mengelola QRIS statis lapak (unduh/tampilkan QRIS layar penuh), mengaktifkan metode QRIS/Tunai, serta mengatur catatan kembalian dan unggah gambar QRIS baru.',
    designDecision:
      'Memisahkan layar pengelolaan QRIS Penjual dari layar pembayaran Pembeli (28) agar alur peran tetap terisolasi dan merchant memiliki kontrol penuh atas QRIS lapaknya.',
    hotspots: [
      { x: 3.2, y: 6.1, w: 10, h: 4.6, target: '30', label: 'Kembali ke Pengaturan Lapak (30)' },
      { x: 7.7, y: 38.3, w: 40.9, h: 4.6, target: null, label: 'Unduh QRIS Statis Lapak', toast: 'Poster QRIS statis Aruna Coffee diunduh!' },
      { x: 51.3, y: 38.3, w: 40.9, h: 4.6, target: null, label: 'Tampilkan QRIS Layar Penuh', toast: 'QRIS tampil kecerahan penuh agar mudah dipindai pembeli!' },
      { x: 4.1, y: 61.1, w: 91.7, h: 7.5, target: '16', label: 'Ubah Catatan Tunai di Beranda Penjual (16)' },
      { x: 4.1, y: 70.3, w: 91.7, h: 5.6, target: '26', label: 'Unggah / Ganti Gambar QRIS di Edit Profil Lapak (26)' },
      { x: 4.1, y: 77.2, w: 91.7, h: 5.2, target: '32', label: 'Bagikan Poster & QRIS Lapak (32)' },
      ...penjualNavbar,
    ],
  },
];

export const prototypeScreens = rawPrototypeScreens.map((screen) => ({
  ...screen,
  figmaNodeId: prototypeNodeIds[screen.id] || '147-2',
}));

export const guidedScenarios = [
  {
    id: 'pembeli',
    label: 'Skenario Utama Pembeli (Cari Lapak → QRIS → Rute → Check-in)',
    steps: ['00', '01', '02', '06', '27', '07', '08', '28', '10', '11', '15', '09'],
  },
  {
    id: 'pembeli-profil',
    label: 'Akun & Aktivitas Pembeli (Reset Sandi → Profil → Riwayat → Peringkat)',
    steps: ['02', '21', '14', '22', '23', '24', '13', '12'],
  },
  {
    id: 'penjual',
    label: 'Alur Lengkap Penjual (Lokasi → Katalog → Jadwal → Pengaturan → QRIS → Promo)',
    steps: ['00', '01', '03', '16', '25', '17', '31', '18', '19', '29', '20', '26', '30', '33', '32'],
  },
];

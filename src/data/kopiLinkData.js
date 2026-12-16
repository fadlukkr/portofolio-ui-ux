export const projectMeta = {
  brand: 'Kopi Link',
  tagline: 'Temukan kopi keliling terdekat di Kota Madiun secara real-time.',
  heroSubtitle:
    'Studi kasus perancangan aplikasi mobile pencari kopi keliling untuk membantu pembeli menemukan lapak aktif dan membantu penjual UMKM kopi mempublikasikan lokasi, jam buka, serta katalog menu.',
  overviewTitle: 'Temukan, Kunjungi, Nikmati.',
  overviewCopy:
    'Kopi Link hadir sebagai jembatan digital antara penjual kopi keliling di Kota Madiun dan pelanggan sekitar—tanpa komisi pesan-antar yang memberatkan.',
  cards: [
    {
      label: 'Metode & Ruang Lingkup',
      value: 'Design Thinking · 34 Layar Mobile',
      bg: '#F3ECE4',
      color: '#8A5530',
      icon: 'compass',
    },
    {
      label: 'Tools Desain',
      value: 'Figma & FigJam (UI Kit 440×956)',
      bg: '#FFF6DD',
      color: '#C98C18',
      icon: 'figma',
    },
    {
      label: 'Pengguna Sasaran',
      value: 'Pembeli & Penjual Kopi Keliling',
      bg: '#E3F2E8',
      color: '#2E7D4F',
      icon: 'users',
    },
    {
      label: 'Riset Lapangan',
      value: '4 Narasumber Usaha Kopi Madiun',
      bg: '#FDE8E4',
      color: '#B93A2B',
      icon: 'mappin',
    },
  ],
};

export const whyKopiLink = {
  title: 'Kenapa',
  highlight: 'Kopi Link?',
  paragraphs: [
    'Usaha kopi keliling di Kota Madiun semakin diminati oleh pelajar, mahasiswa, dan pekerja. Namun, riset terhadap empat usaha kopi lokal menunjukkan kendala yang sama: pelanggan tidak tahu lokasi lapak saat penjual berpindah tempat, sementara menu dan harga tersebar di daftar cetak maupun Instagram Story yang cepat tenggelam.',
    'Aplikasi pesan-antar besar sulit menampung pedagang keliling karena mensyaratkan alamat tetap dan membebankan biaya komisi. Kopi Link merancang solusi ringan untuk dua peran—Pembeli dan Penjual—yang berfokus pada visibilitas lokasi real-time, transparansi menu, serta kemudahan transaksi QRIS maupun tunai.',
  ],
  goals: [
    {
      title: 'Real-Time Discoverability',
      description:
        'Mempermudah pembeli menemukan penjual kopi yang sedang buka di sekitar melalui peta interaktif, jadwal mingguan, dan konfirmasi check-in lokasi.',
      bg: '#E8A92A',
      icon: 'navigation',
    },
    {
      title: 'Katalog Digital & Transparansi',
      description:
        'Menyatukan foto menu, harga, deskripsi rasa, metode pembayaran (QRIS/tunai), serta catatan penjual seperti info uang pas dalam satu halaman.',
      bg: '#FDE8B0',
      icon: 'coffee',
    },
    {
      title: 'Alur Dua Peran yang Simpel',
      description:
        'Memberi penjual kendali satu ketukan untuk status Buka/Tutup/Pindah dan pembaruan jadwal tanpa perlu membuat konten media sosial setiap hari.',
      bg: '#E5FFB1',
      icon: 'zap',
    },
  ],
};

export const empathizeData = {
  methodology: [
    {
      title: 'Wawancara Semi-Terstruktur',
      detail:
        '12 pertanyaan yang sama untuk seluruh narasumber dalam 5 topik utama: mengenal user, menu & best seller, pengalaman jualan, tantangan lapangan, serta kebutuhan dan harapan.',
    },
    {
      title: 'Observasi Lapangan',
      detail:
        'Pencatatan langsung terkait jam buka operasional, pola perpindahan lokasi mangkal, kesiapan pembayaran QRIS/tunai, cara promosi, dan hambatan teknis.',
    },
    {
      title: 'Lokasi & Anonimisasi',
      detail:
        'Dilakukan di sekitar Kota Madiun terhadap 4 usaha kopi lokal. Seluruh nama asli narasumber dan pewawancara disamarkan menjadi kode Narasumber 1–4 demi menjaga privasi.',
    },
  ],
  respondents: [
    {
      code: 'Narasumber 1',
      shop: 'More Coffee',
      profile: 'Penjaga gerobak sistem shift, bekerja bersama rekan',
      hours: '09.00–21.00 (ganti shift 15.00)',
      location: 'Pinggir jalan terbuka, dekat tempat penitipan gerobak',
      findings: [
        'Jam operasional panjang (12 jam/hari) dengan pembagian shift.',
        'Pembayaran QRIS terasa mudah, tetapi pembayaran tunai sering terkendala uang kembalian.',
        'Promosi lewat Instagram & TikTok belum konsisten karena tidak ada content creator aktif.',
        'Kendala operasional utama: baterai gerobak terkadang habis saat berjualan.',
      ],
      need: 'Promosi yang konsisten dan aplikasi yang memperkenalkan menu lebih mendalam.',
      quote: '“Yang paling saya butuhin itu promosi lewat iklan.”',
    },
    {
      code: 'Narasumber 2',
      shop: 'Teman Coffee',
      profile: 'Pemilik sekaligus mahasiswa, berjualan mengisi waktu luang',
      hours: '16.00–22.00',
      location: 'Depan RSUD Sogaten, bergeser saat ada acara, serta memiliki stand di Jl. Serayu',
      findings: [
        'Lokasi mangkal menyesuaikan keramaian publik; pelanggan hanya tahu jika melihat langsung.',
        'Daftar menu masih berupa cetakan fisik dan belum memakai aplikasi digital sama sekali.',
        'Penambahan variasi menu terbatas oleh kapasitas bahan baku yang dibawa berkeliling.',
      ],
      need: 'Alat bantu digital untuk menampilkan lokasi terkini serta katalog menu berfoto, harga, kategori, dan label Best Seller.',
      quote:
        '“Penjual membutuhkan alat bantu digital untuk mempromosikan lokasi mangkal dan katalog menu agar usahanya lebih mudah ditemukan oleh pelanggan.”',
    },
    {
      code: 'Narasumber 3',
      shop: 'Kopi Saujana',
      profile: 'Pemilik usaha kopi sebagai sumber penghasilan utama',
      hours: '08.00–16.00 & 18.00–21.00',
      location: 'Pagi di area Gulun, sore hingga malam berpindah ke Jl. Serayu',
      findings: [
        'Lokasi jualan berpindah antara sesi pagi dan sore; pelanggan hanya tahu jika kebetulan lewat.',
        'Sudah menggunakan QRIS, namun belum terdaftar di GoFood, ojek online, maupun media sosial.',
        'Kendala cuaca panas dan hujan yang membuat penjual hanya bisa berteduh sementara.',
      ],
      need: 'Fitur info lokasi real-time dan daftar jualan digital agar pelanggan bisa melacak lapak.',
      quote: '“Saya pengin tau gimana caranya pelanggan bisa nemuin lokasi jualan saya.”',
    },
    {
      code: 'Narasumber 4',
      shop: 'Aruna Coffee',
      profile: 'Pemilik muda (berjualan sejak lulus SMA) sebagai penghasilan tambahan',
      hours: '15.00–22.00',
      location: 'Dekat Sirkuit Bantaran, Kota Madiun',
      findings: [
        'Mayoritas pembeli masih berasal dari lingkaran teman sendiri sehingga sulit menjangkau pelanggan baru.',
        'Promosi hanya mengandalkan Instagram Story dan belum menggunakan aplikasi pesan-antar.',
        'Perlengkapan jualan cukup berat karena seluruh logistik dibawa dari rumah menggunakan sepeda motor.',
      ],
      need: 'Menjangkau lebih banyak pelanggan baru dengan tampilan foto produk, harga, dan kualitas yang profesional.',
      quote: '“Yang paling dibutuhkan adalah lebih banyak pelanggan.”',
    },
  ],
  crossMatrix: [
    {
      aspect: 'Sudah memakai pembayaran QRIS',
      n1: true,
      n2: false,
      n3: true,
      n4: true,
      pattern: '3 dari 4 narasumber memakai QRIS',
    },
    {
      aspect: 'Belum memakai aplikasi pesan-antar (GoFood/GrabFood/ShopeeFood)',
      n1: true,
      n2: true,
      n3: true,
      n4: true,
      pattern: '4 dari 4 belum tergabung platform pesan-antar',
    },
    {
      aspect: 'Lokasi mangkal berpindah atau menyesuaikan event',
      n1: false,
      n2: true,
      n3: true,
      n4: false,
      pattern: '2 dari 4 berpindah lokasi rutin',
    },
    {
      aspect: 'Menu hanya tersedia di tempat jualan (daftar fisik)',
      n1: false,
      n2: true,
      n3: true,
      n4: false,
      pattern: '2 dari 4 mengandalkan menu cetak',
    },
    {
      aspect: 'Promosi bergantung media sosial (belum optimal)',
      n1: true,
      n2: false,
      n3: false,
      n4: true,
      pattern: '2 dari 4, jangkauan masih terbatas',
    },
    {
      aspect: 'Ingin pelanggan lebih mudah tahu lokasi & katalog menu',
      n1: true,
      n2: true,
      n3: true,
      n4: true,
      pattern: '4 dari 4 sepakat (kebutuhan utama)',
    },
  ],
  keyInsights: [
    {
      label: '1. Pelanggan Sulit Menemukan Penjual',
      text: 'Lokasi lapak berpindah antar sesi atau event sehingga pembeli baru hanya menemukan penjual secara kebetulan (N2, N3).',
    },
    {
      label: '2. Menu & Harga Tidak Terpusat',
      text: 'Informasi menu tersebar di daftar cetak fisik, Instagram Story, dan TikTok yang tidak selalu mudah diakses sebelum berkunjung (N1–N4).',
    },
    {
      label: '3. Promosi Belum Menjangkau Pelanggan Baru',
      text: 'Pembeli masih didominasi kenalan dan orang yang kebetulan melintas akibat keterbatasan waktu membuat konten promosi (N1, N4).',
    },
    {
      label: '4. Kesiapan QRIS Tinggi, Masalah Uang Pas Muncul',
      text: 'Mayoritas penjual sudah nyaman dengan QRIS, namun transaksi tunai masih sering terkendala uang kembalian (N1, N3, N4).',
    },
    {
      label: '5. Kendala Operasional Lapangan Beragam',
      text: 'Masalah baterai gerobak (N1), kapasitas logistik motor (N2, N4), dan cuaca (N3) tidak bisa digantikan aplikasi, tetapi dapat dikomunikasikan statusnya.',
    },
    {
      label: '6. Visibilitas Menjadi Kebutuhan Universal',
      text: 'Seluruh narasumber membutuhkan wadah terstruktur yang menampilkan lokasi, jam buka, foto produk, dan harga secara ringkas (N1–N4).',
    },
  ],
};

export const defineData = {
  problemStatement:
    'Pembeli kopi keliling di Kota Madiun kesulitan mengetahui lokasi aktif, jadwal jualan, dan katalog menu penjual yang sering berpindah, sementara penjual kopi keliling membutuhkan wadah digital sederhana untuk mempublikasikan posisi lapak dan produknya tanpa bergantung pada ide konten media sosial maupun alamat tetap aplikasi pesan-antar.',
  problemInsights: [
    'Pelanggan berpotensi kesulitan menemukan penjual kopi ketika lokasi jualan berpindah atau informasi lokasinya kurang mudah diakses.',
    'Informasi menu dan harga masih disampaikan melalui media yang berbeda (daftar menu fisik dan media sosial) sehingga belum terkumpul di satu tempat.',
    'Penggunaan media sosial belum selalu menghasilkan promosi yang maksimal, sehingga penjual membutuhkan cara menjangkau calon pelanggan baru.',
    'Adopsi teknologi digital beragam—mulai dari QRIS dan media sosial hingga belum memakai aplikasi khusus untuk memperkenalkan produk.',
    'Setiap usaha memiliki kendala operasional berbeda (baterai gerobak, perlengkapan berat, bahan baku, dan cuaca) yang memengaruhi konsistensi buka.',
    'Informasi lokasi, menu, harga, dan foto produk yang mudah diakses membantu calon pelanggan mengenal usaha kopi sebelum berkunjung.',
  ],
  affinityCategories: [
    {
      title: '1. Lokasi & Jam Jualan',
      color: '#FFF6DD',
      border: '#E8A92A',
      tag: '#78510C',
      notes: [
        { source: 'N1', text: 'Penjual buka pukul 09.00–21.00 dengan sistem shift.' },
        { source: 'N2', text: 'Lokasi jualan menyesuaikan area publik sehingga pelanggan perlu info lokasi yang jelas.' },
        { source: 'N3', text: 'Penjual buka di Gulun pukul 08.00–16.00, lalu di Serayu pukul 18.00–21.00.' },
        { source: 'N4', text: 'Penjual buka pukul 15.00–22.00 di dekat Sirkuit Bantaran.' },
        { source: 'N3', text: 'Penjual ingin pelanggan menemukan lokasi lewat fitur info lokasi dan daftar jualan.' },
      ],
    },
    {
      title: '2. Pembayaran & Transaksi',
      color: '#FDE8E4',
      border: '#D64533',
      tag: '#B93A2B',
      notes: [
        { source: 'N1', text: 'Penjual merasa mudah menggunakan pembayaran berbasis QRIS.' },
        { source: 'N3', text: 'Penjual terbantu karena QRIS mempercepat transaksi di tempat.' },
        { source: 'N4', text: 'Penjual merasa praktis dengan QRIS tanpa repot uang kecil.' },
        { source: 'N1', text: 'Penjual sedikit kesulitan saat transaksi tunai ketika tidak tersedia uang kembalian.' },
      ],
    },
    {
      title: '3. Promosi & Jangkauan',
      color: '#F3ECE4',
      border: '#8A5530',
      tag: '#58341B',
      notes: [
        { source: 'N1', text: 'Penjual mengiklankan produk lewat media sosial.' },
        { source: 'N1', text: 'Penjual kesulitan menyusun ide konten promosi secara rutin.' },
        { source: 'N2', text: 'Penjual butuh media digital untuk mempromosikan lokasi dan menu.' },
        { source: 'N3', text: 'Penjual belum memakai GoFood, ojek online, maupun media sosial.' },
        { source: 'N4', text: 'Penjual belum memakai Gojek dan hanya mengandalkan Instagram Story.' },
        { source: 'N4', text: 'Sulit menjangkau pelanggan baru karena mayoritas pembeli adalah teman sendiri.' },
      ],
    },
    {
      title: '4. Menu & Katalog Informasi',
      color: '#E3F2E8',
      border: '#2E7D4F',
      tag: '#2E7D4F',
      notes: [
        { source: 'N2', text: 'Informasi menu masih mengandalkan daftar fisik cetak dan belum digital.' },
        { source: 'N3', text: 'Penjual memasang daftar menu bergambar secara fisik di lokasi jualan.' },
        { source: 'N4', text: 'Penjual ingin pelanggan mengenal daftar menu, harga, dan foto produk sebelum datang.' },
      ],
    },
    {
      title: '5. Kendala Operasional',
      color: '#EFEAE5',
      border: '#5C534D',
      tag: '#3D3733',
      notes: [
        { source: 'N1', text: 'Gerobak listrik mengalami kendala ketika baterai habis saat berjualan.' },
        { source: 'N2', text: 'Penambahan menu terkendala bahan baku yang bisa dibawa saat berkeliling.' },
        { source: 'N3', text: 'Cuaca panas dan hujan menghambat jualan (solusi sementara hanya berteduh).' },
        { source: 'N4', text: 'Membawa seluruh perlengkapan dari rumah ke lokasi cukup berat dengan motor.' },
      ],
    },
  ],
  personas: [
    {
      code: 'Persona 1 · Narasumber 1',
      shop: 'More Coffee',
      role: 'Penjaga Gerobak Kopi Keliling (Sistem Shift)',
      location: 'Kota Madiun · Jam 09.00–21.00',
      bio: 'Menjalankan operasional gerobak kopi bersama rekan secara bergantian shift, melayani segmen remaja dan mahasiswa. Terbuka dengan pembayaran QRIS namun terkendala konsistensi konten promosi media sosial.',
      goals: [
        'Meningkatkan kesadaran merek di kalangan anak muda dan mahasiswa.',
        'Mempermudah calon pembeli melihat menu serta titik lokasi gerobak.',
        'Meningkatkan penjualan harian lewat media promosi yang lebih terarah.',
      ],
      challenges: [
        'Tidak ada pengelola konten aktif sehingga promosi media sosial terputus.',
        'Kendala uang kembalian pada transaksi tunai.',
        'Risiko baterai gerobak habis saat jam ramai.',
      ],
      products: 'Butterscotch, Caramel Latte, Palm Sugar Latte, Osaka Brown Sugar, Choco Belgian Latte, Matcha Latte',
    },
    {
      code: 'Persona 2 · Narasumber 2',
      shop: 'Teman Coffee',
      role: 'Pemilik & Mahasiswa',
      location: 'Area RSUD Sogaten & Jl. Serayu · Jam 16.00–22.00',
      bio: 'Mahasiswa yang mengelola usaha kopi keliling di waktu luang. Lokasi mangkal menyesuaikan area publik dan event, sementara menu masih dicetak fisik.',
      goals: [
        'Menjangkau lebih banyak pelanggan baru di luar pengunjung yang lewat.',
        'Mempercepat perputaran usaha dengan katalog menu digital berlabel Best Seller.',
        'Mengembangkan variasi menu secara bertahap sesuai minat pasar.',
      ],
      challenges: [
        'Pelanggan sulit melacak posisi saat lapak bergeser mengikuti acara.',
        'Membawa perlengkapan sendiri menggunakan motor terasa berat.',
        'Belum memakai aplikasi digital untuk promosi lokasi maupun katalog.',
      ],
      products: 'Coffee, Matcha Series, Signature, Premium, Non Coffee, Milo',
    },
    {
      code: 'Persona 3 · Narasumber 3',
      shop: 'Kopi Saujana',
      role: 'Pemilik Usaha Kopi Keliling Penuh Waktu',
      location: 'Gulun (Pagi) & Jl. Serayu (Sore) · 08.00–16.00, 18.00–21.00',
      bio: 'Berjualan kopi sebagai sumber penghasilan utama untuk pelajar dan pekerja kantoran di dua titik berbeda tiap hari, menggunakan menu cetak "Untaian Rasa" dan QRIS.',
      goals: [
        'Membantu pelanggan setia maupun baru mengetahui jadwal perpindahan lokasi pagi dan sore.',
        'Menampilkan foto minuman, harga cup/liter, dan tingkat kemanisan secara jelas.',
        'Menjaga kestabilan penghasilan harian melalui informasi lokasi yang transparan.',
      ],
      challenges: [
        'Belum menggunakan GoFood, ojek online, maupun media sosial.',
        'Cuaca panas ekstrem dan hujan memaksa lapak berhenti/berteduh sementara.',
        'Pelanggan baru sering tidak tahu keberadaan lapak jika tidak kebetulan melintas.',
      ],
      products: 'Saujana XP, Saujana, Coffee Milk, Real Matcha (Cup Rp8rb–Rp12rb, Literan Rp50rb–Rp85rb)',
    },
    {
      code: 'Persona 4 · Narasumber 4',
      shop: 'Aruna Coffee',
      role: 'Pemilik Muda Usaha Kopi',
      location: 'Dekat Sirkuit Bantaran, Kota Madiun · Jam 15.00–22.00',
      bio: 'Perintis muda usaha kopi yang fokus pada konsistensi racikan manual dan espresso. Menginginkan tampilan informasi produk serapi aplikasi ojek online tanpa harus bergabung dengan platform komisi tinggi.',
      goals: [
        'Memperluas basis pelanggan baru di luar lingkaran teman pribadi.',
        'Menyajikan profil lapak, foto minuman, dan ulasan yang terlihat profesional.',
        'Menguji respons pasar sebelum menambah varian menu baru.',
      ],
      challenges: [
        'Promosi hanya lewat Instagram Story dengan jangkauan organik terbatas.',
        'Angkut peralatan berat dari rumah ke lokasi dengan motor.',
        'Belum memiliki sistem umpan balik pelanggan yang terdokumentasi.',
      ],
      products: 'Americano (terlaris), Ice Latte, Aren Latte, Mocaccino, Cokelat',
    },
  ],
  journeyStages: [
    {
      stage: '1. Awareness',
      activity: 'Menjalankan operasional lapak harian & menyadari promosi fisik/story belum cukup menjangkau pembeli baru.',
      emotion: 'Optimis berjualan, namun khawatir pertumbuhan pelanggan stagnan.',
      painPoint: 'Pembeli hanya datang dari teman dekat atau pengguna jalan yang kebetulan melintas.',
      opportunity: 'Profil lapak publik di peta Kota Madiun agar mudah ditemukan siapa saja.',
    },
    {
      stage: '2. Consideration',
      activity: 'Mengunggah lokasi dan foto menu secara manual di IG Story atau memasang daftar menu cetak di gerobak.',
      emotion: 'Penasaran mencari alat digital yang praktis tanpa biaya admin besar.',
      painPoint: 'Tidak punya waktu atau ide membuat konten tiap hari; info tersebar di banyak tempat.',
      opportunity: 'Satu aplikasi khusus penjual keliling dengan status instan & katalog terpadu.',
    },
    {
      stage: '3. Product Discovery',
      activity: 'Memperkenalkan menu unggulan, varian rasa, harga, dan catatan metode pembayaran kepada calon pembeli.',
      emotion: 'Antusias memamerkan produk andalan bila tampilannya jelas.',
      painPoint: 'Pembeli sering bertanya harga, rasa, dan posisi persis sebelum memutuskan datang.',
      opportunity: 'Katalog menu lengkap dengan tag rasa (manis/pahit/creamy/segar) & badge Menu Baru.',
    },
    {
      stage: '4. Promotion & Use',
      activity: 'Berpindah titik mangkal sesuai jadwal/cuaca, menerima QRIS atau tunai, serta melayani pembeli di lokasi.',
      emotion: 'Terbantu dengan QRIS, namun cemas pembeli kecewa bila lapak tutup mendadak.',
      painPoint: 'Sulit memberi kabar cepat saat pindah lokasi, libur cuaca, atau kembalian tunai kosong.',
      opportunity: 'Tombol status Buka/Tutup/Pindah, Jadwal Mingguan, Catatan Penjual, dan Check-in Pembeli.',
    },
    {
      stage: '5. After Use',
      activity: 'Mengevaluasi menu paling laris, stok susu/bahan baku, dan umpan balik pelanggan setelah tutup.',
      emotion: 'Termotivasi jika jumlah pelanggan baru dan rating meningkat.',
      painPoint: 'Belum ada catatan ulasan terpusat atau jaringan berbagi info antar sesama penjual.',
      opportunity: 'Sistem rating/ulasan pembeli, Leaderboard area, dan Forum Komunitas Penjual.',
    },
  ],
  competitiveAnalysis: {
    note: 'Catatan audit: Data rating Google Play pada tabel sumber masih ditandai untuk verifikasi terpisah sehingga pada portofolio ini difokuskan pada perbandingan fungsional Produk, Layanan, Harga, Keunggulan, dan Kelemahan.',
    competitors: ['GoFood (Gojek)', 'GrabFood (Grab)', 'ShopeeFood (Shopee)', 'Kopi Link (Solusi Kami)'],
    rows: [
      {
        criterion: 'Produk',
        values: [
          'Layanan pesan-antar makanan & minuman restoran/kafe dalam super app Gojek.',
          'Layanan pesan-antar makanan & minuman dengan ribuan pilihan resto/kafe di Grab.',
          'Layanan pesan-antar yang terhubung langsung ke ekosistem e-commerce Shopee.',
          'Aplikasi direktori peta & katalog khusus kopi keliling dua arah (Pembeli & Penjual).',
        ],
      },
      {
        criterion: 'Keunggulan',
        values: [
          'Brand besar, armada driver banyak, dan terintegrasi GoPay.',
          'Program loyalitas GrabRewards & jangkauan merchant mapan yang luas.',
          'Promo voucher & gratis ongkir agresif bersama ShopeePay.',
          'Mendukung lokasi dinamis/berpindah, jadwal mingguan, check-in lokasi, & tanpa potongan komisi transaksi.',
        ],
      },
      {
        criterion: 'Kelemahan / Celah',
        values: [
          'Pedagang keliling sulit mendaftar karena butuh alamat tetap + ada biaya komisi; gerobak kopi jarang muncul.',
          'Sama: butuh lokasi permanen, biaya layanan/ongkir tinggi, tampilan didominasi brand besar.',
          'Pilihan UMKM keliling terbatas; fokus utama belanja/antar online bukan kunjungan ke titik mangkal.',
          'Fokus penemuan lokasi & datang langsung (bukan kurir antar), sehingga fitur pelacakan pengemudi tidak diperlukan.',
        ],
      },
    ],
  },
  priorities: [
    {
      title: 'Peta Lokasi Real-Time & Status 1-Ketuk',
      detail: 'Pin aktif (Buka / Terpilih / Tutup), rute jalan kaki, dan kontrol status cepat penjual sebagai solusi langsung masalah utama #1.',
    },
    {
      title: 'Katalog Menu Digital & Deskripsi Rasa',
      detail: 'Foto menu, harga, label rasa (manis, pahit, creamy, segar), badge Menu Baru, serta Catatan Penjual terkait QRIS/uang pas.',
    },
    {
      title: 'Jadwal Mingguan & Validasi Check-in Pembeli',
      detail: 'Menjawab pola lapak berpindah pagi-sore (N2, N3) dan membangun kepercayaan posisi terkini lewat check-in sesama pembeli.',
    },
  ],
};

export const ideateData = {
  hmwGroups: [
    {
      id: 'hmw-1',
      label: 'HMW 1 · Lokasi & Jadwal Real-Time',
      question:
        'How might we membantu pelanggan menemukan lokasi dan jam buka penjual kopi keliling secara real-time, meskipun lokasinya sering berpindah-pindah?',
      image: '/assets/artifacts/hmw-1.png',
      ideas: [
        'Peta real-time menampilkan titik lokasi penjual yang sedang aktif berjualan.',
        'Fitur "jadwal jualan mingguan" yang diisi sendiri oleh penjual (lokasi + jam per hari).',
        'Notifikasi otomatis saat penjual favorit buka di dekat lokasi pengguna.',
        'Fitur status "Buka / Tutup / Pindah Lokasi" dengan satu tombol untuk penjual.',
        'Estimasi jarak dan waktu tempuh dari posisi pengguna ke lokasi penjual.',
        'Fitur check-in dari pelanggan lain yang baru membeli untuk konfirmasi lokasi terkini.',
      ],
    },
    {
      id: 'hmw-2',
      label: 'HMW 2 · Pembayaran QRIS & Tunai',
      question:
        'How might we mempertahankan kemudahan QRIS yang sudah dirasakan penjual, sekaligus mengurangi kendala pembayaran tunai?',
      image: '/assets/artifacts/hmw-2.png',
      ideas: [
        'Tampilkan ikon metode pembayaran yang diterima (QRIS/tunai) di profil penjual.',
        'Kode QRIS statis yang otomatis muncul di halaman penjual.',
        'Reminder untuk pelanggan membawa uang pas bila penjual belum menerima QRIS.',
        'Edukasi singkat untuk penjual tentang cara daftar QRIS gratis.',
        'Catatan kecil dari penjual, misalnya "Tidak ada kembalian untuk uang 100rb".',
      ],
    },
    {
      id: 'hmw-3',
      label: 'HMW 3 · Promosi & Jangkauan Pelanggan',
      question:
        'How might we membantu penjual kopi keliling mempromosikan dagangannya dan menjangkau pelanggan baru tanpa bergantung pada ide konten sendiri?',
      image: '/assets/artifacts/hmw-3.png',
      ideas: [
        'Template promosi otomatis (poster/caption) yang bisa langsung dipakai penjual.',
        'Fitur "Kopi Underrated Minggu Ini" sebagai rekomendasi editorial dari aplikasi.',
        'Sistem rating dan ulasan pelanggan yang tampil di halaman penjual.',
        'Fitur bagikan profil penjual ke media sosial dalam satu klik.',
        'Program referral: pelanggan lama mengajak teman, penjual dapat eksposur tambahan.',
        'Leaderboard penjual dengan rating tertinggi di tiap area.',
      ],
    },
    {
      id: 'hmw-4',
      label: 'HMW 4 · Katalog Menu Digital',
      question:
        'How might we menyediakan katalog menu, harga, dan foto produk secara digital agar pelanggan mengenal produk sebelum berkunjung?',
      image: '/assets/artifacts/hmw-4.png',
      ideas: [
        'Fitur unggah foto menu dan harga yang mudah diisi penjual lewat ponsel.',
        'Deskripsi rasa tiap menu (manis, pahit, creamy, dll) agar pelanggan tahu sebelum membeli.',
        'Template katalog siap pakai, penjual tinggal isi nama dan harga.',
        'Fitur "menu favorit pelanggan" berdasarkan jumlah ulasan atau pembelian.',
        'Badge "Menu Baru" otomatis saat penjual menambah item.',
      ],
    },
    {
      id: 'hmw-5',
      label: 'HMW 5 · Operasional Lapangan',
      question:
        'How might we membantu penjual kopi keliling mengatasi kendala operasional di lapangan agar tetap bisa berjualan optimal?',
      image: '/assets/artifacts/hmw-5.png',
      ideas: [
        'Fitur status "Libur karena cuaca" agar pelanggan tidak kecewa datang sia-sia.',
        'Tips pengelolaan stok bahan baku harian untuk penjual keliling.',
        'Reminder pengisian baterai gerobak/perangkat sebelum jam buka.',
        'Komunitas sesama penjual kopi keliling untuk berbagi info dan saling bantu.',
      ],
    },
  ],
  matrixQuadrants: [
    {
      title: 'Impact Tinggi · Effort Rendah (Prioritas Utama MVP)',
      badge: 'Masuk 20 Layar Inti',
      badgeClass: 'badge-open',
      items: [
        'Peta real-time titik lokasi penjual aktif (Layar 06, 07)',
        'Sistem rating dan ulasan pelanggan di halaman lapak (Layar 08, 09)',
        'Unggah foto menu dan harga langsung dari ponsel penjual (Layar 17)',
        'Status instan "Buka / Tutup / Pindah" 1 tombol untuk penjual (Layar 16)',
      ],
    },
    {
      title: 'Impact Tinggi · Effort Tinggi (Fitur Kunci Bertahap)',
      badge: 'Diimplementasikan',
      badgeClass: 'badge-caramel',
      items: [
        'Jadwal jualan mingguan penjual & tampilan jadwal pembeli (Layar 10, 18)',
        'Notifikasi otomatis penjual favorit buka di dekat pengguna (Layar 13)',
        'Deskripsi rasa tiap menu: manis, pahit, creamy, segar (Layar 08, 17)',
      ],
    },
    {
      title: 'Impact Sedang/Rendah · Effort Rendah (Quick Wins)',
      badge: 'Quick Wins',
      badgeClass: 'badge-espresso',
      items: [
        'Catatan kecil penjual, mis. "Tidak ada kembalian untuk uang 100rb" (Layar 08, 16)',
        'Fitur check-in dari pembeli lain untuk konfirmasi lokasi terkini (Layar 15)',
        'Badge "Menu Baru" otomatis saat penjual menambah menu (Layar 08, 17)',
      ],
    },
    {
      title: 'Impact Rendah · Effort Tinggi (Strategi Retensi)',
      badge: 'Tetap Dibuat dengan Alasan Khusus',
      badgeClass: 'badge-caramel',
      items: [
        'Leaderboard peringkat penjual terbaik per area (Layar 12)',
        'Komunitas sesama penjual kopi keliling untuk berbagi info lokasi/baterai/stok (Layar 19)',
      ],
    },
  ],
  retentionRationale:
    'Mengapa Peringkat (Layar 12) dan Komunitas (Layar 19) tetap dibangun meski berada di kuadran Effort Tinggi? Peringkat area membantu penjual baru yang kesulitan menjangkau pelanggan di luar lingkar temannya (HMW 3, N4) memperoleh eksposur organik berbasis rating, sedangkan Komunitas menjawab langsung kendala lapangan seperti kehabisan baterai gerobak dan stok susu (HMW 5, N1 & N4) lewat dukungan antarpedagang.',
  sketches: [
    {
      id: 'sketsa-4',
      title: 'Sketsa 4 — Alur Pembeli (Terpilih)',
      role: 'Low-Fidelity Utama · Pembeli',
      image: '/assets/artifacts/sketsa-4.jpg',
      caption:
        'Sketsa kertas terpilih untuk sisi pembeli (6 layar): Beranda dengan pencarian & peta mini, Peta Penuh, Konfirmasi Lokasi Check-in, Jadwal Mingguan lapak, Peringkat area Madiun Kota, dan halaman Ulasan.',
    },
    {
      id: 'sketsa-5',
      title: 'Sketsa 5 — Alur Penjual (Terpilih)',
      role: 'Low-Fidelity Utama · Penjual',
      image: '/assets/artifacts/sketsa-5.jpg',
      caption:
        'Sketsa kertas terpilih untuk sisi penjual (3 layar): Beranda Penjual (status Buka/Tutup/Pindah, peta lokasi, catatan untuk pelanggan), Tambah Menu (unggah foto, harga, tag rasa), dan Atur Jadwal Senin–Minggu.',
    },
    {
      id: 'sketsa-2',
      title: 'Sketsa 2 — Eksplorasi Awal Alur Pembeli',
      role: 'Eksplorasi',
      image: '/assets/artifacts/sketsa-2.jpg',
      caption:
        'Eksplorasi awal tampilan daftar peringkat, detail peta lokasi penjual, ulasan, dan katalog menu kopi sebelum disederhanakan pada Sketsa 4.',
    },
    {
      id: 'sketsa-3',
      title: 'Sketsa 3 — Eksplorasi Awal Gabungan Peta & Mode Penjual',
      role: 'Eksplorasi',
      image: '/assets/artifacts/sketsa-3.jpg',
      caption:
        'Eksplorasi awal penggabungan menu, jadwal, dan filter status langsung di dalam beranda sebelum dipisahkan ke tab navigasi khusus Penjual (Sketsa 5).',
    },
  ],
  uiKitTokens: {
    primaryColors: [
      { token: 'P-100', hex: '#F7EEE6', role: 'Latar pill aktif' },
      { token: 'P-300', hex: '#D9B391', role: 'Garis putus / aksen lembut' },
      { token: 'P-500', hex: '#8A5530', role: 'Warna utama Espresso' },
      { token: 'P-600', hex: '#704424', role: 'Hover tombol utama' },
      { token: 'P-900', hex: '#2A180B', role: 'Heading & teks isi utama' },
    ],
    secondaryColors: [
      { token: 'S-100', hex: '#FFF6DD', role: 'Latar catatan penjual' },
      { token: 'S-200', hex: '#FDE8B0', role: 'Border kotak catatan' },
      { token: 'S-500', hex: '#E8A92A', role: 'Karamel Check-in & Rating' },
      { token: 'Status Buka', hex: '#2E7D4F', role: 'Pin & badge aktif (#E3F2E8)' },
      { token: 'Status Tutup', hex: '#D64533', role: 'Error & keluar (#FDE8E4)' },
    ],
    typography: [
      { style: 'Heading 1', font: 'Lato Bold', spec: '32 px / 40 px' },
      { style: 'Heading 2', font: 'Lato Bold', spec: '26 px / 34 px' },
      { style: 'Heading 3', font: 'Lato Bold', spec: '20 px / 28 px' },
      { style: 'Body Regular', font: 'Roboto Regular', spec: '14 px / 20 px' },
      { style: 'Caption', font: 'Roboto Regular', spec: '12 px / 16 px' },
    ],
  },
};

export const testingData = {
  methods: [
    {
      label: 'Jenis Evaluasi',
      value: 'Audit Desain & Grafik Prototype (34 Layar · 278 Interaksi Figma) + Skenario Moderated Usability Testing (UT) & SUS',
    },
    {
      label: 'Target Responden UT',
      value: 'Pembeli kopi keliling (mahasiswa/pekerja Kota Madiun) & Pemilik/Penjaga gerobak kopi keliling',
    },
    {
      label: 'Fokus Pengujian',
      value: 'Alur lengkap Pembeli (pencarian, QRIS, rute, check-in, riwayat) & Penjual (ubah lokasi, katalog, jadwal, komunitas, promo)',
    },
  ],
  taskScenarios: [
    {
      id: 'T1',
      role: 'Pembeli',
      task: 'Masuk sebagai Pembeli, cari semua lapak/filter QRIS, dan temukan lapak aktif di Peta Penuh',
      route: '00 → 01 → 02 → 06 → 27 → 07 → 08',
      successMetric: 'Pengguna mengenali warna pin (Buka/Terpilih/Tutup), memakai filter chip, & membuka detail lapak.',
      status: 'Audit Lolos · Siap Uji Lapangan',
    },
    {
      id: 'T2',
      role: 'Pembeli',
      task: 'Memeriksa katalog menu, info pembayaran QRIS/kembalian, dan jadwal mingguan',
      route: '08 → 28 / 10 → 08',
      successMetric: 'Pengguna melihat badge "Baru", QRIS statis lapak, catatan uang pas 100rb, & jadwal hari ini.',
      status: 'Audit Lolos · Siap Uji Lapangan',
    },
    {
      id: 'T3',
      role: 'Pembeli',
      task: 'Melihat estimasi rute jalan kaki lalu melakukan konfirmasi Check-in & cek riwayat profil',
      route: '08 → 11 → 15 → 14 → 22 / 23 / 24',
      successMetric: 'Pengguna menekan "Rute" (777 m · 10 mnt), mengirim "Ya, masih", & meninjau riwayat profil.',
      status: 'Audit Lolos · Siap Uji Lapangan',
    },
    {
      id: 'T4',
      role: 'Pembeli',
      task: 'Menulis ulasan bintang dan menyimpan lapak ke daftar Favorit / Peringkat',
      route: '08 → 09 / 12 / 13',
      successMetric: 'Pengguna memberi rating, melihat peringkat area Kota Madiun, & toggle notifikasi favorit.',
      status: 'Audit Lolos · Siap Uji Lapangan',
    },
    {
      id: 'T5',
      role: 'Penjual',
      task: 'Mengubah status & lokasi mangkal, kelola katalog menu, jadwal, kelola QRIS lapak, forum diskusi, & bagikan poster promo',
      route: '03 → 16 → 25 → 17 → 31 → 18 → 30 → 33 → 32',
      successMetric: 'Seluruh 5 tab navbar penjual (ikon cangkir kopi) & layar khusus QRIS Penjual (33) berjalan terisolasi tanpa tautan buntu.',
      status: 'Audit Lolos · Siap Uji Lapangan',
    },
  ],
  auditFindings: [
    {
      question: 'Mengapa dilakukan audit lintas 34 layar & 278 interaksi prototype sebelum uji lapangan?',
      answer:
        'Audit awal menemukan 836 selisih warna tipis, inkonsistensi rating antar layar, serta beberapa tombol navbar/kembali yang area sentuhnya hanya menempel di ikon vektor kecil. Seluruh isu tersebut telah diseragamkan agar peserta uji tidak terkendala teknis navigasi.',
    },
    {
      question: 'Bagaimana penanganan privasi data pada artefak riset dan antarmuka prototipe?',
      answer:
        'Seluruh nama asli narasumber, pewawancara, username, dan email pribadi pada layar ulasan maupun profil disamarkan dengan data fiktif (seperti kode Narasumber 1–4 serta akun fiktif) agar layak dipublikasikan sebagai portofolio akademik.',
    },
  ],
  beforeAfterImprovements: [
    {
      title: '1. Konsistensi Token Warna & Tipografi UI Kit (Selesai)',
      before:
        'Terdapat 836 variasi warna meleset tipis serta spesifikasi UI Kit masih tertulis "390×844 · 16 layar".',
      after:
        'Diseragamkan ke 29 Color Styles & 4 Elevation Styles UI Kit Kopi Link terbaru pada resolusi Mobile 440×956.',
    },
    {
      title: '2. Penyeragaman Data & 9 Poin Polish Layout Figma (Selesai)',
      before:
        'Rating lapak tidak sinkron (5,0 vs 4,7), badge "BARU" Layar 08 menempel di judul, serta field Nama lapak belum ada di Layar 05.',
      after:
        'Seluruh data diseragamkan (More Coffee 4,9 · 777 m, Aruna Coffee 4,8 · #2, Teman Coffee 4,7), field Nama lapak terpasang di Layar 05, & seluruh 9 polish layout tuntas.',
    },
    {
      title: '3. Ekspansi 13 Layar IA/HMW, Pemisahan QRIS Penjual & Audit 278 Interaksi Navbar (Selesai)',
      before:
        'Prototipe awal masih terbatas di 21 layar tanpa layar sekunder IA/HMW, ikon navbar Menu masih berupa peta, serta halaman QRIS Penjual belum dipisah dari layar Pembeli.',
      after:
        'Bertambah menjadi 34 layar hi-fi (21–33) termasuk halaman Kelola QRIS Lapak khusus Penjual (33), tombol Info QRIS terdedikasi di Detail Lapak (08), ikon Menu cangkir kopi, serta 278 interaksi prototype lolos audit graf 100% (34/34 layar terjangkau dari Flow 1, 0 broken link).',
    },
  ],
  conclusion: {
    summary:
      'Perancangan Kopi Link menghasilkan ekosistem prototipe lengkap 34 layar (278 interaksi Figma) yang menyatukan dua sisi pasar kopi keliling di Kota Madiun: penemuan lokasi/QRIS real-time bagi pembeli serta manajemen lokasi, katalog, QRIS merchant, komunitas, dan promosi bagi penjual.',
    changedDecision: {
      title: 'Satu Keputusan Desain yang Berubah Selama Proses',
      before:
        'Pada Sketsa 3 awal, kontrol penjual (status Buka/Tutup/Pindah, tambah menu, dan jadwal) sempat diletakkan tercampur bersama daftar lapak pembeli dalam satu aplikasi navigasi yang sama.',
      after:
        'Pada arsitektur final 34 layar hi-fi, peran dipisahkan langsung sejak layar Autentikasi (termasuk pemisahan layar QRIS Pembeli 28 vs QRIS Merchant Penjual 33): Pembeli mendapatkan 4 tab (Beranda, Favorit, Peringkat, Profil), sedangkan Penjual mendapatkan 5 tab khusus (Beranda, Menu, Jadwal, Komunitas, Profil) agar kognisi tiap pengguna tetap fokus.',
    },
    nextSteps: [
      'Menyelesaikan polish 9 detail tata letak UI Kit, menambahkan 13 layar sekunder IA & HMW (Layar 21–33), serta audit 278 interaksi navbar & tombol QRIS terpisah (Sudah Selesai).',
      'Melaksanakan sesi Moderated Usability Testing dan perhitungan skor SUS di lapangan dengan dokumentasi foto berprivasi (wajah disamarkan).',
      'Mengintegrasikan hasil skor SUS & catatan iterasi pengguna akhir ke bagian Evaluasi Uji Lapangan.',
    ],
  },
};

export const teamProfile = {
  title: 'Tim Kopi Link',
  subtitle: 'Studi Kasus Perancangan UI & UX · Kota Madiun',
  description:
    'Dikembangkan sebagai proyek studi kasus mata kuliah Perancangan UI & UX (Semester 3) untuk mendukung visibilitas digital pelaku UMKM kopi keliling di Kota Madiun.',
  members: [
    { initial: 'D', name: 'Daus', role: 'Riset Lapangan & Observasi N1' },
    { initial: 'W', name: 'Wahid', role: 'Riset Lapangan & Observasi N2' },
    { initial: 'V', name: 'Varrel', role: 'Riset Lapangan & Observasi N3' },
    { initial: 'N', name: 'Naufal', role: 'Riset Lapangan & Observasi N4' },
  ],
  githubUrl: 'https://github.com/fadlukkr/portofolio-ui-ux',
};

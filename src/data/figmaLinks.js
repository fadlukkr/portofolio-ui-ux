export const FIGMA_FILES = {
  flow: {
    key: 'tv3mccCxQWQYIweM2sX9ix',
    slug: 'KOpilink',
    title: 'KOpilink (Wireflow, Flowchart & Mid-Fi)',
  },
  research: {
    key: '5nM1dwyl2oBD2vjgsE1G60',
    slug: 'Koplink',
    title: 'Koplink (Empathize, Define, HMW & Prioritization)',
  },
  uikit: {
    key: 'LgE8nOFTXLCg2OnhcBbaxh',
    slug: 'UI-Kit-Design-Kopi-Link',
    title: 'UI-Kit-Design-Kopi-Link (UI Kit & 34 Layar Hi-Fi)',
  },
};

export function buildFigmaDesignUrl(file, nodeId = '0-1') {
  return `https://www.figma.com/design/${file.key}/${file.slug}?node-id=${nodeId}`;
}

export function buildFigmaDesignEmbedUrl(file, nodeId = '0-1') {
  return `https://embed.figma.com/design/${file.key}/${file.slug}?node-id=${nodeId}&embed-host=share`;
}

export function buildFigmaProtoUrl(file, nodeId = '147-2') {
  return `https://www.figma.com/proto/${file.key}/${file.slug}?node-id=${nodeId}&starting-point-node-id=147%3A2&page-id=0%3A1&scaling=scale-down&content-scaling=fixed`;
}

export function buildFigmaProtoEmbedUrl(file, nodeId = '147-2') {
  return `https://embed.figma.com/proto/${file.key}/${file.slug}?node-id=${nodeId}&starting-point-node-id=147%3A2&page-id=0%3A1&scaling=scale-down&content-scaling=fixed&embed-host=share`;
}

export const empathizeFigmaBoards = [
  {
    id: 'wawancara-1',
    label: 'Wawancara 1 · More Coffee',
    nodeId: '7-128',
    file: FIGMA_FILES.research,
    title: 'Wawancara 1 — More Coffee (Narasumber 1)',
    subtitle: 'Personal Background & hasil wawancara gerobak kopi sistem shift.',
  },
  {
    id: 'wawancara-2',
    label: 'Wawancara 2 · Teman Coffee',
    nodeId: '1-2',
    file: FIGMA_FILES.research,
    title: 'Wawancara 2 — Teman Coffee (Narasumber 2)',
    subtitle: 'Rekap wawancara pemilik muda (lokasi berpindah & katalog cetak).',
  },
  {
    id: 'wawancara-3',
    label: 'Wawancara 3 · Kopi Saujana',
    nodeId: '6-472',
    file: FIGMA_FILES.research,
    title: 'Wawancara 3 — Kopi Saujana (Narasumber 3)',
    subtitle: 'Rekap wawancara penjual lokasi pagi–sore (Gulun → Jl. Serayu).',
  },
  {
    id: 'wawancara-4',
    label: 'Wawancara 4 · Aruna Coffee',
    nodeId: '17-140',
    file: FIGMA_FILES.research,
    title: 'Wawancara 4 — Aruna Coffee (Narasumber 4)',
    subtitle: 'Rekap wawancara area Sirkuit Bantaran & tantangan promosi.',
  },
  {
    id: 'observation',
    label: 'Observation (4 Narasumber)',
    nodeId: '91-23',
    file: FIGMA_FILES.research,
    title: 'Observation — Template 4 Orang',
    subtitle: 'Catatan observasi lapangan: jam jualan, QRIS, promosi, & kendala operasional.',
  },
  {
    id: 'all-research',
    label: 'Semua Papan Riset',
    nodeId: '275-2',
    file: FIGMA_FILES.research,
    title: 'Kanvas Lengkap Riset & Define (Frame 1)',
    subtitle: 'Keseluruhan papan Empathize, Define, dan Ideate dalam satu kanvas Figma.',
  },
];

export const defineFigmaBoards = [
  {
    id: 'affinity',
    label: 'Affinity Diagram',
    nodeId: '101-3',
    file: FIGMA_FILES.research,
    title: 'Affinity Diagram (5 Kategori)',
    subtitle: 'Pengelompokan catatan riset menjadi 5 tema utama permasalahan.',
  },
  {
    id: 'persona',
    label: 'User Persona',
    nodeId: '39-3168',
    file: FIGMA_FILES.research,
    title: 'User Persona — Riset Penjual Kopi Madiun',
    subtitle: 'Profil, tujuan, tantangan, dan preferensi 4 segmen narasumber.',
  },
  {
    id: 'journey',
    label: 'User Journey Map',
    nodeId: '48-26',
    file: FIGMA_FILES.research,
    title: 'User Journey Map — Template 4 Orang',
    subtitle: 'Pemetaan aktivitas, emosi, pain point, & peluang solusi 5 tahap.',
  },
  {
    id: 'competitive',
    label: 'Competitive Analysis',
    nodeId: '109-12',
    file: FIGMA_FILES.research,
    title: 'Competitive Analysis',
    subtitle: 'Perbandingan GoFood, GrabFood, dan ShopeeFood terhadap celah kopi keliling.',
  },
  {
    id: 'problem',
    label: 'Problem Statement',
    nodeId: '57-421',
    file: FIGMA_FILES.research,
    title: 'Define > Problem Statement',
    subtitle: 'Sintesis 6 insight utama dan rumusan masalah inti Kopi Link.',
  },
];

export const ideateHmwFigmaBoards = [
  {
    id: 'prioritization',
    label: 'Prioritization Idea',
    nodeId: '120-3',
    file: FIGMA_FILES.research,
    title: 'Prioritization Idea Matrix (Impact vs Effort)',
    subtitle: 'Pemetaan prioritas ide MVP dari seluruh papan HMW.',
  },
  {
    id: 'hmw-1',
    label: 'HMW 1',
    nodeId: '115-456',
    file: FIGMA_FILES.research,
    title: 'HMW 1 — Lokasi & Jam Buka Real-Time',
    subtitle: '6 gagasan fitur peta aktif, jadwal mingguan, notifikasi, & check-in.',
  },
  {
    id: 'hmw-2',
    label: 'HMW 2',
    nodeId: '115-481',
    file: FIGMA_FILES.research,
    title: 'HMW 2 — Kemudahan QRIS & Pembayaran Tunai',
    subtitle: '5 gagasan info pembayaran, QRIS statis, & catatan uang pas.',
  },
  {
    id: 'hmw-3',
    label: 'HMW 3',
    nodeId: '115-503',
    file: FIGMA_FILES.research,
    title: 'HMW 3 — Promosi & Jangkauan Pelanggan',
    subtitle: '6 gagasan template promosi, rating & ulasan, hingga leaderboard area.',
  },
  {
    id: 'hmw-4',
    label: 'HMW 4',
    nodeId: '115-528',
    file: FIGMA_FILES.research,
    title: 'HMW 4 — Katalog Menu Digital',
    subtitle: '5 gagasan foto menu, tag deskripsi rasa, & badge Menu Baru.',
  },
  {
    id: 'hmw-5',
    label: 'HMW 5',
    nodeId: '115-550',
    file: FIGMA_FILES.research,
    title: 'HMW 5 — Kendala Operasional Lapangan',
    subtitle: '4 gagasan status libur cuaca, pengingat baterai, & komunitas penjual.',
  },
];

export const flowFigmaBoards = [
  {
    id: 'flowchart-all',
    label: 'Flowchart Semua Fitur',
    nodeId: '25-609',
    file: FIGMA_FILES.flow,
    title: 'Flowchart - Semua Fitur (File KOpilink)',
    subtitle: 'Diagram alir detail per fitur aplikasi Kopi Link.',
  },
  {
    id: 'flowchart-v4',
    label: 'Flowchart Overview v4',
    nodeId: '24-477',
    file: FIGMA_FILES.flow,
    title: 'Flowchart Aplikasi Kopi Keliling v4',
    subtitle: 'Ringkasan alur Pembeli & Penjual dalam satu kanvas.',
  },
  {
    id: 'wireflow',
    label: 'Wireflow Lengkap',
    nodeId: '53-209',
    file: FIGMA_FILES.flow,
    title: 'Wireflow Lengkap (File KOpilink)',
    subtitle: 'Penghubung antarlayar mid-fi dengan garis alur navigasi.',
  },
  {
    id: 'page-1',
    label: 'Kanvas Page 1',
    nodeId: '0-1',
    file: FIGMA_FILES.flow,
    title: 'Eksplorasi Mid-Fi & Flowchart (Page 1)',
    subtitle: 'Keseluruhan layar awal, wireflow, dan flowchart di file KOpilink.',
  },
  {
    id: 'page-2',
    label: 'Kanvas Page 2',
    nodeId: '53-259',
    file: FIGMA_FILES.flow,
    title: 'KOpilink — Page 2',
    subtitle: 'Halaman kedua dari file Figma KOpilink.',
  },
];

export const uiKitFigmaBoards = [
  {
    id: 'ui-kit-main',
    label: 'UI Kit (Koplink-Main 1)',
    nodeId: '4-114',
    file: FIGMA_FILES.uikit,
    title: 'Koplink-Main 1 — UI Kit & Design System',
    subtitle: 'Token warna Espresso/Caramel, tipografi Lato & Roboto, ikon, & komponen 440×956.',
  },
  {
    id: 'ui-kit-canvas',
    label: 'Kanvas 34 Layar (Page 1)',
    nodeId: '0-1',
    file: FIGMA_FILES.uikit,
    title: 'Kanvas Penuh UI Kit & 34 Layar Hi-Fi',
    subtitle: 'Tampilan keseluruhan UI Kit bersama 34 layar Pembeli & Penjual (278 interaksi prototype terverifikasi).',
  },
];

export const prototypeNodeIds = {
  '00': '147-2',
  '01': '25-3030',
  '02': '25-3068',
  '03': '25-3114',
  '04': '25-3161',
  '05': '25-3524',
  '06': '25-3577',
  '07': '25-3683',
  '08': '40-3757',
  '09': '40-3906',
  '10': '40-3969',
  '11': '40-4031',
  '12': '40-4086',
  '13': '40-4168',
  '14': '42-4245',
  '15': '42-4302',
  '16': '42-4378',
  '17': '42-4446',
  '18': '42-4492',
  '19': '42-4559',
  '20': '42-4610',
  '21': '290-2',
  '22': '290-44',
  '23': '290-109',
  '24': '290-200',
  '25': '290-276',
  '26': '290-352',
  '27': '293-2',
  '28': '293-139',
  '29': '293-225',
  '30': '293-297',
  '31': '293-379',
  '32': '293-380',
  '33': '332-12',
};

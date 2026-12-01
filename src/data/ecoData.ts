export type ProductCategory = 'Semua' | 'Pencahayaan' | 'Smart Home' | 'Solar Kit';

export interface HeroStat {
  value: string;
  label: string;
  context: string;
}

export interface EducationTip {
  id: string;
  number: string;
  icon: 'plug' | 'thermometer' | 'sun' | 'cpu';
  title: string;
  savingLabel: string;
  savingPercent: number;
  summary: string;
  actionStep: string;
  impactDetail: string;
}

export interface RenewableBenefit {
  category: string;
  title: string;
  description: string;
}

export interface CostHorizon {
  years: 5 | 10;
  conventionalCostRp: number;
  renewableCostRp: number;
  netSavingsRp: number;
  co2ReducedTon: number;
  summaryNote: string;
}

export interface RenewableSource {
  id: 'solar' | 'wind';
  tabLabel: string;
  shortTitle: string;
  headline: string;
  intro: string;
  howItWorks: {
    step: string;
    title: string;
    detail: string;
  }[];
  benefits: RenewableBenefit[];
  breakEvenYears: string;
  efficiencyRange: string;
  costComparison: Record<5 | 10, CostHorizon>;
}

export interface EcoProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  efficiencyRating: string;
  wattSpec: string;
  monthlySavingRp: number;
  priceRp: number;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  calculatorPreset: 'led' | 'smartPlug' | 'solar' | 'thermostat';
}

export const HERO_STATS: HeroStat[] = [
  {
    value: '40%',
    label: 'Hemat Tagihan Listrik',
    context: 'Kombinasi efisiensi alat & surya atap',
  },
  {
    value: '1,2 Ton',
    label: 'Emisi CO₂ Berkurang / Tahun',
    context: 'Rata-rata rumah tangga daya 2.200 VA',
  },
  {
    value: '85%',
    label: 'Lebih Hemat dengan LED',
    context: 'Dibanding lampu pijar konvensional 60W',
  },
  {
    value: '4–5 Thn',
    label: 'Estimasi Balik Modal',
    context: 'Investasi sistem panel surya residensial',
  },
];

export const EDUCATION_TIPS: EducationTip[] = [
  {
    id: 'standby',
    number: '01.',
    icon: 'plug',
    title: 'Cabut Perangkat Standby',
    savingLabel: 'Hemat hingga 10%',
    savingPercent: 10,
    summary:
      'Charger, televisi, dan konsol yang tetap tertancap tetap menyedot arus listrik (vampire power) meski dalam kondisi mati.',
    actionStep:
      'Gunakan stopkontak bersaklar utama atau smart plug untuk memutus arus saat tidur atau bepergian.',
    impactDetail: 'Setara menghemat ~Rp 60.000–Rp 120.000/bulan pada rumah tangga aktif.',
  },
  {
    id: 'ac-temp',
    number: '02.',
    icon: 'thermometer',
    title: 'Optimalkan Suhu AC di 24°C – 25°C',
    savingLabel: 'Hemat hingga 20%',
    savingPercent: 20,
    summary:
      'Setiap penurunan 1°C di bawah 24°C memaksa kompresor bekerja 6% lebih keras tanpa meningkatkan kenyamanan termal tropis.',
    actionStep:
      'Aktifkan mode Eco/Sleep di malam hari, bersihkan filter tiap 2 bulan, dan pastikan pintu jendela rapat.',
    impactDetail: 'AC menyumbang hingga 50% total tagihan listrik rumah tangga di iklim tropis.',
  },
  {
    id: 'natural-light',
    number: '03.',
    icon: 'sun',
    title: 'Maksimalkan Pencahayaan & Ventilasi Alami',
    savingLabel: 'Hemat hingga 15%',
    savingPercent: 15,
    summary:
      'Cahaya matahari pagi dan ventilasi silang mengurangi ketergantungan pada lampu ruangan serta pendingin udara di siang hari.',
    actionStep:
      'Buka tirai sejak pukul 06.30, gunakan cat dinding berwarna terang, dan pasang kanopi peneduh di sisi barat.',
    impactDetail: 'Mengurangi beban pencahayaan siang hingga 8 jam per hari secara gratis.',
  },
  {
    id: 'inverter',
    number: '04.',
    icon: 'cpu',
    title: 'Gunakan Perangkat Berlabel Hemat Energi',
    savingLabel: 'Hemat hingga 30%',
    savingPercent: 30,
    summary:
      'Teknologi inverter pada kulkas, mesin cuci, dan AC menyesuaikan putaran motor sesuai beban nyata tanpa lonjakan arus start-stop.',
    actionStep:
      'Prioritaskan perangkat dengan label Tingkat Hemat Energi (Tanda Bintang 4–5 Kementerian ESDM) saat mengganti alat lama.',
    impactDetail: 'Umur pakai kompresor lebih panjang dengan suhu kerja lebih stabil dan senyap.',
  },
];

export const RENEWABLE_SOURCES: Record<'solar' | 'wind', RenewableSource> = {
  solar: {
    id: 'solar',
    tabLabel: 'Panel Surya (Solar Panel)',
    shortTitle: 'PLTS Atap Residensial',
    headline: 'Ubah Sinar Matahari Tropis Menjadi Listrik Mandiri',
    intro:
      'Indonesia menerima rata-rata 4,8 kWh/m² radiasi surya setiap hari sepanjang tahun, menjadikan panel surya atap solusi energi bersih paling praktis untuk hunian modern.',
    breakEvenYears: '4,5 – 5,5 Tahun',
    efficiencyRange: '21% – 23% Efisiensi Sel Monokristalin',
    howItWorks: [
      {
        step: '01',
        title: 'Penangkapan Foton',
        detail:
          'Sel silikon monokristalin di atap menyerap cahaya matahari dan menghasilkan arus listrik searah (DC).',
      },
      {
        step: '02',
        title: 'Konversi Inverter',
        detail:
          'Smart inverter mengubah arus DC menjadi arus bolak-balik (AC 220V) yang sinkron dengan instalasi rumah.',
      },
      {
        step: '03',
        title: 'Distribusi & Penyimpanan',
        detail:
          'Listrik langsung memasok peralatan rumah siang hari; surplus daya disimpan ke baterai LiFePO4 untuk malam hari.',
      },
    ],
    benefits: [
      {
        category: 'Ekonomi',
        title: 'Pemangkasan Tagihan hingga 40% – 65%',
        description:
          'Mengunci biaya listrik rumah tangga terhadap kenaikan tarif energi di masa depan dengan masa pakai panel hingga 25 tahun.',
      },
      {
        category: 'Lingkungan',
        title: 'Nol Emisi & Operasi Tanpa Suara',
        description:
          'Sistem 3 kWp mencegah pelepasan sekitar 3,4 ton CO₂ per tahun tanpa getaran maupun polusi suara di lingkungan padat.',
      },
      {
        category: 'Properti',
        title: 'Perawatan Ringan & Nilai Hunian Naik',
        description:
          'Tanpa komponen mekanis bergerak, cukup pembersihan kaca panel berkala 2–3 kali setahun untuk menjaga performa puncak.',
      },
    ],
    costComparison: {
      5: {
        years: 5,
        conventionalCostRp: 72000000,
        renewableCostRp: 54000000,
        netSavingsRp: 18000000,
        co2ReducedTon: 14.5,
        summaryNote:
          'Pada tahun ke-5, investasi sistem PLTS 2,2 kWp telah mencapai titik balik modal dan mulai menghasilkan arus kas bersih positif.',
      },
      10: {
        years: 10,
        conventionalCostRp: 158000000,
        renewableCostRp: 76000000,
        netSavingsRp: 82000000,
        co2ReducedTon: 29.0,
        summaryNote:
          'Dalam 10 tahun, rumah tangga menghemat hingga Rp 82 juta dengan garansi output panel masih di atas 85% hingga tahun ke-25.',
      },
    },
  },
  wind: {
    id: 'wind',
    tabLabel: 'Energi Angin (Wind Turbine)',
    shortTitle: 'Turbin Angin Mikro & Komunitas',
    headline: 'Panen Energi Kinetik Angin 24 Jam Nonstop',
    intro:
      'Turbin angin skala mikro dan komunitas memanfaatkan hembusan angin pesisir maupun dataran tinggi untuk menghasilkan listrik stabil baik siang maupun malam hari.',
    breakEvenYears: '5,5 – 7 Tahun',
    efficiencyRange: '35% – 45% Konversi Kinetik Rotor',
    howItWorks: [
      {
        step: '01',
        title: 'Rotasi Bilah Aerodinamis',
        detail:
          'Aliran angin mulai kecepatan 3 m/detik memutar bilah turbin berbahan komposit ringan secara halus.',
      },
      {
        step: '02',
        title: 'Induksi Generator Magnet',
        detail:
          'Putaran poros rotor menggerakkan generator magnet permanen (PMG) yang mengubah energi gerak menjadi listrik.',
      },
      {
        step: '03',
        title: 'Regulasi & Sistem Hybrid',
        detail:
          'Charge controller menstabilkan tegangan ke bank baterai atau digabung dengan panel surya untuk pasokan 24 jam.',
      },
    ],
    benefits: [
      {
        category: 'Ekonomi',
        title: 'Produksi Daya Malam & Musim Hujan',
        description:
          'Menutup celah saat radiasi surya rendah, menurunkan kebutuhan kapasitas baterai pada sistem energi mandiri (off-grid).',
      },
      {
        category: 'Lingkungan',
        title: 'Jejak Lahan Minimal & Energi Bersih',
        description:
          'Menara ramping hanya memakai luas tapak kecil sehingga lahan di bawahnya tetap hijau untuk kebun atau pertanian.',
      },
      {
        category: 'Ketahanan',
        title: 'Ideal untuk Pesisir & Klaster Hijau',
        description:
          'Sangat efektif di wilayah pantai, perbukitan, dan pemukiman eko-wisata dengan angin konstan di atas 4 m/detik.',
      },
    ],
    costComparison: {
      5: {
        years: 5,
        conventionalCostRp: 84000000,
        renewableCostRp: 68500000,
        netSavingsRp: 15500000,
        co2ReducedTon: 16.2,
        summaryNote:
          'Pada tahun ke-5, turbin angin mikro 2 kW di lokasi berangin stabil mulai memangkas total biaya listrik dibanding tarif penuh.',
      },
      10: {
        years: 10,
        conventionalCostRp: 184000000,
        renewableCostRp: 96000000,
        netSavingsRp: 88000000,
        co2ReducedTon: 32.4,
        summaryNote:
          'Dalam 10 tahun, pasokan daya 24 jam menghasilkan penghematan kumulatif Rp 88 juta untuk hunian pesisir atau klaster komunitas.',
      },
    },
  },
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Semua',
  'Pencahayaan',
  'Smart Home',
  'Solar Kit',
];

export const PRODUCTS: EcoProduct[] = [
  {
    id: 'led-pintar-9w',
    name: 'Lampu LED Pintar 9W',
    category: 'Pencahayaan',
    efficiencyRating: 'Efisiensi A+++ · Hemat 85%',
    wattSpec: '9 Watt (Setara 60W Pijar)',
    monthlySavingRp: 18500,
    priceRp: 89000,
    shortDescription:
      'Setara lampu pijar 60W dengan konsumsi hanya 9W. Dilengkapi pengaturan jadwal otomatis & suhu warna hangat hingga putih terang.',
    fullDescription:
      'Dirancang untuk menggantikan lampu pijar dan CFL boros energi di seluruh ruangan rumah. Dengan driver efisiensi tinggi dan kontrol peredupan via aplikasi, Lampu LED Pintar 9W mengurangi konsumsi pencahayaan hingga 85% tanpa mengorbankan kualitas cahaya (CRI > 90).',
    imageUrl: '/src/assets/images/product_smart_led_1796109241508.jpg',
    imageAlt: 'Lampu LED Pintar 9W EcoDaya berwarna putih matte di atas batu travertine',
    specs: [
      { label: 'Konsumsi Daya', value: '9 Watt (AC 220–240V)' },
      { label: 'Kecerahan Output', value: '900 Lumen (100 lm/W)' },
      { label: 'Suhu Warna', value: '2700K – 6500K Tunable' },
      { label: 'Umur Pakai', value: '25.000 Jam (~11 Tahun)' },
      { label: 'Konektivitas', value: 'Wi-Fi 2.4 GHz & Jadwal Otomatis' },
      { label: 'Garansi Resmi', value: '3 Tahun Ganti Baru' },
    ],
    highlights: [
      'Menghemat hingga 85% daya listrik dibanding bohlam pijar 60W.',
      'Fitur jadwal otomatis mematikan lampu saat pagi tiba.',
      'Bebas merkuri dan radiasi UV, aman untuk mata keluarga.',
    ],
    calculatorPreset: 'led',
  },
  {
    id: 'smart-wifi-plug',
    name: 'Smart Wi-Fi Plug & Energy Monitor',
    category: 'Smart Home',
    efficiencyRating: 'Standby < 0,5W · Auto Cut-Off',
    wattSpec: 'Maks 3.500W / 16A Monitoring',
    monthlySavingRp: 45000,
    priceRp: 165000,
    shortDescription:
      'Pantau konsumsi Watt & Rupiah secara real-time dari HP dan matikan perangkat standby secara otomatis sesuai jadwal.',
    fullDescription:
      'Hilangkan kebocoran daya standby dari TV, dispenser, router, dan perangkat kerja rumah. Smart Wi-Fi Plug merekam grafik pemakaian harian dalam kWh dan memungkinkan pemutusan arus otomatis ketika perangkat selesai mengisi daya atau melewati batas aman.',
    imageUrl: '/src/assets/images/product_smart_plug_1796109242831.jpg',
    imageAlt: 'Smart Wi-Fi Plug & Energy Monitor putih minimalis dengan cincin indikator hijau',
    specs: [
      { label: 'Beban Maksimal', value: '3.500 Watt / 16 Ampere' },
      { label: 'Daya Standby Alat', value: '< 0,5 Watt' },
      { label: 'Akurasi Meteran', value: '±1% (Watt, Volt, Ampere, kWh)' },
      { label: 'Proteksi Keamanan', value: 'Overload Cut-Off & Material Tahan Api V0' },
      { label: 'Kontrol Jarak Jauh', value: 'Aplikasi iOS & Android + Timer' },
      { label: 'Garansi Resmi', value: '2 Tahun Garansi Produk' },
    ],
    highlights: [
      'Memutus vampire power hingga 10% dari total konsumsi rumah.',
      'Laporan pemakaian listrik per alat langsung dalam estimasi Rupiah.',
      'Perlindungan lonjakan arus dan panas berlebih otomatis.',
    ],
    calculatorPreset: 'smartPlug',
  },
  {
    id: 'smart-thermostat',
    name: 'Smart Thermostat Otomatis',
    category: 'Smart Home',
    efficiencyRating: 'Hemat Beban AC 22%',
    wattSpec: '2 Watt Operasi · Sensor Presisi',
    monthlySavingRp: 140000,
    priceRp: 649000,
    shortDescription:
      'Pengatur suhu ruangan berbasis jadwal & sensor kehadiran yang menjaga AC bekerja optimal di zona nyaman 24°C – 25°C.',
    fullDescription:
      'Menjaga kenyamanan ruangan tanpa membiarkan kompresor AC bekerja berlebihan. Smart Thermostat mempelajari pola aktivitas penghuni, menaikkan suhu secara halus saat tidur nyenyak, dan mematikan pendingin otomatis ketika ruangan kosong.',
    imageUrl: '/src/assets/images/product_smart_thermostat_1796109242692.jpg',
    imageAlt: 'Smart Thermostat Otomatis bundar berbahan aluminium menampilkan suhu 24 derajat Celcius',
    specs: [
      { label: 'Konsumsi Daya', value: '2 Watt (Low-Power OLED)' },
      { label: 'Rentang Kontrol Suhu', value: '16°C – 30°C (Akurasi ±0,2°C)' },
      { label: 'Sensor Terintegrasi', value: 'Suhu, Kelembapan & Kehadiran Ruang' },
      { label: 'Kompatibilitas', value: 'AC Split Inverter & Non-Inverter (IR + Wi-Fi)' },
      { label: 'Mode Pintar', value: 'Eco 24,5°C, Sleep Ramp, Geofencing' },
      { label: 'Garansi Resmi', value: '2 Tahun + Dukungan Instalasi' },
    ],
    highlights: [
      'Menjaga zona efisien 24°C–25°C secara konsisten sepanjang malam.',
      'Otomatis mematikan AC saat semua anggota keluarga keluar rumah.',
      'Sensor kelembapan mencegah ruangan terlalu kering atau lembap.',
    ],
    calculatorPreset: 'thermostat',
  },
  {
    id: 'mini-solar-kit-200wp',
    name: 'Mini Solar Home Kit 200Wp',
    category: 'Solar Kit',
    efficiencyRating: 'Monokristalin 22,8% · Off-Grid',
    wattSpec: '200Wp Panel + 512Wh LiFePO4',
    monthlySavingRp: 220000,
    priceRp: 3850000,
    shortDescription:
      'Paket panel surya lipat portabel lengkap dengan baterai LiFePO4 untuk menyuplai lampu, laptop, Wi-Fi, dan gadget harian.',
    fullDescription:
      'Langkah pertama yang mudah menuju kemandirian energi surya tanpa renovasi atap. Cukup bentangkan panel monokristalin 200Wp di teras atau balkon untuk mengisi power station LiFePO4 berdaya tahan 3.500+ siklus, siap menyalakan perangkat kerja dan penerangan rumah setiap hari.',
    imageUrl: '/src/assets/images/product_solar_kit_1796109244321.jpg',
    imageAlt: 'Mini Solar Home Kit 200Wp lipat bersama power station portabel putih-hijau di teras cerah',
    specs: [
      { label: 'Kapasitas Panel Surya', value: '200Wp Monokristalin Lipat (IP67)' },
      { label: 'Kapasitas Baterai', value: '512Wh LiFePO4 (3.500+ Siklus)' },
      { label: 'Output Daya', value: '2× AC Pure Sine Wave 600W + 3× USB-C/A' },
      { label: 'Waktu Isi Surya Penuh', value: '3 – 4 Jam di Sinar Matahari Cerah' },
      { label: 'Bobot Total Kit', value: '11,4 kg (Desain Portabel)' },
      { label: 'Garansi Resmi', value: '5 Tahun Panel · 3 Tahun Baterai' },
    ],
    highlights: [
      'Plug-and-play tanpa instalasi teknisi maupun ubahan kabel rumah.',
      'Ideal untuk listrik harian ruang kerja, penerangan, hingga cadangan mati lampu.',
      'Baterai LiFePO4 aman, tahan panas tropis, dan awet hingga 10 tahun.',
    ],
    calculatorPreset: 'solar',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

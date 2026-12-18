export type WorkCategory =
  | 'Web Full-Stack'
  | 'IoT & Hardware'
  | 'PHP & CodeIgniter'
  | 'Desktop & Python'

export type ArtworkKind =
  | 'iot-farm'
  | 'kanban'
  | 'fire-alert'
  | 'guestbook'
  | 'bmi-meter'
  | 'photobooth-pos'

export interface PreviewScreen {
  label: string
  image: string
  url: string
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  client: string
  year: string
  categories: WorkCategory[]
  aspect: 'landscape' | 'square'
  artwork: ArtworkKind
  palette: {
    bg: string
    fg: string
    accent: string
  }
  summary: string
  deliverables: string[]
  metrics: { label: string; value: string }[]
  liveTag: string
  repoUrl: string
  liveUrl?: string
  previewImage: string
  previewUrlLabel: string
  previewScreens: PreviewScreen[]
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  location: string
  period: string
  highlight?: string
  bullets: string[]
}

export interface EducationItem {
  id: string
  institution: string
  location: string
  degree: string
  period: string
  score: string
  notes: string[]
}

export interface OrganizationItem {
  id: string
  name: string
  role: string
  location: string
  period: string
  bullets: string[]
}

export interface SkillGroup {
  id: string
  title: string
  items: string[]
}

export interface CertificationItem {
  id: string
  category: string
  title: string
  issuer: string
  period: string
  credentialId?: string
  badgePrimary: string
  badgeSecondary: string
  details?: string[]
  pdfPath?: string
  proofLabel?: string
}

export interface CapabilityItem {
  id: string
  index: string
  title: string
  lead: string
  tags: string[]
  offsetClass: string
}

export const PROFILE = {
  fullName: 'Muhammad Farhan',
  monogram: 'MF',
  handle: '@Justify24',
  githubUrl: 'https://github.com/Justify24',
  avatarUrl: 'https://avatars.githubusercontent.com/u/115863849?v=4',
  publicReposCount: 61,
  email: 'farhanfareziwork9@gmail.com',
  web3formsAccessKey: '1797589e-fa6a-4aeb-a0b2-9f49c1d40d8c',
  phoneDisplay: '0895-0588-0430',
  phoneRaw: '089505880430',
  whatsappUrl: 'https://wa.me/6289505880430',
  address: 'Jl. Bogangin 1 No. 14, Kedurus, Karangpilang, Surabaya',
  locationShort: 'Surabaya, Indonesia',
  cvDownloadPath: '/cv-muhammad-farhan.pdf',
  roleChips: ['Full-Stack Web', 'BNSP Programmer', 'IoT & Sensor', 'Asdos 5 Matkul UNS'],
  heroLead:
    'Full-Stack Web & IoT Developer — lulusan D3 TI UNS (IPK 3.82) dan mahasiswa S1 TI UNESA. Membangun aplikasi React, Laravel, CodeIgniter 4, hingga sistem sensor lapangan.',
  summary:
    'Lulusan D3 Teknik Informatika Universitas Sebelas Maret (IPK 3.82/4.00) dan saat ini melanjutkan S1 Teknik Informatika di Universitas Negeri Surabaya (UNESA). Berpengalaman membangun sistem web full-stack (React, Laravel, CodeIgniter 4, WordPress), integrasi IoT pertanian, menjadi Asisten Dosen 5 mata kuliah di UNS, menangani administrasi lelang proyek, serta operasional layanan pelanggan.',
}

export const CV_STATS = [
  { label: 'IPK D3 TI UNS', value: '3.82/4.00' },
  { label: 'Skor TOEIC', value: '595' },
  { label: 'Asisten Dosen', value: '5 Matkul' },
  { label: 'Repo GitHub', value: '61' },
]

export const FILTER_CATEGORIES: ('Semua' | WorkCategory)[] = [
  'Semua',
  'Web Full-Stack',
  'IoT & Hardware',
  'PHP & CodeIgniter',
  'Desktop & Python',
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agrinutri-iot',
    index: '01',
    title: 'Agrinutri IoT',
    client: 'PT Garapan Indonesia Sukses · IoT Farm',
    year: '2025',
    categories: ['Web Full-Stack', 'IoT & Hardware'],
    aspect: 'landscape',
    artwork: 'iot-farm',
    palette: { bg: '#111110', fg: '#f6f5f2', accent: '#d94f2b' },
    summary:
      'Aplikasi web React + Laravel 11 terintegrasi sensor tanah IoT (NPK, pH) untuk pemantauan lahan, rekomendasi dosis serta biaya pemupukan, prakiraan cuaca, pemetaan Leaflet, dan dukungan PWA.',
    deliverables: ['React + Vite + PWA', 'Laravel 11 Sanctum API', 'Integrasi Sensor NPK & pH'],
    metrics: [
      { label: 'Frontend', value: 'React' },
      { label: 'Backend', value: 'Laravel' },
      { label: 'Topik', value: 'IoT Farm' },
    ],
    liveTag: 'React · Laravel · IoT',
    repoUrl: 'https://github.com/Justify24/AgrinutriIoT',
    liveUrl: 'https://agrinutriiot.tifpsdku.com/',
    previewImage: '/previews/agrinutri-iot.png',
    previewUrlLabel: 'agrinutriiot.tifpsdku.com/home',
    previewScreens: [
      {
        label: 'Landing Page',
        image: '/previews/agrinutri-iot.png',
        url: 'agrinutriiot.tifpsdku.com/home',
      },
      {
        label: 'Dashboard IoT',
        image: '/previews/agrinutri-dashboard.png',
        url: 'agrinutriiot.tifpsdku.com/dashboard',
      },
      {
        label: 'Prakiraan Cuaca',
        image: '/previews/agrinutri-cuaca.png',
        url: 'agrinutriiot.tifpsdku.com/cuaca',
      },
    ],
  },
  {
    id: 'tasks-management',
    index: '02',
    title: 'Tasks Management',
    client: 'Justify24 · Web Productivity',
    year: '2025',
    categories: ['Web Full-Stack', 'PHP & CodeIgniter'],
    aspect: 'square',
    artwork: 'kanban',
    palette: { bg: '#eae8e2', fg: '#111110', accent: '#d94f2b' },
    summary:
      'Aplikasi manajemen tugas dan daftar pekerjaan harian berbasis arsitektur MVC CodeIgniter 4 dengan penyimpanan relasional MySQL (todo_list.sql).',
    deliverables: ['CodeIgniter 4 MVC', 'CRUD Task & Status', 'Skema MySQL'],
    metrics: [
      { label: 'Framework', value: 'CI 4' },
      { label: 'Bahasa', value: 'PHP' },
      { label: 'Database', value: 'MySQL' },
    ],
    liveTag: 'PHP · CodeIgniter 4',
    repoUrl: 'https://github.com/Justify24/Tasks-Management-',
    previewImage: '/previews/tasks-management.png',
    previewUrlLabel: 'localhost:8080/tasks',
    previewScreens: [
      {
        label: 'Daftar Tugas',
        image: '/previews/tasks-management.png',
        url: 'localhost:8080/tasks',
      },
      {
        label: 'Tambah Tugas',
        image: '/previews/tasks-create.png',
        url: 'localhost:8080/tasks/create',
      },
    ],
  },
  {
    id: 'pengaduan-kebakaran-hutan',
    index: '03',
    title: 'Pengaduan Kebakaran',
    client: 'Justify24 · Sistem Pelaporan Publik',
    year: '2025',
    categories: ['Web Full-Stack', 'PHP & CodeIgniter'],
    aspect: 'landscape',
    artwork: 'fire-alert',
    palette: { bg: '#181816', fg: '#f6f5f2', accent: '#d94f2b' },
    summary:
      'Sistem informasi pelaporan dan pemantauan aduan kebakaran hutan berbasis web untuk pencatatan laporan lapangan yang terstruktur (sis_pengaduankebakaran.sql).',
    deliverables: ['Alur Aduan Web', 'Panel Admin & Rekap', 'Database MySQL'],
    metrics: [
      { label: 'Framework', value: 'CI 4' },
      { label: 'Bahasa', value: 'PHP' },
      { label: 'Fokus', value: 'Aduan' },
    ],
    liveTag: 'PHP · Sistem Aduan',
    repoUrl: 'https://github.com/Justify24/Sistem-Pengaduan-Kebakaran-Hutan',
    previewImage: '/previews/pengaduan-kebakaran.png',
    previewUrlLabel: 'localhost:8080/',
    previewScreens: [
      {
        label: 'Beranda & Statistik',
        image: '/previews/pengaduan-kebakaran.png',
        url: 'localhost:8080/',
      },
      {
        label: 'Form & Peta Leaflet',
        image: '/previews/pengaduan-buat-laporan.png',
        url: 'localhost:8080/buat-laporan',
      },
      {
        label: 'Dashboard Admin',
        image: '/previews/pengaduan-admin.png',
        url: 'localhost:8080/admin/dashboard',
      },
    ],
  },
  {
    id: 'sistem-buku-tamu',
    index: '04',
    title: 'Sistem Buku Tamu',
    client: 'Justify24 · Administrasi Digital',
    year: '2025',
    categories: ['Web Full-Stack', 'PHP & CodeIgniter'],
    aspect: 'landscape',
    artwork: 'guestbook',
    palette: { bg: '#e4e0d8', fg: '#111110', accent: '#2f5a49' },
    summary:
      'Aplikasi buku tamu digital untuk mencatat identitas pengunjung, keperluan kunjungan, dan riwayat log administrasi instansi secara terpusat (bukutamu.sql).',
    deliverables: ['Form Registrasi Tamu', 'Riwayat Kunjungan', 'Database bukutamu.sql'],
    metrics: [
      { label: 'Framework', value: 'CI 4' },
      { label: 'Bahasa', value: 'PHP' },
      { label: 'Tipe', value: 'Admin' },
    ],
    liveTag: 'PHP · CodeIgniter 4',
    repoUrl: 'https://github.com/Justify24/Sistem-Buku-Tamu',
    previewImage: '/previews/sistem-buku-tamu-admin.png',
    previewUrlLabel: 'localhost:8080/admin',
    previewScreens: [
      {
        label: 'Dashboard Admin',
        image: '/previews/sistem-buku-tamu-admin.png',
        url: 'localhost:8080/admin',
      },
      {
        label: 'Form Buku Tamu',
        image: '/previews/sistem-buku-tamu.png',
        url: 'localhost:8080/',
      },
    ],
  },
  {
    id: 'bmi-calculator',
    index: '05',
    title: 'BMI Calculator',
    client: 'Justify24 · Utilitas Kesehatan',
    year: '2025',
    categories: ['Web Full-Stack', 'PHP & CodeIgniter'],
    aspect: 'square',
    artwork: 'bmi-meter',
    palette: { bg: '#212722', fg: '#f2efe9', accent: '#8fb996' },
    summary:
      'Aplikasi web penghitung Body Mass Index (BMI) dengan klasifikasi status berat badan dan pencatatan riwayat perhitungan di database MySQL (bmi_calculator.sql).',
    deliverables: ['Kalkulasi BMI Web', 'Riwayat Data MySQL', 'CodeIgniter 4'],
    metrics: [
      { label: 'Framework', value: 'CI 4' },
      { label: 'Bahasa', value: 'PHP' },
      { label: 'Storage', value: 'MySQL' },
    ],
    liveTag: 'PHP · Health Tool',
    repoUrl: 'https://github.com/Justify24/bmi-calculator',
    previewImage: '/previews/bmi-hasil.png',
    previewUrlLabel: 'localhost:8080/bmi/hitung',
    previewScreens: [
      {
        label: 'Hasil & Gauge BMI',
        image: '/previews/bmi-hasil.png',
        url: 'localhost:8080/bmi/hitung',
      },
      {
        label: 'Form Kalkulator',
        image: '/previews/bmi-calculator.png',
        url: 'localhost:8080/',
      },
    ],
  },
  {
    id: 'kasir-photobooth',
    index: '06',
    title: 'Kasir Photobooth',
    client: 'Justify24 · Aplikasi Desktop EXE',
    year: '2024',
    categories: ['Desktop & Python'],
    aspect: 'landscape',
    artwork: 'photobooth-pos',
    palette: { bg: '#111110', fg: '#ffffff', accent: '#e4b43a' },
    summary:
      'Program kasir desktop untuk usaha photobooth yang ditulis menggunakan Python dan dikompilasi menjadi executable Windows siap pakai (Kasir_photobooth.exe) beserta dokumentasi sistem.',
    deliverables: ['Script Kasir Python', 'Build Kasir_photobooth.exe', 'Dokumentasi Laporan'],
    metrics: [
      { label: 'Runtime', value: 'Python' },
      { label: 'Target', value: '.EXE' },
      { label: 'GitHub', value: '1 Star' },
    ],
    liveTag: 'Python · Desktop EXE',
    repoUrl: 'https://github.com/Justify24/Kasir-Photobooth-with-python',
    previewImage: '/previews/kasir-photobooth.png',
    previewUrlLabel: 'Kasir_photobooth.exe',
    previewScreens: [
      {
        label: 'Kasir & Struk Transaksi',
        image: '/previews/kasir-photobooth.png',
        url: 'Kasir_photobooth.exe',
      },
    ],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'mx-game-center',
    role: 'Helper',
    organization: 'MX Game Center',
    location: 'Surabaya, Indonesia',
    period: 'Mar 2026 – Oct 2026',
    highlight: 'Layanan Rental · PC & PS · F&B & Kasir',
    bullets: [
      'Melayani pelanggan rental PC dan PlayStation mulai dari persiapan unit bermain hingga memastikan kenyamanan selama sesi berlangsung.',
      'Membantu pelanggan mengatasi kendala teknis maupun kesulitan saat bermain game agar sesi rental berjalan lancar.',
      'Melakukan pembaruan (update) game pada perangkat PC dan PlayStation secara rutin setiap minggu agar koleksi game selalu mutakhir.',
      'Membersihkan dan merapikan area serta perangkat rental setiap kali pelanggan selesai bermain.',
      'Membantu operasional dapur dalam menyiapkan dan menyajikan pesanan makanan serta minuman untuk pelanggan.',
      'Mendukung kasir dalam memproses transaksi pembayaran rental serta pesanan makanan dan minuman secara cepat dan akurat.',
    ],
  },
  {
    id: 'barkam',
    role: 'Staff Administrasi',
    organization: 'CV Barkam Jaya Mandiri',
    location: 'Jambi, Indonesia',
    period: 'Aug 2025 – Jan 2026',
    highlight: 'LPSE & e-Procurement Perumnas',
    bullets: [
      'Memverifikasi dan mendaftarkan proyek ke sistem lelang elektronik (LPSE dan e-Procurement Perumnas).',
      'Mengelola dan merangkum dokumen persyaratan pengajuan lelang serta penyusunan surat operasional perusahaan.',
      'Melakukan kunjungan lapangan untuk memantau progres proyek, berkoordinasi dengan tim internal, dan menyusun laporan berkala.',
    ],
  },
  {
    id: 'garapan',
    role: 'Full-Stack & IoT Developer Intern',
    organization: 'PT Garapan Indonesia Sukses',
    location: 'Jakarta, Indonesia',
    period: 'Feb 2025 – Mar 2025',
    highlight: 'React · Laravel · REST API · IoT',
    bullets: [
      'Mengembangkan aplikasi web full-stack (React & Laravel) untuk pengolahan data sensor, perhitungan rekomendasi dosis serta biaya pemupukan tanaman salak dan padi, dan visualisasi dashboard lahan.',
      'Membangun integrasi API dan penyimpanan data antara perangkat sensor tanah IoT (NPK & pH) dengan sistem web secara terstruktur.',
      'Melakukan troubleshooting, debugging, dan pemeliharaan pada aplikasi web serta perangkat IoT agar sistem rekomendasi berjalan stabil.',
      'Menyusun dokumentasi teknis, laporan harian, dan laporan akhir magang secara sistematis.',
    ],
  },
  {
    id: 'asdos-genap-2024',
    role: 'Asisten Dosen (4 Mata Kuliah)',
    organization: 'Universitas Sebelas Maret (UNS)',
    location: 'Madiun, Indonesia',
    period: 'Aug 2024 – Dec 2024',
    highlight: 'React · Laravel · Godot · MultiPlatform',
    bullets: [
      'Pemrograman Frontend (±24 mahasiswa): membimbing pengembangan antarmuka React (komponen, state, dan struktur aplikasi).',
      'Pemrograman Backend (±24 mahasiswa): membimbing implementasi konsep MVC, routing, dan database menggunakan Laravel.',
      'Game Development: mendampingi implementasi logika game, scripting, dan debugging proyek mahasiswa menggunakan Godot.',
      'Pemrograman MultiPlatform (±24 mahasiswa): menyusun modul ajar, mengelola administrasi kelas, serta menilai tugas dan ujian.',
    ],
  },
  {
    id: 'asdos-oop-2024',
    role: 'Asisten Dosen Object Oriented Programming',
    organization: 'Universitas Sebelas Maret (UNS)',
    location: 'Madiun, Indonesia',
    period: 'Feb 2024 – Jun 2024',
    highlight: 'Kelas ±24 Mahasiswa',
    bullets: [
      'Mendukung pembelajaran pemrograman berorientasi objek untuk ±24 mahasiswa serta menyusun modul ajar praktikum.',
      'Memberikan bimbingan troubleshooting individu maupun kelompok serta evaluasi tugas dan ujian secara objektif.',
    ],
  },
]

export const EDUCATIONS: EducationItem[] = [
  {
    id: 'unesa',
    institution: 'Universitas Negeri Surabaya (UNESA)',
    location: 'Surabaya, Indonesia',
    degree: 'S1 Teknik Informatika (Studi Lanjutan)',
    period: 'Sekarang',
    score: 'Aktif',
    notes: [
      'Melanjutkan jenjang Sarjana Teknik Informatika setelah lulus Diploma III dari UNS.',
    ],
  },
  {
    id: 'uns',
    institution: 'Universitas Sebelas Maret (UNS)',
    location: 'Madiun, Indonesia',
    degree: 'Diploma III Teknik Informatika',
    period: 'Jul 2022 – Jul 2025',
    score: 'IPK 3.82 / 4.00',
    notes: [
      'Dipercaya menjadi Asisten Dosen untuk 5 mata kuliah pemrograman dan pengembangan game.',
      'Aktif dalam organisasi HIMA PSDKU serta kepanitiaan kampus dan proyek berbasis web/IoT.',
    ],
  },
  {
    id: 'sma',
    institution: 'SMA IT Insan Cendekia Payakumbuh',
    location: 'Payakumbuh, Indonesia',
    degree: 'SMA Matematika dan Ilmu Pengetahuan Alam (IPA)',
    period: 'Jul 2019 – May 2022',
    score: 'Nilai 90.83 / 100.00',
    notes: ['Lulusan jurusan IPA dengan capaian akademik konsisten.'],
  },
]

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    id: 'humas-ti',
    name: 'Humas TI PSDKU UNS',
    role: 'Staff Divisi Website',
    location: 'Madiun, Indonesia',
    period: 'Sep 2023 – Dec 2023',
    bullets: [
      'Mengelola dan mempublikasikan konten situs resmi Program Studi D3 Teknik Informatika PSDKU menggunakan WordPress.',
      'Mengoptimalkan tampilan website termasuk penyesuaian tema, plugin, dan tata letak.',
    ],
  },
  {
    id: 'permira',
    name: 'PERMIRA PSDKU UNS 2023',
    role: 'Staff Pelaksana',
    location: 'Madiun, Indonesia',
    period: 'Nov 2023 – Dec 2023',
    bullets: [
      'Menginput dan memvalidasi data 300+ pemilih mahasiswa pada pemilihan Ketua & Wakil Ketua HIMA PSDKU.',
      'Mendukung operasional live streaming acara debat serta pengumuman penetapan hasil pemilihan.',
    ],
  },
  {
    id: 'seminar-ri5',
    name: 'Seminar & Pameran Inovasi Teknologi RI 5.0',
    role: 'Staff Acara',
    location: 'Madiun, Indonesia',
    period: 'Jul 2023',
    bullets: [
      'Instalasi perangkat dan software pendukung workshop serta menjadi asisten mentor praktikum VR dengan Unity.',
    ],
  },
  {
    id: 'farewell-hima',
    name: 'Farewell HIMA PSDKU 2022',
    role: 'Ketua Divisi Konsumsi',
    location: 'Madiun, Indonesia',
    period: 'Dec 2022',
    bullets: [
      'Merencanakan, menyiapkan, memastikan ketersediaan konsumsi acara, dan menyusun evaluasi pasca acara.',
    ],
  },
]

export const SKILLS_GROUPS: SkillGroup[] = [
  {
    id: 'hard-skills',
    title: 'Hard Skills & Stack Teknis',
    items: [
      'React, Laravel, CodeIgniter 4 & REST API',
      'HTML, CSS, JavaScript, PHP & MySQL',
      'Git & GitHub, PWA, Leaflet',
      'Internet of Things (IoT) & Integrasi Sensor',
      'Python (Desktop EXE)',
      'Godot & Unity VR Workshop',
      'WordPress (Tema & Plugin)',
      'Microsoft Office & Administrasi LPSE',
      'Troubleshooting Sistem & Perangkat',
    ],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills & Kolaborasi',
    items: [
      'Komunikasi & Pendampingan Kelas',
      'Pelayanan Pelanggan & Kasir',
      'Kerja Sama Tim',
      'Problem Solving & Debugging',
      'Manajemen Waktu',
      'Tanggung Jawab & Disiplin',
      'Kepemimpinan Dasar',
    ],
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'bnsp-programmer',
    category: 'SERTIFIKASI KOMPETENSI NASIONAL',
    title: 'Sertifikat Kompetensi Pemrogram (Programmer) — BNSP',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP) · LSP Universitas Sebelas Maret',
    period: 'Berlaku Mei 2025 – Mei 2028 (3 Tahun)',
    credentialId: 'No. Reg. TIK 1847 00000025 2025 · No. 62019 2514 5 00000454 2025',
    badgePrimary: 'BNSP',
    badgeSecondary: 'KOMPETEN · 9 UNIT',
    details: [
      'Best Practices & Guidelines',
      'Pemrograman Terstruktur & OOP',
      'Akses Basis Data',
      'Debugging & Unit Testing',
      'Dokumentasi Kode & Library',
    ],
    pdfPath: '/sertifikat-bnsp-programmer.pdf',
  },
  {
    id: 'toeic',
    category: 'SERTIFIKASI BAHASA INGGRIS',
    title: 'TOEIC Listening & Reading (ETS · ITC Indonesia)',
    issuer: 'ETS · ITC Indonesia',
    period: 'Berlaku Jul 2025 – Jul 2027',
    credentialId: 'Result No. 1801926 · Test Date 16 Jul 2025',
    badgePrimary: 'SCORE 595',
    badgeSecondary: 'CEFR B1 · Intermediate',
    details: [
      'Listening: 320 (CEFR B1)',
      'Reading: 275 (CEFR B1)',
      'Independent User',
    ],
    pdfPath: '/sertifikat-toeic-595.jpg',
    proofLabel: 'Lihat Bukti Skor TOEIC ↗',
  },
]

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'fullstack',
    index: '01',
    title: 'Web Full-Stack',
    lead: 'Membangun aplikasi web dengan React, Laravel, dan CodeIgniter 4 lengkap dengan REST API, autentikasi, dan MySQL.',
    tags: ['React', 'Laravel', 'CodeIgniter 4'],
    offsetClass: 'lg:translate-y-0',
  },
  {
    id: 'iot-system',
    index: '02',
    title: 'IoT & Dashboard',
    lead: 'Menghubungkan sensor lapangan ke antarmuka web untuk pemantauan data aktual, analisis hara tanah, dan rekomendasi.',
    tags: ['Sensor IoT', 'Data Tanah', 'PWA'],
    offsetClass: 'lg:translate-y-8',
  },
  {
    id: 'mentoring',
    index: '03',
    title: 'Asistensi & Modul',
    lead: 'Berpengalaman membimbing ±24 mahasiswa per kelas di 5 mata kuliah: Frontend, Backend, OOP, MultiPlatform, dan Godot.',
    tags: ['5 Matkul UNS', 'Godot', 'Debugging'],
    offsetClass: 'lg:translate-y-2',
  },
  {
    id: 'ops-admin',
    index: '04',
    title: 'CMS & Administrasi',
    lead: 'Pengelolaan situs WordPress, dokumentasi teknis terstruktur, hingga verifikasi proyek lelang LPSE & e-Procurement.',
    tags: ['WordPress', 'LPSE', 'MS Office'],
    offsetClass: 'lg:translate-y-10',
  },
]

export const FOOTER_HEADLINES = [
  'TERBUKA UNTUK PELUANG KERJA & PROYEK',
  'MARI DISKUSI PENGEMBANGAN WEB & IOT',
  'SIAP BERKONTRIBUSI DI TIM ANDA',
]

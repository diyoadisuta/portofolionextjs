import { SiteContent } from './cms-types';

export const SUPABASE_GALLERY_BASE =
  'https://mvkgunsgbdrejgsxniwm.supabase.co/storage/v1/object/public/PortoBucket/Portofolio';

function buildGalleryUrl(filename: string): string {
  return `${SUPABASE_GALLERY_BASE}/${encodeURIComponent(filename)}`;
}

const RAW_DEFAULT_GALLERY: { name: string; filename: string; category: string }[] = [
  // Packaging
  { name: 'Box Parfum Ascentry', filename: 'Box Parfum Ascentry.webp', category: 'Packaging' },
  { name: 'Box Rice J-Chicken', filename: 'Box Rice J-Chicken.webp', category: 'Packaging' },
  { name: 'Dus Bebefinn Anchovy Chips', filename: 'Dus Bebefinn Anchovy Chips Original.webp', category: 'Packaging' },
  { name: 'Dus Bodhi Tree Roll On', filename: 'Dus Bodhi Tree Roll On (Breath Easy).webp', category: 'Packaging' },
  { name: 'Dus Display Hokiku Jelly Powder', filename: 'Dus Display Hokiku Jelly Powder.webp', category: 'Packaging' },
  { name: 'Dus Kurma Sukari Al Qosim', filename: 'Dus Kurma Sukari Al Qosim 500gr.webp', category: 'Packaging' },
  { name: 'Dus Maeverse Facial Wash', filename: 'Dus Maeverse Facial Wash.webp', category: 'Packaging' },
  { name: 'Dus Makanan Trillium Ballroom', filename: 'Dus Makanan Trillium Ballroom (Kecil).webp', category: 'Packaging' },
  { name: 'Dus Nasi Alizzah', filename: 'Dus Nasi Alizzah.webp', category: 'Packaging' },
  { name: 'Dus Serum Vit C', filename: 'Dus Serum Vit C.webp', category: 'Packaging' },
  { name: 'Dus Starinc Collastar Mixed Fruit', filename: 'Dus Starinc Collastar Mixed Fruit.webp', category: 'Packaging' },
  { name: 'Dus TSSCO Coconut Creme', filename: 'Dus TSSCO 5 Varian (Coconut Creme).webp', category: 'Packaging' },

  // Label & Etiket
  { name: 'Etiket Angker Filter Black', filename: 'Etiket Angker Filter Black.webp', category: 'Label & Etiket' },
  { name: 'Etiket Marbol Filter Black', filename: 'Etiket Marbol Filter Black (Gold).webp', category: 'Label & Etiket' },
  { name: 'Etiket Rokok Aslah Hitam', filename: 'Etiket Rokok Aslah Hitam isi 20.webp', category: 'Label & Etiket' },
  { name: 'Etiket Rokok Ballveer Black', filename: 'Etiket Rokok Ballveer Black Series.webp', category: 'Label & Etiket' },
  { name: 'Etiket Rokok STU Metalize', filename: 'Etiket Rokok STU Metalize.webp', category: 'Label & Etiket' },
  { name: 'Etiket Rokok San Marino', filename: 'Etiket Rokok San Marino.webp', category: 'Label & Etiket' },
  { name: 'Etiket Rokok Smith Semangka', filename: 'Etiket Rokok Smith Semangka.webp', category: 'Label & Etiket' },
  { name: 'Etiket Rokok ZA Bold', filename: 'Etiket Rokok ZA Bold (LEM).webp', category: 'Label & Etiket' },
  { name: 'Label Manna Snack Tahu', filename: 'Label Manna Snack (Tahu).webp', category: 'Label & Etiket' },
  { name: 'TWC Classic Salmon DNA Natural', filename: 'TWC CLASSIC SALMON DNA NATURAL.webp', category: 'Label & Etiket' },

  // Marketing
  { name: 'Flyer Trifold Moorlife', filename: 'Flyer Trifold Moorlife.webp', category: 'Marketing' },
  { name: 'Flyer HarvestLink (Depan)', filename: 'FlyerHarvestLink_depan.webp', category: 'Marketing' },
  { name: 'Flyer HarvestLink (Belakang)', filename: 'FlyerHarvestLink_Belakang.webp', category: 'Marketing' },
  { name: 'Amplop Eid Mubarak Pegasus', filename: 'Amplop Eid Mubarak Pegasus.webp', category: 'Marketing' },

  // Branding
  { name: 'Amplop Klinik Utama Spektrum', filename: 'Amplop Klinik Utama Spektrum.webp', category: 'Branding' },
  { name: 'Hang Tag 22018', filename: 'HANG TAG 22018.webp', category: 'Branding' },
  { name: 'Map Rekam Medis', filename: 'Map Rekam Medis.webp', category: 'Branding' },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  hero: {
    badge: 'Prepress & Packaging Specialist',
    firstName: 'Dio Adista',
    lastName: 'Laksono',
    subtitle: 'Graphic Design & Informatics Engineering Graduate',
    bio: 'Prepress and Graphic Design Specialist with a proven track record in managing end-to-end print production workflows. Highly skilled in preparing print-ready files, ensuring precise color accuracy, and operating digital and offset printing machinery.',
    primaryCtaLabel: 'Explore Portfolio',
    primaryCtaHref: '#portfolio',
    secondaryCtaLabel: 'Get In Touch',
    secondaryCtaHref: '#contact',
    photoUrl:
      'https://mvkgunsgbdrejgsxniwm.supabase.co/storage/v1/object/public/PortoBucket/FotoProfil.png',
    statusText: 'Available for Work',
  },

  about: {
    heading: 'About Me',
    subtitle:
      'A software engineer turned graphic designer, fusing logical precision with creative styling.',
    bioTitle: 'I am Dio Adista Laksono',
    bioParagraphs: [
      'I hold a degree in Informatics Engineering, which equips me with a structured, technical perspective on digital layouts and color mathematics. My main focus is crafting beautiful branding and packaging layouts that look spectacular on screen and translate seamlessly into physical print media.',
      'With over a decade of hands-on design experience, I bridge the gap between creative visual designs and mechanical print requirements (prepress validations, ink densities, bleed margins, spot color mapping).',
      'I believe visual communication should be gorgeous yet structurally sound. Whether preparing vector assets for high-speed flexography or establishing a visual layout from scratch, I verify every detail.',
    ],
    creativeSkills: [
      { name: 'Packaging Design & Layouts', level: 95 },
      { name: 'Branding & Corporate Identity', level: 90 },
      { name: 'Typography & Type Layouts', level: 88 },
    ],
    technicalSkills: [
      { name: 'Prepress Check & Color Separations', level: 92 },
      { name: 'Adobe Suite & Professional Softwares', level: 94 },
      { name: 'Color Theory & PANTONE Matching', level: 89 },
    ],
    timelineHeading: 'Education & Professional Milestones',
    timelineItems: [
      {
        type: 'experience',
        year: 'Jan 2026 - Present',
        title: 'Staff Prepress',
        place: 'Prima Print (Surabaya)',
        description:
          'Menyiapkan file desain sesuai standar pre-press agar siap cetak, serta berkoordinasi dengan tim produksi untuk memastikan desain dapat dicetak dengan optimal.',
      },
      {
        type: 'experience',
        year: 'Des 2025 - Present',
        title: 'Web Developer',
        place: 'Joki Proyek',
        description:
          'Mengerjakan berbagai proyek pengembangan web secara independen dengan mengimplementasikan solusi front-end maupun integrasi sistem.',
      },
      {
        type: 'education',
        year: 'Feb 2025 - Agt 2025',
        title: 'Front-End & Back-End Developer Cohort',
        place: 'Coding Camp powered by DBS Foundation',
        description:
          'Mendalami pengembangan full-stack web development melalui pembelajaran terstruktur, mengeksplorasi sisi kreatif (front-end) dan logika infrastruktur (back-end).',
      },
      {
        type: 'education',
        year: 'Sep 2021 - Agt 2025',
        title: 'S1 Teknik Informatika',
        place: 'Universitas Nahdlatul Ulama Sidoarjo (UNUSIDA)',
        description:
          'Menempuh pendidikan sarjana dengan fokus pada rekayasa perangkat lunak, logika pemrograman, dan arsitektur sistem.',
      },
      {
        type: 'education',
        year: 'Sep 2024 - Jan 2025',
        title: 'Cloud Computing Cohort',
        place: 'Bangkit Academy by Google, GoTo, & Traveloka',
        description:
          'Berfokus pada layanan dan infrastruktur Google Cloud, serta berkolaborasi dalam Capstone Project yang mengintegrasikan Machine Learning, Mobile Development, dan Cloud.',
      },
      {
        type: 'experience',
        year: 'Nov 2024 - Des 2025',
        title: 'Desainer Grafis',
        place: 'SP Digital Printing (Sidoarjo)',
        description:
          'Menangani desain visual untuk kebutuhan digital printing klien dan mengoperasikan mesin cetak digital untuk memastikan hasil output warna yang akurat.',
      },
      {
        type: 'experience',
        year: 'Nov 2021 - Apr 2024',
        title: 'Graphic Designer',
        place: 'CV. Karya Makmur (Surabaya)',
        description:
          'Membuat desain berbagai kebutuhan cetak seperti brosur dan kemasan, menyiapkan file sesuai standar pre-press, dan berkoordinasi dengan tim produksi.',
      },
    ],
  },

  services: {
    heading: 'Services Offered',
    subtitle:
      'Comprehensive design solutions and prepress expertise tailored to elevate your brand from concept to print.',
    items: [
      {
        title: 'Packaging Design',
        description:
          'Custom packaging solutions that elevate your product and create lasting impressions on customers.',
        features: ['3D Mockups', 'Structural Design', 'Label Design', 'Sustainability Focus'],
        iconKey: 'box',
        color: 'from-purple-500 to-indigo-500',
      },
      {
        title: 'Brand Identity',
        description:
          'Complete branding solutions including logo design, color palettes, and comprehensive brand guidelines.',
        features: ['Logo Design', 'Brand Guidelines', 'Color Palette', 'Typography System'],
        iconKey: 'palette',
        color: 'from-pink-500 to-rose-500',
      },
      {
        title: 'Banner & Print Design',
        description:
          'Eye-catching banners, posters, and print materials designed for maximum impact and engagement.',
        features: ['Digital Banners', 'Print Posters', 'Sticker Design', 'Marketing Collateral'],
        iconKey: 'layout',
        color: 'from-blue-500 to-cyan-500',
      },
      {
        title: 'Prepress Management',
        description:
          'Professional prepress services ensuring your designs are optimized for perfect print reproduction.',
        features: ['Color Separation', 'File Preparation', 'Print Optimization', 'Quality Assurance'],
        iconKey: 'target',
        color: 'from-violet-500 to-purple-500',
      },
      {
        title: 'Design Consultation',
        description:
          'Strategic design consulting to help your brand stand out in the market with visual excellence.',
        features: ['Brand Strategy', 'Design Direction', 'Market Analysis', 'Recommendations'],
        iconKey: 'bulb',
        color: 'from-amber-500 to-orange-500',
      },
      {
        title: 'Custom Design Solutions',
        description:
          'Tailored design services for unique projects and specialized branding needs.',
        features: ['Custom Artwork', 'Illustration', 'Photo Retouching', 'Bespoke Design'],
        iconKey: 'pen',
        color: 'from-emerald-500 to-teal-500',
      },
    ],
  },

  contact: {
    heading: 'Get In Touch',
    subtitle:
      "Let's discuss layout geometries, color specifications, or design challenges.",
    channels: [
      {
        title: 'Email Direct',
        value: 'diyoadisuta@gmail.com',
        link: 'mailto:diyoadisuta@gmail.com',
        iconKey: 'email',
      },
      {
        title: 'WhatsApp Business',
        value: '+62 851-5670-6394',
        link: 'https://wa.me/6285156706394',
        iconKey: 'phone',
      },
      {
        title: 'LinkedIn Network',
        value: 'linkedin.com/in/dio-adista',
        link: 'https://www.linkedin.com/in/dio-adista',
        iconKey: 'globe',
      },
    ],
    availabilityTitle: 'Operational Availability',
    availabilityItems: [
      { text: 'Accepting Packaging Freelance Projects', color: 'emerald' },
      { text: 'Available for Full-Time Prepress Roles', color: 'emerald' },
      { text: 'Consulting for Press Optimization Profiles', color: 'purple' },
    ],
  },

  footer: {
    brandName: 'Dio Adista Laksono',
    description:
      'Graphic Designer & Prepress Specialist. Creating pixel-perfect digital layouts and high-fidelity physical print packaging solutions.',
    socialLinks: [
      { label: 'Email', url: 'mailto:diyoadisuta@gmail.com', iconKey: 'email' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dio-adista', iconKey: 'globe' },
      { label: 'GitHub', url: 'https://github.com/diyoadisuta', iconKey: 'github' },
      { label: 'Instagram', url: 'https://instagram.com', iconKey: 'instagram' },
    ],
    footnote: 'Designed & Developed with Passion 🎨',
  },

  githubConfig: {
    username: 'diyoadisuta',
    heading: 'Portfolio Showcase',
    subtitle:
      'My open-source projects and repositories, synced directly from GitHub in real-time.',
    badgeText: 'Live from GitHub',
  },

  repoOverrides: [
    {
      repo_name: 'SistemInformasiGadaiBiru',
      title_override: 'Gadai Biru Enterprise System',
      description_override:
        'Sistem informasi pergadaian komprehensif berbasis web dengan pelacakan transaksi keuangan real-time, neraca saldo otomatis, dan kontrol akses berotoritas.',
      topics_override: ['Next.js', 'TypeScript', 'TailwindCSS', 'Finance System', 'PostgreSQL'],
      custom_category: '💻 Featured Web App',
      featured: true,
      excluded: false,
      sort_order: 1,
    },
    {
      repo_name: 'scale-pos',
      title_override: 'Scale Point of Sale',
      description_override:
        'Aplikasi kasir (POS) multi-cabang berkinerja tinggi. Dirancang dengan state management modular untuk proses checkout secepat kilat dan manajemen stok dinamis.',
      topics_override: ['React', 'TypeScript', 'Next.js', 'State Management', 'POS System'],
      custom_category: '🛍️ Featured POS',
      featured: true,
      excluded: false,
      sort_order: 2,
    },
    {
      repo_name: 'univpos',
      title_override: 'UnivPOS Management',
      description_override:
        'Platform kasir ritel mandiri yang disesuaikan untuk manajemen merchant kampus, lengkap dengan riwayat penjualan harian dan alert restock produk.',
      topics_override: ['Next.js', 'TypeScript', 'TailwindCSS', 'Database Management'],
      custom_category: '🛍️ Business App',
      featured: true,
      excluded: false,
      sort_order: 3,
    },
    {
      repo_name: 'Moodiometry',
      title_override: 'Moodiometry Android App',
      description_override:
        'Aplikasi pelacak emosi/kesehatan mental cerdas (Bangkit Academy 2024 Capstone Project) yang dibuat dengan Kotlin, terintegrasi API prediksi Machine Learning.',
      topics_override: ['Kotlin', 'Android SDK', 'Bangkit Capstone', 'ML Integration'],
      custom_category: '📱 Mobile & AI',
      featured: true,
      excluded: false,
      sort_order: 4,
    },
    {
      repo_name: 'TaskWise',
      title_override: 'TaskWise Board',
      description_override:
        'Sistem manajemen tugas interaktif bertipe SaaS, memudahkan kolaborasi workflow developer dengan drag-and-drop board yang responsif.',
      topics_override: ['TypeScript', 'Next.js', 'Drag-and-Drop', 'Productivity'],
      custom_category: '📝 SaaS App',
      featured: false,
      excluded: false,
      sort_order: 5,
    },
    {
      repo_name: 'VirgiGames',
      title_override: 'VirgiGames Hub',
      description_override:
        'Pusat eksplorasi dan basis data game interaktif dengan filter multi-kategori dan antarmuka dinamis modern.',
      topics_override: ['JavaScript', 'HTML5', 'Game Database', 'Frontend Dev'],
      custom_category: '🎮 Web Project',
      featured: false,
      excluded: false,
      sort_order: 6,
    },
    {
      repo_name: 'CNN_PengenalanGambar',
      title_override: 'Image Classifier (CNN)',
      description_override:
        'Model Computer Vision menggunakan Convolutional Neural Networks untuk ekstraksi fitur dan klasifikasi objek presisi tinggi.',
      topics_override: ['Python', 'Jupyter Notebook', 'TensorFlow', 'Deep Learning'],
      custom_category: '🧠 Deep Learning',
      featured: false,
      excluded: false,
      sort_order: 7,
    },
    {
      repo_name: 'CNN_TextClassification',
      title_override: 'Text Classifier (NLP)',
      description_override:
        'Model pemrosesan bahasa alami (NLP) berbasis jaringan saraf tiruan untuk mengkategorikan teks dan memprediksi sentimen opini.',
      topics_override: ['Python', 'NLP', 'TensorFlow', 'AI Modelling'],
      custom_category: '🧠 NLP / AI',
      featured: false,
      excluded: false,
      sort_order: 8,
    },
    {
      repo_name: 'K-Mean_Clustering',
      title_override: 'K-Means Customer Segment',
      description_override:
        'Analisis segmentasi audiens tak terarah (unsupervised learning) menggunakan K-Means Clustering untuk profiling demografi bisnis.',
      topics_override: ['Python', 'Jupyter Notebook', 'Scikit-Learn', 'Data Analytics'],
      custom_category: '📊 Data Science',
      featured: false,
      excluded: false,
      sort_order: 9,
    },
  ],

  galleryItems: RAW_DEFAULT_GALLERY.map((item, idx) => ({
    id: `default-${idx + 1}`,
    name: item.name,
    image_url: buildGalleryUrl(item.filename),
    storage_path: `Portofolio/${item.filename}`,
    category: item.category,
    sort_order: idx + 1,
  })),
};

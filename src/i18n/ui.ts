import type { Lang } from './index';
import { SITE } from '@/data/site';

/**
 * Kamus teks UI — key flat "domain.nama".
 *
 * ATURAN:
 *  - Satu key = satu baris berisi locale `id` DAN `en`. TypeScript menolak
 *    key yang kehilangan salah satu locale, jadi terjemahan tidak bisa
 *    "lupa" tanpa error.
 *  - Nilai boleh memakai token `{brand}`; penggantian dilakukan sekali saat
 *    export lewat `applyBrand` (sumber nama: src/data/site.ts).
 *  - Key di-generate menjadi tipe `UiKeys`; tambah key baru di sini, bukan
 *    di komponen.
 */
const messages = {
  // Judul & meta deskripsi halaman (untuk BaseLayout)
  'page.title.home': { id: 'Beranda', en: 'Home' },
  'page.title.about': { id: 'Tentang Kami', en: 'About Us' },
  'page.title.services': { id: 'Layanan', en: 'Services' },
  'page.eyebrow.services': { id: 'Semua Layanan', en: 'All Services' },
  'page.title.contact': { id: 'Kontak', en: 'Contact' },
  'page.title.blog': { id: 'Blog Kesehatan', en: 'Health Blog' },
  'page.title.demo': { id: 'Demo Skeleton', en: 'Skeleton Demo' },
  'page.title.galeri': { id: 'Galeri', en: 'Gallery' },
  'page.title.wbs': { id: 'WBS', en: 'WBS' },
  'page.title.klinik': { id: 'Klinik', en: 'Clinics' },
  'page.title.layananBisnis': { id: 'Layanan Bisnis', en: 'Business Services' },
  'page.title.profil': { id: 'Profil', en: 'Profile' },
  'page.title.sejarah': { id: 'Sejarah', en: 'History' },
  'page.title.visiMisi': { id: 'Visi & Misi', en: 'Vision & Mission' },
  'page.title.kmNews': { id: 'KM News', en: 'KM News' },
  'page.title.lelangPengadaan': { id: 'Lelang Pengadaan', en: 'Tender & Procurement' },
  'page.title.laporanKeuangan': { id: 'Laporan Keuangan', en: 'Financial Reports' },
  'page.title.karir': { id: 'Karir', en: 'Careers' },
  'page.title.strukturOrganisasi': { id: 'Struktur Organisasi', en: 'Organizational Structure' },
  'page.title.manajemen': { id: 'Manajemen', en: 'Management' },
  'page.title.tataKelolaPerusahaan': { id: 'Tata Kelola Perusahaan', en: 'Corporate Governance' },
  'page.title.penghargaan': { id: 'Penghargaan', en: 'Awards' },
  'page.title.akreditasi': { id: 'Akreditasi', en: 'Accreditation' },
  'page.title.kemitraan': { id: 'Kemitraan & Pengadaan', en: 'Partnership & Procurement' },
  'page.description.home': {
    id: 'Rumah sakit swasta di Cilegon dengan IGD 24 jam, dokter spesialis, dan fasilitas modern.',
    en: 'A private hospital in Cilegon with 24/7 emergency care, specialist doctors, and modern facilities.',
  },
  'page.description.about': {
    id: 'Mengenal RS Krakatau Medika: visi, misi, dan nilai yang kami pegang dalam melayani pasien dan keluarga.',
    en: 'Get to know RS Krakatau Medika: the vision, mission, and values behind our care for patients and families.',
  },
  'page.description.services': {
    id: 'Layanan RS Krakatau Medika: IGD 24 jam, poliklinik spesialis, rawat inap, bedah, laboratorium, dan medical checkup.',
    en: 'Services at RS Krakatau Medika: 24/7 emergency, specialist clinics, inpatient care, surgery, laboratory, and checkups.',
  },
  'page.description.contact': {
    id: 'Hubungi RS Krakatau Medika: alamat, telepon, email, dan jam layanan kami.',
    en: 'Contact RS Krakatau Medika: address, phone, email, and service hours.',
  },
  'page.description.blog': {
    id: 'Artikel edukasi kesehatan dari dokter RS Krakatau Medika: pencegahan penyakit, gaya hidup sehat, dan informasi layanan.',
    en: 'Health education articles from RS Krakatau Medika doctors: prevention, healthy living, and service information.',
  },
  'page.description.demo': {
    id: 'Halaman demo pola loading skeleton.',
    en: 'Skeleton loading pattern demo page.',
  },
  'page.description.galeri': {
    id: 'Galeri foto fasilitas dan kegiatan RS Krakatau Medika (sedang dalam penyiapan).',
    en: 'Photo gallery of RS Krakatau Medika facilities and activities (in preparation).',
  },
  'page.description.wbs': {
    id: 'Sistem Pelaporan Pelanggaran (WBS) RS Krakatau Medika: kanal pengaduan resmi, rahasia, dan independen.',
    en: 'Whistleblowing System (WBS) of RS Krakatau Medika: an official, confidential, and independent reporting channel.',
  },
  'page.description.klinik': {
    id: 'Klinik RS Krakatau Medika di berbagai kota: alamat, telepon, jam layanan, dan layanan yang tersedia.',
    en: 'RS Krakatau Medika clinics across multiple cities: address, phone, service hours, and available services.',
  },
  'page.description.layananBisnis': {
    id: 'Layanan kesehatan untuk perusahaan dan industri: medical checkup karyawan, kontrak pelayanan, dan kerja sama klinik.',
    en: 'Corporate healthcare services: employee checkups, service contracts, and clinic partnerships.',
  },
  'page.description.profil': {
    id: 'Profil RS Krakatau Medika: komitmen, fasilitas, dan layanan kami.',
    en: 'Profile of RS Krakatau Medika: our commitment, facilities, and services.',
  },
  'page.description.sejarah': {
    id: 'Sejarah Perusahaan.',
    en: 'The history of PT Krakatau Medika.',
  },
  'page.description.visiMisi': {
    id: 'Visi, misi, dan nilai yang menjadi arah serta fondasi pelayanan RS Krakatau Medika.',
    en: 'The vision, mission, and values that guide our care at RS Krakatau Medika.',
  },
  'page.description.kmNews': {
    id: 'Kabar dan berita terbaru RS Krakatau Medika.',
    en: 'Latest news and updates from RS Krakatau Medika.',
  },
  'page.description.lelangPengadaan': {
    id: 'Informasi lelang dan pengadaan barang/jasa di lingkungan RS Krakatau Medika.',
    en: 'Tender and procurement announcements at RS Krakatau Medika.',
  },
  'page.description.laporanKeuangan': {
    id: 'Laporan keuangan dan dokumen publik RS Krakatau Medika yang transparan dan akuntabel.',
    en: 'Financial and public reports of RS Krakatau Medika, open to the public.',
  },
  'page.description.karir': {
    id: 'Lowongan kerja dan peluang berkarir di RS Krakatau Medika.',
    en: 'Job openings and career opportunities at RS Krakatau Medika.',
  },
  'page.description.strukturOrganisasi': {
    id: 'Struktur organisasi RS Krakatau Medika: hierarki, fungsi, dan tanggung jawab tiap unit.',
    en: 'Organizational structure of RS Krakatau Medika: hierarchy, functions, and responsibilities of each unit.',
  },
  'page.description.manajemen': {
    id: 'Jajaran manajemen dan direksi RS Krakatau Medika yang memimpin pelayanan dan operasional.',
    en: 'Management and board of RS Krakatau Medika leading services and operations.',
  },
  'page.description.tataKelolaPerusahaan': {
    id: 'Tata kelola perusahaan RS Krakatau Medika: GCG, etika, kebijakan, dan akuntabilitas.',
    en: 'Corporate governance at RS Krakatau Medika: GCG, ethics, policies, and accountability.',
  },
  'page.description.penghargaan': {
    id: 'Penghargaan dan sertifikasi yang diraih RS Krakatau Medika.',
    en: 'Awards and certifications achieved by RS Krakatau Medika.',
  },
  'page.description.akreditasi': {
    id: 'Status akreditasi dan mutu layanan RS Krakatau Medika.',
    en: 'Accreditation status and service quality at RS Krakatau Medika.',
  },
  'page.description.kemitraan': {
    id: 'Kemitraan RS Krakatau Medika: kerjasama, CSR, dan lelang pengadaan barang/jasa.',
    en: 'RS Krakatau Medika partnerships: collaboration, CSR, and goods/services procurement.',
  },
  'page.title.privacy': { id: 'Kebijakan Privasi', en: 'Privacy Policy' },
  'page.description.privacy': {
    id: 'Kebijakan privasi RS Krakatau Medika: cara kami mengumpulkan, menggunakan, dan melindungi data pribadi Anda sesuai UU PDP.',
    en: 'RS Krakatau Medika privacy policy: how we collect, use, and protect your personal data in accordance with PDP Law.',
  },
  'page.title.terms': { id: 'Syarat & Ketentuan', en: 'Terms of Service' },
  'page.description.terms': {
    id: 'Syarat dan ketentuan penggunaan website RS Krakatau Medika.',
    en: 'Terms and conditions for using the RS Krakatau Medika website.',
  },
  'page.title.faq': {
    id: 'Pertanyaan Sering Diajukan (FAQ)',
    en: 'Frequently Asked Questions (FAQ)',
  },
  'page.description.faq': {
    id: 'Daftar pertanyaan dan jawaban umum seputar layanan, fasilitas, dan kebijakan RS Krakatau Medika.',
    en: 'Frequently asked questions about RS Krakatau Medika services, facilities, and policies.',
  },
  'page.title.reviews': { id: 'Ulasan & Testimoni Pasien', en: 'Patient Reviews & Testimonials' },
  'page.description.reviews': {
    id: 'Ulasan dan testimoni pasien mengenai pengalaman berobat di RS Krakatau Medika.',
    en: 'Patient reviews and testimonials about their experience at RS Krakatau Medika.',
  },
  // Header
  'nav.ariaLabel': { id: 'Navigasi utama', en: 'Main navigation' },
  'nav.menu.open': { id: 'Buka menu navigasi', en: 'Open navigation menu' },
  'header.topbar.igd': { id: 'IGD 24 Jam', en: '24h Emergency' },
  'header.topbar.skip': { id: 'Langsung ke konten', en: 'Skip to content' },
  // ThemeToggle
  'theme.toggle': { id: 'Ganti tema gelap/terang', en: 'Toggle dark/light theme' },
  // LangSwitcher
  'lang.switch.aria': { id: 'Ganti bahasa', en: 'Switch language' },
  // Hero
  'hero.eyebrow': { id: 'Mitra kesehatan keluarga Anda', en: 'Your family’s healthcare partner' },
  'hero.imageAlt': {
    id: 'Foto gedung RS Krakatau Medika',
    en: 'RS Krakatau Medika hospital building',
  },
  'hero.title': {
    id: 'IGD 24 jam, dokter spesialis, dan rawat inap dalam satu gedung',
    en: '24/7 emergency care, specialist doctors, and inpatient wards under one roof',
  },
  'hero.cta.services': { id: 'Lihat Layanan', en: 'Our Services' },
  'hero.cta.contact': { id: 'Hubungi Kami', en: 'Contact Us' },
  'hero.trust.doctors': {
    id: 'Dokter spesialis berbagai bidang',
    en: 'Specialist doctors across fields',
  },
  'hero.trust.facilities': { id: 'Fasilitas modern', en: 'Modern facilities' },
  'hero.trust.service': { id: 'Pelayanan ramah pasien', en: 'Patient-friendly service' },
  'hero.emergency.title': { id: 'Kondisi gawat darurat?', en: 'Emergency situation?' },
  'hero.emergency.body': {
    id: 'Tim IGD kami siaga 24 jam, termasuk hari libur.',
    en: 'Our ER team is on standby 24/7, including holidays.',
  },
  'hero.emergency.cta': { id: 'Hubungi IGD', en: 'Contact ER' },
  // Services
  'services.eyebrow': { id: 'Layanan Kami', en: 'Our Services' },
  'services.title': {
    id: 'Satu rumah sakit untuk seluruh keluarga',
    en: 'One hospital for the whole family',
  },
  'services.lead': {
    id: 'IGD 24 jam, poliklinik spesialis, rawat inap, bedah, dan laboratorium dalam satu gedung.',
    en: 'Our ER, specialist clinics, inpatient wards, surgery, and laboratory are all in one building.',
  },
  // AboutUs (section beranda)
  'about.eyebrow': { id: 'Tentang Kami', en: 'About Us' },
  'about.title': { id: 'Melayani masyarakat Cilegon sejak 2005', en: 'Serving Cilegon since 2005' },
  'about.cta': { id: 'Lihat Profil Kami', en: 'See Our Profile' },
  'about.stat.founded': { id: 'Tahun berdiri', en: 'Established' },
  'about.stat.doctors': { id: 'Dokter & spesialis', en: 'Doctors & specialists' },
  'about.stat.patients': { id: 'Pasien per tahun', en: 'Patients per year' },
  'about.highlight.accreditation': {
    id: 'Standar akreditasi nasional',
    en: 'National accreditation standards',
  },
  'about.highlight.records': {
    id: 'Rekam medis elektronik terintegrasi',
    en: 'Integrated electronic medical records',
  },
  'about.highlight.insurance': {
    id: 'Kerja sama dengan BPJS & asuransi utama',
    en: 'Partnered with BPJS & major insurers',
  },
  // Testimonials
  'testimonials.eyebrow': { id: 'Testimoni', en: 'Testimonials' },
  'testimonials.title': { id: 'Apa kata pasien kami', en: 'What our patients say' },
  'testimonials.lead': {
    id: 'Pengalaman pasien yang berobat di RS Krakatau Medika.',
    en: 'What patients say about their care at RS Krakatau Medika.',
  },
  // CTASection
  'cta.title': {
    id: 'Butuh info layanan atau jadwal poliklinik?',
    en: 'Need service info or clinic hours?',
  },
  'cta.lead': {
    id: 'Hubungi kami untuk jadwal poliklinik, layanan, atau pertanyaan seputar kesehatan.',
    en: 'Contact us about clinic schedules, services, or health questions.',
  },
  'cta.contact': { id: 'Hubungi Kami', en: 'Contact Us' },
  'cta.phone': { id: 'Telepon', en: 'Call' },
  // Footer
  'footer.menu': { id: 'Menu', en: 'Menu' },
  'footer.contact': { id: 'Kontak', en: 'Contact' },
  'footer.hours': { id: 'Jam Layanan', en: 'Service Hours' },
  'footer.social': { id: 'Sosial media', en: 'Social media' },
  'footer.links': { id: 'Tautan', en: 'Links' },
  'footer.legal': { id: 'Legal & Bantuan', en: 'Legal & Help' },
  'footer.link.faq': { id: 'FAQ', en: 'FAQ' },
  'footer.link.privacy': { id: 'Kebijakan Privasi', en: 'Privacy Policy' },
  'footer.link.terms': { id: 'Syarat & Ketentuan', en: 'Terms of Service' },
  'footer.link.reviews': { id: 'Ulasan Pasien', en: 'Patient Reviews' },
  'footer.rights': { id: 'Semua hak dilindungi.', en: 'All rights reserved.' },
  'footer.emergencyLabel': { id: 'IGD', en: 'ER' },
  // Share widget (social share buttons)
  'share.title': { id: 'Bagikan halaman ini', en: 'Share this page' },
  'share.whatsapp': { id: 'Bagikan ke WhatsApp', en: 'Share on WhatsApp' },
  'share.facebook': { id: 'Bagikan ke Facebook', en: 'Share on Facebook' },
  'share.x': { id: 'Bagikan ke X (Twitter)', en: 'Share on X (Twitter)' },
  'share.telegram': { id: 'Bagikan ke Telegram', en: 'Share on Telegram' },
  'share.linkedin': { id: 'Bagikan ke LinkedIn', en: 'Share on LinkedIn' },
  'share.email': { id: 'Bagikan lewat email', en: 'Share via email' },
  'share.copy': { id: 'Salin tautan', en: 'Copy link' },
  'share.copied': { id: 'Tautan disalin!', en: 'Link copied!' },
  'sidebar.cta.title': { id: 'Mau konsultasi?', en: 'Need to talk?' },
  'sidebar.cta.lead': {
    id: 'Tanya jadwal poliklinik atau layanan lain via WhatsApp.',
    en: 'Ask about clinic schedules or services on WhatsApp.',
  },
  'sidebar.cta.whatsapp': { id: 'Chat WhatsApp', en: 'Chat on WhatsApp' },
  'sidebar.cta.call': { id: 'Telepon RSKM', en: 'Call RSKM' },
  'sidebar.cta.contact': { id: 'Hubungi Kami', en: 'Contact Us' },
  // PageHero eyebrows (halaman dalam)
  'pagehero.eyebrow.about': { id: 'Tentang Kami', en: 'About Us' },
  'pagehero.eyebrow.services': { id: 'Layanan', en: 'Services' },
  'pagehero.eyebrow.contact': { id: 'Kontak', en: 'Contact' },
  'pagehero.eyebrow.blog': { id: 'Blog', en: 'Blog' },
  'pagehero.eyebrow.galeri': { id: 'Galeri', en: 'Gallery' },
  'pagehero.eyebrow.wbs': { id: 'WBS', en: 'WBS' },
  'pagehero.eyebrow.klinik': { id: 'Klinik Kami', en: 'Our Clinics' },
  'pagehero.eyebrow.layananBisnis': { id: 'Layanan Bisnis', en: 'Business Services' },
  'pagehero.eyebrow.profil': { id: 'Profil', en: 'Profile' },
  'pagehero.eyebrow.visiMisi': { id: 'Visi & Misi', en: 'Vision & Mission' },
  'pagehero.eyebrow.kmNews': { id: 'Berita', en: 'News' },
  'pagehero.eyebrow.lelangPengadaan': { id: 'Pengadaan', en: 'Procurement' },
  'pagehero.eyebrow.laporanKeuangan': { id: 'Keuangan', en: 'Finance' },
  'pagehero.eyebrow.karir': { id: 'Karir', en: 'Careers' },
  'pagehero.eyebrow.faq': { id: 'Bantuan & FAQ', en: 'Help & FAQ' },
  // Halaman Galeri
  'galeriPage.hero.title': { id: 'Galeri Foto & Kegiatan', en: 'Gallery & Activities' },
  'galeriPage.hero.lead': {
    id: 'Dokumentasi fasilitas, layanan, dan kegiatan RS Krakatau Medika.',
    en: 'Documentation of RS Krakatau Medika facilities, services, and activities.',
  },
  'galeriPage.note.title': { id: 'Galeri sedang disiapkan', en: 'Gallery coming soon' },
  'galeriPage.note.body': {
    id: 'Kami sedang mengumpulkan dan mengkurasi foto fasilitas serta kegiatan rumah sakit. Konten galeri akan tersedia di halaman ini segera.',
    en: 'We are gathering and curating photos of our facilities and hospital activities. Gallery content will be available on this page soon.',
  },
  'galeriPage.video.title': { id: 'Video', en: 'Videos' },
  // Halaman WBS
  'wbsPage.hero.title': {
    id: 'Sistem Pelaporan Pelanggaran (WBS)',
    en: 'Whistleblowing System (WBS)',
  },
  'wbsPage.hero.lead': {
    id: 'Kanal resmi dan rahasia untuk melaporkan dugaan pelanggaran di lingkungan rumah sakit.',
    en: 'An official and confidential channel to report suspected misconduct within the hospital.',
  },
  'wbsPage.body.heading': { id: 'Melapor itu dilindungi', en: 'Reporting is protected' },
  'wbsPage.body.para1': {
    id: 'WBS adalah sarana bagi pegawai, pasien, dan mitra untuk melaporkan dugaan pelanggaran etik, gratifikasi, atau praktik tidak sehat lainnya. Identitas pelapor dijaga kerahasiaannya, dan pelaporan dengan itikad baik mendapat perlindungan.',
    en: 'The WBS is a channel for employees, patients, and partners to report suspected ethical violations, gratuities, or other unhealthy practices. Reporter identity is kept confidential, and reports made in good faith are protected.',
  },
  'wbsPage.body.para2': {
    id: 'Setiap laporan ditindaklanjuti secara independen oleh tim penanganan WBS sesuai ketentuan peraturan perundang-undangan.',
    en: 'Every report is reviewed independently by the WBS team in accordance with applicable laws and regulations.',
  },
  'wbsPage.body.contactHeading': { id: 'Kanal Pengaduan', en: 'Reporting Channel' },
  'wbsPage.body.contactBody': {
    id: 'Sampaikan pengaduan Anda melalui email khusus berikut:',
    en: 'Send your report via the dedicated email below:',
  },
  // Halaman /klinik
  'klinikPage.hero.title': {
    id: 'Klinik kami di berbagai kota',
    en: 'Our clinics across multiple cities',
  },
  'klinikPage.hero.lead': {
    id: 'Alamat, telepon, dan jam layanan klinik RS Krakatau Medika di berbagai kota.',
    en: 'Address, phone, and service hours for RS Krakatau Medika clinics in each city.',
  },
  'klinikPage.address': { id: 'Alamat', en: 'Address' },
  'klinikPage.phone': { id: 'Telepon', en: 'Phone' },
  'klinikPage.hours': { id: 'Jam Layanan', en: 'Service Hours' },
  'klinikPage.corporate': { id: 'Juga melayani korporat', en: 'Also serves corporate clients' },
  // Halaman /layanan-bisnis
  'bisnisPage.hero.title': {
    id: 'Layanan kesehatan untuk perusahaan Anda',
    en: 'Healthcare services for your company',
  },
  'bisnisPage.hero.lead': {
    id: 'Kemitraan pelayanan kesehatan untuk karyawan: medical checkup, kontrak pelayanan, dan klinik kerja sama.',
    en: 'Healthcare partnerships for your employees: checkups, service contracts, and clinic cooperation.',
  },
  'bisnisPage.body.heading': {
    id: 'Kerja sama kesehatan untuk perusahaan & industri',
    en: 'Health partnerships for companies & industries',
  },
  'bisnisPage.body.para1': {
    id: 'Kami melayani kebutuhan kesehatan karyawan Anda, dari medical checkup berkala hingga penanganan darurat melalui klinik terdekat.',
    en: 'We take care of your employees’ health needs, from periodic medical checkups to emergency care through the nearest clinic.',
  },
  'bisnisPage.body.para2': {
    id: 'Tim bisnis kami akan menyusun paket kerja sama sesuai kebutuhan, skala, dan lokasi operasional perusahaan Anda.',
    en: 'Our business team will design a partnership package to fit your needs, scale, and operational locations.',
  },
  'bisnisPage.body.para3': {
    id: 'Hubungi kami untuk mendapatkan penawaran kerja sama layanan kesehatan.',
    en: 'Contact us for a healthcare service partnership offer.',
  },
  'bisnisPage.body.clinicsHeading': {
    id: 'Klinik mitra korporat',
    en: 'Corporate partner clinics',
  },
  // Halaman /profil
  'profilPage.body.heading': { id: 'Sekilas RS Krakatau Medika', en: 'About RS Krakatau Medika' },
  'profilPage.body.para1': {
    id: 'RS Krakatau Medika adalah rumah sakit swasta di Cilegon yang telah melayani masyarakat sejak 2005.',
    en: 'RS Krakatau Medika is a private hospital in Cilegon that has served the community since 2005.',
  },
  'profilPage.body.para2': {
    id: 'Kami menyediakan IGD 24 jam, dokter spesialis, dan fasilitas rawat inap, serta kerja sama dengan BPJS dan asuransi utama.',
    en: 'We provide 24/7 emergency care, specialist doctors, and inpatient facilities, with partnerships covering BPJS and major insurers.',
  },
  // Halaman /about
  'aboutPage.hero.title': {
    id: 'Rumah sakit swasta di Cilegon',
    en: 'A private hospital in Cilegon',
  },
  'aboutPage.hero.lead': {
    id: 'Sejak 2005, kami melayani pasien dengan IGD 24 jam, dokter spesialis, dan rawat inap.',
    en: 'Since 2005, we have served patients with 24/7 emergency care, specialist doctors, and inpatient wards.',
  },
  'profilPage.hero.title': { id: 'Profil Perusahaan', en: 'Company Profile' },
  'profilPage.hero.lead': {
    id: 'Identitas, komitmen, dan perjalanan RS Krakatau Medika sejak berdiri.',
    en: 'Our identity, commitment, and journey since day one.',
  },
  'aboutPage.visionMisi.eyebrow': { id: 'Visi & Misi', en: 'Vision & Mission' },
  'aboutPage.visionMisi.title': { id: 'Arah dan tujuan kami', en: 'Our direction and purpose' },
  'aboutPage.vision': { id: 'Visi', en: 'Vision' },
  'aboutPage.mission': { id: 'Misi', en: 'Mission' },
  'aboutPage.values.eyebrow': { id: 'Nilai Kami', en: 'Our Values' },
  'aboutPage.values.title': { id: 'Nilai yang kami pegang', en: 'The values we uphold' },
  'aboutPage.values.lead': {
    id: 'Empat nilai ini menuntun cara kami merawat pasien.',
    en: 'These four values guide how we treat patients.',
  },
  // Halaman /contact
  'contactPage.info.heading': { id: 'Informasi Kontak', en: 'Contact Information' },
  'contactPage.info.address': { id: 'Alamat', en: 'Address' },
  'contactPage.info.phone': { id: 'Telepon', en: 'Phone' },
  'contactPage.info.email': { id: 'Email', en: 'Email' },
  'contactPage.info.hours': { id: 'Jam Layanan', en: 'Service Hours' },
  'contactPage.emergency.badge': { id: 'IGD 24 Jam', en: '24h ER' },
  'contactPage.emergency.body': {
    id: 'Untuk kondisi gawat darurat, hubungi langsung:',
    en: 'For emergencies, call us directly:',
  },
  'contactPage.form.heading': { id: 'Kirim Pesan', en: 'Send a Message' },
  'contactPage.form.name': { id: 'Nama Lengkap', en: 'Full Name' },
  'contactPage.form.email': { id: 'Email', en: 'Email' },
  'contactPage.form.phone': { id: 'Nomor Telepon', en: 'Phone Number' },
  'contactPage.form.message': { id: 'Pesan', en: 'Message' },
  'contactPage.form.messagePlaceholder': {
    id: 'Ceritakan kebutuhan Anda, misal: pertanyaan layanan atau jadwal poliklinik.',
    en: 'Tell us what you need, e.g. a question about services or clinic schedules.',
  },
  'contactPage.form.submit': { id: 'Kirim Pesan', en: 'Send Message' },
  'contactPage.form.consent': {
    id: 'Saya setuju data yang saya isi diproses untuk menjawab permintaan ini (sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi).',
    en: 'I consent to my data being processed to answer this request (per Indonesia Law No. 27 of 2022 on Personal Data Protection).',
  },
  'contactPage.form.privacyNote': {
    id: 'Data Anda hanya digunakan untuk merespons pesan ini dan tidak dibagikan kepada pihak lain.',
    en: 'Your data is used only to respond to this message and is never shared with third parties.',
  },
  'contactPage.form.sending': { id: 'Mengirim…', en: 'Sending…' },
  'contactPage.form.success': {
    id: 'Pesan Anda terkirim. Tim kami akan segera menghubungi Anda.',
    en: 'Your message has been sent. Our team will contact you shortly.',
  },
  'contactPage.form.error': {
    id: 'Pesan gagal terkirim. Silakan coba lagi, atau hubungi kami langsung lewat telepon.',
    en: 'Failed to send your message. Please try again, or call us directly.',
  },
  'contactPage.form.invalid': {
    id: 'Mohon lengkapi isian yang wajib dengan benar.',
    en: 'Please fill in the required fields correctly.',
  },
  'contactPage.form.emailInvalid': {
    id: 'Format email tidak valid. Contoh: nama@domain.com (pastikan ada titik di domain).',
    en: 'Invalid email format. Example: name@domain.com (a dot in the domain is required).',
  },
  'contactPage.form.phoneInvalid': {
    id: 'Format nomor HP tidak valid. Gunakan format Indonesia, mis. 081234567890 atau +6281234567890.',
    en: 'Invalid phone number. Use an Indonesian format, e.g. 081234567890 or +6281234567890.',
  },
  'contactPage.form.consentError': {
    id: 'Mohon berikan izin pemrosesan data Anda terlebih dahulu.',
    en: 'Please give your consent to data processing first.',
  },
  'contactPage.form.confirmTitle': { id: 'Konfirmasi pengiriman', en: 'Confirm submission' },
  'contactPage.form.confirmSend': { id: 'Ya, Kirim', en: 'Confirm & Send' },
  'contactPage.form.confirmCancel': { id: 'Batal', en: 'Cancel' },
  // Halaman /blog
  'blogPage.hero.title': {
    id: 'Wawasan kesehatan dari dokter kami',
    en: 'Health insights from our doctors',
  },
  'blogPage.hero.lead': {
    id: 'Artikel edukasi yang ditulis dan direview oleh tim medis kami.',
    en: 'Educational articles written and reviewed by our medical team.',
  },
  // Halaman /km-news
  'kmNewsPage.note.title': { id: 'Berita & Pengumuman', en: 'News & Announcements' },
  'kmNewsPage.note.body': {
    id: 'Kabar dan pengumuman terbaru RS Krakatau Medika akan tayang di halaman ini.',
    en: 'The latest news and announcements from RS Krakatau Medika will be posted on this page.',
  },
  // Halaman /lelang-pengadaan
  'lelangPengadaanPage.note.title': { id: 'Pengumuman Lelang', en: 'Tender Notices' },
  'lelangPengadaanPage.note.body': {
    id: 'Informasi lelang pengadaan barang dan jasa akan kami tampilkan di halaman ini.',
    en: 'Tender and procurement announcements will appear on this page.',
  },
  // Halaman /laporan-keuangan
  'laporanKeuanganPage.note.title': { id: 'Laporan Keuangan', en: 'Financial Reports' },
  'laporanKeuanganPage.note.body': {
    id: 'Dokumen laporan keuangan dan publik akan tersedia di halaman ini.',
    en: 'Financial and public reporting documents will be posted on this page.',
  },
  // Halaman /karir
  'karirPage.note.title': { id: 'Lowongan Pekerjaan', en: 'Job Openings' },
  'karirPage.note.body': {
    id: 'Lowongan kerja di RS Krakatau Medika akan kami unggah di halaman ini.',
    en: 'Job openings at RS Krakatau Medika will be posted on this page.',
  },
  // Blog komponen
  'post.updated': { id: 'Diperbarui:', en: 'Updated:' },
  'post.back': { id: '← Semua Artikel', en: '← All Articles' },
  'post.relatedTitle': { id: 'Artikel Terkait', en: 'Related Articles' },
  'toc.title': { id: 'Daftar Isi', en: 'Table of Contents' },
  'post.writtenBy': { id: 'Ditulis oleh', en: 'Written by' },
  'post.publishedLabel': { id: 'Tanggal terbit', en: 'Published on' },
  'post.availableIn': {
    id: 'Artikel ini juga tersedia dalam:',
    en: 'This article is also available in:',
  },
  'post.fallbackNotice': {
    id: 'Artikel ini belum tersedia dalam Bahasa Inggris.',
    en: 'This article is not yet available in English.',
  },
  'post.readIn': { id: 'Baca dalam', en: 'Read in' },
  // Skeleton demo
  'demo.hero.eyebrow': { id: 'Demo UI', en: 'UI Demo' },
  'demo.hero.title': { id: 'Pola loading skeleton', en: 'Skeleton loading pattern' },
  'demo.hero.lead': {
    id: 'Placeholder shimmer tampil saat konten "dimuat", lalu ditukar dengan konten asli tanpa layout shift.',
    en: 'A shimmer placeholder shows while content is "loading", then swaps to the real content without layout shift.',
  },
  'demo.trigger': { id: 'Simulasikan Loading', en: 'Simulate Loading' },
  'demo.loading': { id: 'Memuat konten…', en: 'Loading content…' },
  'demo.done': { id: 'Konten dimuat ✓', en: 'Content loaded ✓' },
  // Empty state — reusable komponen EmptyState.astro (SOT)
  'emptyState.title': { id: 'Tidak ada data', en: 'No data available' },
  'emptyState.description': {
    id: 'Belum ada konten yang tersedia di sini.',
    en: 'There is no content available here yet.',
  },
  'emptyState.action': { id: 'Muat ulang', en: 'Reload' },
  'gallery.empty.title': { id: 'Tidak ada gambar', en: 'No images' },
  'gallery.empty.description': {
    id: 'Belum ada gambar untuk ditampilkan.',
    en: 'There are no images to display yet.',
  },
  'gallery.empty.action': { id: 'Lihat semua', en: 'View all images' },
  'gallery.filterEmpty.title': { id: 'Tidak ada gambar cocok', en: 'No matching images' },
  'gallery.filterEmpty.description': {
    id: 'Coba pilih kategori lain.',
    en: 'Try selecting a different category.',
  },
  'blog.empty.title': { id: 'Tidak ada artikel', en: 'No articles' },
  'blog.empty.description': {
    id: 'Belum ada artikel yang dipublikasikan.',
    en: 'No articles have been published yet.',
  },
  'blog.empty.action': { id: 'Lihat semua artikel', en: 'View all articles' },
  'search.empty.title': { id: 'Tidak ada hasil', en: 'No results found' },
  'search.empty.description': {
    id: 'Tidak ada hasil yang cocok dengan pencarian Anda.',
    en: 'No results match your search.',
  },
  'search.empty.action': { id: 'Hapus filter', en: 'Clear filters' },
  'services.empty.title': { id: 'Layanan tidak ditemukan', en: 'Services not found' },
  'services.empty.description': {
    id: 'Belum ada layanan yang tersedia.',
    en: 'No services are available yet.',
  },
  'services.empty.action': { id: 'Lihat semua layanan', en: 'View all services' },
  'testimonials.empty.title': { id: 'Belum ada testimonial', en: 'No testimonials yet' },
  'testimonials.empty.description': {
    id: 'Belum ada testimonial dari pasien yang kami miliki.',
    en: 'We don’t have any patient testimonials yet.',
  },
  'testimonials.empty.action': { id: 'Lihat semua testimonial', en: 'View all testimonials' },
  'clinics.empty.title': { id: 'Klinik tidak ditemukan', en: 'Clinics not found' },
  'clinics.empty.description': {
    id: 'Belum ada klinik yang terdaftar di lokasi ini.',
    en: 'No clinics are registered at this location yet.',
  },
  'clinics.empty.action': { id: 'Lihat semua klinik', en: 'View all clinics' },
  'faq.empty.title': { id: 'Tidak ada pertanyaan', en: 'No questions' },
  'faq.empty.description': {
    id: 'Belum ada pertanyaan yang diajukan.',
    en: 'No questions have been added yet.',
  },
  'faq.empty.action': { id: 'Ajukan pertanyaan', en: 'Ask a question' },
  'faq.search.placeholder': {
    id: 'Cari pertanyaan atau kata kunci (mis. BPJS, IGD, jadwal)...',
    en: 'Search questions or keywords (e.g. BPJS, ER, schedule)...',
  },
  'faq.search.clear': { id: 'Reset pencarian', en: 'Reset search' },
  'faq.support.title': { id: 'Masih Punya Pertanyaan?', en: 'Still Have Questions?' },
  'faq.support.body': {
    id: 'Tim layanan pelanggan dan staf medis RS Krakatau Medika siap membantu menjawab kebutuhan Anda 24/7.',
    en: 'RS Krakatau Medika customer support team and medical staff are ready to assist you 24/7.',
  },
  'faq.support.contactBtn': { id: 'Formulir Kontak', en: 'Contact Form' },
  'faq.support.waBtn': { id: 'WhatsApp RSKM', en: 'WhatsApp RSKM' },
  'karir.empty.title': { id: 'Belum ada lowongan', en: 'No job openings' },
  'karir.empty.description': {
    id: 'Belum ada lowongan kerja yang saat ini dibuka.',
    en: 'We don’t have any job openings at the moment.',
  },
  'karir.empty.action': { id: 'Lihat semua lowongan', en: 'View all openings' },
  'kmNews.empty.title': { id: 'Belum ada berita', en: 'No news' },
  'kmNews.empty.description': {
    id: 'Belum ada berita dan pengumuman yang dipublikasikan.',
    en: 'No news or announcements have been published yet.',
  },
  'kmNews.empty.action': { id: 'Lihat semua berita', en: 'View all news' },
  'lelangPengadaan.empty.title': { id: 'Belum ada lelang', en: 'No tenders' },
  'lelangPengadaan.empty.description': {
    id: 'Belum ada pengumuman lelang yang tersedia.',
    en: 'No tender announcements are available yet.',
  },
  'lelangPengadaan.empty.action': { id: 'Lihat semua lelang', en: 'View all tenders' },
  'laporanKeuangan.empty.title': { id: 'Belum ada laporan', en: 'No reports' },
  'laporanKeuangan.empty.description': {
    id: 'Belum ada laporan keuangan yang tersedia.',
    en: 'No financial reports are available yet.',
  },
  'laporanKeuangan.empty.action': { id: 'Lihat semua laporan', en: 'View all reports' },
  // PageHero eyebrows — halaman baru (submenu "Tentang Kami" & "Mitra & Transparansi")
  'pagehero.eyebrow.sejarah': { id: 'Sejarah', en: 'History' },
  'pagehero.eyebrow.strukturOrganisasi': { id: 'Organisasi', en: 'Organization' },
  'pagehero.eyebrow.manajemen': { id: 'Manajemen', en: 'Management' },
  'pagehero.eyebrow.tataKelolaPerusahaan': { id: 'Tata Kelola', en: 'Governance' },
  'pagehero.eyebrow.penghargaan': { id: 'Penghargaan', en: 'Awards' },
  'pagehero.eyebrow.akreditasi': { id: 'Akreditasi', en: 'Accreditation' },
  'pagehero.eyebrow.kemitraan': { id: 'Kemitraan', en: 'Partnership' },
  // Halaman /sejarah
  'sejarahPage.hero.title': { id: 'Sejarah Perusahaan', en: 'Company History' },
  'sejarahPage.hero.lead': {
    id: 'Perjalanan RS Krakatau Medika: dari yang kecil menjadi mitra kesehatan keluarga Cilegon.',
    en: 'The journey of RS Krakatau Medika: from a modest start to Cilegon’s family healthcare partner.',
  },
  'sejarahPage.body.heading': {
    id: 'Dari awal berdiri hingga kini',
    en: 'From our founding to today',
  },
  'sejarahPage.body.para1': {
    id: 'RS Krakatau Medika berdiri pada tahun 2005 sebagai rumah sakit swasta di Cilegon, Banten. Berawal dari kebutuhan pelayanan kesehatan yang dekat dengan kawasan industri, rumah sakit hadir untuk melayani karyawan industri serta masyarakat luas.',
    en: 'RS Krakatau Medika was established in 2005 as a private hospital in Cilegon, Banten. Born from the need for healthcare close to the industrial area, the hospital was built to serve industrial workers as well as the broader community.',
  },
  'sejarahPage.body.para2': {
    id: 'Selama bertahun-tahun, kami terus menambah fasilitas dan layanan: poliklinik spesialis, rawat inap, bedah, laboratorium, hingga IGD yang beroperasi 24 jam.',
    en: 'Over the years, we have kept expanding our facilities and services: specialist clinics, inpatient care, surgery, laboratory, and a 24/7 emergency unit.',
  },
  'sejarahPage.body.para3': {
    id: 'Kami berkomitmen tumbuh bersama masyarakat, memperluas jangkauan layanan, dan menjaga mutu melalui akreditasi serta pengembangan sumber daya manusia secara berkelanjutan.',
    en: 'We are committed to growing with the community, widening our reach, and maintaining quality through accreditation and ongoing human resource development.',
  },
  // Halaman /struktur-organisasi
  'strukturOrganisasiPage.hero.title': {
    id: 'Struktur Organisasi',
    en: 'Organizational Structure',
  },
  'strukturOrganisasiPage.hero.lead': {
    id: 'Susunan organisasi yang jelas memastikan setiap unit menjalankan peran dan tanggung jawabnya.',
    en: 'A clear organizational structure ensures every unit carries out its role and responsibility.',
  },
  'strukturOrganisasiPage.body.heading': {
    id: 'Tata kelola unit kerja',
    en: 'Work unit governance',
  },
  'strukturOrganisasiPage.body.para1': {
    id: 'Struktur organisasi RS Krakatau Medika disusun agar keputusan dapat diambil cepat dan setiap unit memiliki fungsi yang jelas, mulai dari direksi, komite medis, hingga unit pelayanan.',
    en: 'The organizational structure of RS Krakatau Medika is designed for fast decision-making, giving each unit a clear function from the board of directors and medical committees to service units.',
  },
  'strukturOrganisasiPage.body.para2': {
    id: 'Bagan struktur organisasi yang resmi akan kami tampilkan di halaman ini.',
    en: 'The official organizational chart will be displayed on this page.',
  },
  // Halaman /manajemen
  'manajemenPage.hero.title': { id: 'Manajemen', en: 'Management' },
  'manajemenPage.hero.lead': {
    id: 'Jajaran manajemen dan direksi yang memimpin pelayanan serta operasional rumah sakit.',
    en: 'Our management and board of directors leading healthcare services and hospital operations.',
  },
  'manajemenPage.body.heading': { id: 'Kepemimpinan kami', en: 'Our leadership' },
  'manajemenPage.body.para1': {
    id: 'Manajemen RS Krakatau Medika dipimpin oleh direksi yang berfokus pada mutu pelayanan, keselamatan pasien, dan pengembangan berkelanjutan.',
    en: 'The management of RS Krakatau Medika is led by a board focused on service quality, patient safety, and continuous development.',
  },
  'manajemenPage.body.para2': {
    id: 'Daftar nama dan peran jajaran manajemen akan kami muat di halaman ini.',
    en: 'The names and roles of our management team will be published on this page.',
  },
  // Halaman /tata-kelola-perusahaan
  'tataKelolaPage.hero.title': { id: 'Tata Kelola Perusahaan', en: 'Corporate Governance' },
  'tataKelolaPage.hero.lead': {
    id: 'Kami menjalankan praktik tata kelola yang baik (Good Corporate Governance) di seluruh lini.',
    en: 'We practice good corporate governance across every line of our operations.',
  },
  'tataKelolaPage.body.heading': { id: 'Komitmen pada GCG', en: 'GCG commitment' },
  'tataKelolaPage.body.para1': {
    id: 'RS Krakatau Medika menerapkan prinsip transparansi, akuntabilitas, tanggung jawab, independensi, dan kewajaran dalam seluruh pengambilan keputusan.',
    en: 'RS Krakatau Medika applies the principles of transparency, accountability, responsibility, independence, and fairness in all decision-making.',
  },
  'tataKelolaPage.body.para2': {
    id: 'Kebijakan tata kelola, etika bisnis, dan pengendalian internal menjadi dasar hubungan kami dengan pasien, mitra, dan pemangku kepentingan.',
    en: 'Governance policies, business ethics, and internal control underpin our relationship with patients, partners, and stakeholders.',
  },
  // Halaman /penghargaan
  'penghargaanPage.hero.title': { id: 'Penghargaan & Sertifikasi', en: 'Awards & Certifications' },
  'penghargaanPage.hero.lead': {
    id: 'Pengakuan atas komitmen mutu dan pelayanan yang kami raih dari berbagai lembaga.',
    en: 'Recognition of our commitment to quality and service, achieved from various institutions.',
  },
  'penghargaanPage.body.heading': { id: 'Pengakuan atas mutu', en: 'Recognition of quality' },
  'penghargaanPage.body.para1': {
    id: 'Daftar penghargaan dan sertifikasi yang diraih RS Krakatau Medika akan kami tampilkan di halaman ini.',
    en: 'The list of awards and certifications achieved by RS Krakatau Medika will be displayed on this page.',
  },
  // Halaman /akreditasi
  'akreditasiPage.hero.title': { id: 'Akreditasi & Mutu', en: 'Accreditation & Quality' },
  'akreditasiPage.hero.lead': {
    id: 'Standar mutu nasional menjadi acuan utama pelayanan di RS Krakatau Medika.',
    en: 'National quality standards are the main reference for services at RS Krakatau Medika.',
  },
  'akreditasiPage.body.heading': { id: 'Standar mutu pelayanan', en: 'Service quality standards' },
  'akreditasiPage.status.label': {
    id: 'Status akreditasi saat ini',
    en: 'Current accreditation status',
  },
  'akreditasiPage.status.value': { id: 'Terakreditasi', en: 'Accredited' },
  'akreditasiPage.body.para1': {
    id: 'RS Krakatau Medika berkomitmen memenuhi standar akreditasi rumah sakit nasional melalui audit internal berkala, pelaporan mutu, dan keselamatan pasien.',
    en: 'RS Krakatau Medika is committed to meeting national hospital accreditation standards through regular internal audits, quality reporting, and patient safety.',
  },
  'akreditasiPage.body.para2': {
    id: 'Status dan sertifikat akreditasi terkini akan kami publikasikan di halaman ini.',
    en: 'Our current accreditation status and certificates will be published on this page.',
  },
  // Halaman /kemitraan
  'kemitraanPage.hero.title': { id: 'Kemitraan & Pengadaan', en: 'Partnership & Procurement' },
  'kemitraanPage.hero.lead': {
    id: 'Wujud kolaborasi kami dengan mitra kerja, CSR, dan proses pengadaan barang/jasa yang transparan.',
    en: 'Our collaboration with partners, CSR programs, and a transparent goods/services procurement process.',
  },
  'kemitraanPage.section.kerjasama.title': { id: 'Kerja Sama', en: 'Partnership' },
  'kemitraanPage.section.kerjasama.body': {
    id: 'Kami terbuka untuk menjalin kerja sama pelayanan kesehatan dengan perusahaan, fasilitas layanan kesehatan lain, dan pihak terkait demi perluasan akses layanan.',
    en: 'We welcome healthcare partnerships with companies, other healthcare facilities, and related parties to broaden access to care.',
  },
  'kemitraanPage.section.csr.title': {
    id: 'CSR & Tanggung Jawab Sosial',
    en: 'CSR & Social Responsibility',
  },
  'kemitraanPage.section.csr.body': {
    id: 'Program tanggung jawab sosial RS Krakatau Medika diarahkan pada kesehatan masyarakat, pendidikan, dan pemberdayaan komunitas di sekitar Cilegon.',
    en: 'RS Krakatau Medika’s social responsibility programs focus on community health, education, and empowerment around Cilegon.',
  },
  'kemitraanPage.section.lelang.label': { id: 'Lelang & Pengadaan', en: 'Tender & Procurement' },
  'kemitraanPage.section.lelang.title': {
    id: 'Lelang Pengadaan Barang/Jasa',
    en: 'Goods/Services Tender',
  },
  'kemitraanPage.section.lelang.body': {
    id: 'Informasi pengadaan dan lelang barang/jasa di lingkungan RS Krakatau Medika disampaikan secara terbuka agar proses berjalan transparan dan akuntabel.',
    en: 'Procurement and tender announcements within RS Krakatau Medika are shared openly to ensure a transparent and accountable process.',
  },
} as const;

/** Semua key kamus — dipakai `t()` dan type-checking. */
export type UiKeys = keyof typeof messages;

/**
 * Ambil satu locale dari kamus gabungan → bentuk lama
 * `Record<UiKeys, string>` supaya konsumen (tFactory) tidak berubah.
 */
function pick(lang: Lang): Record<UiKeys, string> {
  return Object.fromEntries(
    Object.entries(messages).map(([key, value]) => [key, value[lang]])
  ) as Record<UiKeys, string>;
}

/**
 * Nama brand ditulis sebagai token `{brand}` di banyak teks kamus.
 * Token diganti `SITE.name` saat export — rename nama perusahaan cukup di
 * satu tempat (src/data/site.ts), tanpa menyentuh Kamus ini.
 */
function applyBrand(dict: Readonly<Record<UiKeys, string>>): Record<UiKeys, string> {
  return Object.fromEntries(
    Object.entries(dict).map(([key, value]) => [key, value.replaceAll('{brand}', SITE.name)])
  ) as Record<UiKeys, string>;
}

export const ui: Record<Lang, Record<UiKeys, string>> = {
  id: applyBrand(pick('id')),
  en: applyBrand(pick('en')),
};

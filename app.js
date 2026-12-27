/* =========================================================================
   Tunahan Özgenç — Portfolio Engine
   - Central LINKS config (single 1-line swap when custom domains go live)
   - Interactive Three.js WebGL stage (3 live-morphing sculptural modes)
   - Full TR / EN localization + Bi'Seans interactive preview
   - Curated projects + accessible modal + developer console
   ========================================================================= */

const LINKS = {
  biseansWeb: 'https://biseans-web.pages.dev/',
  biseansBusiness: 'https://biseans-web.pages.dev/isletmeler-icin',
  seninmarkan: 'https://seninmarkan.vercel.app',
  seninmarkanRepo: 'https://github.com/Tunahanozgenc/seninmarkan',
  snowpeak: 'https://snowpeak.ozgenctunahan.workers.dev/tr/',
  snowpeakRepo: 'https://github.com/Tunahanozgenc/snowpeak',
  github: 'https://github.com/Tunahanozgenc',
  linkedin: 'https://www.linkedin.com/in/tunahan-ozgenc/',
  mobileAppRepo: 'https://github.com/Tunahanozgenc/mobile_app',
  qrScannerRepo: 'https://github.com/Tunahanozgenc/qr_scanner_app',
  yemekRepo: 'https://github.com/Tunahanozgenc/YemekSiparisApp',
};

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* -------------------------------------------------------------------------
   1. I18N DICTIONARY (TR / EN)
------------------------------------------------------------------------- */
const I18N = {
  tr: {
    page_title: 'Tunahan Özgenç — Mobil & Web Ürün Mühendisi',
    nav_projects: 'Çalışmalar',
    nav_capabilities: 'Yetenekler',
    nav_journey: 'Deneyim',
    nav_contact: 'İletişim',
    hero_status: 'Erzurum, TR · Mobil & Ürün Mühendisi',
    hero_title_1: 'Fikirden ürüne',
    hero_title_2: 'mobil ve web sistemler.',
    hero_lead:
      "Bilgisayar Mühendisliği öğrencisi ve ürün geliştiriciyim. Flutter, Kotlin, Supabase ve Astro ile gerçek kullanıcıların kullandığı hızlı, güvenli ve sürdürülebilir ürünler inşa ediyorum. Şu sıralar odağımda Bi'Seans var.",
    hero_cta_primary: "Bi'Seans'ı Keşfet",
    hero_cta_secondary: 'Çalışmaları Gör',
    hero_meta_biz: "Bi'Seans İşletmeler",
    scene_sculpture: 'Form',
    scene_arch: 'Mimari',
    scene_neural: 'Ağ',
    scene_hint: 'Sürükle ve döndür · Three.js WebGL',
    scroll_label: 'Keşfet',
    bs_kicker: 'Amiral Ürün',
    bs_title: "Bi'Seans",
    bs_status_live: 'Web Yayında',
    bs_status_private: 'Mobil & Web Private · Lansman Öncesi',
    bs_heading: 'Kuaför, güzellik ve klinik randevularını tek platformda buluşturan uçtan uca ekosistem.',
    bs_desc:
      'Müşteriler için hızlı keşif ve seans planlama; işletmeler için rol tabanlı yönetim paneli, QR check-in, kampanya motoru ve PostgreSQL RLS ile korunan çok kiracılı SaaS altyapısı.',
    bs_pt_1: 'Flutter mobil uygulama (Müşteri + İşletme + Admin) ve Riverpod Clean Architecture',
    bs_pt_2: 'Supabase PostgreSQL, Row-Level Security (RLS) ve sunucu taraflı RPC yetkilendirme',
    bs_pt_3: 'Cloudflare Pages üzerinde ultra hızlı web vitrini ve işletme onboarding akışı',
    bs_cta_web: "Bi'Seans Web",
    bs_cta_biz: 'İşletmeler İçin',
    bs_tab_consumer: 'Müşteri Deneyimi',
    bs_tab_business: 'İşletme Paneli',
    bs_mock_city: 'Keşfet',
    bs_mock_c_title: 'Yakınındaki en iyi stüdyoyu bul, anında seans al.',
    bs_mock_search: 'Berber, güzellik stüdyosu, klinik...',
    bs_mock_find: 'Bul',
    bs_mock_s1: 'Saç Kesim & Bakım · Bugün 14:30',
    bs_mock_s2: 'Cilt Bakımı · Bugün 16:00',
    bs_preview_cta_c: 'Canlı müşteri vitrinini aç',
    bs_mock_b_label: 'Bugünkü Akış',
    bs_mock_b_title: 'İşletme Yönetim Paneli',
    bs_mock_m1: 'Randevu',
    bs_mock_m2_val: '%92',
    bs_mock_m2: 'Doluluk',
    bs_mock_m3: 'Check-in',
    bs_mock_slot1: 'Kerem Y. · Saç + Sakal',
    bs_mock_slot2: 'Elif K. · Cilt Protokolü',
    bs_mock_verified: 'Onaylı',
    bs_mock_pending: 'Bekliyor',
    bs_preview_cta_b: 'İşletmeler için sayfasını aç',
    proj_kicker: 'Seçili Çalışmalar',
    proj_title: 'Öne Çıkan Projeler',
    filter_all: 'Tümü',
    filter_mobile: 'Mobil',
    filter_ai: 'Yapay Zekâ',
    cap_kicker: 'Mühendislik Yaklaşımı',
    cap_title: 'Yetenekler & Altyapı',
    cap_1_title: 'Mobil Mühendisliği',
    cap_1_desc: 'Offline-dayanıklı, düşük gecikmeli ve büyüdükçe dağılmayan çapraz platform ve native Android mimarileri.',
    cap_2_title: 'Web & Backend Sistemler',
    cap_2_desc: 'Yetkiyi istemcide değil veritabanında kilitleyen RLS politikaları, RPC fonksiyonları ve edge üzerinde çalışan hızlı web ürünleri.',
    cap_3_title: 'Uygulamalı Yapay Zekâ',
    cap_3_desc: 'Medikal görüntü sınıflandırma, mimari kıyaslama ve üretim odaklı bilgisayarlı görü veri hatları.',
    cap_3_li2: 'timm & Ensemble Modeller',
    cap_3_li4: 'CNN / ViT Ablasyon Analizi',
    console_hint: 'komut yaz veya seç',
    console_welcome: 'Hoş geldin. Bilgi almak için <code>help</code> yaz veya aşağıdaki kısayollara tıkla.',
    journey_kicker: 'Deneyim & Eğitim',
    journey_title: 'Yolculuğum',
    j0_date: 'Güncel',
    j0_tag: 'Kurucu',
    j0_role: 'Kurucu & Baş Geliştirici',
    j0_desc: 'Güzellik ve bakım sektörüne yönelik randevu ve işletme yönetim platformunun mobil, web ve Supabase RLS mimarisini uçtan uca geliştiriyorum.',
    j1_date: 'Güncel',
    j1_tag: 'Girişim',
    j1_role: 'Kurucu Ortak & Mobil / Web Geliştirici',
    j1_desc: 'Yerel işletmeler ve girişimler için Astro, Tailwind CSS, Flutter ve Supabase tabanlı yüksek hızlı web vitrinleri ve mobil ürünler üretiyorum.',
    j2_date: 'Yarı Zamanlı',
    j2_tag: 'Üniversite',
    j2_role: 'Web Geliştirici & İçerik Yönetimi',
    j2_desc: 'Üniversite bünyesindeki web arayüzlerinin güncellenmesi, içerik akışlarının düzenlenmesi ve teknik iyileştirmelerde görev aldım.',
    j3_date: 'Staj',
    j3_tag: 'Kurumsal',
    j3_role: 'Yazılım Mühendisliği Stajyeri',
    j3_desc: 'Flutter, FastAPI ve MSSQL kullanarak kurumsal bir mobil uygulamanın geliştirme ve API entegrasyon süreçlerinde yer aldım.',
    j4_role: 'Turizm Teknolojileri — SmartStay',
    j4_desc: 'Çok dilli akıllı turizm mobil uygulamamız SmartStay ile Türkiye finallerinde projemizi temsil ettik.',
    j5_date: 'Lisans',
    j5_tag: 'Eğitim',
    j5_role: 'Bilgisayar Mühendisliği',
    j5_desc: 'Algoritmalar, yazılım mimarisi, veritabanı sistemleri ve derin öğrenme / görüntü işleme odağında eğitim ve araştırma.',
    contact_kicker: 'İletişim',
    contact_title: 'Yeni bir ürün veya iş birliği için konuşalım.',
    contact_desc: "Bi'Seans hakkında bilgi almak, işletmenizi eklemek ya da bir mobil/web projesi üzerine görüşmek için doğrudan ulaşabilirsiniz.",
    ch_biz_name: "Bi'Seans İşletmeler",
    copy_github: 'GitHub Linkini Kopyala',
    copied_toast: 'GitHub linki kopyalandı',
    footer_note: 'Temiz mimari & gerçek ürünler',
    back_to_top: 'Yukarı Dön',
    modal_arch_title: 'Mimari & Öne Çıkanlar',
    modal_tech_title: 'Teknolojiler',
    modal_close: 'Kapat',
    modal_private_note: 'Kaynak kod private · Demo için iletişime geç',
    aria_scroll: 'Aşağı kaydır',
    aria_console: 'Terminal komutu',
    aria_menu: 'Menü',
    aria_close: 'Kapat',
    card_details: 'Detayları incele',
    visit_live: 'Canlı site',
    view_github: "GitHub'da aç",
  },
  en: {
    page_title: 'Tunahan Özgenç — Mobile & Web Product Engineer',
    nav_projects: 'Work',
    nav_capabilities: 'Capabilities',
    nav_journey: 'Journey',
    nav_contact: 'Contact',
    hero_status: 'Erzurum, TR · Mobile & Product Engineer',
    hero_title_1: 'From idea to',
    hero_title_2: 'shipped web & mobile.',
    hero_lead:
      "I'm a Computer Engineering student and product builder crafting fast, resilient mobile and web software with Flutter, Kotlin, Supabase, and Astro. Currently focused on building Bi'Seans.",
    hero_cta_primary: "Explore Bi'Seans",
    hero_cta_secondary: 'Selected Work',
    hero_meta_biz: "Bi'Seans for Business",
    scene_sculpture: 'Form',
    scene_arch: 'Layers',
    scene_neural: 'Neural',
    scene_hint: 'Drag to orbit · Three.js WebGL',
    scroll_label: 'Scroll',
    bs_kicker: 'Flagship Product',
    bs_title: "Bi'Seans",
    bs_status_live: 'Web Live',
    bs_status_private: 'Mobile & Web Private · Pre-Launch',
    bs_heading: 'End-to-end discovery, booking, and business suite for salons, barbers, and aesthetic clinics.',
    bs_desc:
      'Instant discovery and booking for consumers; role-based operations console, QR check-in, campaign engine, and multi-tenant SaaS backed by PostgreSQL RLS for businesses.',
    bs_pt_1: 'Flutter apps (Consumer, Business & Admin) built on Riverpod Clean Architecture',
    bs_pt_2: 'Supabase PostgreSQL with Row-Level Security (RLS) and server-side RPC authority',
    bs_pt_3: 'Ultra-fast consumer storefront and business onboarding deployed on Cloudflare Pages',
    bs_cta_web: "Bi'Seans Web",
    bs_cta_biz: 'For Businesses',
    bs_tab_consumer: 'Consumer Web',
    bs_tab_business: 'Business Suite',
    bs_mock_city: 'Discover',
    bs_mock_c_title: 'Find the best studio nearby and book in seconds.',
    bs_mock_search: 'Barber, beauty studio, clinic...',
    bs_mock_find: 'Find',
    bs_mock_s1: 'Haircut & Care · Today 14:30',
    bs_mock_s2: 'Skincare · Today 16:00',
    bs_preview_cta_c: 'Open live consumer site',
    bs_mock_b_label: 'Today’s Flow',
    bs_mock_b_title: 'Business Operations Panel',
    bs_mock_m1: 'Bookings',
    bs_mock_m2_val: '92%',
    bs_mock_m2: 'Occupancy',
    bs_mock_m3: 'Check-in',
    bs_mock_slot1: 'Kerem Y. · Cut & Beard',
    bs_mock_slot2: 'Elif K. · Skin Protocol',
    bs_mock_verified: 'Confirmed',
    bs_mock_pending: 'Pending',
    bs_preview_cta_b: 'Open business page',
    proj_kicker: 'Selected Work',
    proj_title: 'Featured Projects',
    filter_all: 'All',
    filter_mobile: 'Mobile',
    filter_ai: 'AI',
    cap_kicker: 'Engineering Approach',
    cap_title: 'Capabilities & Stack',
    cap_1_title: 'Mobile Engineering',
    cap_1_desc: 'Offline-resilient, low-latency cross-platform and native Android architectures designed to stay clean as teams grow.',
    cap_2_title: 'Web & Backend Systems',
    cap_2_desc: 'Database-enforced security via RLS policies, server-side RPCs, and edge-deployed storefronts that load instantaneously.',
    cap_3_title: 'Applied AI & Vision',
    cap_3_desc: 'Medical image classification ensembles, architecture benchmarks, and reproducible computer vision pipelines.',
    cap_3_li2: 'timm & Ensemble Models',
    cap_3_li4: 'CNN / ViT Ablation Analysis',
    console_hint: 'type or click a command',
    console_welcome: 'Welcome. Type <code>help</code> or pick a shortcut below.',
    journey_kicker: 'Experience & Education',
    journey_title: 'Journey',
    j0_date: 'Present',
    j0_tag: 'Founder',
    j0_role: 'Founder & Lead Engineer',
    j0_desc: 'Building the mobile apps, web platform, and Supabase RLS architecture for a booking & business SaaS platform serving beauty studios.',
    j1_date: 'Present',
    j1_tag: 'Studio',
    j1_role: 'Co-Founder & Mobile / Web Developer',
    j1_desc: 'Delivering high-speed storefronts and end-to-end mobile applications for local businesses and startups with Astro, Flutter, and Supabase.',
    j2_date: 'Part-Time',
    j2_tag: 'University',
    j2_role: 'Web Developer & Content Management',
    j2_desc: 'Maintained university web interfaces, structured digital content workflows, and shipped front-end improvements.',
    j3_date: 'Internship',
    j3_tag: 'Enterprise',
    j3_role: 'Software Engineering Intern',
    j3_desc: 'Contributed to development and API integration for a corporate mobile application built with Flutter, FastAPI, and MSSQL.',
    j4_role: 'Tourism Technologies — SmartStay',
    j4_desc: 'Represented our multilingual smart tourism mobile application SmartStay at the Teknofest 2024 national finals.',
    j5_date: 'B.Sc.',
    j5_tag: 'Education',
    j5_role: 'Computer Engineering',
    j5_desc: 'Coursework and research focused on algorithms, software architecture, database systems, and deep learning / computer vision.',
    contact_kicker: 'Contact',
    contact_title: 'Let’s build something worth shipping.',
    contact_desc: "Reach out directly to explore Bi'Seans, onboard your studio, or discuss a mobile or web engineering collaboration.",
    ch_biz_name: "Bi'Seans Business",
    copy_github: 'Copy GitHub Link',
    copied_toast: 'GitHub link copied',
    footer_note: 'Clean architecture & real products',
    back_to_top: 'Back to Top',
    modal_arch_title: 'Architecture & Highlights',
    modal_tech_title: 'Technologies',
    modal_close: 'Close',
    modal_private_note: 'Private repository · Reach out for a demo',
    aria_scroll: 'Scroll down',
    aria_console: 'Terminal command',
    aria_menu: 'Menu',
    aria_close: 'Close',
    card_details: 'View case study',
    visit_live: 'Visit live site',
    view_github: 'View on GitHub',
  },
};

/* -------------------------------------------------------------------------
   2. PROJECTS DATA (Bespoke SVG/CSS artwork + Case Study content)
------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: 'legen',
    categories: ['mobile', 'ai'],
    catLabel: { tr: 'Mobil · AI-CRM', en: 'Mobile · AI-CRM' },
    status: { tr: 'Aktif · Private', en: 'Active · Private', tone: 'emerald' },
    title: { tr: 'Legen — Real Estate AI-CRM', en: 'Legen — Real Estate AI-CRM' },
    shortDesc: {
      tr: 'Mapbox çevre analizi, WhatsApp Cloud API otomasyonları ve 5 dil desteği sunan çapraz platform emlak AI-CRM.',
      en: 'Cross-platform real estate AI-CRM with Mapbox amenity intelligence, WhatsApp Cloud API, and 5-language support.',
    },
    fullDesc: {
      tr: 'Emlak danışmanları ve ofis ekipleri için tasarlanan Legen; portföy yönetimi, ilan çevresinde okul/ulaşım/sosyal alan analizi, ekip davet akışları ve WhatsApp bildirim otomasyonlarını tek bir Flutter uygulamasında toplar.',
      en: 'Designed for real estate teams, Legen unifies listing management, Mapbox nearby amenity analysis, team invite workflows, and WhatsApp automation inside a single Flutter application.',
    },
    highlights: {
      tr: [
        '5 dil desteği (TR / EN / RU / AR / DE) ve anlık dil geçişi',
        'Mapbox ile ilan çevresindeki kritik noktaların mekânsal analizi',
        'Supabase RLS ile ekip ve müşteri kayıtlarının sıkı izolasyonu',
        'WhatsApp Cloud API & n8n ile otomatik müşteri etkileşim akışları',
      ],
      en: [
        '5-language localization (TR / EN / RU / AR / DE) with runtime switching',
        'Spatial amenity scoring around properties via Mapbox',
        'Strict tenant and client data isolation through Supabase RLS',
        'Automated customer follow-ups via WhatsApp Cloud API & n8n',
      ],
    },
    tags: ['Flutter', 'Supabase', 'Mapbox', 'WhatsApp API', 'n8n'],
    links: [],
    visual: 'map',
  },
  {
    id: 'seninmarkan',
    category: 'web',
    catLabel: { tr: 'Web Platformu · 3B', en: 'Web Platform · 3D' },
    status: { tr: 'Yayında · Public', en: 'Live · Public', tone: 'emerald' },
    title: { tr: 'SeninMarkan', en: 'SeninMarkan' },
    shortDesc: {
      tr: 'Sektör duyarlı Three.js sahnesi, özel SM portal mührü logosu ve 6 interaktif sektör demosu sunan dijital ürün stüdyosu.',
      en: 'Digital product studio with a sector-reactive Three.js hero, custom SM monogram identity, and 6 interactive demos.',
    },
    fullDesc: {
      tr: 'Astro 7, Tailwind CSS v4 ve Three.js ile geliştirilen SeninMarkan; berber, güzellik, restoran, kuyumcu, emlak ve yöresel ürün sektörleri için 6 interaktif demo, sıfır çerezli bellek içi durum yönetimi ve katı CI kalite kapıları sunar.',
      en: 'Built with Astro 7, Tailwind CSS v4, and Three.js, SeninMarkan delivers 6 interactive business demos, cookie-free in-memory state, and automated prebuild/postbuild quality gates.',
    },
    highlights: {
      tr: [
        'Obsidian & Champagne-Gold SM portal mührü logosu ve otomatik marka üretim hattı',
        'Seçili sektöre göre ışığını değiştiren gecikmeli Three.js WebGL arka planı',
        '6 sektöre özel canlı etkileşimli demo ve çift görünümlü teklif sihirbazı',
        'UTF-8, PII, iddia, CSS sınıfı, SEO ve favicon için otomatik kalite kapıları',
      ],
      en: [
        'Obsidian & Champagne-Gold SM monogram identity with automated brand pipeline',
        'Deferred Three.js WebGL hero reacting dynamically to each selected sector',
        '6 interactive business demos paired with a dual-view quote wizard',
        'Automated prebuild/postbuild checks for encoding, PII, SEO, CSS & favicons',
      ],
    },
    tags: ['Astro', 'Three.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    links: [
      { labelKey: 'visit_live', url: LINKS.seninmarkan, primary: true },
      { labelKey: 'view_github', url: LINKS.seninmarkanRepo },
    ],
    visual: 'browser',
  },
  {
    id: 'smartstay',
    category: 'mobile',
    catLabel: { tr: 'Mobil · Finalist', en: 'Mobile · Finalist' },
    status: { tr: "Teknofest '24", en: "Teknofest '24", tone: 'amber' },
    title: { tr: 'SmartStay', en: 'SmartStay' },
    shortDesc: {
      tr: 'Teknofest 2024 Turizm Teknolojileri kategorisi finalisti, çok dilli akıllı turizm mobil uygulaması.',
      en: 'Multilingual smart tourism mobile application selected as a Teknofest 2024 national finalist.',
    },
    fullDesc: {
      tr: 'Ziyaretçilerin konaklama, rota planlama ve dil bariyeri problemlerine çözüm üreten SmartStay, gerçek zamanlı çeviri ve konum odaklı keşif akışıyla Teknofest 2024 finallerinde yarıştı.',
      en: 'Created to solve accommodation, itinerary, and language barrier challenges for travelers, SmartStay reached the Teknofest 2024 national finals in Tourism Technologies.',
    },
    highlights: {
      tr: [
        'Teknofest 2024 Turizm Teknolojileri Türkiye Finalisti',
        'Translate API ile anlık çok dilli iletişim desteği',
        'Firebase Auth ve Firestore ile gerçek zamanlı veri senkronizasyonu',
        'Akıllı rota ve yerel deneyim keşif ekranları',
      ],
      en: [
        'Teknofest 2024 Tourism Technologies National Finalist',
        'Real-time multilingual translation powered by Translate API',
        'Instant data sync via Firebase Authentication & Firestore',
        'Curated itinerary and local discovery mobile UX',
      ],
    },
    tags: ['Flutter', 'Firebase', 'Translate API'],
    links: [],
    visual: 'award',
  },
  {
    id: 'snowpeak',
    categories: ['web', 'mobile'],
    catLabel: { tr: 'Edge SaaS · 3B', en: 'Edge SaaS · 3D' },
    status: { tr: 'Yayında · Public', en: 'Live · Public', tone: 'emerald' },
    title: { tr: 'SnowPeak Palandöken', en: 'SnowPeak Palandöken' },
    shortDesc: {
      tr: 'Three.js 3B Palandöken topoğrafyası, 4 dil (TR/EN/RU/AR RTL) desteği ve çok kiracılı Supabase RLS altyapılı kayak platformu.',
      en: 'Multi-tenant alpine ski rental & pro-shop platform (TR/EN/RU/AR RTL) with a live Three.js 3D terrain & snowfall stage.',
    },
    fullDesc: {
      tr: 'Astro 7 SSR ve Cloudflare Workers üzerinde çalışan SnowPeak; interaktif 3B Palandöken sırtı ve kar yağışı sahnesi, ekipman boyut hesaplayıcısı, canlı Yr.no hava telemetrisi ve `/admin` yönetim panelini birleştirir.',
      en: 'Running on Astro 7 SSR and Cloudflare Workers, SnowPeak combines a procedural 3D alpine terrain stage, equipment sizing lab, live Yr.no telemetry, and a multi-tenant Supabase RLS admin console.',
    },
    highlights: {
      tr: [
        'Gündüz / Gece kayağı moduyla senkron Three.js 3B dağ sırtı ve kar simülasyonu',
        'TR / EN / RU ve sağdan sola (RTL) Arapça tam yerelleştirme',
        'Boy, kilo ve seviyeye göre ekipman önerisi + QR dijital alp kartı',
        'Cloudflare Workers SSR, Zod doğrulama ve Supabase RLS güvenliği',
      ],
      en: [
        'Procedural Three.js 3D ridge & snowfall synced to Day / Night Skiing mode',
        'Full TR / EN / RU and RTL Arabic localization with logical CSS',
        'Interactive sizing lab, piste board & 3D digital alpine coupon pass',
        'Cloudflare Workers SSR with Zod validation and Supabase RLS',
      ],
    },
    tags: ['Astro', 'Cloudflare', 'Three.js', 'Preact', 'Supabase'],
    links: [
      { labelKey: 'visit_live', url: LINKS.snowpeak, primary: true },
      { labelKey: 'view_github', url: LINKS.snowpeakRepo },
    ],
    visual: 'elevation',
  },
  {
    id: 'cv-research',
    category: 'ai',
    catLabel: { tr: 'Yapay Zekâ · Araştırma', en: 'AI · Research' },
    status: { tr: 'Akademik', en: 'Research', tone: 'quiet' },
    title: { tr: 'Deep Learning & CV Research', en: 'Deep Learning & CV Research' },
    shortDesc: {
      tr: 'Modified Gingival Index için 12 mimarilik ensemble sınıflandırma ve özel CNN vs. ViT ablasyon çalışmaları.',
      en: '12-architecture medical image ensemble for Modified Gingival Index and custom CNN vs. Vision Transformer benchmarks.',
    },
    fullDesc: {
      tr: 'Akademik bilgisayarlı görü çalışmaları kapsamında medikal görüntü sınıflandırmada 12 farklı derin öğrenme omurgasının sistematik karşılaştırması, ensemble pipeline kurgusu ve CNN / ViT ablasyon analizleri yürütüldü.',
      en: 'Academic computer vision research benchmarking 12 backbone architectures in an ensemble pipeline for Modified Gingival Index (MGI) medical image classification alongside CNN vs. ViT ablations.',
    },
    highlights: {
      tr: [
        'PyTorch & timm üzerinde 12 farklı derin öğrenme omurgasının kıyaslanması',
        'Modified Gingival Index (MGI) medikal sınıflandırma ensemble hattı',
        'Özel CNN ve Vision Transformer (ViT) ablasyon deneyleri',
        'OpenCV ile tekrarlanabilir ön işleme ve veri artırma (augmentation)',
      ],
      en: [
        'Systematic benchmarking across 12 vision backbones via PyTorch & timm',
        'Ensemble classification pipeline for Modified Gingival Index (MGI)',
        'Controlled CNN vs. Vision Transformer (ViT) ablation studies',
        'Reproducible OpenCV preprocessing and augmentation pipelines',
      ],
    },
    tags: ['Python', 'PyTorch', 'timm', 'OpenCV'],
    links: [],
    visual: 'vit',
  },
  {
    id: 'open-source',
    category: 'mobile',
    catLabel: { tr: 'Açık Kaynak', en: 'Open Source' },
    status: { tr: 'Public GitHub', en: 'Public GitHub', tone: 'amber' },
    title: { tr: 'Public Showcase Repos', en: 'Public Showcase Repos' },
    shortDesc: {
      tr: 'Stumedia (Flutter + Firebase), QR Scanner (SQLite) ve YemekSiparisApp (Kotlin MVVM + Retrofit) açık repoları.',
      en: 'Curated public repositories: Stumedia (Flutter + Firebase), QR Scanner (SQLite), and YemekSiparisApp (Kotlin MVVM).',
    },
    fullDesc: {
      tr: 'Ticari ürünler private tutulduğu için mimari yaklaşımı ve kod düzenini doğrudan inceleyebileceğiniz seçilmiş açık kaynak GitHub projeleri.',
      en: 'Selected public repositories showcasing clean structure, state management, and native Android/Flutter fundamentals while commercial products remain private.',
    },
    highlights: {
      tr: [
        'mobile_app (Stumedia): Rol tabanlı Firebase Auth, harita ve acil bildirim akışı',
        'qr_scanner_app: SQLite kalıcı geçmişli hızlı Flutter QR tarayıcı',
        'YemekSiparisApp: Kotlin, MVVM, Repository Pattern ve Retrofit REST istemcisi',
      ],
      en: [
        'mobile_app (Stumedia): Role-based Firebase Auth, campus map & emergency alerts',
        'qr_scanner_app: Fast Flutter QR scanner with persistent SQLite history',
        'YemekSiparisApp: Native Kotlin food ordering app with MVVM & Retrofit',
      ],
    },
    tags: ['Flutter', 'Kotlin', 'Firebase', 'SQLite', 'Retrofit'],
    links: [
      { label: 'Stumedia', url: LINKS.mobileAppRepo, primary: true },
      { label: 'QR Scanner', url: LINKS.qrScannerRepo },
      { label: 'YemekSiparisApp', url: LINKS.yemekRepo },
    ],
    visual: 'repos',
  },
];

/* -------------------------------------------------------------------------
   3. BESPOKE SVG VISUAL MINIATURES (Unique per project)
------------------------------------------------------------------------- */
function projectVisualSVG(type) {
  switch (type) {
    case 'map':
      return `<svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="radarG" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#F59E56" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#F59E56" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
          <path d="M0 45h400M0 90h400M0 135h400M80 0v180M160 0v180M240 0v180M320 0v180"/>
        </g>
        <circle cx="205" cy="90" r="76" fill="url(#radarG)" />
        <circle cx="205" cy="90" r="56" stroke="rgba(245,158,86,0.28)" stroke-dasharray="4 4"/>
        <circle cx="205" cy="90" r="32" stroke="rgba(245,158,86,0.42)"/>
        <path d="M128 118 Q165 78 205 90 T288 64" stroke="rgba(245,158,86,0.7)" stroke-width="1.6"/>
        <circle cx="205" cy="90" r="6" fill="#F59E56"/>
        <circle cx="145" cy="64" r="3.5" fill="#F5F3EE" fill-opacity="0.8"/>
        <circle cx="262" cy="70" r="3.5" fill="#34D399"/>
        <circle cx="242" cy="126" r="3.5" fill="#7DD3FC"/>
      </svg>`;

    case 'browser':
      return `<svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="64" y="28" width="272" height="128" rx="14" fill="#13131A" stroke="rgba(255,255,255,0.14)"/>
        <line x1="64" y1="52" x2="336" y2="52" stroke="rgba(255,255,255,0.08)"/>
        <circle cx="82" cy="40" r="3" fill="#52525B"/><circle cx="94" cy="40" r="3" fill="#52525B"/><circle cx="106" cy="40" r="3" fill="#52525B"/>
        <rect x="128" y="34" width="128" height="12" rx="6" fill="rgba(255,255,255,0.05)"/>
        <rect x="86" y="72" width="118" height="12" rx="4" fill="#F5F3EE" fill-opacity="0.88"/>
        <rect x="86" y="92" width="96" height="7" rx="3.5" fill="rgba(255,255,255,0.22)"/>
        <rect x="86" y="106" width="76" height="7" rx="3.5" fill="rgba(255,255,255,0.14)"/>
        <rect x="86" y="126" width="56" height="16" rx="8" fill="#F59E56"/>
        <rect x="224" y="70" width="90" height="72" rx="10" fill="rgba(245,158,86,0.1)" stroke="rgba(245,158,86,0.34)"/>
        <text x="269" y="109" text-anchor="middle" fill="#F59E56" font-family="JetBrains Mono, monospace" font-size="16" font-weight="600">100</text>
        <text x="269" y="126" text-anchor="middle" fill="#A19F99" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5">Astro · Edge</text>
      </svg>`;

    case 'award':
      return `<svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="200" cy="90" r="64" stroke="rgba(245,158,86,0.16)" stroke-width="1"/>
        <circle cx="200" cy="90" r="46" stroke="rgba(245,158,86,0.35)" stroke-dasharray="3 4"/>
        <circle cx="200" cy="90" r="28" fill="rgba(245,158,86,0.14)" stroke="#F59E56" stroke-width="1.4"/>
        <path d="M200 76l4.2 8.5 9.4 1.3-6.8 6.6 1.6 9.3-8.4-4.4-8.4 4.4 1.6-9.3-6.8-6.6 9.4-1.3L200 76z" fill="#F59E56"/>
        <text x="200" y="146" text-anchor="middle" fill="#B0ADA6" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.6">TEKNOFEST · 2024</text>
      </svg>`;

    case 'elevation':
      return `<svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="mtnG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F59E56" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#F59E56" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="M28 148 L112 86 L158 112 L228 46 L296 106 L342 80 L376 148 Z" fill="url(#mtnG)"/>
        <path d="M28 148 L112 86 L158 112 L228 46 L296 106 L342 80 L376 148" stroke="#F5F3EE" stroke-opacity="0.72" stroke-width="1.5" stroke-linejoin="round"/>
        <line x1="228" y1="46" x2="228" y2="148" stroke="rgba(245,158,86,0.4)" stroke-dasharray="3 4"/>
        <circle cx="228" cy="46" r="4.5" fill="#F59E56"/>
        <text x="240" y="48" fill="#F59E56" font-family="JetBrains Mono, monospace" font-size="10">3176m</text>
        <line x1="28" y1="148" x2="376" y2="148" stroke="rgba(255,255,255,0.12)"/>
      </svg>`;

    case 'vit':
      return `<svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(116, 26)">
          <rect x="0" y="0" width="28" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="34" y="0" width="28" height="28" rx="4" fill="rgba(245,158,86,0.18)" stroke="rgba(245,158,86,0.45)"/>
          <rect x="68" y="0" width="28" height="28" rx="4" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="102" y="0" width="28" height="28" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="136" y="0" width="28" height="28" rx="4" fill="rgba(125,211,252,0.16)" stroke="rgba(125,211,252,0.4)"/>
          <rect x="0" y="34" width="28" height="28" rx="4" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="34" y="34" width="28" height="28" rx="4" fill="rgba(245,158,86,0.42)" stroke="#F59E56"/>
          <rect x="68" y="34" width="28" height="28" rx="4" fill="rgba(245,158,86,0.28)" stroke="rgba(245,158,86,0.6)"/>
          <rect x="102" y="34" width="28" height="28" rx="4" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.12)"/>
          <rect x="136" y="34" width="28" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="0" y="68" width="28" height="28" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="34" y="68" width="28" height="28" rx="4" fill="rgba(245,158,86,0.22)" stroke="rgba(245,158,86,0.4)"/>
          <rect x="68" y="68" width="28" height="28" rx="4" fill="rgba(245,158,86,0.55)" stroke="#F59E56"/>
          <rect x="102" y="68" width="28" height="28" rx="4" fill="rgba(245,158,86,0.16)" stroke="rgba(245,158,86,0.35)"/>
          <rect x="136" y="68" width="28" height="28" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="0" y="102" width="28" height="28" rx="4" fill="rgba(125,211,252,0.12)" stroke="rgba(125,211,252,0.35)"/>
          <rect x="34" y="102" width="28" height="28" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="68" y="102" width="28" height="28" rx="4" fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.12)"/>
          <rect x="102" y="102" width="28" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="136" y="102" width="28" height="28" rx="4" fill="rgba(52,211,153,0.18)" stroke="rgba(52,211,153,0.4)"/>
        </g>
      </svg>`;

    default:
      return `<svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(86, 36)">
          <rect x="0" y="0" width="228" height="28" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
          <circle cx="16" cy="14" r="3.5" fill="#7DD3FC"/><text x="30" y="18" fill="#F5F3EE" font-family="JetBrains Mono, monospace" font-size="11">mobile_app</text><text x="212" y="18" text-anchor="end" fill="#76736C" font-family="JetBrains Mono, monospace" font-size="10">Dart</text>
          <rect x="0" y="40" width="228" height="28" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
          <circle cx="16" cy="54" r="3.5" fill="#F59E56"/><text x="30" y="58" fill="#F5F3EE" font-family="JetBrains Mono, monospace" font-size="11">qr_scanner_app</text><text x="212" y="58" text-anchor="end" fill="#76736C" font-family="JetBrains Mono, monospace" font-size="10">SQLite</text>
          <rect x="0" y="80" width="228" height="28" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
          <circle cx="16" cy="94" r="3.5" fill="#34D399"/><text x="30" y="98" fill="#F5F3EE" font-family="JetBrains Mono, monospace" font-size="11">YemekSiparisApp</text><text x="212" y="98" text-anchor="end" fill="#76736C" font-family="JetBrains Mono, monospace" font-size="10">Kotlin</text>
        </g>
      </svg>`;
  }
}

/* -------------------------------------------------------------------------
   4. STATE, I18N, PROJECTS & MODAL
------------------------------------------------------------------------- */
let currentLang = 'tr';
try {
  const saved = localStorage.getItem('to_lang');
  if (saved === 'tr' || saved === 'en') currentLang = saved;
} catch (_) {
  /* ignore storage errors */
}

let activeFilter = 'all';
let activeModalId = null;

const projectsGrid = document.getElementById('projects-grid');
const modalEl = document.getElementById('project-modal');

function badgeClass(tone) {
  if (tone === 'emerald') return 'badge badge-live';
  if (tone === 'amber') return 'badge badge-amber';
  return 'badge badge-quiet';
}

function renderProjects() {
  const items =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => (p.categories ? p.categories.includes(activeFilter) : p.category === activeFilter));
  projectsGrid.innerHTML = items
    .map(
      (p) => `
      <button type="button" class="project-card" data-project-id="${p.id}">
        <div class="project-visual">${projectVisualSVG(p.visual)}</div>
        <div class="project-body">
          <div class="project-meta">
            <span class="${badgeClass(p.status.tone)}">${p.status[currentLang]}</span>
            <span class="project-cat">${p.catLabel[currentLang]}</span>
          </div>
          <h3 class="project-title">${p.title[currentLang]}</h3>
          <p class="project-desc">${p.shortDesc[currentLang]}</p>
          <div class="project-foot">
            <div class="project-tags">
              ${p.tags.map((t) => `<span class="mini-tag">${t}</span>`).join('')}
            </div>
            <div class="project-cta">
              <span>${I18N[currentLang].card_details}</span>
              <span aria-hidden="true">→</span>
            </div>
          </div>
        </div>
      </button>
    `
    )
    .join('');

  projectsGrid.querySelectorAll('.project-card').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-project-id')));
  });
}

function openModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;
  activeModalId = id;

  const statusEl = document.getElementById('modal-status');
  statusEl.textContent = p.status[currentLang];
  statusEl.className = badgeClass(p.status.tone);

  document.getElementById('modal-category').textContent = p.catLabel[currentLang];
  document.getElementById('modal-title').textContent = p.title[currentLang];
  document.getElementById('modal-desc').textContent = p.fullDesc[currentLang];
  document.getElementById('modal-highlights').innerHTML = p.highlights[currentLang].map((h) => `<li>${h}</li>`).join('');
  document.getElementById('modal-tags').innerHTML = p.tags.map((t) => `<span class="tech-chip">${t}</span>`).join('');

  const actionsEl = document.getElementById('modal-actions');
  if (p.links.length > 0) {
    actionsEl.innerHTML = p.links
      .map((l) => {
        const label = l.labelKey ? I18N[currentLang][l.labelKey] : l.label;
        const cls = l.primary ? 'btn btn-amber btn-sm' : 'btn btn-outline btn-sm';
        return `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="${cls}">${label} <span aria-hidden="true">↗</span></a>`;
      })
      .join('');
  } else {
    actionsEl.innerHTML = `<a href="#contact" class="modal-private-link" id="modal-contact-link">${I18N[currentLang].modal_private_note} ↗</a>`;
    const contactLink = document.getElementById('modal-contact-link');
    if (contactLink) contactLink.addEventListener('click', closeModal);
  }

  modalEl.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close').focus();
}

function closeModal() {
  if (modalEl.hidden) return;
  modalEl.hidden = true;
  document.body.style.overflow = '';
  activeModalId = null;
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-close-btn').addEventListener('click', closeModal);
modalEl.addEventListener('click', (e) => {
  if (e.target === modalEl) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalEl.hidden) closeModal();
});

// Filters
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.getAttribute('data-filter');
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderProjects();
  });
});

// Apply Language
function applyLanguage(lang) {
  currentLang = lang;
  try {
    localStorage.setItem('to_lang', lang);
  } catch (_) {
    /* ignore */
  }
  document.documentElement.lang = lang;
  document.title = I18N[lang].page_title;
  document.getElementById('lang-tr').classList.toggle('active', lang === 'tr');
  document.getElementById('lang-en').classList.toggle('active', lang === 'en');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = I18N[lang][key];
    if (!val) return;
    if (key === 'console_welcome') {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  const scrollCueEl = document.getElementById('scroll-cue');
  if (scrollCueEl) scrollCueEl.setAttribute('aria-label', I18N[lang].aria_scroll);
  const consoleInputEl = document.getElementById('console-input');
  if (consoleInputEl) consoleInputEl.setAttribute('aria-label', I18N[lang].aria_console);
  const mobileBtnEl = document.getElementById('mobile-menu-btn');
  if (mobileBtnEl) mobileBtnEl.setAttribute('aria-label', I18N[lang].aria_menu);
  const modalCloseBtnEl = document.getElementById('modal-close');
  if (modalCloseBtnEl) modalCloseBtnEl.setAttribute('aria-label', I18N[lang].aria_close);

  renderProjects();
  if (activeModalId) openModal(activeModalId);
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  applyLanguage(currentLang === 'tr' ? 'en' : 'tr');
});

/* -------------------------------------------------------------------------
   5. BI'SEANS INTERACTIVE PREVIEW TABS
------------------------------------------------------------------------- */
const bsUrlBar = document.getElementById('bs-preview-url');
const bsConsumer = document.getElementById('bs-view-consumer');
const bsBusiness = document.getElementById('bs-view-business');

document.querySelectorAll('.bs-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const view = tab.getAttribute('data-bs-view');
    const isConsumer = view === 'consumer';
    document.querySelectorAll('.bs-tab').forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    bsConsumer.hidden = !isConsumer;
    bsBusiness.hidden = isConsumer;
    bsUrlBar.textContent = isConsumer ? 'biseans-web.pages.dev' : 'biseans-web.pages.dev/isletmeler-icin';
  });
});

/* -------------------------------------------------------------------------
   6. INTERACTIVE DEVELOPER CONSOLE
------------------------------------------------------------------------- */
const consoleOutput = document.getElementById('console-output');
const consoleForm = document.getElementById('console-form');
const consoleInput = document.getElementById('console-input');

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function getConsoleResponse(cmd) {
  const tr = currentLang === 'tr';
  switch (cmd) {
    case 'help':
      return tr
        ? 'Komutlar: <code>biseans</code>, <code>snowpeak</code>, <code>whoami</code>, <code>projects</code>, <code>stack</code>, <code>links</code>, <code>clear</code>'
        : 'Commands: <code>biseans</code>, <code>snowpeak</code>, <code>whoami</code>, <code>projects</code>, <code>stack</code>, <code>links</code>, <code>clear</code>';
    case 'biseans':
      return tr
        ? `Bi'Seans — Kuaför, güzellik &amp; klinik randevu ekosistemi.<br/>• Web: <a href="${LINKS.biseansWeb}" target="_blank" rel="noopener noreferrer">${LINKS.biseansWeb}</a><br/>• İşletmeler İçin: <a href="${LINKS.biseansBusiness}" target="_blank" rel="noopener noreferrer">${LINKS.biseansBusiness}</a>`
        : `Bi'Seans — Discovery, booking &amp; SaaS suite for beauty studios.<br/>• Consumer Web: <a href="${LINKS.biseansWeb}" target="_blank" rel="noopener noreferrer">${LINKS.biseansWeb}</a><br/>• For Businesses: <a href="${LINKS.biseansBusiness}" target="_blank" rel="noopener noreferrer">${LINKS.biseansBusiness}</a>`;
    case 'snowpeak':
      return tr
        ? `SnowPeak Palandöken — Three.js 3B topoğrafya &amp; çok kiracılı kayak platformu.<br/>• Canlı: <a href="${LINKS.snowpeak}" target="_blank" rel="noopener noreferrer">${LINKS.snowpeak}</a><br/>• Repo: <a href="${LINKS.snowpeakRepo}" target="_blank" rel="noopener noreferrer">${LINKS.snowpeakRepo}</a>`
        : `SnowPeak Palandöken — Multi-tenant alpine platform with Three.js 3D terrain.<br/>• Live: <a href="${LINKS.snowpeak}" target="_blank" rel="noopener noreferrer">${LINKS.snowpeak}</a><br/>• Repo: <a href="${LINKS.snowpeakRepo}" target="_blank" rel="noopener noreferrer">${LINKS.snowpeakRepo}</a>`;
    case 'whoami':
      return tr
        ? 'Tunahan Özgenç · Bilgisayar Mühendisliği @ Atatürk Üniversitesi · Bi\'Seans Kurucusu · Teknofest \'24 Finalisti'
        : 'Tunahan Özgenç · Computer Engineering @ Atatürk University · Founder of Bi\'Seans · Teknofest \'24 Finalist';
    case 'projects':
      return "1. Bi'Seans (Live Web) · 2. SnowPeak Palandöken (Live + Public Repo) · 3. SeninMarkan (Live + Public Repo) · 4. Legen AI-CRM · 5. SmartStay (Teknofest '24) · 6. CV Research";
    case 'stack':
      return 'Mobile: Flutter, Dart, Kotlin, Riverpod · Web/3D/Backend: Astro, Three.js, Supabase RLS, Cloudflare Workers, FastAPI · AI: PyTorch, timm, OpenCV';
    case 'links':
      return `GitHub: <a href="${LINKS.github}" target="_blank" rel="noopener noreferrer">@Tunahanozgenc</a> · SnowPeak: <a href="${LINKS.snowpeak}" target="_blank" rel="noopener noreferrer">snowpeak</a> · SeninMarkan: <a href="${LINKS.seninmarkan}" target="_blank" rel="noopener noreferrer">seninmarkan</a> · LinkedIn: <a href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">in/tunahan-ozgenc</a>`;
    default:
      return tr
        ? `Bilinmeyen komut: <code>${escapeHTML(cmd)}</code> — <code>help</code> deneyebilirsin.`
        : `Unknown command: <code>${escapeHTML(cmd)}</code> — try <code>help</code>.`;
  }
}

function execConsole(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  if (cmd === 'clear') {
    consoleOutput.innerHTML = `<div class="console-line muted">${I18N[currentLang].console_welcome}</div>`;
    return;
  }
  const cmdLine = document.createElement('div');
  cmdLine.className = 'console-line';
  cmdLine.innerHTML = `<span style="color:#f59e56;">&gt;</span> ${escapeHTML(cmd)}`;

  const outLine = document.createElement('div');
  outLine.className = 'console-line muted';
  outLine.innerHTML = getConsoleResponse(cmd);

  consoleOutput.appendChild(cmdLine);
  consoleOutput.appendChild(outLine);
  consoleOutput.scrollTop = consoleOutput.scrollHeight;
}

consoleForm.addEventListener('submit', (e) => {
  e.preventDefault();
  execConsole(consoleInput.value);
  consoleInput.value = '';
});

document.querySelectorAll('.cmd-chip').forEach((chip) => {
  chip.addEventListener('click', () => execConsole(chip.getAttribute('data-cmd')));
});

/* -------------------------------------------------------------------------
   7. HEADER, MOBILE MENU, SCROLL PROGRESS, REVEAL & TOAST
------------------------------------------------------------------------- */
const header = document.getElementById('site-header');
const progressBar = document.getElementById('scroll-progress');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateScrollUI() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 32);

  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
  progressBar.style.width = `${pct}%`;

  let currentId = '';
  sections.forEach((sec) => {
    if (y >= sec.offsetTop - 220) currentId = sec.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });

// Mobile menu + backdrop
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileBackdrop = document.getElementById('mobile-backdrop');

function setMobileMenu(open) {
  mobileDrawer.hidden = !open;
  if (mobileBackdrop) mobileBackdrop.hidden = !open;
  mobileBtn.setAttribute('aria-expanded', String(open));
}

mobileBtn.addEventListener('click', () => setMobileMenu(mobileDrawer.hidden));
if (mobileBackdrop) mobileBackdrop.addEventListener('click', () => setMobileMenu(false));
document.querySelectorAll('.mobile-link').forEach((l) => {
  l.addEventListener('click', () => setMobileMenu(false));
});

// Reveal observer
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

// Toast + Copy GitHub Link
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toast-msg');
let toastTimer = null;

function showToast(msg) {
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

document.getElementById('copy-github-btn').addEventListener('click', async () => {
  const text = LINKS.github;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(I18N[currentLang].copied_toast);
  } catch (_) {
    showToast(text);
  }
});

// Initialize language & projects immediately
applyLanguage(currentLang);
updateScrollUI();

/* -------------------------------------------------------------------------
   8. THREE.JS INTERACTIVE WEBGL STAGE
   3 Live-Switchable Sculptural Modes: sculpture | architecture | neural
------------------------------------------------------------------------- */
let activeSceneMode = 'sculpture';
let setSceneModeFn = null;

document.querySelectorAll('.scene-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.getAttribute('data-scene');
    activeSceneMode = mode;
    document.querySelectorAll('.scene-btn').forEach((b) => b.classList.toggle('active', b === btn));
    if (setSceneModeFn) setSceneModeFn(mode);
  });
});

async function initWebGL() {
  const canvas = document.getElementById('webgl-stage');
  if (!canvas) return;

  try {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 8.6);

    // 3-Point Studio Lighting + Mouse-reactive Amber Rim
    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1a1410, 0.9));

    const keyLight = new THREE.DirectionalLight(0xf3f4f6, 2.6);
    keyLight.position.set(6, 5, 6);
    scene.add(keyLight);

    const amberRim = new THREE.PointLight(0xf59e56, 48, 28, 1.35);
    amberRim.position.set(-4.2, -2.0, 4.2);
    scene.add(amberRim);

    const warmFill = new THREE.PointLight(0xfdba74, 24, 20, 1.5);
    warmFill.position.set(3.5, -2.8, 3.8);
    scene.add(warmFill);

    const coolRim = new THREE.PointLight(0x7dd3fc, 18, 22, 1.6);
    coolRim.position.set(5, 3, -3);
    scene.add(coolRim);

    const mouseLight = new THREE.PointLight(0xffb878, 16, 16, 1.6);
    mouseLight.position.set(2, 1, 4.5);
    scene.add(mouseLight);

    // Master stage group
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // ---------------- MODE 1: SCULPTURE ----------------
    const sculptureGroup = new THREE.Group();
    const knotGeo = new THREE.TorusKnotGeometry(1.36, 0.36, 220, 36, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x3a2f28,
      metalness: 0.78,
      roughness: 0.24,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
      emissive: 0x3b1d0a,
      emissiveIntensity: 0.58,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    const haloGeo = new THREE.IcosahedronGeometry(2.48, 2);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xf59e56,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    sculptureGroup.add(haloMesh);

    const ringGeo = new THREE.TorusGeometry(2.95, 0.014, 12, 160);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e56,
      transparent: true,
      opacity: 0.48,
    });
    const ringA = new THREE.Mesh(ringGeo, ringMat);
    ringA.rotation.set(Math.PI * 0.42, Math.PI * 0.14, 0);
    sculptureGroup.add(ringA);

    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.008, 10, 160),
      new THREE.MeshBasicMaterial({ color: 0xf5f3ee, transparent: true, opacity: 0.18 })
    );
    ringB.rotation.set(Math.PI * 0.62, -Math.PI * 0.22, 0.2);
    sculptureGroup.add(ringB);

    stageGroup.add(sculptureGroup);

    // ---------------- MODE 2: ARCHITECTURE ----------------
    const archGroup = new THREE.Group();
    const layerSpecs = [
      { y: 1.35, size: [2.7, 0.16, 2.0], color: 0xf59e56, op: 0.22 },
      { y: 0.45, size: [2.95, 0.16, 2.2], color: 0xf5f3ee, op: 0.14 },
      { y: -0.45, size: [3.15, 0.16, 2.35], color: 0x7dd3fc, op: 0.14 },
      { y: -1.35, size: [3.35, 0.18, 2.5], color: 0x34d399, op: 0.15 },
    ];
    const archSlabs = [];
    layerSpecs.forEach((spec, i) => {
      const slabGeo = new THREE.BoxGeometry(spec.size[0], spec.size[1], spec.size[2]);
      const slabMat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.op,
        metalness: 0.4,
        roughness: 0.25,
        clearcoat: 0.8,
      });
      const slab = new THREE.Mesh(slabGeo, slabMat);
      slab.position.y = spec.y;
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(slabGeo),
        new THREE.LineBasicMaterial({ color: spec.color, transparent: true, opacity: 0.72 })
      );
      slab.add(edges);
      archGroup.add(slab);
      archSlabs.push({ mesh: slab, baseY: spec.y, phase: i * 0.9 });
    });

    // Vertical architectural spine columns
    const pillarPositions = [
      [-1.0, -0.7],
      [1.0, -0.7],
      [-1.0, 0.7],
      [1.0, 0.7],
    ];
    pillarPositions.forEach(([px, pz]) => {
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(px, -1.65, pz),
        new THREE.Vector3(px, 1.65, pz),
      ]);
      archGroup.add(
        new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xf59e56, transparent: true, opacity: 0.28 }))
      );
    });

    archGroup.rotation.set(0.32, -0.58, 0.06);
    archGroup.scale.setScalar(0.001);
    archGroup.visible = false;
    stageGroup.add(archGroup);

    // ---------------- MODE 3: NEURAL ----------------
    const neuralGroup = new THREE.Group();
    const nodeCount = 72;
    const nodePts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const rad = 2.05 + (i % 3 === 0 ? 0.35 : -0.18);
      nodePts.push(new THREE.Vector3(Math.cos(theta) * r * rad, y * rad, Math.sin(theta) * r * rad));
    }

    const nodePositions = new Float32Array(nodeCount * 3);
    nodePts.forEach((p, i) => {
      nodePositions[i * 3] = p.x;
      nodePositions[i * 3 + 1] = p.y;
      nodePositions[i * 3 + 2] = p.z;
    });
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    neuralGroup.add(
      new THREE.Points(nodeGeo, new THREE.PointsMaterial({ color: 0xf59e56, size: 0.11, transparent: true, opacity: 0.92 }))
    );

    const edgeVerts = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodePts[i].distanceTo(nodePts[j]) < 1.32) {
          edgeVerts.push(nodePts[i].x, nodePts[i].y, nodePts[i].z, nodePts[j].x, nodePts[j].y, nodePts[j].z);
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeVerts, 3));
    neuralGroup.add(
      new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: 0xf5f3ee, transparent: true, opacity: 0.2 }))
    );

    const coreGeo = new THREE.SphereGeometry(0.76, 48, 48);
    neuralGroup.add(
      new THREE.Mesh(
        coreGeo,
        new THREE.MeshPhysicalMaterial({
          color: 0xf59e56,
          emissive: 0x4d1e04,
          emissiveIntensity: 0.55,
          roughness: 0.2,
          metalness: 0.72,
          clearcoat: 0.9,
        })
      )
    );

    neuralGroup.scale.setScalar(0.001);
    neuralGroup.visible = false;
    stageGroup.add(neuralGroup);

    // ---------------- AMBIENT STAR / DUST FIELD ----------------
    const dustCount = 520;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 26;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustField = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xf5f3ee, size: 0.032, transparent: true, opacity: 0.36 })
    );
    scene.add(dustField);

    // Mode targets
    const modeGroups = {
      sculpture: sculptureGroup,
      architecture: archGroup,
      neural: neuralGroup,
    };

    const targetScales = { sculpture: 1, architecture: 0.001, neural: 0.001 };

    setSceneModeFn = (mode) => {
      Object.keys(targetScales).forEach((k) => {
        targetScales[k] = k === mode ? 1 : 0.001;
        if (k === mode) modeGroups[k].visible = true;
      });
    };

    // Mouse parallax + drag orbit
    const pointer = { x: 0, y: 0 };
    const drag = { active: false, lastX: 0, lastY: 0, rotY: 0, rotX: 0 };

    window.addEventListener(
      'pointermove',
      (e) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        if (drag.active) {
          const dx = e.clientX - drag.lastX;
          const dy = e.clientY - drag.lastY;
          drag.rotY += dx * 0.007;
          drag.rotX = Math.max(-0.85, Math.min(0.85, drag.rotX + dy * 0.005));
          drag.lastX = e.clientX;
          drag.lastY = e.clientY;
        }
      },
      { passive: true }
    );

    const heroEl = document.getElementById('hero');
    if (heroEl) {
      heroEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('a, button, input')) return;
        drag.active = true;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
      });
    }
    window.addEventListener('pointerup', () => {
      drag.active = false;
    });

    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', onResize);

    // Pause when tab hidden
    let running = !document.hidden;
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running && !prefersReducedMotion) requestAnimationFrame(animate);
    });

    const clock = new THREE.Clock();

    function applyResponsivePlacement(scrollRatio) {
      const isWide = window.innerWidth > 900;
      const heroX = isWide ? 2.45 : 0.0;
      const heroY = isWide ? 0.42 : 1.15;
      const scrollX = isWide ? 3.25 : 0.0;
      const scrollY = isWide ? -0.25 : 0.85;
      const t = Math.min(1, scrollRatio * 1.4);

      stageGroup.position.x += (heroX + (scrollX - heroX) * t - stageGroup.position.x) * 0.07;
      stageGroup.position.y += (heroY + (scrollY - heroY) * t - stageGroup.position.y) * 0.07;

      const targetZ = isWide ? 8.6 + t * 2.1 : 10.6 + t * 1.6;
      camera.position.z += (targetZ - camera.position.z) * 0.06;

      // Soften canvas slightly past hero (and on small screens) so text stays ultra-crisp
      const baseOpacity = isWide ? 1 : 0.68;
      const targetOpacity = baseOpacity - Math.min(0.55, scrollRatio * 0.78);
      canvas.style.opacity = String(Math.max(0.22, targetOpacity).toFixed(3));
    }

    function renderFrame(elapsed) {
      const scrollRatio = window.scrollY / Math.max(window.innerHeight, 1);
      applyResponsivePlacement(scrollRatio);

      // Smooth morph between 3D modes
      Object.keys(modeGroups).forEach((k) => {
        const g = modeGroups[k];
        const nextScale = g.scale.x + (targetScales[k] - g.scale.x) * 0.09;
        g.scale.setScalar(nextScale);
        if (targetScales[k] < 0.01 && nextScale < 0.02) g.visible = false;
      });

      // Idle choreography + drag offset
      const idleRotY = elapsed * 0.22;
      stageGroup.rotation.y += (idleRotY * 0.45 + drag.rotY + pointer.x * 0.28 - stageGroup.rotation.y) * 0.06;
      stageGroup.rotation.x += (drag.rotX - pointer.y * 0.16 - stageGroup.rotation.x) * 0.06;

      knotMesh.rotation.x = elapsed * 0.14;
      knotMesh.rotation.y = elapsed * 0.19;
      haloMesh.rotation.y = -elapsed * 0.09;
      ringA.rotation.z = elapsed * 0.12;
      ringB.rotation.z = -elapsed * 0.08;

      archSlabs.forEach((s) => {
        s.mesh.position.y = s.baseY + Math.sin(elapsed * 0.9 + s.phase) * 0.09;
      });
      neuralGroup.rotation.y = elapsed * 0.14;
      dustField.rotation.y = elapsed * 0.018 + pointer.x * 0.04;
      dustField.rotation.x = pointer.y * 0.03;

      mouseLight.position.x += (pointer.x * 5.2 - mouseLight.position.x) * 0.08;
      mouseLight.position.y += (pointer.y * 3.8 - mouseLight.position.y) * 0.08;

      renderer.render(scene, camera);
    }

    if (prefersReducedMotion) {
      applyResponsivePlacement(0);
      renderFrame(0.8);
      return;
    }

    function animate() {
      if (!running) return;
      renderFrame(clock.getElapsedTime());
      requestAnimationFrame(animate);
    }
    animate();
  } catch (err) {
    document.body.classList.add('webgl-fallback');
  }
}

initWebGL();

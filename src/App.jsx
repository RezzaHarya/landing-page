import React, { useEffect, useRef, useState } from 'react';
import brandMark from '../assets/threadkarsa-mark.png';

import PrintCraftDemo from './PrintCraftDemo.jsx';
import SitePolicy, { policyTitles } from './SitePolicy.jsx';

const printCraftUrl = (import.meta.env.VITE_PRINTCRAFT_URL || 'https://dutamedia-printcraft.vercel.app').replace(/\/$/, '');
const languageOptions = [['id', 'Bahasa Indonesia'], ['en', 'English'], ['nl', 'Nederlands'], ['ja', '日本語'], ['ko', '한국어'], ['ar', 'العربية'], ['zh_CN', '中文（简体）'], ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'], ['pt', 'Português']];
const themeNames = {
  id: ['Tema', 'Sistem', 'Terang', 'Gelap'], en: ['Theme', 'System', 'Light', 'Dark'], nl: ['Thema', 'Systeem', 'Licht', 'Donker'],
  ja: ['テーマ', 'システム', 'ライト', 'ダーク'], ko: ['테마', '시스템', '라이트', '다크'], ar: ['المظهر', 'النظام', 'فاتح', 'داكن'],
  zh_CN: ['主题', '跟随系统', '浅色', '深色'], es: ['Tema', 'Sistema', 'Claro', 'Oscuro'], fr: ['Thème', 'Système', 'Clair', 'Sombre'],
  de: ['Design', 'System', 'Hell', 'Dunkel'], pt: ['Tema', 'Sistema', 'Claro', 'Escuro'],
};

const faqs = [
  ['Apa itu PrintCraft?', 'PrintCraft membantu usaha sablon dan konveksi mengelola pesanan, pengadaan, pembayaran, dokumen, dan produksi dalam satu workspace.'],
  ['Apakah saya bisa melihat aplikasinya sebelum berlangganan?', 'Bisa. Pilih “Coba demo aplikasi” untuk masuk ke aplikasi demo PrintCraft.'],
  ['Siapa mitra PrintCraft?', 'Duta Media Sablon & Konveksi adalah mitra pengembangan PrintCraft. Anda dapat melihat profil dan layanan mereka melalui halaman mitra.'],
  ['Bagaimana cara menghubungi ThreadKarsa?', 'Kirim pesan melalui formulir kontak atau email threadkarsa@gmail.com.'],
];
function DashboardPreview() {
  return <div className="dashboard-scene" aria-label="Pratinjau dashboard PrintCraft" role="img">
    <div className="preview-glow" />
    <div className="dashboard-window">
      <div className="dash-top"><span className="dash-brand"><i /> PrintCraft</span><span className="dash-user">DM</span></div>
      <div className="dash-body"><aside className="dash-sidebar"><i/><i/><i/><i/><i/></aside><div className="dash-content">
        <div className="dash-heading"><div><small>OVERVIEW</small><b>Ringkasan usaha</b></div><span>Hari ini⌄</span></div>
        <div className="dash-stats"><div><small>Pesanan aktif</small><b>24</b><em>+12% bulan ini</em></div><div><small>Dalam produksi</small><b>08</b><em className="gold">Perlu dipantau</em></div><div><small>Pembayaran</small><b>Rp 18,4 jt</b><em>+8% bulan ini</em></div></div>
        <div className="dash-lower"><div className="dash-chart"><div className="dash-card-title">Aktivitas pesanan <small>7 hari terakhir</small></div><div className="chart-bars">{[32,54,43,71,49,82,64,94,58,75,48,68].map((height, i) => <i key={i} style={{'--bar': `${height}%`}} />)}</div></div><div className="dash-orders"><div className="dash-card-title">Pesanan terbaru</div><p><i/> Seragam komunitas <b>Produksi</b></p><p><i/> Kaos event sekolah <b className="gold">DP masuk</b></p><p><i/> Merchandise kantor <b>Selesai</b></p></div></div>
      </div></div>
    </div>
    <div className="float-note note-orders"><div><b>Pesanan tercatat</b><small>Semua dalam satu alur</small></div></div>
    <div className="float-note note-production"><div><b>Produksi terpantau</b><small>Tim tetap sinkron</small></div></div>
  </div>;
}

const productFeatures = [
  ['01', 'Pesanan terorganisir', 'Simpan spesifikasi, tenggat, dan status setiap pesanan dalam satu tempat.', 'feature-large'],
  ['02', 'Alur produksi jelas', 'Bagi pekerjaan dan pantau progres dari persiapan sampai pesanan siap diambil.', ''],
  ['03', 'Pembayaran tercatat', 'Lihat uang muka, sisa tagihan, dan riwayat pembayaran dengan mudah.', ''],
  ['04', 'Dokumen siap pakai', 'Siapkan invoice pelanggan dan instruksi kerja untuk tim produksi.', ''],
];
const partners = [{ name: 'Duta Media', href: `${printCraftUrl}/#beranda`, initials: 'DM' }];

function PartnerCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (partners.length < 2) return undefined;
    const timer = window.setInterval(() => setActive(index => (index + 1) % partners.length), 3000);
    return () => window.clearInterval(timer);
  }, []);
  const partner = partners[active];
  return <section className="partner-carousel section-shell" aria-label="Mitra ThreadKarsa" aria-live={partners.length > 1 ? 'polite' : 'off'}>
    <div className="carousel-label"><span className="section-kicker">MITRA PENGEMBANGAN</span>{partners.length > 1 && <small>{`${String(active + 1).padStart(2, '0')} / ${String(partners.length).padStart(2, '0')}`}</small>}</div>
    <a className="carousel-partner" href={partner.href} key={partner.name}><span className="carousel-mark">{partner.initials}</span><b>{partner.name}</b></a>
    {partners.length > 1 && <div className="carousel-dots" aria-label="Pilih mitra">{partners.map((item, index) => <button key={item.name} type="button" aria-label={`Tampilkan ${item.name}`} aria-current={index === active ? 'true' : undefined} onClick={() => setActive(index)} />)}</div>}
  </section>;
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const isProduct = hash === '#/printcraft' || hash === '#/printcraft/fitur';
  const policyTitle = Object.hasOwn(policyTitles, hash) ? policyTitles[hash] : null;
  const isHome = !isProduct && !policyTitle;
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [locale, setLocale] = useState(() => {
    const saved = window.localStorage.getItem('threadkarsa-locale');
    return languageOptions.some(([code]) => code === saved) ? saved : 'id';
  });
  const [theme, setTheme] = useState(() => {
    const saved = window.localStorage.getItem('threadkarsa-theme');
    return ['system', 'light', 'dark'].includes(saved) ? saved : 'system';
  });
  const productMenuRef = useRef(null);
  const productButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  function closeNavigation() {
    setMenuOpen(false);
    setProductsOpen(false);
  }

  const localizedThemeNames = themeNames[locale] || themeNames.en;
  const renderPreferences = suffix => <div className="site-preferences">
    <label className="sr-only" htmlFor={`site-language-${suffix}`}>{locale === 'id' ? 'Bahasa' : 'Language'}</label>
    <span className="preference-field">
      <svg className="preference-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.25"/><path d="M2.9 10h14.2M10 2.75c2 2.05 3 4.47 3 7.25s-1 5.2-3 7.25c-2-2.05-3-4.47-3-7.25s1-5.2 3-7.25Z"/></svg>
      <svg className="preference-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3"/></svg>
      <select id={`site-language-${suffix}`} className="language-select" value={locale} onChange={event => setLocale(event.target.value)}>
        {languageOptions.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
      </select>
    </span>
    <label className="sr-only" htmlFor={`site-theme-${suffix}`}>{localizedThemeNames[0]}</label>
    <span className="preference-field">
      <svg className="preference-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        {theme === 'system' ? <><rect x="2.75" y="3.5" width="14.5" height="10.5" rx="1.7"/><path d="M7 17h6M10 14v3"/></> : theme === 'light' ? <><circle cx="10" cy="10" r="3.1"/><path d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2m14-5.8-1.4 1.4M5.6 14.4l-1.4 1.4m11.6 0-1.4-1.4M5.6 5.6 4.2 4.2"/></> : <path d="M15.9 12.9A7 7 0 0 1 7.1 4.1a7.25 7.25 0 1 0 8.8 8.8Z"/>}
      </svg>
      <svg className="preference-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3"/></svg>
      <select id={`site-theme-${suffix}`} className="theme-toggle" value={theme} onChange={event => setTheme(event.target.value)}>
        <option value="system">{localizedThemeNames[1]}</option><option value="light">{localizedThemeNames[2]}</option><option value="dark">{localizedThemeNames[3]}</option>
      </select>
    </span>
  </div>;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem('threadkarsa-locale', locale);
  }, [locale]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && media.matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    };
    apply();
    window.localStorage.setItem('threadkarsa-theme', theme);
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);

  useEffect(() => {
    const update = () => {
      setHash(window.location.hash);
      closeNavigation();
    };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  useEffect(() => {
    const updateScroll = () => setShowBackToTop(window.scrollY > 480);
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    document.title = policyTitle ? policyTitle + ' | ThreadKarsa' : isProduct ? 'PrintCraft | ThreadKarsa' : 'ThreadKarsa | Startup Produk Digital';
    const section = hash === '#/printcraft/fitur' ? 'fitur' : hash.slice(1);
    const target = document.getElementById(section);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, isProduct, policyTitle]);

  useEffect(() => {
    if (!menuOpen && !productsOpen) return;
    const onEscape = event => {
      if (event.key !== 'Escape') return;
      if (productsOpen) {
        setProductsOpen(false);
        productButtonRef.current?.focus();
      } else {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onOutsideClick = event => {
      if (!productMenuRef.current?.contains(event.target)) setProductsOpen(false);
    };
    document.addEventListener('keydown', onEscape);
    document.addEventListener('pointerdown', onOutsideClick);
    return () => {
      document.removeEventListener('keydown', onEscape);
      document.removeEventListener('pointerdown', onOutsideClick);
    };
  }, [menuOpen, productsOpen]);

  const onSubmit = event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get('whatsapp')).replace(/[\s()+-]/g, '');
    if (!/^(08\d{8,11}|628\d{8,11})$/.test(phone)) {
      form.elements.whatsapp.setCustomValidity('Gunakan nomor Indonesia yang diawali 08 atau +628.');
      form.reportValidity();
      return;
    }
    form.elements.whatsapp.setCustomValidity('');
    const message = `Halo ThreadKarsa, saya ingin menghubungi tim. Nama: ${data.get('nama')}. Organisasi: ${data.get('organisasi') || '-'}. Pesan: ${data.get('kebutuhan')}. WhatsApp: ${data.get('whatsapp')}.`;
    window.open(`https://wa.me/6289562115641?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormMessage('WhatsApp terbuka. Kirim pesan untuk menghubungi ThreadKarsa.');
  };

  return <>
    <a className="skip-link" href="#konten" onClick={event => {
      event.preventDefault();
      document.getElementById('konten')?.focus();
    }}>Lewati navigasi</a>
    <header className="site-header">
      <div className="nav-wrap">
        <a className="wordmark" href="#/home" aria-label="ThreadKarsa" onClick={closeNavigation}>
          <span className="brand-lockup" aria-hidden="true">
            <span className="brand-initial">
              <img className="brand-symbol" src={brandMark} alt="" width="128" height="128" />
            </span>
            <span>hreadkarsa</span>
          </span>
        </a>
        <button ref={menuButtonRef} className={menuOpen ? 'menu-toggle is-open' : 'menu-toggle'} type="button"
          aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          onClick={() => { setMenuOpen(!menuOpen); setProductsOpen(false); }}><span/><span/></button>
        <nav id="main-nav" className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Navigasi utama">
          <a className="nav-link" href="#/home" aria-current={isHome && ['', '#/home'].includes(hash) ? 'page' : undefined} onClick={closeNavigation}>Beranda</a>
          <div className={productsOpen ? 'product-menu-group is-open' : 'product-menu-group'} ref={productMenuRef}>
            <button ref={productButtonRef} className="nav-menu-trigger" type="button" data-current={isProduct}
              aria-expanded={productsOpen} aria-controls="product-dropdown" onClick={() => setProductsOpen(!productsOpen)}>
              Produk <span className="nav-chevron" aria-hidden="true"/>
            </button>
            <div className="product-dropdown" id="product-dropdown">
              <a className="product-option" href="#/printcraft" aria-current={isProduct ? 'page' : undefined} onClick={closeNavigation}>
                <span className="product-option-copy">
                  <b>PrintCraft</b>
                  <small>Sistem operasional untuk usaha sablon dan konveksi</small>
                </span>
                <span className="product-option-arrow" aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
          {isHome && <><a className="nav-link" href="#fitur" onClick={closeNavigation}>Fitur</a><a className="nav-link" href="#alur" onClick={closeNavigation}>Solusi</a><a className="nav-link" href="#mitra" onClick={closeNavigation}>Mitra</a><a className="nav-link" href="#faq" onClick={closeNavigation}>FAQ</a><a className="nav-login" href={`${printCraftUrl}/login`} onClick={closeNavigation}>Masuk</a></>}
          {!isHome && <a className="nav-link" href="#tentang" onClick={closeNavigation}>Tentang</a>}
          <a className="mobile-cta" href="#kontak" onClick={closeNavigation}>Kontak</a>
          {renderPreferences('mobile')}
        </nav>
        <div className="nav-actions">{renderPreferences('desktop')}<a className="button button-blue button-small" href="#kontak">Kontak</a></div>
      </div>
    </header>

    <main id="konten" tabIndex={-1}>
      {isHome && <>
        <section className="hero section-shell" id="beranda" aria-labelledby="home-title">
          <div className="hero-copy"><span className="eyebrow"><i aria-hidden="true"/> SOFTWARE BISNIS • DIBANGUN DI YOGYAKARTA</span><h1 id="home-title">Biar pesanan lancar. <span>Bisnis tumbuh.</span></h1><p>Kenalkan PrintCraft, workspace untuk usaha sablon dan konveksi agar pesanan, pembayaran, dan produksi bergerak dalam satu alur.</p><div className="hero-actions"><a className="button button-blue" href="#printcraft">Jelajahi PrintCraft</a><a className="button button-outline" href="#mitra">Kenali mitra kami</a></div><div className="hero-proof"><span>Dikembangkan bersama <b>Duta Media</b></span></div></div>
          <DashboardPreview/>
        </section>
        <section className="trust-strip" aria-label="PrintCraft dikembangkan bersama mitra"><div className="section-shell trust-inner"><span>DIRANCANG UNTUK KERJA NYATA</span><b>Usaha sablon</b><i/><b>Konveksi</b><i/><b>Tim produksi</b><i/><b>Multi-cabang</b></div></section>
        <section className="partner-section section-shell" id="mitra" aria-labelledby="partner-title"><div className="partner-copy"><span className="section-kicker">EARLY ADOPTER • MITRA PENGEMBANGAN</span><h2 id="partner-title">Dibangun dari kebutuhan usaha nyata.</h2><p>PrintCraft dikembangkan bersama Duta Media Sablon &amp; Konveksi di Yogyakarta. Alur kerja dan fiturnya tumbuh dari tantangan operasional sehari-hari.</p><a className="text-link" href={`${printCraftUrl}/#beranda`}>Kunjungi landing page Duta Media</a></div><div className="partner-card"><div className="partner-card-mark">DM</div><div><small>MITRA PENGEMBANGAN</small><h3>Duta Media</h3><p>Sablon, konveksi &amp; apparel</p></div></div></section>
        <section className="problem-section" id="tentang"><div className="section-shell problem-grid"><div><span className="section-kicker">LEBIH SEDERHANA, SETIAP HARI</span><h2>Kerjaan bertambah. Catatan jangan berantakan.</h2><p>Pesanan tersebar di chat, status produksi sulit dicari, pembayaran harus dihitung ulang. PrintCraft merapikan alur supaya tim tahu apa yang harus dilakukan berikutnya.</p></div><div className="problem-list"><article><span>01</span><div><b>Info pesanan tercecer</b><small>Spesifikasi dan revisi tersimpan di banyak percakapan.</small></div></article><article><span>02</span><div><b>Status produksi tidak terlihat</b><small>Tim perlu bertanya ulang untuk tahu progres pekerjaan.</small></div></article><article><span>03</span><div><b>Tagihan sulit dilacak</b><small>Uang muka dan sisa pembayaran perlu direkap manual.</small></div></article></div></div></section>
        <section className="features-section section-shell" id="fitur" aria-labelledby="features-title"><div className="section-heading"><div><span className="section-kicker">SATU WORKSPACE, ALUR LEBIH RAPI</span><h2 id="features-title">Semua yang tim butuhkan untuk terus bergerak.</h2></div><a className="text-link" href="#printcraft">Lihat produk PrintCraft</a></div><div className="feature-grid">{productFeatures.map(([number, title, copy, size]) => <article className={`feature-card ${size}`} key={number}><div className="feature-top"><span>{number}</span></div><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
        <section className="preview-section" id="demo"><div className="section-shell preview-grid"><div><span className="section-kicker">LIHAT CARA KERJANYA</span><h2>Dashboard yang bikin langkah berikutnya terasa jelas.</h2><p>Pesanan aktif, pembayaran, dan progres produksi terlihat sekilas. Coba demo untuk menjelajahi workspace PrintCraft.</p><div className="hero-actions"><a className="button button-blue" href={`${printCraftUrl}/login`}>Coba demo aplikasi</a><a className="button button-outline" href={`${printCraftUrl}/login`}>Masuk ke PrintCraft</a></div><small className="preview-caption">Akses demo memerlukan login.</small></div><div className="preview-mini"><DashboardPreview/></div></div></section>
        <section className="workflow-section section-shell" id="alur"><div className="section-heading"><div><span className="section-kicker">DARI ORDER KE SELESAI</span><h2>Alur kerja yang mudah diikuti seluruh tim.</h2></div></div><div className="workflow-grid"><article><span>01</span><h3>Catat pesanan</h3><p>Masukkan kebutuhan pelanggan, jumlah, bahan, dan tenggat.</p></article><article><span>02</span><h3>Siapkan produksi</h3><p>Bagikan instruksi kerja agar tim produksi punya acuan yang sama.</p></article><article><span>03</span><h3>Pantau sampai lunas</h3><p>Ikuti progres pekerjaan dan cek status pembayaran dalam satu alur.</p></article></div></section>
        <section className="case-section section-shell"><div className="case-art"><b>Duta Media</b><span>Sablon, konveksi &amp; apparel<br/>Mitra pengembangan PrintCraft</span></div><div className="case-copy"><span className="section-kicker">CERITA MITRA</span><h2>PrintCraft tumbuh bersama Duta Media.</h2><p>Bersama pelaku usaha sablon dan konveksi, kami merancang alur yang mengikuti cara kerja lapangan—dari pesanan masuk sampai produksi selesai.</p><a className="text-link" href={`${printCraftUrl}/#beranda`}>Lihat Duta Media</a></div></section>
        <section className="home-about" id="printcraft" aria-labelledby="about-title"><div className="section-shell home-about-grid"><div><span className="section-kicker">TENTANG THREADKARSA</span><h2 id="about-title">Platform digital yang tumbuh bersama usaha.</h2><p>ThreadKarsa membangun produk digital untuk membantu usaha bekerja lebih teratur. PrintCraft adalah produk pertama kami, dikembangkan dari kebutuhan nyata pelaku sablon dan konveksi.</p><a className="text-link" href="#kontak">Kenali ThreadKarsa</a></div><aside className="partner-tile" aria-label="Mitra pengembangan PrintCraft"><span aria-hidden="true">TK</span><div><b>ThreadKarsa × PrintCraft</b><small>Produk digital untuk operasional usaha</small></div></aside></div></section>
      </>}
      {isProduct && <>
        <header className="section-shell product-intro">
          <h1>PrintCraft</h1>
          <p>Sistem web untuk usaha sablon dan konveksi. Kelola pesanan, pengadaan kaos, pembayaran, serta dokumen pelanggan dan produksi.</p>
          <div className="hero-actions product-actions">
            <a className="button button-blue" href={`${printCraftUrl}/login`}>Coba demo aplikasi</a>
            <a className="button button-outline" href={`${printCraftUrl}/#beranda`}>Masuk ke mitra</a>
          </div>
        </header>
        <PrintCraftDemo/>
        <section className="section-shell product-details" aria-labelledby="details-title">
          <h2 id="details-title">Alur kerja di PrintCraft</h2>
          <dl>
            <div><dt>Pesanan dan pembayaran</dt><dd>Catat spesifikasi pesanan, pengadaan kaos, uang muka, dan sisa pembayaran.</dd></div>
            <div><dt>Dokumen pelanggan dan produksi</dt><dd>Siapkan invoice pelanggan dan instruksi kerja produksi tanpa nominal harga.</dd></div>
            <div><dt>Cabang dan rekap</dt><dd>Atur akses pemilik dan admin sesuai cabang, lalu pantau rekap usaha.</dd></div>
          </dl>
        </section>
      </>}
      {policyTitle && <SitePolicy route={hash}/>}
      {isHome && <>
      <section className="closing-cta section-shell"><div><span className="section-kicker">SIAP MERAPIKAN OPERASIONAL?</span><h2>Lihat bagaimana PrintCraft bekerja untuk tim Anda.</h2></div><div className="hero-actions"><a className="button button-blue" href={`${printCraftUrl}/login`}>Coba demo aplikasi</a><a className="button button-light" href="#kontak">Hubungi ThreadKarsa</a></div></section>
      <section className="faq-section section-shell" id="faq"><div className="faq-intro"><h2>Pertanyaan umum</h2></div><div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></section>

      <section className="contact-section section-shell" id="kontak">
        <div className="contact-intro">
          <span className="section-kicker">BICARAKAN KEBUTUHAN USAHA</span>
          <h2>Hubungi ThreadKarsa</h2>
          <p>Ceritakan alur kerja yang ingin dirapikan. Tim kami akan membantu membahas langkah yang cocok untuk usaha Anda.</p>
          <div className="contact-detail-list">
            <a className="contact-detail-card" href="mailto:threadkarsa@gmail.com"><span className="contact-detail-mark" aria-hidden="true">@</span><span><small>EMAIL</small><b>threadkarsa@gmail.com</b><em>Kirim pertanyaan lewat email</em></span><span className="contact-detail-arrow" aria-hidden="true">↗</span></a>
            <a className="contact-detail-card" href="https://wa.me/6289562115641" target="_blank" rel="noreferrer"><span className="contact-detail-mark contact-whatsapp" aria-hidden="true">WA</span><span><small>WHATSAPP</small><b>Hubungi tim ThreadKarsa</b><em>Diskusikan kebutuhan usaha Anda</em></span><span className="contact-detail-arrow" aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="contact-form-wrap">
          <div className="contact-form-heading"><span className="section-kicker">FORMULIR KONTAK</span><h3>Mulai percakapan</h3><p>Isi beberapa detail agar pesan yang diteruskan ke WhatsApp lebih jelas.</p></div>
          <form className="contact-form" onSubmit={onSubmit} onInput={event => { event.target.setCustomValidity?.(''); setFormMessage(''); }}><label>Nama<input name="nama" type="text" autoComplete="name" placeholder="Nama Anda" minLength="2" required/></label><label>Organisasi atau usaha <span className="optional">opsional</span><input name="organisasi" type="text" autoComplete="organization" placeholder="Nama organisasi"/></label><label>Nomor WhatsApp<input name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="08xxxxxxxxxx" required/></label><label>Pesan<textarea name="kebutuhan" rows="3" placeholder="Tulis pesan Anda" required/></label><button className="button button-blue" type="submit">Lanjut ke WhatsApp</button><p className="form-privacy">Isian diteruskan ke WhatsApp. <a href="#/privasi" target="_blank" rel="noopener">Kebijakan Privasi</a></p><p className="form-message" aria-live="polite">{formMessage}</p></form>
        </div>
      </section>
      <PartnerCarousel/>
      </>}
    </main>

    <footer className="site-footer">
      <div className="section-shell company-footer">
        <div className="footer-brand-column"><a className="wordmark" href="#/home" aria-label="ThreadKarsa"><span className="brand-lockup" aria-hidden="true"><span className="brand-initial"><img className="brand-symbol" src={brandMark} alt="" width="128" height="128"/></span><span>hreadkarsa</span></span></a><p>Tim produk digital dari Yogyakarta. Kami merancang perangkat lunak yang membantu bisnis bekerja dengan lebih teratur.</p><a className="footer-email" href="mailto:threadkarsa@gmail.com">threadkarsa@gmail.com</a></div>
        <div className="footer-column"><h3>Jelajahi</h3><a href="#fitur">Fitur PrintCraft</a><a href="#alur">Alur kerja</a><a href="#mitra">Mitra kami</a><a href="#faq">Pertanyaan umum</a></div>
        <div className="footer-column"><h3>Perusahaan</h3><a href="#tentang">Tentang ThreadKarsa</a><a href="#kontak">Hubungi tim</a><a href="#/ketentuan">Ketentuan situs</a><a href="#/privasi">Kebijakan privasi</a></div>
        <div className="footer-cta-card"><span>PRODUK UNGGULAN</span><b>PrintCraft</b><small>Workspace untuk usaha sablon &amp; konveksi.</small><a href="#printcraft">Kenali produknya</a></div>
      </div>
      <div className="section-shell footer-bottom"><span>&copy; {new Date().getFullYear()} ThreadKarsa · Dibuat di Yogyakarta</span><span className="footer-bottom-note">Produk digital, dikembangkan bersama mitra usaha.</span></div>
    </footer>
    {showBackToTop && <button className="back-to-top" type="button" aria-label="Kembali ke atas" title="Kembali ke atas" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><span aria-hidden="true">↑</span></button>}
  </>;
}

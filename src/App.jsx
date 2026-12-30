import React, { useEffect, useRef, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig, m } from 'motion/react';
import brandMark from '../assets/threadkarsa-mark.png';

import PrintCraftDemo from './PrintCraftDemo.jsx';
import SitePolicy, { policyTitles } from './SitePolicy.jsx';
import { getMessages } from './i18n.js';

const printCraftUrl = (import.meta.env.VITE_PRINTCRAFT_URL || 'https://dutamedia-printcraft.vercel.app').replace(/\/$/, '');
const messages = getMessages('id');

const faqs = [
  ['Apa itu ThreadKarsa?', 'ThreadKarsa adalah startup yang merancang dan membangun produk digital untuk menyelesaikan kebutuhan nyata.'],
  ['Apa yang sedang dibangun ThreadKarsa?', 'Kami sedang mengembangkan produk digital. Informasi tiap produk tersedia terpisah melalui menu Produk.'],
  ['Bagaimana cara berdiskusi dengan tim?', 'Hubungi kami lewat email atau formulir di halaman ini.'],
];

function ContactSection({ onSubmit, formMessage, product = false }) {
  return <m.section className="contact-section section-shell" id="kontak" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.42, ease: 'easeOut' }}>
    <div className="contact-intro">
      <h2>{product ? 'Tertarik mencoba PrintCraft?' : 'Hubungi ThreadKarsa'}</h2>
      <p>{product ? 'Kirim permintaan demo. Tim kami akan menghubungi Anda untuk membahas kebutuhan usaha.' : 'Kirim pertanyaan atau ceritakan kebutuhan usaha Anda.'}</p>
      <a href="mailto:threadkarsa@gmail.com">threadkarsa@gmail.com</a>
    </div>
    <div className="contact-form-wrap">
      <form className="contact-form" onSubmit={onSubmit} onInput={event => { event.target.setCustomValidity?.(''); }}>
        {product && <input type="hidden" name="produk" value="PrintCraft" />}
        <label>Nama<input name="nama" type="text" autoComplete="name" placeholder="Nama Anda" minLength="2" required/></label>
        <label>Organisasi atau usaha <span className="optional">opsional</span><input name="organisasi" type="text" autoComplete="organization" placeholder="Nama organisasi"/></label>
        <label>Nomor WhatsApp<input name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="08xxxxxxxxxx" required/></label>
        <label>Pesan<textarea name="kebutuhan" rows="3" placeholder={product ? 'Ceritakan kebutuhan demo PrintCraft' : 'Tulis pesan Anda'} required/></label>
        <button className="button button-blue" type="submit">Lanjut ke WhatsApp</button>
        <p className="form-privacy">Isian diteruskan ke WhatsApp. <a href="#/privasi" target="_blank" rel="noopener">Kebijakan Privasi</a></p>
        <p className="form-message" aria-live="polite">{formMessage}</p>
      </form>
    </div>
  </m.section>;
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
  const productMenuRef = useRef(null);
  const productButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  function closeNavigation() {
    setMenuOpen(false);
    setProductsOpen(false);
  }

  function scrollToContact(event) {
    event.preventDefault();
    closeNavigation();
    document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  useEffect(() => {
    document.documentElement.lang = 'id';
    document.documentElement.dir = 'ltr';
    document.documentElement.style.colorScheme = 'light';
    document.documentElement.dataset.theme = 'light';
  }, []);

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
    const product = data.get('produk');
    const message = `Halo ThreadKarsa, saya ingin ${product ? `meminta demo ${product}` : 'menghubungi tim'}. Nama: ${data.get('nama')}. Organisasi: ${data.get('organisasi') || '-'}. Pesan: ${data.get('kebutuhan')}. WhatsApp: ${data.get('whatsapp')}.`;
    window.open(`https://wa.me/6289562115641?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormMessage('WhatsApp terbuka. Kirim pesan untuk menghubungi ThreadKarsa.');
  };

  return <MotionConfig reducedMotion="user"><LazyMotion features={domAnimation}><div className="page-frame">
    <div className="frame-meta frame-meta-top"><span>#threadkarsa</span><span>Startup produk digital · Yogyakarta</span></div>
    <div className="page-paper">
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
          {isHome && <><a className="nav-link" href="#tentang" onClick={closeNavigation}>Tentang</a><a className="nav-link" href="#cara-kerja" onClick={closeNavigation}>Cara kami</a><a className="nav-link" href="#arah" onClick={closeNavigation}>Arah kami</a><a className="nav-link" href="#faq" onClick={closeNavigation}>FAQ</a></>}
          {!isHome && <a className="nav-link" href="#tentang" onClick={closeNavigation}>Tentang</a>}
          <a className="mobile-cta" href="#kontak" onClick={scrollToContact}>Kontak</a>
        </nav>
        <div className="nav-actions"><a className="button button-blue button-small" href="#kontak" onClick={scrollToContact}>Kontak</a></div>
      </div>
    </header>

    <main id="konten" tabIndex={-1}>
      {isHome && <>
        <section className="hero section-shell company-hero" id="beranda" aria-labelledby="home-title">
          <m.div className="hero-copy" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, ease: 'easeOut' }}><h1 id="home-title">Kami membangun <span>produk digital</span> untuk kebutuhan nyata.</h1><p>ThreadKarsa adalah tim startup yang merancang perangkat lunak dengan memahami pekerjaan sehari-hari orang dan bisnis yang menggunakannya.</p><div className="hero-actions"><a className="button button-blue hero-primary" href="#tentang">Kenali ThreadKarsa <span className="button-arrow" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></span></a><a className="button button-outline" href="#kontak">Hubungi tim kami</a></div></m.div>
          <div className="company-hero-art" aria-hidden="true">
            <m.div className="hero-product-board" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}>
              <div className="hero-board-top"><span className="hero-board-mark">TK</span><span>ThreadKarsa <i>Product studio</i></span><b/></div>
              <div className="hero-board-heading"><span>Alur produk</span></div>
              <p>Mengubah kebutuhan menjadi produk yang berguna.</p>
              <div className="hero-board-flow"><span>Dengar</span><i/><span>Pahami</span><i/><span>Rancang</span><i/><span>Bangun</span></div>
              <div className="hero-board-bottom"><span><i/> Cara kami bekerja</span><b>Yogyakarta</b></div>
            </m.div>
          </div>
        </section>
        <section className="company-section" id="tentang"><span className="section-kicker">Tentang ThreadKarsa</span><div className="company-section-grid"><h2>Produk digital yang berangkat dari kebutuhan nyata.</h2><p>ThreadKarsa adalah startup dari Yogyakarta yang membangun perangkat lunak untuk membantu pekerjaan sehari-hari terasa lebih jelas dan teratur.</p></div></section>
        <m.section className="category-panel section-shell" id="arah" aria-labelledby="category-title" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.42, ease: 'easeOut' }}><h2 id="category-title">Yang membentuk cara kami bekerja</h2><div className="category-grid">
          <article className="category-card category-card-one"><h3>Dengar kebutuhan</h3><div className="category-art" aria-hidden="true"><svg viewBox="0 0 72 72"><path d="M13 18h36a9 9 0 0 1 9 9v13a9 9 0 0 1-9 9H31L18 60v-11a9 9 0 0 1-5-8V27a9 9 0 0 1 9-9Z"/><circle cx="27" cy="34" r="2"/><circle cx="36" cy="34" r="2"/><circle cx="45" cy="34" r="2"/></svg></div><small>Mulai dari keseharian</small></article>
          <article className="category-card category-card-two"><h3>Pahami masalah</h3><div className="category-art category-art-focus" aria-hidden="true"><svg viewBox="0 0 72 72"><circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="11"/><circle cx="32" cy="32" r="3"/><path d="m47 47 13 13"/></svg></div><small>Cari inti persoalan</small></article>
          <article className="category-card category-card-three"><h3>Rancang solusi</h3><div className="category-art category-art-build" aria-hidden="true"><svg viewBox="0 0 72 72"><rect x="13" y="14" width="20" height="20" rx="5"/><rect x="39" y="14" width="20" height="20" rx="5"/><rect x="13" y="40" width="20" height="20" rx="5"/><path d="M40 50h18m-7-7 7 7-7 7"/></svg></div><small>Buat alur yang jelas</small></article>
          <article className="category-card category-card-four"><h3>Kembangkan produk</h3><div className="category-art category-art-grow" aria-hidden="true"><svg viewBox="0 0 72 72"><path d="M14 53 30 37l10 9 18-22"/><path d="M43 24h15v15"/><circle cx="14" cy="53" r="3"/><circle cx="30" cy="37" r="3"/><circle cx="40" cy="46" r="3"/></svg></div><small>Perbaiki dari penggunaan</small></article>
        </div></m.section>
        <section className="company-section company-approach" id="cara-kerja">
          <div className="section-heading"><span className="section-kicker">Cara kami membangun</span><h2>Kenali pendekatan ThreadKarsa</h2><a className="text-link" href="#kontak">Diskusi dengan tim</a></div>
          <ol className="approach-list">
            <li><span>1</span><div><h3>Berangkat dari lapangan</h3><p>Kami belajar dari orang yang menjalani pekerjaannya langsung sebelum menentukan apa yang perlu dibuat.</p></div></li>
            <li><span>2</span><div><h3>Buat yang mudah dipakai</h3><p>Setiap alur dirancang agar tujuan, langkah, dan informasi penting mudah dipahami.</p></div></li>
            <li><span>3</span><div><h3>Terus belajar dari penggunaan</h3><p>Produk dirawat dan diperbaiki seiring kebutuhan berkembang dan pengalaman bertambah.</p></div></li>
          </ol>
        </section>
      </>}
      {isProduct && <>
        <m.header className="section-shell product-intro" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, ease: 'easeOut' }}>
          <h1>PrintCraft</h1>
          <p>Sistem web untuk usaha sablon dan konveksi. Kelola pesanan, pengadaan kaos, pembayaran, serta dokumen pelanggan dan produksi.</p>
          <div className="hero-actions product-actions">
            <a className="button button-blue" href="#kontak" onClick={scrollToContact}>Coba demo aplikasi</a>
            <a className="button button-outline" href={`${printCraftUrl}/#beranda`}>Masuk ke mitra</a>
          </div>
        </m.header>
        <PrintCraftDemo locale="id" t={messages}/>
        <section className="section-shell product-details" aria-labelledby="details-title">
          <h2 id="details-title">Alur kerja di PrintCraft</h2>
          <dl>
            <div><dt>Pesanan dan pembayaran</dt><dd>Catat spesifikasi pesanan, pengadaan kaos, uang muka, dan sisa pembayaran.</dd></div>
            <div><dt>Dokumen pelanggan dan produksi</dt><dd>Siapkan invoice pelanggan dan instruksi kerja produksi tanpa nominal harga.</dd></div>
            <div><dt>Cabang dan rekap</dt><dd>Atur akses pemilik dan admin sesuai cabang, lalu pantau rekap usaha.</dd></div>
          </dl>
        </section>
      </>}
      {policyTitle && <SitePolicy route={hash} t={messages}/>}
      {(isHome || isProduct) && <>
        {isHome && <>
          <section className="faq-section section-shell" id="faq"><div className="faq-intro"><h2>Pertanyaan umum</h2></div><div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></section>
        </>}
        <ContactSection onSubmit={onSubmit} formMessage={formMessage} product={isProduct}/>
      </>}
    </main>

    <footer className="site-footer">
      <div className="section-shell company-footer">
        <div className="footer-brand-column"><a className="wordmark" href="#/home" aria-label="ThreadKarsa"><span className="brand-lockup" aria-hidden="true"><span className="brand-initial"><img className="brand-symbol" src={brandMark} alt="" width="128" height="128"/></span><span>hreadkarsa</span></span></a><p>Kami merancang dan membangun produk digital dari kebutuhan nyata.</p><span className="footer-location"><i/> Yogyakarta, Indonesia</span></div>
        <div className="footer-link-groups">
          <div className="footer-column"><h3>Jelajahi</h3><a href="#tentang">Tentang kami</a><a href="#cara-kerja">Cara kami bekerja</a><a href="#arah">Prinsip kami</a><a href="#faq">Pertanyaan umum</a></div>
          <div className="footer-column"><h3>Produk</h3><a href="#/printcraft">PrintCraft</a><a href="#kontak" onClick={scrollToContact}>Diskusi produk</a></div>
        </div>
        <div className="footer-cta-card"><span>Ada yang ingin dibangun?</span><b>Mari mulai dari kebutuhan Anda</b><small>Ceritakan tantangan atau ide produk digital kepada tim kami</small><a className="footer-contact-link" href="#kontak" onClick={scrollToContact}>Mulai diskusi <span aria-hidden="true">↗</span></a></div>
      </div>
      <div className="section-shell footer-bottom"><span>&copy; {new Date().getFullYear()} ThreadKarsa</span><a href="mailto:threadkarsa@gmail.com">threadkarsa@gmail.com</a><div><a href="#/ketentuan">Ketentuan situs</a><a href="#/privasi">Kebijakan privasi</a></div></div>
    </footer>
    {showBackToTop && <button className="back-to-top" type="button" aria-label="Kembali ke atas" title="Kembali ke atas" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><span aria-hidden="true">↑</span></button>}
    </div>
    <div className="frame-meta frame-meta-bottom"><span>Tim produk digital</span><span>{new Date().getFullYear()} · ThreadKarsa</span></div>
    </div></LazyMotion></MotionConfig>;
}

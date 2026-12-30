import React, { useEffect, useRef, useState } from 'react';
import brandMark from '../assets/threadkarsa-mark.png';
import teamArt from '../assets/printcraft-team-3d.png';

import PrintCraftDemo from './PrintCraftDemo.jsx';
import SitePolicy, { policyTitles } from './SitePolicy.jsx';

const faqs = [
  ['Apa itu ThreadKarsa?', 'ThreadKarsa adalah startup pengembang produk digital di Yogyakarta.'],
  ['Bagaimana cara menghubungi ThreadKarsa?', 'Kirim pesan melalui formulir kontak atau email threadkarsa@gmail.com.'],
];
function HeroArt() {
  const [status, setStatus] = useState('loading');
  return <div className="hero-art-wrap" data-status={status}>
    <img src={teamArt} alt="Ilustrasi tim dengan ponsel" width="1536" height="1024"
      onLoad={() => setStatus('ready')} onError={() => setStatus('unavailable')} />
  </div>;
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const isProduct = hash === '#/printcraft' || hash === '#/printcraft/fitur';
  const policyTitle = Object.hasOwn(policyTitles, hash) ? policyTitles[hash] : null;
  const isHome = !isProduct && !policyTitle;
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const productMenuRef = useRef(null);
  const productButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  function closeNavigation() {
    setMenuOpen(false);
    setProductsOpen(false);
  }

  useEffect(() => {
    const update = () => {
      setHash(window.location.hash);
      closeNavigation();
    };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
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
          <a className="nav-link" href="#tentang" onClick={closeNavigation}>Tentang</a>
          <a className="mobile-cta" href="#kontak" onClick={closeNavigation}>Kontak</a>
        </nav>
        <div className="nav-actions"><a className="button button-blue button-small" href="#kontak">Kontak</a></div>
      </div>
    </header>

    <main id="konten" tabIndex={-1}>
      {isHome && <>
        <section className="hero section-shell" id="beranda" aria-labelledby="home-title">
          <div className="hero-copy">
            <span className="eyebrow"><i aria-hidden="true"/> Startup dari Yogyakarta</span>
            <h1 id="home-title">Produk digital untuk <span>operasional usaha</span></h1>
            <p>ThreadKarsa mengembangkan sistem untuk membantu tim usaha mencatat, mengelola, dan memantau pekerjaan sehari-hari.</p>
            <div className="hero-actions">
              <a className="button button-blue" href="#tentang">Tentang ThreadKarsa</a>
              <a className="button button-outline" href="#kontak">Hubungi kami</a>
            </div>
          </div>
          <HeroArt/>
        </section>

        <section className="home-about" id="tentang" aria-labelledby="about-title">
          <div className="section-shell home-about-grid">
            <div>
              <h2 id="about-title">Cara kami mengembangkan produk</h2>
              <p>Kami mulai dengan memahami bagaimana tim mencatat informasi, membagi tugas, dan menyiapkan dokumen. Masukan dari mitra membantu kami memilih bagian yang perlu disederhanakan.</p>
            </div>
            <aside className="partner-tile" aria-label="Mitra uji coba">
              <span aria-hidden="true">DM</span>
              <div><b>Duta Media Sablon &amp; Konveksi</b><small>Mitra uji coba di Yogyakarta</small></div>
            </aside>
          </div>
        </section>
      </>}
      {isProduct && <>
        <header className="section-shell product-intro">
          <h1>PrintCraft</h1>
          <p>Sistem web untuk usaha sablon dan konveksi. Kelola pesanan, pengadaan kaos, pembayaran, serta dokumen pelanggan dan produksi.</p>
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
      <section className="faq-section section-shell" id="faq"><div className="faq-intro"><h2>Pertanyaan umum</h2></div><div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></section>

      <section className="contact-section section-shell" id="kontak"><div className="contact-intro"><h2>Hubungi ThreadKarsa</h2><p>Kirim pertanyaan atau ceritakan kebutuhan usaha Anda.</p><a href="mailto:threadkarsa@gmail.com">threadkarsa@gmail.com</a></div><div className="contact-form-wrap"><form className="contact-form" onSubmit={onSubmit} onInput={event => { event.target.setCustomValidity?.(''); setFormMessage(''); }}><label>Nama<input name="nama" type="text" autoComplete="name" placeholder="Nama Anda" minLength="2" required/></label><label>Organisasi atau usaha <span className="optional">opsional</span><input name="organisasi" type="text" autoComplete="organization" placeholder="Nama organisasi"/></label><label>Nomor WhatsApp<input name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="08xxxxxxxxxx" required/></label><label>Pesan<textarea name="kebutuhan" rows="3" placeholder="Tulis pesan Anda" required/></label><button className="button button-blue" type="submit">Lanjut ke WhatsApp</button><p className="form-privacy">Isian diteruskan ke WhatsApp. <a href="#/privasi" target="_blank" rel="noopener">Kebijakan Privasi</a></p><p className="form-message" aria-live="polite">{formMessage}</p></form></div></section>
      </>}
    </main>

    <footer className="site-footer">
      <div className="section-shell footer-bottom">
        <span>&copy; 2026 ThreadKarsa</span>
        <div className="footer-links">
          <a href="#/ketentuan">Ketentuan Situs</a>
          <a href="#/privasi">Kebijakan Privasi</a>
          <a href="#kontak">Kontak</a>
        </div>
      </div>
    </footer>
  </>;
}

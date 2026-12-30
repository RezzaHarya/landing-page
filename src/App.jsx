import React, { useEffect, useRef, useState } from 'react';
import brandMark from '../assets/threadkarsa-mark.png';

import PrintCraftDemo from './PrintCraftDemo.jsx';
import SitePolicy, { policyTitles } from './SitePolicy.jsx';
import { getMessages, languageOptions } from './i18n.js';

const printCraftUrl = (import.meta.env.VITE_PRINTCRAFT_URL || 'https://dutamedia-printcraft.vercel.app').replace(/\/$/, '');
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
function DashboardPreview({ t }) {
  return <div className="dashboard-scene" aria-label="Pratinjau dashboard PrintCraft" role="img">
    <div className="preview-glow" />
    <div className="dashboard-window">
      <div className="dash-top"><span className="dash-brand"><i /> PrintCraft</span><span className="dash-user">DM</span></div>
      <div className="dash-body"><aside className="dash-sidebar"><i/><i/><i/><i/><i/></aside><div className="dash-content">
        <div className="dash-heading"><div><small>{t.dashOverview}</small><b>{t.dashTitle}</b></div><span>{t.dashToday}⌄</span></div>
        <div className="dash-stats"><div><small>{t.dashActive}</small><b>24</b><em>{t.dashMonth}</em></div><div><small>{t.dashProduction}</small><b>08</b><em className="gold">{t.dashWatch}</em></div><div><small>{t.dashPayment}</small><b>Rp 18,4 jt</b><em>{t.dashMonthUp}</em></div></div>
        <div className="dash-lower"><div className="dash-chart"><div className="dash-card-title">{t.dashActivity} <small>{t.dashWeek}</small></div><div className="chart-bars">{[32,54,43,71,49,82,64,94,58,75,48,68].map((height, i) => <i key={i} style={{'--bar': `${height}%`}} />)}</div></div><div className="dash-orders"><div className="dash-card-title">{t.dashRecent}</div><p><i/> {t.dashItemA} <b>{t.statusProduction}</b></p><p><i/> {t.dashItemB} <b className="gold">{t.statusDeposit}</b></p><p><i/> {t.dashItemC} <b>{t.statusDone}</b></p></div></div>
      </div></div>
    </div>
    <div className="float-note note-orders"><div><b>{t.dashOrder}</b><small>{t.dashOrderHelp}</small></div></div>
    <div className="float-note note-production"><div><b>{t.dashTracked}</b><small>{t.dashTrackedHelp}</small></div></div>
  </div>;
}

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
  const t = getMessages(locale);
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
    document.documentElement.lang = locale.replace('_', '-');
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
    document.title = policyTitle ? `${hash === '#/privasi' ? t.policyPrivacy : t.policyTerms} | ThreadKarsa` : isProduct ? 'PrintCraft | ThreadKarsa' : `ThreadKarsa | ${t.siteTitle}`;
    const section = hash === '#/printcraft/fitur' ? 'fitur' : hash.slice(1);
    const target = document.getElementById(section);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, isProduct, policyTitle, locale]);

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
      form.elements.whatsapp.setCustomValidity(t.invalidPhone || 'Use an Indonesian number starting with 08 or +628.');
      form.reportValidity();
      return;
    }
    form.elements.whatsapp.setCustomValidity('');
    const message = `${t.whatsappGreeting} ${t.name}: ${data.get('nama')}. ${t.whatsappOrg}: ${data.get('organisasi') || '-'}. ${t.whatsappMessage}: ${data.get('kebutuhan')}. ${t.whatsappPhone}: ${data.get('whatsapp')}.`;
    window.open(`https://wa.me/6289562115641?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormMessage(t.sentStatus || 'WhatsApp is open. Send the message to contact ThreadKarsa.');
  };

  return <>
    <a className="skip-link" href="#konten" onClick={event => {
      event.preventDefault();
      document.getElementById('konten')?.focus();
    }}>{t.skip}</a>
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
        <nav id="main-nav" className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label={t.nav[0]}>
          <a className="nav-link" href="#/home" aria-current={isHome && ['', '#/home'].includes(hash) ? 'page' : undefined} onClick={closeNavigation}>{t.nav[0]}</a>
          <div className={productsOpen ? 'product-menu-group is-open' : 'product-menu-group'} ref={productMenuRef}>
            <button ref={productButtonRef} className="nav-menu-trigger" type="button" data-current={isProduct}
              aria-expanded={productsOpen} aria-controls="product-dropdown" onClick={() => setProductsOpen(!productsOpen)}>
              {t.nav[1]} <span className="nav-chevron" aria-hidden="true"/>
            </button>
            <div className="product-dropdown" id="product-dropdown">
              <a className="product-option" href="#/printcraft" aria-current={isProduct ? 'page' : undefined} onClick={closeNavigation}>
                <span className="product-option-copy">
                  <b>PrintCraft</b>
                  <small>{t.productBody}</small>
                </span>
              </a>
            </div>
          </div>
          {isHome && <><a className="nav-link" href="#fitur" onClick={closeNavigation}>{t.nav[2]}</a><a className="nav-link" href="#alur" onClick={closeNavigation}>{t.nav[3]}</a><a className="nav-link" href="#mitra" onClick={closeNavigation}>{t.nav[4]}</a><a className="nav-link" href="#faq" onClick={closeNavigation}>{t.nav[5]}</a><a className="nav-login" href={`${printCraftUrl}/login`} onClick={closeNavigation}>{t.nav[7]}</a></>}
          {!isHome && <a className="nav-link" href="#tentang" onClick={closeNavigation}>{t.nav[6]}</a>}
          <a className="mobile-cta" href="#kontak" onClick={closeNavigation}>{t.nav[8]}</a>
          {renderPreferences('mobile')}
        </nav>
        <div className="nav-actions">{renderPreferences('desktop')}<a className="button button-blue button-small" href="#kontak">Kontak</a></div>
      </div>
    </header>

    <main id="konten" tabIndex={-1}>
      {isHome && <>
        <section className="hero section-shell" id="beranda" aria-labelledby="home-title">
          <div className="hero-copy"><span className="eyebrow"><i aria-hidden="true"/> {t.heroKicker}</span><h1 id="home-title">{t.heroTitle.split('||')[0]} <span>{t.heroTitle.split('||')[1]}</span></h1><p>{t.heroBody}</p><div className="hero-actions"><a className="button button-blue" href="#printcraft">{t.explore}</a><a className="button button-outline" href="#mitra">{t.meetPartner}</a></div><div className="hero-proof"><span>{t.developed} <b>Duta Media</b></span></div></div>
          <DashboardPreview t={t}/>
        </section>
        <section className="trust-strip" aria-label={t.trust[0]}><div className="section-shell trust-inner">{t.trust.map((item,index)=> index===0 ? <span key={item}>{item}</span> : <React.Fragment key={item}><b>{item}</b>{index < t.trust.length-1 && <i/>}</React.Fragment>)}</div></section>
        <section className="partner-section section-shell" id="mitra" aria-labelledby="partner-title"><div className="partner-copy"><span className="section-kicker">{t.partnerKicker}</span><h2 id="partner-title">{t.partnerTitle}</h2><p>{t.partnerBody}</p><a className="text-link" href={`${printCraftUrl}/#beranda`}>{t.partnerLink}</a></div><div className="partner-card"><div className="partner-card-mark">DM</div><div><small>{t.partnerRole}</small><h3>Duta Media</h3><p>{t.partnerDesc}</p></div></div></section>
        <section className="problem-section" id="tentang"><div className="section-shell problem-grid"><div><span className="section-kicker">{t.problemKicker}</span><h2>{t.problemTitle}</h2><p>{t.problemBody}</p></div><div className="problem-list">{t.problems.map(([title,copy],index)=><article key={title}><span>{String(index+1).padStart(2,'0')}</span><div><b>{title}</b><small>{copy}</small></div></article>)}</div></div></section>
        <section className="features-section section-shell" id="fitur" aria-labelledby="features-title"><div className="section-heading"><div><span className="section-kicker">{t.featureKicker}</span><h2 id="features-title">{t.featureTitle}</h2></div><a className="text-link" href="#printcraft">{t.featureLink}</a></div><div className="feature-grid">{t.features.map(([title, copy],index) => <article className={`feature-card ${index===0?'feature-large':''}`} key={title}><div className="feature-top"><span>{String(index+1).padStart(2,'0')}</span></div><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
        <section className="preview-section" id="demo"><div className="section-shell preview-grid"><div><span className="section-kicker">{t.previewKicker}</span><h2>{t.previewTitle}</h2><p>{t.previewBody}</p><div className="hero-actions"><a className="button button-blue" href={`${printCraftUrl}/login`}>{t.demo}</a><a className="button button-outline" href={`${printCraftUrl}/login`}>{t.enter}</a></div><small className="preview-caption">{t.demoNote}</small></div><div className="preview-mini"><DashboardPreview t={t}/></div></div></section>
        <section className="workflow-section section-shell" id="alur"><div className="section-heading"><div><span className="section-kicker">{t.workflowKicker}</span><h2>{t.workflowTitle}</h2></div></div><div className="workflow-grid">{t.workflow.map(([title,copy],index)=><article key={title}><span>{String(index+1).padStart(2,'0')}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
        <section className="case-section section-shell"><div className="case-art"><b>Duta Media</b><span>{t.partnerDesc}<br/>{t.partnerRole}</span></div><div className="case-copy"><span className="section-kicker">{t.storyKicker}</span><h2>{t.storyTitle}</h2><p>{t.storyBody}</p><a className="text-link" href={`${printCraftUrl}/#beranda`}>{t.storyLink}</a></div></section>
        <section className="home-about" id="printcraft" aria-labelledby="about-title"><div className="section-shell home-about-grid"><div><span className="section-kicker">{t.aboutKicker}</span><h2 id="about-title">{t.aboutTitle}</h2><p>{t.aboutBody}</p><a className="text-link" href="#kontak">{t.aboutLink}</a></div><aside className="partner-tile" aria-label={t.aboutKicker}><span aria-hidden="true">TK</span><div><b>ThreadKarsa × PrintCraft</b><small>{t.aboutTile}</small></div></aside></div></section>
      </>}
      {isProduct && <>
        <header className="section-shell product-intro">
          <h1>{t.productTitle}</h1>
          <p>{t.productBody}</p>
          <div className="hero-actions product-actions">
            <a className="button button-blue" href={`${printCraftUrl}/login`}>{t.demo}</a>
            <a className="button button-outline" href={`${printCraftUrl}/#beranda`}>{t.meetPartner}</a>
          </div>
        </header>
        <PrintCraftDemo locale={locale} t={t}/>
        <section className="section-shell product-details" aria-labelledby="details-title">
          <h2 id="details-title">{t.productDetails}</h2>
          <dl>
            {t.productRows.map(([title,copy])=><div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}
          </dl>
        </section>
      </>}
      {policyTitle && <SitePolicy route={hash} locale={locale} t={t}/>}
      {isHome && <>
      <section className="closing-cta section-shell"><div><span className="section-kicker">{t.ctaKicker}</span><h2>{t.ctaTitle}</h2></div><div className="hero-actions"><a className="button button-blue" href={`${printCraftUrl}/login`}>{t.demo}</a><a className="button button-light" href="#kontak">{t.contactUs}</a></div></section>
      <section className="faq-section section-shell" id="faq"><div className="faq-intro"><h2>{t.faqTitle}</h2></div><div className="faq-list">{t.faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></section>

      <section className="contact-section section-shell" id="kontak">
        <div className="contact-intro">
          <span className="section-kicker">{t.contactKicker}</span>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactBody}</p>
          <div className="contact-detail-list">
            <a className="contact-detail-card" href="mailto:threadkarsa@gmail.com"><span className="contact-detail-mark" aria-hidden="true">@</span><span><small>{t.emailLabel}</small><b>threadkarsa@gmail.com</b><em>{t.emailHelp}</em></span></a>
            <a className="contact-detail-card" href="https://wa.me/6289562115641" target="_blank" rel="noreferrer"><span className="contact-detail-mark contact-whatsapp" aria-hidden="true">WA</span><span><small>{t.waLabel}</small><b>{t.waTitle}</b><em>{t.waHelp}</em></span></a>
          </div>
        </div>
        <div className="contact-form-wrap">
          <div className="contact-form-heading"><span className="section-kicker">{t.formKicker}</span><h3>{t.formTitle}</h3><p>{t.formBody}</p></div>
          <form className="contact-form" onSubmit={onSubmit} onInput={event => { event.target.setCustomValidity?.(''); setFormMessage(''); }}><label>{t.name}<input name="nama" type="text" autoComplete="name" placeholder={t.namePlaceholder} minLength="2" required/></label><label>{t.org} <span className="optional">{t.optional}</span><input name="organisasi" type="text" autoComplete="organization" placeholder={t.orgPlaceholder}/></label><label>{t.phone}<input name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="08xxxxxxxxxx" required/></label><label>{t.message}<textarea name="kebutuhan" rows="3" placeholder={t.messagePlaceholder} required/></label><button className="button button-blue" type="submit">{t.send}</button><p className="form-privacy">{t.privacyNote} <a href="#/privasi" target="_blank" rel="noopener">{t.privacy}</a></p><p className="form-message" aria-live="polite">{formMessage}</p></form>
        </div>
      </section>
      <PartnerCarousel/>
      </>}
    </main>

    <footer className="site-footer">
      <div className="section-shell company-footer">
        <div className="footer-brand-column"><a className="wordmark" href="#/home" aria-label="ThreadKarsa"><span className="brand-lockup" aria-hidden="true"><span className="brand-initial"><img className="brand-symbol" src={brandMark} alt="" width="128" height="128"/></span><span>hreadkarsa</span></span></a><p>{t.footerAbout}</p><a className="footer-email" href="mailto:threadkarsa@gmail.com">threadkarsa@gmail.com</a></div>
        <div className="footer-column"><h3>{t.exploreTitle}</h3><a href="#fitur">{t.footerFeatures}</a><a href="#alur">{t.workflowLink}</a><a href="#mitra">{t.partnerLinkShort}</a><a href="#faq">{t.questions}</a></div>
        <div className="footer-column"><h3>{t.company}</h3><a href="#tentang">{t.aboutLink}</a><a href="#kontak">{t.contactUs}</a><a href="#/ketentuan">{t.terms}</a><a href="#/privasi">{t.privacy}</a></div>
        <div className="footer-cta-card"><span>{t.featuredProduct}</span><b>PrintCraft</b><small>{t.productDesc}</small><a href="#printcraft">{t.productLink}</a></div>
      </div>
      <div className="section-shell footer-bottom"><span>&copy; {new Date().getFullYear()} ThreadKarsa · Yogyakarta</span><span className="footer-bottom-note">{t.footerNote}</span></div>
    </footer>
    {showBackToTop && <button className="back-to-top" type="button" aria-label="Kembali ke atas" title="Kembali ke atas" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><span>Atas</span></button>}
  </>;
}

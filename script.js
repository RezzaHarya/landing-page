'use strict';

// Edit public contact details here. HTML contact links also work without JavaScript.
const SITE_CONFIG = Object.freeze({
  whatsapp: '6289562115641',
  email: 'threadkarsa@gmail.com',
  brand: 'ThreadKarsa',
  product: 'PrintCraft',
});

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu(returnFocus = false) {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Buka menu navigasi');
  navigation.classList.remove('nav-open');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  navigation.classList.toggle('nav-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const rotatingPhrase = document.querySelector('[data-rotating-phrase]');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (rotatingPhrase && !reduceMotion.matches) {
  const phrases = [
    'untuk semua cabang.',
    'dari harga ke WOP.',
    'dan pesanan custom.',
    'lintas cabang.',
  ];
  let phraseIndex = 0;
  window.setInterval(() => {
    rotatingPhrase.classList.add('is-changing');
    window.setTimeout(() => {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      rotatingPhrase.textContent = phrases[phraseIndex];
      rotatingPhrase.classList.remove('is-changing');
    }, 220);
  }, 3200);
}

const featureContent = {
  harga: ['Harga custom, lebih terstruktur.', 'Hitung estimasi dari bahan, ukuran, jenis sablon, jumlah, dan biaya kaos berdasarkan master data yang diatur Owner.', 'Kalkulator harga', 'Bahan kaos', 'Cotton combed', 'Jenis sablon', 'Sablon custom', 'Jumlah pesanan', '48 pcs', 'Komponen pesanan', 'Siap dihitung', 'Mengikuti master data usaha'],
  pesanan: ['Setiap detail punya tempat.', 'Catat spesifikasi pesanan, deadline, status pembayaran, dan sisa piutang. Pengadaan kaos dicatat untuk kebutuhan pesanan.', 'Detail pesanan', 'Pesanan', 'Kaos komunitas', 'Cabang', 'Pusat', 'Status pembayaran', 'DP tercatat', 'Pengadaan kaos', 'Terkait pesanan', 'Detail pesanan tetap terhubung'],
  dokumen: ['Dokumen pelanggan dan produksi.', 'Siapkan invoice PDF dan Work Order Production. WOP dirancang tanpa nominal harga untuk kebutuhan PIC produksi.', 'Dokumen pesanan', 'Dokumen pelanggan', 'Invoice PDF', 'Dokumen produksi', 'WOP', 'Format', 'PDF siap cetak', 'Privasi produksi', 'Tanpa nominal harga', 'WOP untuk kebutuhan produksi'],
  rekap: ['Owner melihat lintas cabang.', 'Lihat ringkasan pesanan serta rekap penjualan, piutang, dan keuangan. Cakupan Admin mengikuti cabang yang ditugaskan.', 'Ringkasan cabang', 'Peran', 'Owner', 'Cakupan', 'Semua cabang', 'Laporan', 'Penjualan & piutang', 'Filter rekap', 'Cabang & bulan', 'Cakupan akses sesuai peran'],
};
const tabs = [...document.querySelectorAll('[role="tab"]')];
const featureTargets = ['feature-title','feature-description','visual-title','visual-label-a','visual-value-a','visual-label-b','visual-value-b','visual-label-c','visual-value-c','visual-label-d','visual-value-d','feature-chip'];
function selectFeature(tab) {
  tabs.forEach(item => { item.setAttribute('aria-selected', String(item === tab)); item.tabIndex = item === tab ? 0 : -1; });
  featureContent[tab.dataset.feature].forEach((text, index) => document.getElementById(featureTargets[index]).textContent = text);
  document.getElementById('feature-panel').setAttribute('aria-labelledby', tab.id);
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectFeature(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); selectFeature(tabs[next]); tabs[next].focus(); }
  });
});

// Native <details> preserves keyboard behavior and works with JavaScript disabled.
document.querySelectorAll('.faq-item').forEach(detail => {
  detail.addEventListener('toggle', () => detail.querySelector('summary').setAttribute('aria-expanded', String(detail.open)));
  detail.querySelector('summary').setAttribute('aria-expanded', String(detail.open));
});

const demoForm = document.getElementById('demo-form');
const errorMessage = document.getElementById('form-error');
demoForm.addEventListener('submit', event => {
  event.preventDefault();
  const nameField = demoForm.elements.namedItem('nama');
  const businessField = demoForm.elements.namedItem('usaha');
  const phoneField = demoForm.elements.namedItem('whatsapp');
  [nameField, businessField].forEach(field => {
    field.value = field.value.trim();
    field.setCustomValidity(field.value.length < 2 ? 'Isi sekurangnya dua karakter.' : '');
  });
  const digits = phoneField.value.replace(/[\s()+-]/g, '');
  phoneField.setCustomValidity(/^(08\d{8,11}|628\d{8,11})$/.test(digits) ? '' : 'Masukkan nomor WhatsApp Indonesia yang valid, diawali 08 atau +628.');
  if (!demoForm.reportValidity()) return;
  const data = new FormData(demoForm);
  const message = `Halo ${SITE_CONFIG.brand}, saya ingin menjadwalkan demo ${SITE_CONFIG.product}. Nama: ${data.get('nama')}. Usaha: ${data.get('usaha')}. Jumlah cabang: ${data.get('cabang')}. WhatsApp: ${data.get('whatsapp')}.`;
  const url = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  // Real anchor click keeps the user's gesture and opens only a prepared message.
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.click();
  errorMessage.textContent = 'WhatsApp dibuka dengan pesan demo. Kirim pesannya untuk menghubungi tim.';
});
demoForm.addEventListener('input', event => { event.target.setCustomValidity?.(''); errorMessage.textContent = ''; });

const header = document.querySelector('.site-header');
let scrollScheduled = false;
function updateScroll() {
  header.classList.toggle('is-scrolled', scrollY > 24);
  scrollScheduled = false;
}
addEventListener('scroll', () => {
  if (!scrollScheduled) { scrollScheduled = true; requestAnimationFrame(updateScroll); }
}, { passive: true });
updateScroll();

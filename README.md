# ThreadKarsa · PrintCraft

Landing page pemasaran B2B berbahasa Indonesia. HTML, CSS, dan JavaScript murni; tidak memerlukan instalasi dependensi, proses build, atau backend.

## Membuka lokal

Buka `index.html` langsung di Chrome, Firefox, Edge, atau Safari. Inter dan Montserrat dimuat dari Google Fonts; jika tidak ada koneksi, browser memakai tumpukan sans-serif sistem.

Untuk preview melalui server lokal opsional, jalankan `python -m http.server 8080` dari folder proyek, lalu buka `http://localhost:8080`.

## File

- `index.html`: konten, tautan kontak, mockup ilustratif, form demo, dan FAQ.
- `styles.css`: layout responsif, mockup UI, dan animasi ringan.
- `kirimin-theme.css`: token warna dan tipografi Inter berdasarkan design.md KiriminAja yang diberikan.
- `script.js`: konfigurasi kontak `SITE_CONFIG`, menu mobile, tab fitur, validasi form WhatsApp, dan status navbar saat digulir.
- `assets/favicon.svg`: ikon geometris buatan sendiri.

Ubah teks publik langsung di HTML. Saat mengganti kontak, sesuaikan juga `SITE_CONFIG` di `script.js` serta tautan WhatsApp dan email di HTML agar alternatif tanpa JavaScript tetap benar.

## Deploy

**GitHub Pages:** unggah file proyek ke repository. Pilih Settings → Pages → Deploy from a branch → `main` → `/ (root)`. Semua aset memakai path relatif agar mendukung project Pages.

**Netlify:** unggah folder berisi `index.html`, `styles.css`, `script.js`, dan `assets/` melalui deploy manual, atau hubungkan repo. Build command dikosongkan; publish directory `.`.

**Cloudflare Pages:** gunakan Direct Upload dengan file yang sama, atau hubungkan Git dengan preset `None`, tanpa build command, output directory `.`.

**Vercel:** import repository, pilih preset `Other`, kosongkan build command, dan gunakan root proyek sebagai output.

## Sumber dan cakupan

Konten merujuk dokumen lokal `D:/laragon/www/PrintCraft/RPL.txt`, `TPDB.txt`, dan `MPTI.txt`. Dokumen internal tidak dipublikasikan sebagai aset situs.

- RPL §§2.1–2.5 dan kebutuhan fungsional: peran Owner/Admin, kalkulator custom, pesanan, pengadaan kaos per pesanan, invoice PDF, WOP tanpa nominal harga, laporan cabang, serta kebutuhan internet. Sistem mencatat pembayaran, tidak menyediakan payment gateway, stok gudang, atau pemesanan langsung ke pemasok.
- TPDB: pengembangan iteratif bersama mitra dan fokus pada masalah operasional. Tidak ada metrik dampak yang dipublikasikan di landing page.
- MPTI: identitas tim ThreadKarsa, kontak WhatsApp, lokasi Yogyakarta, risiko layanan WhatsApp/email, dan cadangan unduh/cetak PDF. Jadwal dan anggaran dalam dokumen adalah perencanaan proyek, bukan bukti peluncuran atau tarif paket publik.
- Google OAuth dihilangkan karena tidak ditemukan konfirmasinya pada ketiga dokumen yang ditinjau.
- Starter, Growth, dan Custom ditandai sebagai rancangan penawaran. Ketersediaan fitur aplikasi perlu dikonfirmasi melalui diskusi demo. Pendaftaran mandiri multi-tenant tidak diklaim tersedia.
- Nama pilot dan konteks cabang mengikuti brief pengguna; Duta Media ditampilkan sebagai pilot partner, sedangkan pemilik produk dan situs adalah ThreadKarsa.
- Semua angka, nama pesanan generik, dan tampilan dashboard adalah ilustrasi; tidak ada data pribadi pelanggan, testimoni fiktif, atau aset Drime.

Form hanya menyusun URL WhatsApp yang di-encode. Pengunjung tetap perlu mengirim pesan sendiri di WhatsApp; isian tidak disimpan atau dikirim ke server landing page.

## Audit desain dan kebersihan proyek

Audit menggunakan `design-taste-frontend` dan `frontend-design`. KiriminAja menjadi acuan visual: navbar putih, hero terpusat, aksen ungu-magenta, permukaan lavender, kartu putih berbingkai tipis, dan ritme section yang lapang. Tipografi Inter dipakai konsisten dari heading hingga kontrol. Identitas, copy, dan mockup operasional dirancang khusus untuk ThreadKarsa dan PrintCraft. Slogan berulang, label kapital dekoratif, nomor modul, panah tanpa fungsi, serta animasi masuk berulang dikurangi. Penomoran dipertahankan pada urutan kerja. Klaim produk, penanda data ilustratif, dan konteks rancangan penawaran tetap tersedia.

Pemeriksaan browser mencakup tautan section, tab fitur dengan keyboard, menu mobile dan Escape, input form kosong, nomor WhatsApp tidak valid, serta encoding nama dan usaha dengan karakter khusus. Lebar 360, 768, 1024, dan 1440 px diperiksa untuk overflow horizontal. Pengiriman pesan WhatsApp sebenarnya tidak dilakukan.

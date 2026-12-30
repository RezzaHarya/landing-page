import React from 'react';

export const policyTitles = {
  '#/privasi': 'Kebijakan Privasi',
  '#/ketentuan': 'Ketentuan Situs',
};

export default function SitePolicy({ route }) {
  return (
    <article className="section-shell site-policy">
      <h1>{policyTitles[route]}</h1>
      {route === '#/privasi' ? <>
        <h2>Formulir kontak</h2>
        <p>Formulir meminta nama, nomor WhatsApp, isi pesan, dan nama organisasi bila diisi. Saat Anda memilih Lanjut ke WhatsApp, browser memasukkan data tersebut ke tautan WhatsApp untuk menyiapkan pesan. Situs ini tidak menyimpan isian pada basis data atau mengirimkannya ke server ThreadKarsa.</p>
        <p>WhatsApp memproses tautan ketika dibuka. Anda dapat meninjau isi pesan sebelum mengirimkannya ke ThreadKarsa. Kami menggunakan isi percakapan untuk menanggapi pertanyaan atau menindaklanjuti kebutuhan yang Anda sampaikan.</p>
        <h2>Data demo dan sumber eksternal</h2>
        <p>Angka yang Anda masukkan pada demo PrintCraft diproses di browser dan hilang saat halaman dimuat ulang. Situs memuat font dari Google Fonts. WhatsApp dan Google mengelola layanan mereka dengan kebijakan privasi masing-masing.</p>
        <h2>Pertanyaan tentang data</h2>
        <p>Untuk bertanya tentang data yang sudah Anda kirim ke ThreadKarsa atau meminta penghapusannya, hubungi <a href="mailto:threadkarsa@gmail.com">threadkarsa@gmail.com</a>.</p>
      </> : <>
        <h2>Cakupan</h2>
        <p>Ketentuan ini berlaku untuk situs profil ThreadKarsa dan demo publik di halaman PrintCraft. Penggunaan aplikasi PrintCraft diatur secara terpisah.</p>
        <h2>Demo dan informasi produk</h2>
        <p>Demo menghitung total dari jumlah barang, harga satuan, dan uang muka yang Anda isi. Hasilnya merupakan contoh perhitungan dan tidak menjadi penawaran harga atau transaksi.</p>
        <h2>Penggunaan situs</h2>
        <p>Gunakan formulir untuk pertanyaan yang berkaitan dengan ThreadKarsa. Hindari mengirim spam, kata sandi, atau data pelanggan. Pengiriman pesan melalui WhatsApp mengikuti ketentuan layanan WhatsApp.</p>
        <h2>Kontak</h2>
        <p>Pertanyaan tentang situs ini dapat dikirim ke <a href="mailto:threadkarsa@gmail.com">threadkarsa@gmail.com</a>.</p>
      </>}
    </article>
  );
}

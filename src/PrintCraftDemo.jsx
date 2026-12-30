import React, { useState } from 'react';

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
});

export default function PrintCraftDemo() {
  const [order, setOrder] = useState(null);

  function estimate(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const quantity = Number(data.get('quantity'));
    const unitPrice = Number(data.get('unitPrice'));
    const deposit = Number(data.get('deposit'));
    const total = quantity * unitPrice;
    if (deposit > total) {
      event.currentTarget.elements.deposit.setCustomValidity('Uang muka tidak boleh melebihi total pesanan.');
      event.currentTarget.reportValidity();
      return;
    }
    setOrder({ quantity, unitPrice, deposit, total });
  }

  return (
    <section className="section-shell demo-section" id="fitur" aria-labelledby="demo-title">
      <div className="demo-intro">
        <h2 id="demo-title">Coba hitung pesanan</h2>
        <p>Ubah jumlah kaos, harga satuan, atau uang muka untuk melihat total dan sisa pembayaran. Data contoh berlaku selama halaman terbuka.</p>
      </div>
      <div className="demo-panel">
        <form className="demo-form" onSubmit={estimate} onInput={event => {
          event.currentTarget.elements.deposit.setCustomValidity('');
          setOrder(null);
        }}>
          <label>Jumlah kaos<input type="number" name="quantity" min="1" max="10000" step="1" defaultValue="24" required /></label>
          <label>Harga satuan (Rp)<input type="number" name="unitPrice" min="1" max="100000000" step="1" defaultValue="65000" required /></label>
          <label>Uang muka (Rp)<input type="number" name="deposit" min="0" max="1000000000000" step="1" defaultValue="500000" required /></label>
          <button className="button button-blue" type="submit">Hitung pesanan</button>
        </form>
        <div className="demo-result" aria-live="polite" aria-atomic="true">
          {order && <dl>
            <div><dt>Pesanan</dt><dd>{order.quantity} kaos × {rupiah.format(order.unitPrice)}</dd></div>
            <div><dt>Total</dt><dd>{rupiah.format(order.total)}</dd></div>
            <div><dt>Uang muka</dt><dd>{rupiah.format(order.deposit)}</dd></div>
            <div><dt>Sisa pembayaran</dt><dd>{rupiah.format(order.total - order.deposit)}</dd></div>
          </dl>}
        </div>
      </div>
    </section>
  );
}

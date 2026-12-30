import React, { useState } from 'react';

import { m } from 'motion/react';

const revealGroup = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut', staggerChildren: 0.09, delayChildren: 0.04 } },
};
const revealItem = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } },
};

export default function PrintCraftDemo({ locale, t }) {
  const [order, setOrder] = useState(null);
  const rupiah = new Intl.NumberFormat(locale === 'zh_CN' ? 'zh-CN' : locale, { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

  function estimate(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const quantity = Number(data.get('quantity'));
    const unitPrice = Number(data.get('unitPrice'));
    const deposit = Number(data.get('deposit'));
    const total = quantity * unitPrice;
    if (deposit > total) {
      event.currentTarget.elements.deposit.setCustomValidity(t.depositError);
      event.currentTarget.reportValidity();
      return;
    }
    setOrder({ quantity, unitPrice, deposit, total });
  }

  return <m.section className="section-shell demo-section" id="fitur" aria-labelledby="demo-title" variants={revealGroup} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.14 }}>
    <m.div className="demo-intro" variants={revealItem}><h2 id="demo-title">{t.demoTitle}</h2><p>{t.demoBody}</p></m.div>
    <m.div className="demo-panel" variants={revealItem}>
      <m.form className="demo-form" variants={revealGroup} onSubmit={estimate} onInput={event => { event.currentTarget.elements.deposit.setCustomValidity(''); setOrder(null); }}>
        <m.label variants={revealItem}>{t.qty}<input type="number" name="quantity" min="1" max="10000" step="1" defaultValue="24" required /></m.label>
        <m.label variants={revealItem}>{t.unitPrice}<input type="number" name="unitPrice" min="1" max="100000000" step="1" defaultValue="65000" required /></m.label>
        <m.label variants={revealItem}>{t.deposit}<input type="number" name="deposit" min="0" max="1000000000000" step="1" defaultValue="500000" required /></m.label>
        <m.button variants={revealItem} className="button button-blue" type="submit">{t.calculate}</m.button>
      </m.form>
      <div className="demo-result" aria-live="polite" aria-atomic="true">
        {order && <dl><div><dt>{t.order}</dt><dd>{order.quantity} × {rupiah.format(order.unitPrice)}</dd></div><div><dt>{t.total}</dt><dd>{rupiah.format(order.total)}</dd></div><div><dt>{t.depositLabel}</dt><dd>{rupiah.format(order.deposit)}</dd></div><div><dt>{t.remaining}</dt><dd>{rupiah.format(order.total - order.deposit)}</dd></div></dl>}
      </div>
    </m.div>
  </m.section>;
}

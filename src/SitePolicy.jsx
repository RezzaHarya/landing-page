import React from 'react';

export const policyTitles = { '#/privasi': 'Kebijakan Privasi', '#/ketentuan': 'Ketentuan Situs' };

export default function SitePolicy({ route, t }) {
  const privacy = route === '#/privasi';
  return <article className="section-shell site-policy">
    <h1>{privacy ? t.policyPrivacy : t.policyTerms}</h1>
    {privacy ? <>
      <h2>{t.policyForm}</h2><p>{t.policyPrivacy1}</p><p>{t.policyPrivacy2}</p>
      <h2>{t.policyData}</h2><p>{t.policyPrivacy3}</p>
      <h2>{t.policyQuestions}</h2><p>{t.policyPrivacy4} <a href="mailto:threadkarsa@gmail.com">threadkarsa@gmail.com</a>.</p>
    </> : <>
      <h2>{t.policyScope}</h2><p>{t.policyTerms1}</p>
      <h2>{t.policyDemo}</h2><p>{t.policyTerms2}</p>
      <h2>{t.policyUse}</h2><p>{t.policyTerms3}</p>
      <h2>{t.policyContact}</h2><p>{t.policyPrivacy4} <a href="mailto:threadkarsa@gmail.com">threadkarsa@gmail.com</a>.</p>
    </>}
  </article>;
}

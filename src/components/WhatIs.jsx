import { useState } from 'react';
import Icon from './Icon.jsx';
import '../styles/whatIs.css';

// Save optional photos at these public paths to replace the themed fallbacks:
//   public/solutions-owner.jpg · public/solutions-counter.jpg · public/solutions-accountant.jpg
const cards = [
  {
    tint: 'owner',
    img: '/solutions-owner.png',
    icon: 'shop',
    title: 'For shop owners',
    desc: 'See sales, dues and stock on one screen every morning.',
    cta: 'See the dashboard',
    href: '#workflow',
  },
  {
    tint: 'counter',
    img: '/solutions-counter.webp',
    icon: 'scan',
    title: 'For the billing counter',
    desc: 'Scan, bill and print — even during the evening rush.',
    cta: 'Try POS billing',
    href: '#showcase',
  },
  {
    tint: 'accountant',
    img: '/solutions-accountant.png',
    icon: 'chart',
    title: 'For your accountant',
    desc: 'Clean books, GST returns and exports ready to file.',
    cta: 'View reports',
    href: '#core',
  },
];

function SolutionCard({ c }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <article className="wi-card">
      <div className="wi-card__media">
        {imgOk ? (
          <img
            src={c.img}
            alt={c.title}
            loading="lazy"
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className={`wi-ph wi-ph--${c.tint}`} aria-hidden="true">
            <span className="wi-ph__ring">
              <Icon name={c.icon} size={30} />
            </span>
          </div>
        )}
      </div>
      <div className="wi-card__body">
        <h3>{c.title}</h3>
        <p>{c.desc}</p>
        <a href={c.href} className="wi-card__cta">
          {c.cta} <Icon name="arrow" size={17} />
        </a>
      </div>
    </article>
  );
}

export default function WhatIs() {
  return (
    <section className="section" id="what-is">
      <div className="container-c">
        <div className="section-head">
          <span className="eyebrow">
            <Icon name="users" size={14} /> Who it's for
          </span>
          <h2 className="section-title">
            What is <span className="text-gradient">Corpus360 Lite</span>?
          </h2>
          <p className="section-sub">
            One place for billing, stock and accounts — so your shop runs smoothly and
            your accountant is happy.
          </p>
        </div>

        <div className="wi-grid">
          {cards.map((c) => (
            <SolutionCard c={c} key={c.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

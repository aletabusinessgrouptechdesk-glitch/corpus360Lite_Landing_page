import { useState } from 'react';
import Icon from './Icon.jsx';
import '../styles/featureRows.css';

// Drop screenshots at public/placeholders/showcase-1.jpg … showcase-3.jpg
const rows = [
  {
    badge: 'POS & Billing',
    icon: 'invoice',
    heading: 'Billing that keeps up with the evening rush',
    desc: 'Scan, bill and print in seconds — with GST handled automatically so your counter never slows down.',
    points: [
      'Barcode, camera or voice item entry',
      'Auto CGST / SGST split with HSN codes',
      'Cash, UPI, card or split payments',
    ],
    link: 'See billing',
    href: '#see-it',
    img: '/placeholders/showcase-1.jpg',
  },
  {
    badge: 'Inventory',
    icon: 'cart',
    heading: 'Stock that always matches reality',
    desc: 'Every sale and purchase updates your stock live, with alerts before you run out and smart reorder suggestions.',
    points: [
      'Real-time stock across every counter',
      'Low-stock, dead-stock & expiry alerts',
      'Auto purchase orders from sales trends',
    ],
    link: 'See inventory',
    href: '#see-it',
    img: '/placeholders/showcase-2.jpg',
  },
  {
    badge: 'Reports & Accounting',
    icon: 'chart',
    heading: 'Clean books, ready for your accountant',
    desc: 'Turn every bill into live insight — P&L, GST returns, ledgers and exports, all a tap away.',
    points: [
      'Profit & Loss, Balance Sheet & Cash Flow',
      'GST-ready summaries & e-invoicing',
      'Export to PDF, Excel or CSV',
    ],
    link: 'See reports',
    href: '#see-it',
    img: '/placeholders/showcase-3.jpg',
  },
];

function Media({ row }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <div className="fr-media">
      <span className="fr-media__glow" aria-hidden="true" />
      <div className="fr-media__frame">
        <div className="fr-media__bar" aria-hidden="true">
          <span className="fr-media__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="fr-media__url">
            <Icon name={row.icon} size={12} />
            corpus360lite.app
          </span>
        </div>
        <div className="fr-media__body">
          {imgOk ? (
            <img
              className="fr-media__img"
              src={row.img}
              alt={`${row.badge} preview`}
              loading="lazy"
              onError={() => setImgOk(false)}
            />
          ) : (
            <div className="fr-media__ph">
              <span className="fr-media__ic">
                <Icon name={row.icon} size={30} />
              </span>
              <b>{row.badge}</b>
              <p>Screenshot slot — drop your image at</p>
              <code>{row.img}</code>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FeatureRows() {
  return (
    <section className="section" id="highlights">
      <div className="container-c">
        <div className="section-head">
          <span className="eyebrow">
            <Icon name="star" size={14} /> Built for your counter
          </span>
          <h2 className="section-title">
            One app for <span className="text-gradient">billing, stock &amp; books</span>
          </h2>
          <p className="section-sub">
            A closer look at the three things Corpus360 Lite does brilliantly — so your
            whole shop runs on one screen.
          </p>
        </div>

        <div className="fr-rows">
          {rows.map((row, i) => (
            <div
              className={`fr-row ${i % 2 === 1 ? 'fr-row--rev' : ''}`}
              key={row.badge}
            >
              <div className="fr-row__text">
                <span className="fr-badge">
                  <Icon name={row.icon} size={15} /> {row.badge}
                </span>
                <h3 className="fr-row__title">{row.heading}</h3>
                <p className="fr-row__desc">{row.desc}</p>
                <ul className="fr-points">
                  {row.points.map((pt) => (
                    <li key={pt}>
                      <span className="fr-point__ic">
                        <Icon name="check" size={13} strokeWidth={2.6} />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a href={row.href} className="fr-link">
                  {row.link} <Icon name="arrow" size={16} />
                </a>
              </div>

              <Media row={row} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

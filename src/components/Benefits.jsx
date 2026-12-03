import { useState } from 'react';
import Icon from './Icon.jsx';
import '../styles/benefits.css';

const benefits = [
  {
    icon: 'wallet',
    title: 'Cost-Effective',
    short:
      "No costly servers or heavy hardware — run everything from the cloud on devices you already own.",
    more: 'You pay a simple subscription and skip the upfront IT spend, annual maintenance and upgrade costs that come with on-premise software.',
  },
  {
    icon: 'box',
    title: 'Highly Scalable',
    short:
      'Add counters, users and outlets in minutes as your business grows — with no reinstalls.',
    more: 'Scale seamlessly across branches and devices; your data and settings stay in sync everywhere, instantly, as you expand.',
  },
  {
    icon: 'bolt',
    title: 'Faster Decision Making',
    short:
      'Instant access to live sales, stock and dues so you can decide in the moment.',
    more: "Real-time numbers at your fingertips mean you act on today's data — whether you're at the counter or on the move.",
  },
  {
    icon: 'chart',
    title: 'Real-Time Business Reports',
    short:
      'Keep a close eye on profit, GST and performance with always-current reports.',
    more: 'Corpus360 Lite turns every bill into live insight — P&L, GST summaries, top items and customer dues — ready to filter and export.',
  },
  {
    icon: 'refresh',
    title: 'Smooth Cashflow Management',
    short:
      'A clear view of day-to-day money in and out keeps your cash flow healthy.',
    more: 'Track receivables, payables and bank balances in one place, and chase overdue dues with a single tap.',
  },
  {
    icon: 'cloud',
    title: 'Automatic Data Backup',
    short:
      'Even if a device crashes, your data is safe — backed up to the cloud automatically.',
    more: 'Every transaction is saved and backed up in real time, so a lost or damaged device never means lost business records.',
  },
  {
    icon: 'users',
    title: 'Improved Customer Experience',
    short:
      'Fast, error-free barcode billing means shorter queues and happier customers.',
    more: 'Accurate pricing, instant GST invoices and digital receipts on WhatsApp make every checkout quick and professional.',
  },
  {
    icon: 'lock',
    title: 'Safe & Secure',
    short:
      'All your business data is encrypted and protected with role-based access.',
    more: 'Bank-grade encryption, secure cloud storage and granular user permissions keep your information private and in the right hands.',
  },
];

function BenefitCard({ b }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="bf-card">
      <div className="bf-card__head">
        <span className="bf-card__ic">
          <Icon name={b.icon} size={22} />
        </span>
        <h3 className="bf-card__title">{b.title}</h3>
      </div>
      <p className="bf-card__desc">{b.short}</p>
      <div className={`bf-card__extra ${open ? 'open' : ''}`}>
        <div className="bf-card__extra-in">
          <p>{b.more}</p>
        </div>
      </div>
      <button
        type="button"
        className="bf-card__more"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {open ? '− Read less' : '+ Read more'}
      </button>
    </article>
  );
}

function PhoneMockup() {
  return (
    <div className="bf-phone">
      <div className="bf-phone__screen">
        <div className="bf-phone__panel">
          <div className="bf-ph__top">
            <div className="bf-ph__store">
              <span className="bf-ph__ava">S</span>
              <div>
                <b>Sunrise Traders</b>
                <span>FY 2023-24</span>
              </div>
            </div>
            <span className="bf-ph__bell">
              <Icon name="bell" size={16} />
            </span>
          </div>

          <div className="bf-ph__card">
            <div className="k">Total Balance</div>
            <div className="v">₹12,84,560</div>
            <div className="sub">▲ 18% this month</div>
          </div>

          <div className="bf-ph__tiles">
            <div className="bf-ph__tile">
              <span>Sales</span>
              <b className="pos">₹8.4L</b>
            </div>
            <div className="bf-ph__tile">
              <span>Purchases</span>
              <b className="neg">₹5.2L</b>
            </div>
            <div className="bf-ph__tile">
              <span>Receivable</span>
              <b>₹1.2L</b>
            </div>
            <div className="bf-ph__tile">
              <span>Payable</span>
              <b>₹82k</b>
            </div>
          </div>

          <div className="bf-ph__chart">
            <div className="bf-ph__chart-h">
              <b>Revenue</b>
              <small>Last 6 months</small>
            </div>
            <svg viewBox="0 0 220 60" preserveAspectRatio="none">
              <defs>
                <linearGradient id="bfArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#48CAE4" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#48CAE4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,44 C26,40 38,26 60,30 C84,34 96,12 124,18 C150,24 166,8 190,14 C204,18 212,22 220,10 L220,60 L0,60 Z"
                fill="url(#bfArea)"
              />
              <path
                d="M0,44 C26,40 38,26 60,30 C84,34 96,12 124,18 C150,24 166,8 190,14 C204,18 212,22 220,10"
                fill="none"
                stroke="#0077B6"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="bf-ph__nav">
            <Icon name="home" size={18} className="on" />
            <Icon name="chart" size={18} />
            <span className="bf-ph__fab">
              <Icon name="invoice" size={17} />
            </span>
            <Icon name="users" size={18} />
            <Icon name="gear" size={18} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Benefits() {
  return (
    <section className="section section-ice" id="showcase">
      <div className="container-c">
        <div className="section-head">
          <span className="eyebrow">
            <Icon name="cloud" size={14} /> Why cloud
          </span>
          <h2 className="section-title">
            Benefits of Cloud-Based{' '}
            <span className="text-gradient">GST, Billing &amp; Accounting</span> Software
          </h2>
          <p className="section-sub">
            Everything your shop needs, hosted securely in the cloud — faster, safer and
            ready on every device.
          </p>
        </div>

        <div className="bf-grid">
          <div className="bf-col bf-col--left">
            {benefits.slice(0, 4).map((b) => (
              <BenefitCard b={b} key={b.title} />
            ))}
          </div>

          <div className="bf-center">
            <PhoneMockup />
          </div>

          <div className="bf-col bf-col--right">
            {benefits.slice(4).map((b) => (
              <BenefitCard b={b} key={b.title} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

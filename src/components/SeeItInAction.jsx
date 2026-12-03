import { useState, useEffect } from 'react';
import Icon from './Icon.jsx';
import '../styles/seeItInAction.css';

// How long each tab stays active during auto-play (ms).
const AUTOPLAY_MS = 5500;

// Screenshots live at public/placeholders/feature-slot-1.png … feature-slot-7.png
const tabs = [
  {
    id: 'morning-plan',
    label: 'AI morning plan',
    icon: 'bolt',
    slot: '/placeholders/feature-slot-1.png',
    title: 'Start every day with an AI morning plan',
    points: [
      "Dues to collect, low stock and tasks — prioritised each morning",
      'A plain-English plan written by AI from your live books',
      'One tap to send WhatsApp payment reminders',
    ],
  },
  {
    id: 'speak-bill',
    label: 'Speak the bill',
    icon: 'mic',
    slot: '/placeholders/feature-slot-2.png',
    title: 'Bill faster — just speak it',
    points: [
      'Call out items and quantities; the bill fills itself, hands-free',
      'Scan, camera or keyboard shortcuts for a lightning-fast counter',
      'Cash, UPI or card — settled in seconds',
    ],
  },
  {
    id: 'smart-reorder',
    label: 'Smart reorder',
    icon: 'refresh',
    slot: '/placeholders/feature-slot-3.png',
    title: 'Never run out with Smart Reorder',
    points: [
      'Auto-suggested purchase orders from real sales velocity',
      'Spot out-of-stock, dead stock and expiring batches at a glance',
      'Set supplier lead time and order cover in one place',
    ],
  },
  {
    id: 'ask-ai',
    label: 'Ask AI',
    icon: 'sparkle',
    slot: '/placeholders/feature-slot-4.png',
    title: 'Ask AI about your business',
    points: [
      'Ask anything about sales, dues or stock in plain language',
      'Instant answers pulled from your live numbers',
      'Trends, comparisons and next-step suggestions',
    ],
  },
  {
    id: 'barcode-labels',
    label: 'Barcode labels',
    icon: 'barcode',
    slot: '/placeholders/feature-slot-5.png',
    title: 'Print pixel-perfect barcode labels',
    points: [
      'Design and print thermal labels — 1-up to 4-up, exact size',
      'Works with TVS, TSC and Zebra printers',
      'Bulk-print from items, batches or a CSV',
    ],
  },
  {
    id: 'gst-invoice',
    label: 'GST invoice',
    icon: 'invoice',
    slot: '/placeholders/feature-slot-6.png',
    title: 'GST-compliant invoices in seconds',
    points: [
      'Automatic CGST / SGST / IGST split with HSN codes',
      'Track outstanding, overdue and paid at a glance',
      'Print, PDF or share on WhatsApp instantly',
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'chart',
    slot: '/placeholders/feature-slot-7.png',
    title: 'Reports your accountant will love',
    points: [
      'Profit & Loss, Balance Sheet and Cash Flow, ready to file',
      'Sales by customer / item, bill-wise profit and ageing reports',
      'Filter by date and export to PDF, Excel or CSV',
    ],
  },
];

function Media({ tab }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <div className="via-media">
      <div className="via-media__bar" aria-hidden="true">
        <span className="via-media__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="via-media__url">
          <Icon name={tab.icon} size={12} />
          corpus360lite.app
        </span>
      </div>
      <div className="via-media__frame">
        {imgOk ? (
          <img
            className="via-media__img"
            src={tab.slot}
            alt={`${tab.label} screenshot`}
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="via-media__ph">
            <span className="via-media__ic">
              <Icon name={tab.icon} size={32} />
            </span>
            <b>{tab.label}</b>
            <p>Screenshot slot — drop your image at</p>
            <code>{tab.slot}</code>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SeeItInAction() {
  const [active, setActive] = useState(0);
  // Auto-play runs until the user manually picks a tab, then it locks.
  const [paused, setPaused] = useState(false);
  const tab = tabs[active];

  // Advance to the next tab after AUTOPLAY_MS, looping — unless paused.
  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(
      () => setActive((a) => (a + 1) % tabs.length),
      AUTOPLAY_MS
    );
    return () => clearTimeout(id);
  }, [active, paused]);

  // Manual click: jump to the tab and stop auto-cycling.
  const selectTab = (i) => {
    setActive(i);
    setPaused(true);
  };

  return (
    <section className="section section-ice" id="see-it">
      <div className="container-c">
        <div className="section-head">
          <span className="eyebrow">
            <Icon name="play" size={14} /> Live preview
          </span>
          <h2 className="section-title">
            See it <span className="text-gradient">in action</span>
          </h2>
          <p className="section-sub">
            Pick a feature on the left to see exactly how Corpus360 Lite works for your
            shop.
          </p>
        </div>

        <div className="via-grid">
          {/* Left — vertical tab sidebar */}
          <div className="via-tabs" role="tablist" aria-label="Feature preview">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                className={`via-tab ${active === i ? 'active' : ''}`}
                onClick={() => selectTab(i)}
              >
                <span className="via-tab__accent" aria-hidden="true" />
                <span className="via-tab__ic">
                  <Icon name={t.icon} size={20} />
                </span>
                <span className="via-tab__label">{t.label}</span>
                <Icon name="chevron" size={16} className="via-tab__chev" />
                {active === i && !paused && (
                  <span className="via-tab__progress" aria-hidden="true">
                    <span
                      key={active}
                      className="via-tab__progress-fill"
                      style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                    />
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Right — dynamic content card */}
          <div className="via-content">
            <div className="via-card" key={tab.id}>
              <div className="via-card__info">
                <h3 className="via-card__title">{tab.title}</h3>
                <ul className="via-card__points">
                  {tab.points.map((pt) => (
                    <li key={pt}>
                      <span className="via-point__ic">
                        <Icon name="check" size={13} strokeWidth={2.6} />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
              <Media tab={tab} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

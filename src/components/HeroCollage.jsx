import { useEffect, useRef, useState } from 'react';
import '../styles/heroCollage.css';
import Icon from './Icon.jsx';

const BASE_W = 600;
const BASE_H = 510;

// Deterministic barcode bar widths so the render is stable across re-paints.
const barWidth = (i) => [2, 1, 3, 2, 3, 1, 2, 4, 1, 2, 3, 2, 1, 3, 2][i % 15];

function Barcode({ bars = 22, size = 'md' }) {
  return (
    <div className={`cl-barcode cl-barcode--${size}`} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <i key={i} style={{ width: barWidth(i) + 'px' }} />
      ))}
    </div>
  );
}

// Mini label used in the workbench multi-up grid.
function MiniLabel({ name, price, selected }) {
  return (
    <div className={`cl-minilabel ${selected ? 'sel' : ''}`}>
      <Barcode bars={11} size="sm" />
      <div className="nm">{name}</div>
      <div className="pr">{price}</div>
    </div>
  );
}

export default function HeroCollage() {
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(1);

  // Keep the fixed-design stage perfectly proportioned at any column width.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width;
      setScale(Math.min(1, w / BASE_W));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      className="collage"
      ref={wrapRef}
      style={{ height: BASE_H * scale }}
      role="img"
      aria-label="Corpus360 Lite dashboards, barcode label workbench, invoice and payment reminders shown across desktop, tablet and phone"
    >
      <div
        className="collage__stage"
        style={{ transform: `scale(${scale})` }}
      >
        <span className="cl-glow" aria-hidden="true" />

        {/* ===== Desktop monitor — POS / Inventory dashboard ===== */}
        <div className="cl-monitor">
          <div className="cl-monitor__screen">
            <div className="cl-dash">
              <div className="cl-dash__top">
                <span className="cl-logo">
                  <span className="cl-logo__mark" />
                  Corpus360 <b>Lite</b>
                </span>
                <span className="cl-chip">This Month ▾</span>
              </div>

              <div className="cl-dash__body">
                <div className="cl-sale">
                  <div className="cl-sale__k">Sale</div>
                  <div className="cl-sale__v">₹2,50,000</div>
                  <span className="cl-sale__g">▲ 25% this month growth</span>
                  <svg viewBox="0 0 230 70" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="clArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#48CAE4" stopOpacity="0.45" />
                        <stop offset="1" stopColor="#48CAE4" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,58 C22,52 34,34 56,40 C82,47 96,16 118,24 C146,34 160,6 182,16 C202,25 214,30 230,12 L230,70 L0,70 Z"
                      fill="url(#clArea)"
                    />
                    <path
                      d="M0,58 C22,52 34,34 56,40 C82,47 96,16 118,24 C146,34 160,6 182,16 C202,25 214,30 230,12"
                      fill="none"
                      stroke="#0077B6"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="cl-dash__side">
                  <div className="cl-tile brand">
                    <div className="k">Vault Pay</div>
                    <div className="v">₹3,980</div>
                  </div>
                  <div className="cl-tile">
                    <div className="k">Stock Value</div>
                    <div className="v">₹12.4L</div>
                  </div>
                  <div className="cl-tile">
                    <div className="k">Invoices Today</div>
                    <div className="v">312</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="cl-monitor__neck" />
          <div className="cl-monitor__base" />
        </div>

        {/* ===== Tablet — Barcode & Label Workbench ===== */}
        <div className="cl-tablet">
          <div className="cl-tablet__screen">
            <span className="cl-tablet__cam" aria-hidden="true" />
            <div className="cl-tablet__panel">
              <div className="cl-wb">
                <div className="cl-wb__top">
                  <b>
                    <Icon name="scan" size={13} /> Barcode &amp; Label Workbench
                  </b>
                  <span className="cl-wb__print">
                    <Icon name="printer" size={11} /> Print
                  </span>
                </div>

                <div className="cl-wb__chips">
                  <span className="on">4-up</span>
                  <span>2-up</span>
                  <span>1-up</span>
                  <span className="sz">50 × 25 mm</span>
                </div>

                <div className="cl-wb__body">
                  <div className="cl-wb__grid">
                    <MiniLabel name="RICE 5KG" price="₹620" selected />
                    <MiniLabel name="OIL 1L" price="₹185" />
                    <MiniLabel name="ATTA 10KG" price="₹410" />
                    <MiniLabel name="SUGAR 1KG" price="₹52" />
                  </div>

                  <div className="cl-wb__preview">
                    <div className="cl-wb__preview-h">
                      Thermal Preview <span>3"</span>
                    </div>
                    <div className="cl-label">
                      <Barcode bars={20} size="lg" />
                      <div className="nm">BASMATI RICE 5KG</div>
                      <div className="pr">MRP ₹620</div>
                    </div>
                    <div className="cl-ruler">exact-size · no A4 scaling</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Phone — detailed invoice ===== */}
        <div className="cl-phone">
          <div className="cl-phone__screen">
            <div className="cl-phone__panel">
              <div className="cl-inv">
                <div className="cl-inv__head">
                  <div>
                    <div className="cl-inv__t">INVOICE</div>
                    <div className="cl-inv__co">Corpus360 Lite · Bengaluru</div>
                  </div>
                  <span className="cl-inv__logo">
                    <span />
                  </span>
                </div>

                <div className="cl-inv__meta">
                  <span>No #1120</span>
                  <span>10 Nov 2026</span>
                </div>

                <div className="cl-inv__rows">
                  <div className="cl-inv__row">
                    <div>
                      <div className="nm">Basmati Rice 5kg</div>
                      <div className="q">1 × ₹560</div>
                    </div>
                    <div className="amt">₹560</div>
                  </div>
                  <div className="cl-inv__row">
                    <div>
                      <div className="nm">Sunflower Oil 1L</div>
                      <div className="q">1 × ₹185</div>
                    </div>
                    <div className="amt">₹185</div>
                  </div>
                  <div className="cl-inv__row">
                    <div>
                      <div className="nm">GST (CGST + SGST)</div>
                      <div className="q">5%</div>
                    </div>
                    <div className="amt">₹37.50</div>
                  </div>
                </div>

                <div className="cl-inv__total">
                  <span>Total</span>
                  <b>₹782.50</b>
                </div>

                <div className="cl-inv__btn">Collect via UPI</div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Floating cards ===== */}
        <div className="cl-card cl-card--reminder">
          <div className="cl-card__h">
            <Icon name="bell" size={13} /> Payment Reminder
          </div>
          <div className="cl-card__amt">₹3,568.50</div>
          <div className="cl-card__dots">
            <i />
            <i />
            <i />
          </div>
          <div className="cl-card__sub">as of 06 July 2026</div>
        </div>

        <div className="cl-card cl-card--contact">
          <span className="cl-card__ava">
            <Icon name="shop" size={16} />
          </span>
          <div>
            <b>Sunil Stores</b>
            <small>+91 90XX-43210</small>
          </div>
          <span className="cl-card__go">
            <Icon name="arrow" size={15} />
          </span>
        </div>

        <div className="cl-card cl-card--upi">
          <span className="cl-upi__mark">UPI</span>
          <div>
            <b>Collect Payments</b>
            <small>Instant settlement</small>
          </div>
        </div>
      </div>
    </div>
  );
}

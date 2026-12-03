import { useState } from 'react';
import Icon from './Icon.jsx';
import '../styles/workflowShowcase.css';

const features = [
  {
    icon: 'refresh',
    text: 'Real-time mobile dashboard sync with live sales and stock updates.',
  },
  {
    icon: 'shield',
    text: 'Secure cloud backup ensuring your business data is never lost.',
  },
  {
    icon: 'chart',
    text: 'Instant remote report generation (GST summaries, daily ledger, and profit analytics).',
  },
  {
    icon: 'globe',
    text: 'Multi-device accessibility across Web, Android, iOS, and Desktop apps.',
  },
];

// Single static image for this section (public/run-anywhere-laptop.png).
const IMAGE_SRC = '/run-anywhere-laptop.png';

export default function WorkflowShowcase() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section className="section section-ice" id="workflow">
      <div className="container-c">
        <div className="ra-grid">
          {/* Left — information & features */}
          <div className="ra-left">
            <span className="eyebrow">
              <Icon name="globe" size={14} /> Anytime, anywhere
            </span>
            <h2 className="section-title">
              Run Your Business <span className="text-gradient">Anywhere</span>
            </h2>
            <p className="ra-sub">
              Keep your finger on the pulse of your business, even when you're away from
              the counter. Access real-time billing, inventory status, and financial
              reports instantly from your mobile or laptop.
            </p>

            <ul className="ra-features">
              {features.map((f) => (
                <li className="ra-feature" key={f.text}>
                  <span className="ra-feature__ic">
                    <Icon name={f.icon} size={20} />
                  </span>
                  <span className="ra-feature__t">{f.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — single static image */}
          <div className="ra-right">
            <figure className="ra-figure">
              <span className="ra-figure__glow" aria-hidden="true" />
              {imgOk ? (
                <img
                  className="ra-figure__img"
                  src={IMAGE_SRC}
                  alt="Corpus360 Lite analytics dashboard displayed on a laptop"
                  loading="lazy"
                  onError={() => setImgOk(false)}
                />
              ) : (
                <div className="ra-figure__ph" aria-hidden="true">
                  <div className="ra-ph__top">
                    <span className="ra-ph__logo" />
                    Corpus360 <b>Lite</b> · Analytics
                  </div>
                  <div className="ra-ph__chart">
                    <svg viewBox="0 0 300 120" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="raArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#48CAE4" stopOpacity="0.5" />
                          <stop offset="1" stopColor="#48CAE4" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,88 C36,80 54,54 88,62 C122,70 140,26 176,36 C210,46 232,16 264,26 C284,32 294,40 300,22 L300,120 L0,120 Z"
                        fill="url(#raArea)"
                      />
                      <path
                        d="M0,88 C36,80 54,54 88,62 C122,70 140,26 176,36 C210,46 232,16 264,26 C284,32 294,40 300,22"
                        fill="none"
                        stroke="#0077B6"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="ra-ph__kpis">
                    <div className="ra-ph__kpi">
                      <div className="k">Revenue</div>
                      <div className="v">₹4.2L</div>
                    </div>
                    <div className="ra-ph__kpi">
                      <div className="k">Orders</div>
                      <div className="v">1,284</div>
                    </div>
                    <div className="ra-ph__kpi">
                      <div className="k">Profit</div>
                      <div className="v">₹86k</div>
                    </div>
                  </div>
                </div>
              )}
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

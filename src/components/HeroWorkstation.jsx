import { useEffect, useRef, useState } from 'react';
import '../styles/heroWorkstation.css';
import Icon from './Icon.jsx';

const BASE_W = 580;
const BASE_H = 548;

// Workspace photo lives at public/hero-office.png and renders inside the
// premium glass frame below. If it's ever missing, the original Sky-Blue
// illustration shows as a graceful fallback.
const PHOTO_SRC = '/hero-office.png';

export default function HeroWorkstation() {
  const innerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [photoOk, setPhotoOk] = useState(true);

  useEffect(() => {
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((e) =>
      setScale(Math.min(1, e[0].contentRect.width / BASE_W))
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="hw">
      <span className="hw__glow" aria-hidden="true" />
      <div className="hw__inner" ref={innerRef} style={{ height: BASE_H * scale }}>
        {/* Primary: the real workspace photo (public/hero-office.jpg) */}
        <img
          className="hw__photo"
          src={PHOTO_SRC}
          alt="A professional reviewing live Corpus360 Lite analytics on a laptop in a modern office"
          loading="eager"
          onError={() => setPhotoOk(false)}
          style={{ display: photoOk ? 'block' : 'none' }}
        />

        {/* Fallback illustration (shown only until the photo is added) */}
        {!photoOk && (
          <div className="hw__stage" style={{ transform: `scale(${scale})` }}>
            <span className="hw__bokeh hw__bokeh--a" aria-hidden="true" />
            <span className="hw__bokeh hw__bokeh--b" aria-hidden="true" />
            <span className="hw__window" aria-hidden="true" />
            <span className="hw__plant" aria-hidden="true">
              <i />
              <i />
              <i />
              <b />
            </span>
            <div className="hw__desk" aria-hidden="true" />

            <div className="hw__speaker" aria-hidden="true">
              <span />
            </div>

            <div className="hw__laptop">
              <div className="hw__screen">
                <div className="hw-dash">
                  <div className="hw-dash__top">
                    <span className="hw-dash__brand">
                      <span className="hw-dash__logo" />
                      Corpus360 <b>Lite</b>
                    </span>
                    <span className="hw-dash__chip">This Month ▾</span>
                  </div>

                  <div className="hw-dash__kpis">
                    <div className="hw-kpi">
                      <span className="k">Revenue</span>
                      <span className="v">₹4.2L</span>
                      <span className="d">▲ 18%</span>
                    </div>
                    <div className="hw-kpi">
                      <span className="k">Orders</span>
                      <span className="v">1,284</span>
                      <span className="d">▲ 12%</span>
                    </div>
                    <div className="hw-kpi">
                      <span className="k">Profit</span>
                      <span className="v">₹86k</span>
                      <span className="d">▲ 9%</span>
                    </div>
                  </div>

                  <div className="hw-dash__main">
                    <div className="hw-dash__chart">
                      <div className="hw-dash__chead">
                        <b>Revenue Analytics</b>
                        <small>Jan – Jun</small>
                      </div>
                      <svg viewBox="0 0 240 86" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="hwArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#48CAE4" stopOpacity="0.5" />
                            <stop offset="1" stopColor="#48CAE4" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,64 C30,58 45,40 70,46 C95,52 110,20 140,28 C168,35 185,10 210,18 C228,24 236,30 240,16 L240,86 L0,86 Z"
                          fill="url(#hwArea)"
                        />
                        <path
                          d="M0,64 C30,58 45,40 70,46 C95,52 110,20 140,28 C168,35 185,10 210,18 C228,24 236,30 240,16"
                          fill="none"
                          stroke="#0077B6"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    <div className="hw-dash__donut">
                      <svg viewBox="0 0 72 72">
                        <circle cx="36" cy="36" r="26" fill="none" stroke="#E0F4FF" strokeWidth="10" />
                        <g transform="rotate(-90 36 36)">
                          <circle cx="36" cy="36" r="26" fill="none" stroke="#0077B6" strokeWidth="10" strokeDasharray="73 164" />
                          <circle cx="36" cy="36" r="26" fill="none" stroke="#48CAE4" strokeWidth="10" strokeDasharray="49 164" strokeDashoffset="-73" />
                          <circle cx="36" cy="36" r="26" fill="none" stroke="#90E0EF" strokeWidth="10" strokeDasharray="41 164" strokeDashoffset="-122" />
                        </g>
                      </svg>
                      <div className="hw-dash__legend">
                        <span><i style={{ background: '#0077B6' }} />POS</span>
                        <span><i style={{ background: '#48CAE4' }} />Online</span>
                        <span><i style={{ background: '#90E0EF' }} />Wholesale</span>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="hw__glare" aria-hidden="true" />
              </div>
              <div className="hw__base" aria-hidden="true" />
            </div>

            <div className="hw__card">
              <div className="hw__card-h">
                <span className="ic">
                  <Icon name="chart" size={16} />
                </span>
                <div>
                  <b>Sales today</b>
                  <small>Live · updated now</small>
                </div>
              </div>
              <div className="hw__card-v">₹1,24,500</div>
              <div className="hw__card-bars">
                {[42, 60, 48, 78, 56, 70, 92].map((h, i) => (
                  <i key={i} className={h > 80 ? 'hi' : ''} style={{ height: h + '%' }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

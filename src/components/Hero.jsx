import Icon from './Icon.jsx';
import HeroWorkstation from './HeroWorkstation.jsx';

const valueProps = [
  'Bulk barcode generation — thousands of labels in one click',
  'Exact-size thermal printer scaling that fixes the A4 bug',
  '1-up to 4-up grid impositions for perfect label sheets',
  'GST invoicing, live inventory & daily reports built in',
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container-c">
        <div className="hero__grid">
          {/* Left */}
          <div className="hero__copy">
            <span className="trust-badge">
              <span className="avatars">
                <i />
                <i />
                <i />
              </span>
              <span className="stars">
                <Icon name="star" size={14} />
                <Icon name="star" size={14} />
                <Icon name="star" size={14} />
                <Icon name="star" size={14} />
                <Icon name="star" size={14} />
              </span>
              Trusted by growing businesses
            </span>

            <h1 className="hero__title">
              Best <span className="text-gradient">POS, Inventory &amp;</span> Thermal
              Barcode Software
            </h1>

            <p className="hero__lead">
              Corpus360 Lite powers your counter with lightning-fast GST billing,
              real-time stock control, and pixel-perfect thermal labels — all in one
              beautifully simple platform.
            </p>

            <ul className="value-list">
              {valueProps.map((v) => (
                <li key={v}>
                  <span className="tick">
                    <Icon name="check" size={14} strokeWidth={2.5} />
                  </span>
                  {v}
                </li>
              ))}
            </ul>

            <div className="hero__cta">
              <a href="#signup" className="btn-c btn-cta btn-lg">
                Start Free Trial <Icon name="arrow" size={18} />
              </a>
              <a href="#demo" className="btn-c btn-ghost btn-lg">
                <Icon name="play" size={16} /> Book Free Demo
              </a>
            </div>

            <div className="hero__meta">
              <span>
                <i className="dot" /> No credit card required
              </span>
              <span>
                <i className="dot" /> 7-day money-back guarantee
              </span>
              <span>
                <i className="dot" /> Setup in minutes
              </span>
            </div>
          </div>

          {/* Right — workstation scene (laptop analytics in a bright office) */}
          <div className="hero__visual">
            <HeroWorkstation />
          </div>
        </div>
      </div>
    </section>
  );
}

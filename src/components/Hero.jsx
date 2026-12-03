import Icon from './Icon.jsx';
import HeroWorkstation from './HeroWorkstation.jsx';

const valueProps = [
  'As easy as a smartphone — scan a product and bill in seconds',
  'AI-assisted stock and profit insights that help you grow',
  'Track staff attendance and monitor every counter',
  'Check sales, stock and reports remotely from anywhere',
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
              Made in London. Built for Quality and Growth
            </span>

            <h1 className="hero__title">
              Bill Faster. <span className="text-gradient">Stock Smarter.</span> Grow
              Bigger.
            </h1>

            <p className="hero__lead">
              One simple billing software that handles billing, stock, staff and
              warehouses in one place — built for shop owners and small-to-medium
              businesses, with built-in GST billing.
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

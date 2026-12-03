import { useState } from 'react';
import BillingToggle from './BillingToggle.jsx';
import PricingCards from './PricingCards.jsx';
import ComparisonModal from './ComparisonModal.jsx';
import Icon from './Icon.jsx';
import '../styles/pricingSection.css';

// Comprehensive landing-page pricing section:
// guarantee header → billing toggle → 3-tier cards → compare modal → promo banner.
export default function PricingSection() {
  const [billing, setBilling] = useState('monthly');
  const [showCompare, setShowCompare] = useState(false);

  return (
    <section className="section section-ice" id="pricing">
      <div className="container-c">
        <div className="section-head">
          <span className="eyebrow">
            <Icon name="wallet" size={14} /> Simple, transparent pricing
          </span>
          <h2 className="section-title">
            Plans that <span className="text-gradient">grow with your business</span>
          </h2>

          <div className="guarantee">
            <Icon name="shield" size={18} className="ic" />
            All plans with 7 days money back guarantee
          </div>

          <BillingToggle billing={billing} onChange={setBilling} />
        </div>

        <PricingCards billing={billing} />

        <div className="compare-trigger">
          <button onClick={() => setShowCompare(true)}>
            <Icon name="chart" size={18} /> View all features and options
            <Icon name="arrow" size={16} />
          </button>
        </div>

        {/* Bottom promotional banner */}
        <div className="promo-banner">
          <span className="promo-banner__glow" aria-hidden="true" />
          <div className="promo-banner__left">
            <span className="promo-banner__badge">SAVE UPTO 65%</span>
            <div className="promo-banner__copy">
              <h3>Save more on multi-year plans</h3>
              <p>Lock in the lowest price and get extra months free when you pay for 2 or 3 years.</p>
            </div>
          </div>
          <a href="#contact" className="promo-banner__cta">
            Talk to Sales <Icon name="arrow" size={17} />
          </a>
        </div>
      </div>

      {showCompare && <ComparisonModal onClose={() => setShowCompare(false)} />}
    </section>
  );
}

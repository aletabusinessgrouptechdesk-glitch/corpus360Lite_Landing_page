import { plans } from '../data/pricing.js';
import Icon from './Icon.jsx';

const inr = (n) => n.toLocaleString('en-IN');

// Shared 3-tier pricing card grid. `billing` is 'monthly' | 'yearly'.
export default function PricingCards({ billing }) {
  return (
    <div className="pricing-grid">
      {plans.map((plan) => {
        const p = plan.price[billing];
        const off = Math.round(((p.original - p.perMonth) / p.original) * 100);

        return (
          <div key={plan.id} className={`price-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && (
              <span className="popular-badge">
                <Icon name="star" size={13} /> Most Popular
              </span>
            )}

            <div className="price-card__name">{plan.name}</div>
            <p className="price-card__tag">{plan.tagline}</p>

            <div className="price-card__price">
              <span className="cur">₹</span>
              <span className="amt">{inr(p.perMonth)}</span>
              <span className="per">/mo</span>
            </div>

            <div className="price-card__orig">
              <s>₹{inr(p.original)}</s>
              <span className="off">Save {off}%</span>
            </div>

            <div className="price-card__billed">
              {billing === 'yearly'
                ? `Billed annually · ₹${inr(p.perYear)}/yr`
                : 'Billed monthly'}
            </div>

            <a
              href={plan.cta.href}
              className={`btn-c btn-block ${
                plan.cta.variant === 'primary' ? 'btn-primary' : 'btn-outline'
              }`}
            >
              {plan.cta.label} <Icon name="arrow" size={16} />
            </a>

            <ul className="price-feat">
              {plan.features.map((f) => (
                <li key={f.label} className={f.included ? '' : 'off'}>
                  <span className={`fi ${f.included ? 'yes' : 'no'}`}>
                    {f.included ? <Icon name="check" size={13} strokeWidth={2.6} /> : '×'}
                  </span>
                  {f.label}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

import Icon from './Icon.jsx';

// Controlled Monthly / Yearly billing switch with discount badge.
export default function BillingToggle({ billing, onChange }) {
  const yearly = billing === 'yearly';
  return (
    <div className="billing-toggle">
      <button className={!yearly ? 'active' : ''} onClick={() => onChange('monthly')}>
        Monthly
      </button>
      <button
        className={`switch ${yearly ? 'yearly' : ''}`}
        role="switch"
        aria-checked={yearly}
        aria-label="Toggle yearly billing"
        onClick={() => onChange(yearly ? 'monthly' : 'yearly')}
      >
        <i />
      </button>
      <button className={yearly ? 'active' : ''} onClick={() => onChange('yearly')}>
        Yearly
      </button>
      <span className="save-badge">
        <Icon name="bolt" size={12} /> Upto 20% off Yearly
      </span>
    </div>
  );
}

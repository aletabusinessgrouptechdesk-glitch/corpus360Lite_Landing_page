import { Fragment, useState, useEffect } from 'react';
import { comparisonGroups, plans } from '../data/pricing.js';
import Icon from './Icon.jsx';

// Representative tier icon for each plan header slot (fallback).
const planIcons = { plus: 'shop', pro: 'star', 'pro-max': 'sparkle' };
// Optional tier artwork — drop files in public/ to override the icon.
const planImages = {
  plus: '/crown_diamond_plan.svg',
  pro: '/crown_platinum_plan.svg',
  'pro-max': '/crown_enterprise_plan.svg',
};

// Plan header slot: tier image (if present) → icon fallback, above the title.
function PlanHead({ plan }) {
  const [imgOk, setImgOk] = useState(true);
  const img = planImages[plan.id];
  const showImg = img && imgOk;
  return (
    <span className="ct-plan">
      <span
        className={`ct-plan__ic ${plan.popular ? 'ct-plan__ic--pop' : ''} ${
          showImg ? 'has-img' : ''
        }`}
        aria-hidden="true"
      >
        {showImg ? (
          <img
            className="ct-plan__img"
            src={img}
            alt=""
            onError={() => setImgOk(false)}
          />
        ) : (
          <Icon name={planIcons[plan.id]} size={18} />
        )}
      </span>
      <span className="ct-plan__name">{plan.name}</span>
    </span>
  );
}

function Cell({ value, popular }) {
  if (value === true)
    return (
      <td className={popular ? 'pop' : ''}>
        <span className="yes">
          <Icon name="check" size={18} strokeWidth={2.6} />
        </span>
      </td>
    );
  if (value === false)
    return (
      <td>
        <span className="no">—</span>
      </td>
    );
  return <td className={popular ? 'pop' : ''}>{value}</td>;
}

export default function ComparisonModal({ onClose }) {
  // Close on Escape + lock body scroll while open.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Compare all plans"
    >
      <div className="cmodal cmodal--wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal__head">
          <h3>Compare all features &amp; options</h3>
          <button className="modal__close" onClick={onClose} aria-label="Close comparison">
            ×
          </button>
        </div>

        <div className="cmodal__body">
          <table className="compare-table">
            <thead>
              <tr>
                <th className="ct-feature-head">Features</th>
                {plans.map((p) => (
                  <th key={p.id} className={p.popular ? 'pop' : ''}>
                    <PlanHead plan={p} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonGroups.map((group) => (
                <Fragment key={group.title}>
                  <tr className="group">
                    <td colSpan={4}>{group.title}</td>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.feature}>
                      <td>{row.feature}</td>
                      <Cell value={row.plus} />
                      <Cell value={row.pro} popular />
                      <Cell value={row.proMax} />
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import Icon from './Icon.jsx';

export default function TopBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="top-banner" role="region" aria-label="Promotional offer">
      <div className="top-banner__inner">
        <Icon name="bolt" size={16} className="bolt" />
        <span>
          Special Launch Offer: Save up to <strong>50% today</strong>
        </span>
        <a className="top-banner__link" href="#demo">
          Book 1:1 Demo <Icon name="arrow" size={14} />
        </a>
        <button
          onClick={() => setVisible(false)}
          aria-label="Dismiss offer"
          style={{
            position: 'absolute',
            right: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.8)',
            cursor: 'pointer',
            fontSize: '1.1rem',
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
}

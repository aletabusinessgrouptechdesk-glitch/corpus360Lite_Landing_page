import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

/**
 * Clean, single-column accordion shared by the homepage FAQ and the
 * pricing page FAQ. One item open at a time; smooth expand/collapse.
 *
 * Shows the first `initialCount` items, then a "View More FAQs" toggle that
 * smoothly reveals the rest (and a "View Less FAQs" to collapse again).
 */
export default function FaqAccordion({ items, defaultOpen = 0, initialCount = 5 }) {
  const [open, setOpen] = useState(defaultOpen);
  const [expanded, setExpanded] = useState(false);
  const extraRef = useRef(null);

  const hasMore = items.length > initialCount;
  const firstItems = items.slice(0, initialCount);
  const extraItems = items.slice(initialCount);

  // Keep the collapsed items out of tab order / AT while hidden.
  useEffect(() => {
    const el = extraRef.current;
    if (!el) return;
    if (expanded) el.removeAttribute('inert');
    else el.setAttribute('inert', '');
  }, [expanded]);

  const renderItem = (item, idx) => {
    const isOpen = open === idx;
    return (
      <div className={`faq-item ${isOpen ? 'open' : ''}`} key={item.q}>
        <button
          className="faq-q"
          onClick={() => setOpen(isOpen ? -1 : idx)}
          aria-expanded={isOpen}
        >
          <span>{item.q}</span>
          <span className="faq-q__ic">
            <Icon name="chevron" size={18} />
          </span>
        </button>
        <div className="faq-a" style={{ maxHeight: isOpen ? '420px' : '0' }}>
          <div className="faq-a__inner">{item.a}</div>
        </div>
      </div>
    );
  };

  return (
    <div className="faq-accordion">
      {firstItems.map((item, i) => renderItem(item, i))}

      {hasMore && (
        <div className={`faq-extra ${expanded ? 'open' : ''}`} ref={extraRef} aria-hidden={!expanded}>
          <div className="faq-extra__inner">
            {extraItems.map((item, j) => renderItem(item, initialCount + j))}
          </div>
        </div>
      )}

      {hasMore && (
        <div className="faq-more">
          <button
            type="button"
            className="faq-more__btn"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
          >
            {expanded ? 'View Less FAQs' : 'View More FAQs'}
            <Icon name="chevron" size={17} className="faq-more__chev" />
          </button>
        </div>
      )}
    </div>
  );
}

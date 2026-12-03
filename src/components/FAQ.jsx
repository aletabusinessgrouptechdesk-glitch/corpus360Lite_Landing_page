import { faqs } from '../data/faqs.js';
import FaqAccordion from './FaqAccordion.jsx';
import Icon from './Icon.jsx';

// Homepage FAQ — clean single-column accordion (no filters/tabs).
export default function FAQ() {
  return (
    <section className="section" id="faq">
      <div className="container-c">
        <div className="section-head">
          <span className="eyebrow">
            <Icon name="users" size={14} /> Got questions?
          </span>
          <h2 className="section-title">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="section-sub">
            Everything you need to know about Corpus360 Lite — billing, inventory,
            thermal printing, and multi-device security.
          </p>
        </div>

        <FaqAccordion items={faqs} />
      </div>
    </section>
  );
}

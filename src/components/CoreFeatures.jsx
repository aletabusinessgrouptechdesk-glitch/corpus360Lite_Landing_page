import { coreFeatures } from '../data/coreFeatures.js';
import Icon from './Icon.jsx';

export default function CoreFeatures() {
  return (
    <section className="section" id="core">
      <div className="container-c">
        <div className="section-head">
          <span className="eyebrow">
            <Icon name="printer" size={14} /> Built for serious retail
          </span>
          <h2 className="section-title">
            The <span className="text-gradient">core engine</span> behind every print
          </h2>
          <p className="section-sub">
            Precision hardware support and bulk operations that other POS tools simply
            cannot match.
          </p>
        </div>

        <div className="core-grid">
          {coreFeatures.map((f) => (
            <article className="core-card" key={f.id}>
              <span className="core-card__ic">
                <Icon name={f.icon} size={28} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
              <div className="core-card__tags">
                {f.highlights.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import Icon from './Icon.jsx';
import '../styles/workflowSteps.css';

const steps = [
  {
    n: '01',
    icon: 'globe',
    img: '/signup.svg',
    title: 'Signup',
    desc: 'Visit any web browser and sign up using your login credentials.',
  },
  {
    n: '02',
    icon: 'shop',
    img: '/create-company.svg',
    title: 'Create Company',
    desc: 'Create your company ledger by entering the required details.',
  },
  {
    n: '03',
    icon: 'invoice',
    img: '/start-billing.svg',
    title: 'Start Billing',
    desc: 'Add items, manage your stock and ledger, and begin billing right away.',
  },
];

function StepArt({ step }) {
  const [imgOk, setImgOk] = useState(true);
  const showImg = step.img && imgOk;
  return (
    <div className="ws-step__art">
      <span className="ws-step__ring" aria-hidden="true" />
      {showImg ? (
        <img
          className="ws-step__img"
          src={step.img}
          alt={`${step.title} illustration`}
          loading="lazy"
          onError={() => setImgOk(false)}
        />
      ) : (
        <span className="ws-step__ic">
          <Icon name={step.icon} size={34} strokeWidth={1.7} />
        </span>
      )}
      <span className="ws-step__num">{step.n}</span>
    </div>
  );
}

export default function WorkflowSteps() {
  return (
    <section className="section" id="highlights">
      <div className="container-c">
        <div className="section-head">
          <span className="eyebrow">
            <Icon name="play" size={13} /> Get started in minutes
          </span>
          <h2 className="section-title">
            Managing your business becomes{' '}
            <span className="text-gradient">simple &amp; easy</span> with our online GST,
            billing &amp; accounting software
          </h2>
          <p className="section-sub">
            No installation, no setup headaches — go from signup to your first bill in just
            three quick steps.
          </p>
        </div>

        <div className="ws-steps">
          {/* Curved dotted path weaving between the cards (desktop) */}
          <svg
            className="ws-path"
            viewBox="0 0 1200 240"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="ws-path__line"
              d="M70 150 C150 150 150 96 230 96 C330 96 330 180 430 180
                 C530 180 530 96 630 96 C730 96 730 180 830 180
                 C930 180 930 96 1010 96 C1090 96 1090 150 1150 150"
              vectorEffect="non-scaling-stroke"
            />
            <circle className="ws-path__dot" cx="230" cy="96" r="6" />
            <circle className="ws-path__dot" cx="630" cy="96" r="6" />
            <circle className="ws-path__dot" cx="1010" cy="96" r="6" />
          </svg>

          <div className="ws-grid">
            {steps.map((s) => (
              <article className="ws-step" key={s.n}>
                <StepArt step={s} />
                <h3 className="ws-step__title">{s.title}</h3>
                <p className="ws-step__desc">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

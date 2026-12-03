import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

const menus = [
  {
    label: 'Features',
    to: '/#showcase',
    items: [
      { title: 'POS & Billing', sub: 'Lightning-fast GST checkout', to: '/#showcase' },
      { title: 'Inventory Control', sub: 'Real-time stock & alerts', to: '/#showcase' },
      { title: 'Thermal Barcode Hub', sub: 'Millimetre-precise labels', to: '/#see-it' },
      { title: 'WhatsApp Marketing', sub: 'Reach customers instantly', to: '/#showcase' },
    ],
  },
  {
    label: 'Solutions',
    to: '/#what-is',
    items: [
      { title: 'Supermarkets & Grocery', sub: 'High-volume counters', to: '/#what-is' },
      { title: 'Pharmacy & Medical', sub: 'Batch & expiry tracking', to: '/#what-is' },
      { title: 'Apparel & Footwear', sub: 'Variant & size matrix', to: '/#what-is' },
      { title: 'Distributors', sub: 'Bulk purchase orders', to: '/#what-is' },
    ],
  },
  {
    label: 'Pricing',
    to: '/pricing',
    items: [
      { title: 'Plus', sub: 'For single counters', to: '/pricing' },
      { title: 'Pro', sub: 'Most popular choice', to: '/pricing' },
      { title: 'Pro Max', sub: 'For multi-store chains', to: '/pricing' },
      { title: 'Compare all plans', sub: 'Full feature breakdown', to: '/pricing' },
    ],
  },
  {
    label: 'Knowledge Centre',
    to: '/#faq',
    items: [
      { title: 'Help & Guides', sub: 'Step-by-step tutorials', to: '/#faq' },
      { title: 'Video Library', sub: 'Watch & learn', to: '/#faq' },
      { title: 'Printer Setup', sub: 'TVS, TSC & Zebra', to: '/#see-it' },
      { title: 'FAQ', sub: '20 common questions', to: '/#faq' },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container-c nav__inner">
        <Link to="/" className="brand" onClick={closeMobile}>
          <img
            src="/corpus-c-mark.svg"
            alt="Corpus360Lite"
            className="brand__mark"
            width="40"
            height="40"
          />
          <span className="brand__name" aria-hidden="true">
            Corpus360<span className="brand__name-lite">Lite</span>
          </span>
        </Link>

        <ul className={`nav__links ${mobileOpen ? 'open' : ''}`}>
          {menus.map((menu) => (
            <li className="nav__item" key={menu.label}>
              <Link to={menu.to} className="nav__link" onClick={closeMobile}>
                {menu.label}
                <Icon name="chevron" size={15} className="chev" />
              </Link>
              <div className="nav__dropdown">
                {menu.items.map((item) => (
                  <Link key={item.title} to={item.to} onClick={closeMobile}>
                    {item.title}
                    <span>{item.sub}</span>
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>

        <div className="nav__cta">
          <a href="#login" className="nav__login">
            Login
          </a>
          <Link to="/#demo" className="btn-c btn-outline" onClick={closeMobile}>
            Book Free Demo
          </Link>
          <a href="#signup" className="btn-c btn-primary">
            Sign up for free
          </a>
          <button
            className="nav__toggle"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}

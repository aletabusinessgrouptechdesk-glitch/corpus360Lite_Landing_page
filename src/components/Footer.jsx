import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

const columns = [
  {
    title: 'Product',
    links: ['POS & Billing', 'Inventory Control', 'Thermal Barcode Hub', 'WhatsApp Marketing', 'Pricing'],
  },
  {
    title: 'Solutions',
    links: ['Supermarkets', 'Pharmacy', 'Apparel & Footwear', 'Distributors', 'Hardware Stores'],
  },
  {
    title: 'Company',
    links: ['Knowledge Centre', 'Printer Setup Guides', 'Book a Demo', 'Contact Support', 'FAQ'],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="container-c">
        <div className="footer__top">
          <div>
            <Link to="/" className="brand">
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
            <p className="footer__about">
              The advanced POS, inventory, and thermal barcode printing software built to
              help growing businesses sell faster and print smarter.
            </p>
            <div className="footer__social" aria-label="Social links">
              <a href="#" aria-label="Facebook">
                <Icon name="users" size={18} />
              </a>
              <a href="#" aria-label="WhatsApp">
                <Icon name="whatsapp" size={18} />
              </a>
              <a href="#" aria-label="Analytics blog">
                <Icon name="chart" size={18} />
              </a>
              <a href="#" aria-label="Store">
                <Icon name="shop" size={18} />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div className="footer__col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((link) => (
                <a href="#" key={link}>
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© {year} Corpus360 Lite. All rights reserved. Made for modern retail.</span>
          <div className="legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Refund Policy</a>
          </div>
        </div>

        <div className="footer__endorse">
          Corpus360Lite — An AIRCST group company
        </div>
      </div>
    </footer>
  );
}

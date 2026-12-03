# Corpus360 Lite — SaaS Landing Page

A high-converting, modern landing page for **Corpus360 Lite**, an advanced enterprise
POS, Inventory & Thermal Barcode Printing software. Built with **React 18 + Vite +
Bootstrap 5**, styled with a *Pure Premium Sky Blue* theme and glassmorphism.

## ✨ Features

- ⚡ Dismissible top offer banner + sticky glass navigation with mega-dropdowns
- 🪟 Split hero with trust badge, checkmark value props & animated dashboard mockup
- 🔄 Interactive feature showcase (steps 01–06) with a **dynamic phone mockup** that
  changes screens on hover/click
- 🏷️ Core features grid (Barcode Hub, Millimetre-precise thermal driver, Bulk POs)
- 💳 Pricing with monthly/yearly toggle, strikethrough prices & a **comparison modal**
- ❓ 20-question FAQ with category filters & animated accordion
- 📱 Fully responsive, mobile-first, reduced-motion friendly

## 🎨 Color palette

| Token        | Hex       | Usage                     |
| ------------ | --------- | ------------------------- |
| Deep Sky     | `#0077B6` | Primary brand / CTAs      |
| Luminous Sky | `#48CAE4` | Gradients / accents       |
| Soft Ice     | `#E0F4FF` | Section backgrounds       |
| Pure White   | `#FFFFFF` | Surfaces                  |
| Navy         | `#0A2540` | High-contrast headings    |

## 🚀 Getting started

```bash
npm install     # install dependencies
npm run dev     # start dev server at http://localhost:5173
npm run build   # production build → dist/
npm run preview # preview the production build
```

## 🗂️ Project structure

```
src/
├── main.jsx                 # entry (imports Bootstrap + theme CSS)
├── App.jsx                  # section composition
├── styles/index.css         # full premium theme + glassmorphism
├── data/                    # content: showcase, coreFeatures, pricing, faqs
└── components/
    ├── TopBanner.jsx        ├── FeatureShowcase.jsx   ├── Pricing.jsx
    ├── Navbar.jsx           ├── PhoneScreen.jsx       ├── ComparisonModal.jsx
    ├── Hero.jsx             ├── CoreFeatures.jsx      ├── FAQ.jsx
    ├── Icon.jsx             └── Footer.jsx
```

All copy lives in `src/data/*` — edit those files to change content without touching
component logic.

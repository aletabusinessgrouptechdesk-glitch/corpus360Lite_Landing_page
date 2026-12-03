// Pricing model for Corpus360 Lite.
// Prices are per-month (INR). `yearly.perMonth` reflects ~20% off vs monthly,
// and `yearly.perYear` is the total billed once annually.

export const plans = [
  {
    id: 'plus',
    name: 'Plus',
    tagline: 'Essential plan for small business owners.',
    popular: false,
    cta: { label: 'Sign up for free', href: '#signup', variant: 'outline' },
    price: {
      monthly: { perMonth: 599, original: 999 },
      yearly: { perMonth: 479, original: 999, perYear: 5748 },
    },
    features: [
      { label: '1 business · 1 user', included: true },
      { label: 'GST invoicing & billing', included: true },
      { label: 'Inventory & stock tracking', included: true },
      { label: 'Thermal barcode printing (3" & 4")', included: true },
      { label: 'Daily sales reports', included: true },
      { label: 'Desktop app', included: false },
      { label: 'Godowns / warehouses', included: false },
      { label: 'E-Way bills', included: false },
      { label: 'Priority 1:1 onboarding', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'More flexibility and a Desktop app.',
    popular: true,
    cta: { label: 'Talk to Sales', href: '#contact', variant: 'primary' },
    price: {
      monthly: { perMonth: 1199, original: 1999 },
      yearly: { perMonth: 959, original: 1999, perYear: 11508 },
    },
    features: [
      { label: '2 businesses · 5 users', included: true },
      { label: 'Everything in Plus, plus:', included: true },
      { label: 'Desktop app (Windows)', included: true },
      { label: 'Multiple godowns / warehouses', included: true },
      { label: 'Print barcode labels (bulk)', included: true },
      { label: 'E-Way bills & online store', included: true },
      { label: 'WhatsApp marketing', included: true },
      { label: 'Advanced reports & analytics', included: true },
      { label: 'Role-based access control', included: true },
    ],
  },
  {
    id: 'pro-max',
    name: 'Pro Max',
    tagline: 'Fully customizable for bigger businesses.',
    popular: false,
    cta: { label: 'Talk to Sales', href: '#contact', variant: 'primary' },
    price: {
      monthly: { perMonth: 2499, original: 3999 },
      yearly: { perMonth: 1999, original: 3999, perYear: 23988 },
    },
    features: [
      { label: 'Unlimited businesses & users', included: true },
      { label: 'Everything in Pro, plus:', included: true },
      { label: 'E-Way bills & E-Invoicing', included: true },
      { label: 'POS billing mode', included: true },
      { label: 'Export to Tally', included: true },
      { label: 'Unlimited godowns / warehouses', included: true },
      { label: 'Custom invoice themes', included: true },
      { label: 'Priority 1:1 onboarding & support', included: true },
      { label: 'Dedicated account manager', included: true },
    ],
  },
];

// Grouped comparison matrix powering the "View all features and options" modal.
export const comparisonGroups = [
  {
    title: 'General',
    rows: [
      { feature: 'Number of businesses', plus: '1', pro: '2', proMax: 'Unlimited' },
      { feature: 'User accounts', plus: '1', pro: '5', proMax: 'Unlimited' },
      { feature: 'Godowns / warehouses', plus: '1', pro: '3', proMax: 'Unlimited' },
      { feature: 'Real-time data sync', plus: true, pro: true, proMax: true },
      { feature: 'Automatic daily cloud backup', plus: true, pro: true, proMax: true },
    ],
  },
  {
    title: 'Access',
    rows: [
      { feature: 'Android app', plus: true, pro: true, proMax: true },
      { feature: 'iOS app', plus: true, pro: true, proMax: true },
      { feature: 'Web access', plus: true, pro: true, proMax: true },
      { feature: 'Desktop app (Windows)', plus: false, pro: true, proMax: true },
    ],
  },
  {
    title: 'Billing & Invoicing',
    rows: [
      { feature: 'GST invoicing & billing', plus: true, pro: true, proMax: true },
      { feature: 'POS billing mode', plus: false, pro: true, proMax: true },
      { feature: 'Custom invoice themes', plus: '2', pro: '10', proMax: 'Unlimited' },
      { feature: 'E-Way bills', plus: false, pro: true, proMax: true },
      { feature: 'E-Invoicing', plus: false, pro: true, proMax: true },
    ],
  },
  {
    title: 'Inventory & Printing',
    rows: [
      { feature: 'Inventory & stock tracking', plus: true, pro: true, proMax: true },
      { feature: 'Thermal barcode printing (3" & 4")', plus: true, pro: true, proMax: true },
      { feature: 'Bulk barcode (1-up to 4-up)', plus: true, pro: true, proMax: true },
      { feature: 'Bulk purchase orders', plus: false, pro: true, proMax: true },
    ],
  },
  {
    title: 'Growth & Sales',
    rows: [
      { feature: 'Online store', plus: false, pro: true, proMax: true },
      { feature: 'WhatsApp marketing', plus: false, pro: true, proMax: 'Automation' },
      { feature: 'Reports & analytics', plus: 'Basic', pro: 'Advanced', proMax: 'Advanced +' },
      { feature: 'Export to Tally', plus: false, pro: false, proMax: true },
    ],
  },
  {
    title: 'Security & Support',
    rows: [
      { feature: 'Role-based access control', plus: false, pro: true, proMax: true },
      { feature: 'Priority 1:1 onboarding', plus: false, pro: false, proMax: true },
      { feature: 'Dedicated account manager', plus: false, pro: false, proMax: true },
      { feature: '7-day money-back guarantee', plus: true, pro: true, proMax: true },
    ],
  },
];

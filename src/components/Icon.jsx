// Lightweight inline SVG icon set — keeps the bundle dependency-free.
// Usage: <Icon name="barcode" size={24} />

const paths = {
  invoice: (
    <>
      <path d="M8 2h8a2 2 0 0 1 2 2v16l-3-2-3 2-3-2-3 2V4a2 2 0 0 1 2-2Z" />
      <path d="M9 7h6M9 11h6M9 15h3" />
    </>
  ),
  label: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h9l7 7-7 7H5a2 2 0 0 1-2-2V7Z" />
      <circle cx="8" cy="12" r="1.4" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.2-5.3A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.5 9.5c0 3 2 5 5 5 .7 0 1.3-.6 1.3-1.1 0-.3-1.3-1-1.6-1s-.6.6-.9.6-2-.9-2-2c0-.3.6-.6.6-.9s-.7-1.6-1-1.6c-.5 0-1.4.6-1.4 1.0Z" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 15l3-4 3 3 4-6" />
    </>
  ),
  barcode: (
    <>
      <path d="M3 5v14M6 5v14M9 5v10M12 5v14M15 5v10M18 5v14M21 5v14" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3Z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  printer: (
    <>
      <path d="M7 8V3h10v5" />
      <path d="M5 8h14a2 2 0 0 1 2 2v6h-4v4H7v-4H3v-6a2 2 0 0 1 2-2Z" />
      <path d="M7 14h10" />
    </>
  ),
  cart: (
    <>
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2 3h3l2.2 12.2a1.5 1.5 0 0 0 1.5 1.3h8.1a1.5 1.5 0 0 0 1.5-1.2L21 7H6" />
    </>
  ),
  check: <path d="M20 6L9 17l-5-5" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  bolt: <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8Z" />,
  star: (
    <path d="M12 2l3 6.5 7 .9-5 4.9 1.3 7-6.3-3.4L5.7 21 7 15 2 10l7-.9L12 2Z" />
  ),
  shop: (
    <>
      <path d="M3 9l1.5-5h15L21 9" />
      <path d="M4 9v11h16V9" />
      <path d="M9 20v-6h6v6" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3 2.5-5 6-5s6 2 6 5" />
      <path d="M16 6a3 3 0 0 1 0 6M21 20c0-2.2-1-3.8-3-4.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  play: <path d="M6 4l14 8-14 8V4Z" />,
  bell: (
    <>
      <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </>
  ),
  scan: (
    <>
      <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2" />
      <path d="M4 12h16" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14-4.6L3 9" />
      <path d="M3 4v5h5" />
      <path d="M4 13a8 8 0 0 0 14 4.6L21 15" />
      <path d="M21 20v-5h-5" />
    </>
  ),
  pin: (
    <>
      <path d="M9 4h6" />
      <path d="M10 4v4l-2 3h8l-2-3V4" />
      <path d="M12 11v8" />
    </>
  ),
  laptop: (
    <>
      <rect x="3" y="5" width="18" height="11" rx="1.6" />
      <path d="M2 20h20" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.2" />
      <path d="M10.5 18h3" />
    </>
  ),
  home: (
    <>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </>
  ),
  box: (
    <>
      <path d="M3 7l9-4 9 4-9 4-9-4Z" />
      <path d="M3 7v10l9 4 9-4V7" />
      <path d="M12 11v10" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M22 12h-3M5 12H2M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M18.4 18.4l-2.1-2.1M7.7 7.7 5.6 5.6" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3M8.5 21h7" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.7 4.6L18 9l-4.3 1.4L12 15l-1.7-4.6L6 9l4.3-1.4L12 3Z" />
      <path d="M19 13l.9 2.3L22 16l-2.1.7L19 19l-.9-1.9L16 16l2.1-.7L19 13Z" />
    </>
  ),
  wallet: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2.6" />
      <path d="M3 10.5h18" />
      <circle cx="16.5" cy="14.5" r="1.2" />
    </>
  ),
  cloud: (
    <path d="M7 18.5a4.2 4.2 0 0 1 .5-8.37 5.6 5.6 0 0 1 10.8 1.5A3.6 3.6 0 0 1 17.6 18.5H7Z" />
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2.2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15.5" r="1.3" />
    </>
  ),
};

export default function Icon({ name, size = 24, className = '', strokeWidth = 1.8 }) {
  const fillIcons = ['play'];
  const isFill = fillIcons.includes(name);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFill ? 'currentColor' : 'none'}
      stroke={isFill ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] || null}
    </svg>
  );
}

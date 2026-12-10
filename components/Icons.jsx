const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const IconCart = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 4h2.2l2.3 11.1a1.9 1.9 0 0 0 1.9 1.5h8.1a1.9 1.9 0 0 0 1.9-1.5L21 8H6.2" />
    <circle cx="9.5" cy="20" r="1.3" />
    <circle cx="17.5" cy="20" r="1.3" />
  </svg>
);

export const IconHeart = ({ size = 20, filled = false, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} fill={filled ? 'currentColor' : 'none'} {...p}>
    <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3c0 4.8-7.5 9.4-7.5 9.4Z" />
  </svg>
);

export const IconSearch = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
);

export const IconUser = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="8.5" r="3.7" />
    <path d="M4.8 20c.9-3.6 3.8-5.6 7.2-5.6s6.3 2 7.2 5.6" />
  </svg>
);

export const IconMenu = ({ size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconClose = ({ size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const IconTruck = ({ size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M2 7h11v9H2z" />
    <path d="M13 10h4.5L21 13.2V16h-8" />
    <circle cx="6.5" cy="18" r="1.6" />
    <circle cx="17" cy="18" r="1.6" />
  </svg>
);

export const IconShield = ({ size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 3l7 2.6v5.6c0 4.4-2.9 7.6-7 9.2-4.1-1.6-7-4.8-7-9.2V5.6L12 3Z" />
    <path d="M8.8 11.8l2.3 2.3 4-4.2" />
  </svg>
);

export const IconHeadset = ({ size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
    <rect x="2.5" y="13" width="4" height="6" rx="1.6" />
    <rect x="17.5" y="13" width="4" height="6" rx="1.6" />
    <path d="M19.5 19v.6a2.4 2.4 0 0 1-2.4 2.4H13" />
  </svg>
);

export const IconReturn = ({ size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 9h11a4.5 4.5 0 0 1 0 9H8" />
    <path d="M7.5 5.5L4 9l3.5 3.5" />
  </svg>
);

export const IconStar = ({ size = 13, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z" />
  </svg>
);

export const IconArrow = ({ size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 12h15M13.5 6.5L20 12l-6.5 5.5" />
  </svg>
);

export const IconPlus = ({ size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconMinus = ({ size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5 12h14" />
  </svg>
);

export const IconCheck = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);

export const IconHome = ({ size = 21, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 11l8-6.5 8 6.5v8.5a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1V11Z" />
  </svg>
);

export const IconGrid = ({ size = 21, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
  </svg>
);

export const IconJacket = ({ size = 26, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M9 3.2L12 5l3-1.8 4 2.6-1.8 4.1V21H7.8V9.9L6 5.8l3-2.6Z" />
    <path d="M12 5v16" />
  </svg>
);

export const IconHoodie = ({ size = 26, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M8.6 3.4a4 4 0 0 0 6.8 0L19 5.4l-1.6 3.9V21H6.6V9.3L5 5.4l3.6-2Z" />
    <path d="M9.4 9.6h5.2" />
  </svg>
);

export const IconShirt = ({ size = 26, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M9 3.4l3 1.8 3-1.8 4 2.4-1.6 3.6V21H6.6V9.4L5 5.8l4-2.4Z" />
    <path d="M12 5.2v4.4" />
  </svg>
);

export const IconPants = ({ size = 26, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M6.4 3.2h11.2l-1.1 17.6h-3.7L12 11.4l-.8 9.4H7.5L6.4 3.2Z" />
    <path d="M6.6 6.4h10.8" />
  </svg>
);

export const IconInstagram = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconFacebook = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M14.5 8.5h2.2V5.6h-2.4c-2.2 0-3.5 1.4-3.5 3.6v1.7H8.6v3h2.2V21h3.1v-7.1h2.3l.4-3h-2.7V9.6c0-.7.2-1.1 1.1-1.1Z" />
  </svg>
);

export const IconTikTok = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M14.5 4v9.8a3.4 3.4 0 1 1-3.4-3.4" />
    <path d="M14.5 4c.5 2.2 2.1 3.7 4.4 3.9" />
  </svg>
);

export const IconYoutube = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3" y="6" width="18" height="12" rx="3.4" />
    <path d="M11 9.6l3.6 2.4L11 14.4z" />
  </svg>
);

export const IconTelegram = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M20.5 4.5L3.8 10.9l4.9 1.6 1.6 5 2.7-2.9 3.6 2.6 3.9-12.7Z" />
    <path d="M8.7 12.5l8.6-5.4-5.7 6.5" />
  </svg>
);

import React from 'react';

export const GearLogoMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M35.5 6.5L37.4 12.2C39.2 12.7 40.9 13.4 42.5 14.3L47.8 11.4L52.6 16.2L49.7 21.5C50.6 23.1 51.3 24.8 51.8 26.6L57.5 28.5V35.5L51.8 37.4C51.3 39.2 50.6 40.9 49.7 42.5L52.6 47.8L47.8 52.6L42.5 49.7C40.9 50.6 39.2 51.3 37.4 51.8L35.5 57.5H28.5L26.6 51.8C24.8 51.3 23.1 50.6 21.5 49.7L16.2 52.6L11.4 47.8L14.3 42.5C13.4 40.9 12.7 39.2 12.2 37.4L6.5 35.5V28.5L12.2 26.6C12.7 24.8 13.4 23.1 14.3 21.5L11.4 16.2L16.2 11.4L21.5 14.3C23.1 13.4 24.8 12.7 26.6 12.2L28.5 6.5H35.5Z"
      stroke="url(#gearMetallic)"
      strokeWidth="2.5"
      fill="rgba(11, 17, 32, 0.9)"
    />
    <circle cx="32" cy="32" r="13.5" stroke="#DC2626" strokeWidth="2.2" />
    <circle cx="32" cy="32" r="6.5" stroke="#F59E0B" strokeWidth="2" />
    <circle cx="32" cy="32" r="2.2" fill="#F8FAFC" />
    <defs>
      <linearGradient id="gearMetallic" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F8FAFC" />
        <stop offset="0.5" stopColor="#94A3B8" />
        <stop offset="1" stopColor="#475569" />
      </linearGradient>
    </defs>
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.88.52 3.71 1.51 5.3L2 22l4.84-1.47A9.97 9.97 0 0 0 12.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2Zm5.84 14.23c-.25.7-1.42 1.34-1.97 1.41-.51.07-1.15.1-1.86-.12-.44-.14-1-.32-1.71-.63-3-1.3-4.96-4.33-5.11-4.53-.15-.2-1.22-1.63-1.22-3.11 0-1.48.77-2.21 1.04-2.51.27-.3.6-.38.8-.38.2 0 .4 0 .57.01.18.01.43-.07.68.52.25.6.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
  </svg>
);

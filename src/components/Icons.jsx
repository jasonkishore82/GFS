const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export function SpeakerIcon({ active = false }) {
  return (
    <svg {...base} width={18} height={18} strokeWidth={1.8}>
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" stroke="none" />
      <path d="M15.5 9a4 4 0 0 1 0 6" />
      <path d="M18 6.5a7.5 7.5 0 0 1 0 11" opacity={active ? 1 : 0.45} />
    </svg>
  );
}

export function PathIcon() {
  return (
    <svg {...base}>
      <circle cx="6" cy="5" r="2.5" />
      <circle cx="18" cy="12" r="2.5" />
      <circle cx="6" cy="19" r="2.5" />
      <path d="M8.5 5.5 15.5 11M15.5 13 8.5 18.5" />
    </svg>
  );
}

export function CardsIcon() {
  return (
    <svg {...base}>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" />
      <rect x="13" y="3.5" width="7.5" height="7.5" rx="2" />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="2" />
      <rect x="13" y="13" width="7.5" height="7.5" rx="2" />
    </svg>
  );
}

// Two opposite halves, for Antonyms.
export function OppositesIcon() {
  return (
    <svg {...base}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
    </svg>
  );
}

export function BodyIcon() {
  return (
    <svg {...base}>
      <circle cx="12" cy="4.5" r="2.5" />
      <path d="M5 9h14M12 9v6M12 15l-3.5 6M12 15l3.5 6" />
    </svg>
  );
}

export function ChartIcon() {
  return (
    <svg {...base}>
      <path d="M4 20h16M7 16v-5M12 16V6M17 16v-8" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg {...base}>
      <rect x="3" y="7" width="18" height="12" rx="4" />
      <path d="M8 11v4M6 13h4" />
      <circle cx="15.5" cy="12" r="1" fill="currentColor" />
      <circle cx="17.5" cy="14.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg {...base} width={18} height={18} strokeWidth={2.6}>
      <path d="M5 12.5 10 17 19 7" />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg {...base} width={22} height={22}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function MinusIcon() {
  return (
    <svg {...base} width={22} height={22}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function StarIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 3.2l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.5l-5.2 2.7 1-5.8L3.6 9.3l5.8-.8z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BookIcon() {
  return (
    <svg {...base} width={20} height={20}>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg {...base} width={22} height={22} strokeWidth={2.6}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function FlameIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2.5c1 3.2 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.6 1.3-4.2 2.6-5.4.2 1.6.9 2.7 2 3.2C10.6 8.7 11 5.6 12 2.5z" fill="currentColor" />
    </svg>
  );
}

export function TestIcon() {
  return (
    <svg {...base}>
      <rect x="5" y="4" width="14" height="17" rx="2.5" />
      <path d="M9 4.5V3h6v1.5M8.5 11l2 2 4-4M8.5 17h7" />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg {...base}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <circle cx="8.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HomeIcon() {
  return (
    <svg {...base}>
      <path d="M4 11 12 4l8 7v8.5a1 1 0 0 1-1 1h-4.5V15h-5v5.5H5a1 1 0 0 1-1-1z" />
    </svg>
  );
}

export function FlaskIcon() {
  return (
    <svg {...base}>
      <path d="M9 3.5h6M10 3.5V9l-5.2 9a1.7 1.7 0 0 0 1.5 2.5h11.4a1.7 1.7 0 0 0 1.5-2.5L14 9V3.5M7.5 15h9" />
    </svg>
  );
}

export function SchoolIcon() {
  return (
    <svg {...base}>
      <path d="M2.5 9.5 12 5l9.5 4.5L12 14zM6.5 11.7V16c0 1.4 2.4 2.7 5.5 2.7s5.5-1.3 5.5-2.7v-4.3M21.5 9.5V15" />
    </svg>
  );
}

export function SpeechIcon() {
  return (
    <svg {...base}>
      <path d="M4 4.5h16a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1h-8l-4.5 4V16H4a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1zM7.5 8.5h9M7.5 12h5.5" />
    </svg>
  );
}

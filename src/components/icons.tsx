import type { SVGProps } from "react";

function Icon({ size = 22, children, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
      {...props}
    >
      {children}
    </svg>
  );
}

export const Arrow = () => (
  <Icon size={20} strokeWidth={2.4} className="shrink-0 rtl:-scale-x-100">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);
export const Plus = () => (
  <Icon strokeWidth={2.4}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);
export const Search = () => (
  <Icon size={24}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.500L21 21" />
  </Icon>
);
export const Basket = () => (
  <Icon size={21}>
    <path d="M4 9h16l-1.5 9.500a2 2 0 0 1-2 1.500h-9a2 2 0 0 1-2-1.500zM8 9l3-5M16 9l-3-5" />
  </Icon>
);
export const WhatsApp = () => (
  <Icon strokeWidth={2}>
    <path d="M4 20l1.2-4A8 8 0 1 1 8.3 19z" />
    <path
      d="M9 9.200c.2 3 2.6 5.4 5.7 5.700l1-1.7-2-1-1 .8a5 5 0 0 1-1.9-1.900l.8-1-1-2z"
      fill="currentColor"
      stroke="none"
    />
  </Icon>
);
export const Home = () => (
  <Icon strokeWidth={2}>
    <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
  </Icon>
);
export const Sprout = () => (
  <Icon strokeWidth={2}>
    <path d="M12 21v-9M12 12c0-5-3-7-8-7 0 5 3 7 8 7zM12 14c0-4 3-6 8-6 0 4-3 6-8 6z" />
  </Icon>
);
export const Rows = () => (
  <Icon strokeWidth={2}>
    <circle cx="6" cy="7" r="2.2" />
    <circle cx="12" cy="7" r="2.2" />
    <circle cx="18" cy="7" r="2.2" />
    <circle cx="6" cy="16" r="2.2" />
    <circle cx="12" cy="16" r="2.2" />
    <circle cx="18" cy="16" r="2.2" />
  </Icon>
);
export const Gate = () => (
  <Icon strokeWidth={2}>
    <path d="M4 20V11a8 8 0 0 1 16 0v9M9 20v-7a3 3 0 0 1 6 0v7M3 20h18" />
  </Icon>
);

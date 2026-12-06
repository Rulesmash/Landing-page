import type { ReactNode } from "react";

const icons: Record<string, ReactNode> = {
  "01": (
    <>
      <rect x="7" y="5" width="10" height="15" rx="1.5" />
      <rect x="9.5" y="3.25" width="5" height="3.25" rx="0.8" />
      <path d="M9.5 11h5M9.5 14.5h5M9.5 18h3.25" />
    </>
  ),
  "02": (
    <>
      <rect x="8" y="3" width="8" height="5.5" rx="1" />
      <rect x="3" y="15.5" width="7.5" height="5.5" rx="1" />
      <rect x="13.5" y="15.5" width="7.5" height="5.5" rx="1" />
      <path d="M12 8.5v4.25M12 12.75H6.75V15.5M12 12.75h5.25V15.5" />
    </>
  ),
  "03": (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.2" />
      <path d="M10 7V4.5M14 7V4.5M10 19.5V17M14 19.5V17M7 10H4.5M7 14H4.5M17 10h2.5M17 14h2.5" />
      <circle cx="12" cy="12" r="1.55" />
    </>
  ),
  "04": (
    <>
      <rect x="4.5" y="5" width="15" height="14" rx="1.4" />
      <circle cx="7.25" cy="8" r="0.95" />
      <circle cx="16.75" cy="8" r="0.95" />
      <circle cx="7.25" cy="16" r="0.95" />
      <circle cx="16.75" cy="16" r="0.95" />
      <rect x="9.25" y="10" width="5.5" height="4" rx="0.6" />
      <path d="M12 10v4" />
    </>
  ),
  "05": (
    <>
      <path d="M3.5 20V10.5h4.25V8l3.5 2.5H20.5V20z" />
      <path d="M17.25 8V4.25" />
      <path d="M15.75 4.25h3" />
      <path d="M7.25 20v-3.25h2.4V20M14.5 20v-3.25h2.4V20" />
    </>
  ),
  "06": (
    <>
      <path d="M4 9 12 4.5 20 9v8.25L12 21.75 4 17.25z" />
      <path d="M4 9l8 4.5 8-4.5M12 13.5v8.25" />
    </>
  ),
};

export function StageIcon({ sheet }: { sheet: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[sheet]}
    </svg>
  );
}

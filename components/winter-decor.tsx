// Seasonal header decorations. Hidden unless <html> has the "winter" class, which the
// theme-init script sets before first paint from 1 Dec to end of Feb (no layout shift).

export function SantaHat() {
  return (
    <svg className="winter-deco winter-hat" viewBox="0 0 32 26" aria-hidden="true" focusable="false">
      <path d="M4 19Q7 6 17 4q8-1.5 11 8-5-4-8-.5-1.5 3 1.5 7.5Z" fill="#c8202f" />
      <path d="M17 4q8-1.5 11 8-5-4-8-.5Q19 7 17 4Z" fill="#a51826" />
      <rect x="2" y="17" width="22" height="6.5" rx="3.25" fill="#fff" stroke="#d9cfc3" strokeWidth=".8" />
      <circle cx="28" cy="12.5" r="3.4" fill="#fff" stroke="#d9cfc3" strokeWidth=".8" />
    </svg>
  )
}

export function Reindeer() {
  return (
    <svg className="winter-deco winter-reindeer" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#7a5236" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 11Q9 7 10.5 2M10.3 6 7 4.2M11 8.8 7.6 8.4" />
        <path d="M20 11q3-4 1.5-9M21.7 6 25 4.2M21 8.8l3.4-.4" />
      </g>
      <ellipse cx="8.5" cy="14" rx="3.2" ry="1.7" fill="#a8734f" transform="rotate(-25 8.5 14)" />
      <ellipse cx="23.5" cy="14" rx="3.2" ry="1.7" fill="#a8734f" transform="rotate(25 23.5 14)" />
      <path d="M16 10c5 0 7 4 6.5 9S19.5 28 16 28s-6-4-6.5-9S11 10 16 10Z" fill="#a8734f" />
      <ellipse cx="16" cy="23.6" rx="4.6" ry="3.7" fill="#dcb893" />
      <circle cx="13" cy="17" r="1.4" fill="#2a1d15" />
      <circle cx="19" cy="17" r="1.4" fill="#2a1d15" />
      <circle cx="13.5" cy="16.5" r=".45" fill="#fff" />
      <circle cx="19.5" cy="16.5" r=".45" fill="#fff" />
      <circle className="winter-nose-glow" cx="16" cy="22" r="4.6" fill="#ff5a5a" />
      <circle cx="16" cy="22" r="2.7" fill="#e0242f" />
      <circle cx="15.2" cy="21.2" r=".8" fill="#ff9a9a" />
    </svg>
  )
}

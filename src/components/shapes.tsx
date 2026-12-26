/** Curved edge between two sections. Colour comes from `text-*`. */
export function Hill({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`-mb-px block h-[clamp(34px,6vw,90px)] w-full ${className}`}
    >
      <path
        fill="currentColor"
        d={flip ? "M0 22C200 84 460 84 720 38S1230 0 1440 70V91H0z" : "M0 90C240 10 480 0 760 34S1260 84 1440 22V91H0z"}
      />
    </svg>
  );
}

/** A person of 5 ft 8 in, in shalwar kameez, for scale. */
export function Person({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-22 -101 44 101" aria-hidden="true" className={`block h-full w-auto ${className}`} fill="currentColor">
      <ellipse cx="0" cy="-92.5" rx="5.8" ry="7.2" />
      <path d="M-2.7-88h5.4v6h-5.4z" />
      <path d="M-3.5-84h7c1 2.5 8 2.5 10 7l3.5 27c.3 2.5-2.8 3-3.4.6l-3.8-17 1.8 39.4h-23.2l1.8-39.4-3.8 17c-.6 2.4-3.7 1.9-3.4-.6l3.5-27c2-4.5 9-4.5 10-7z" />
      <path d="M-10.5-26h9.8l-.8 22h-6.2zM.7-26h9.8l-2.8 22h-6.2z" opacity="0.75" />
      <path d="M-9.5 0c0-3 2-3.6 4-3.6h3.8v3.6zM9.5 0c0-3-2-3.6-4-3.6h-3.8v3.6z" />
    </svg>
  );
}

/** Any plant that is not a mango, in the size view. */
export function Sapling({ className = "" }: { className?: string }) {
  const leaves: [number, number, number][] = [
    [50, 8, -90],
    [44, 22, -150],
    [57, 26, -32],
    [40, 38, 168],
    [60, 42, 8],
    [38, 56, 200],
    [62, 60, -20],
    [41, 74, 172],
    [59, 78, 6],
    [43, 92, 205],
    [58, 97, -22],
  ];
  return (
    <svg viewBox="0 0 100 200" aria-hidden="true" className={`block ${className}`}>
      <path d="M50 160C48 120 52 70 50 12" fill="none" stroke="#7a5a34" strokeWidth="3.4" strokeLinecap="round" />
      {leaves.map(([x, y, angle], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path d="M-6 0C4-13 22-12 33 0 22 12 4 13-6 0z" fill={i % 2 ? "#3f8a45" : "#2f7a3f"} />
          <path d="M-4 0H28" stroke="#a9d08a" strokeWidth="1.2" />
        </g>
      ))}
      <path d="M31 156h38l-3 38c-.3 4-3 6-7 6H41c-4 0-6.7-2-7-6z" fill="#2f3b34" />
      <path d="M31 156h38l-.8 9H31.8z" fill="#46554c" />
      <ellipse cx="50" cy="156" rx="19" ry="4" fill="#6b4c2b" />
    </svg>
  );
}

// DeepDance-Logo: Sechseck mit Farbverlauf, ein "B" mit zwei Strichen (BCH) und eine tanzende Hash-Welle. Reine Grafik, keine Daten.
export function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 48 48" role="img" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dd-g" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset=".5" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#f43f5e" />
        </linearGradient>
        <linearGradient id="dd-w" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#fb923c" />
        </linearGradient>
      </defs>
      <path d="M24 3.2 42.2 13.6v20.8L24 44.8 5.8 34.4V13.6Z" fill="url(#dd-g)" stroke="url(#dd-g)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M24 3.2 42.2 13.6v20.8L24 44.8 5.8 34.4V13.6Z" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1" strokeLinejoin="round" />
      <path d="M19 15.5h8.2a4.2 4.2 0 0 1 0 8.4H19m0 0h9.2a4.2 4.2 0 0 1 0 8.4H19M19 15.5v16.8M22.6 12.2v3.3m4.2-3.3v3.3m-4.2 16.8v3.3m4.2-3.3v3.3" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path className="logo-wave" d="M22 35.2c1.8-5.2 3.6-5.2 5.4 0s3.6 5.2 5.4 0 3.6-5.2 5.4 0" fill="none" stroke="url(#dd-w)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="35.5" cy="12.5" r="1.6" fill="#fff" fillOpacity=".9" />
    </svg>
  );
}

export const BRAND_NAME = "DeepDance Bitcoin Cash Solo Node";

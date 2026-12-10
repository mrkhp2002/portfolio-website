import { useId } from 'react';

interface KanchanaLogoProps {
  /** Height Tailwind classes for the wordmark image */
  sizeClass?: string;
  /** Width Tailwind classes for the perched Santa hat */
  hatClass?: string;
  className?: string;
}

/**
 * Renders the custom transparent `kanchana` wordmark with a small festive Santa hat
 * perched neatly on the crown of the final letter ("a").
 */
export function KanchanaLogo({
  sizeClass = 'h-[20px] sm:h-[23px]',
  hatClass = 'w-[18px] sm:w-[20px] -top-[1px] sm:-top-[2px] -right-[5px] sm:-right-[6px]',
  className = '',
}: KanchanaLogoProps) {
  const redGradId = useId();

  return (
    <span className={`relative inline-flex items-center select-none ${className}`}>
      <img
        src="/images/kanchana-logo.png"
        alt="Kanchana"
        className={`${sizeClass} w-auto object-contain select-none`}
      />

      {/* Festive mini Santa hat perched snugly on the crown of the final "a" */}
      <svg
        viewBox="0 0 40 34"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute ${hatClass} rotate-[16deg] drop-shadow-[0_1px_1.5px_rgba(24,24,27,0.2)]`}
      >
        <defs>
          <linearGradient id={redGradId} x1="6" y1="3" x2="30" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="55%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
        </defs>
        {/* Red curved Santa cap */}
        <path
          d="M5.5 23.5C6.5 11.2 14.2 3.2 24.4 4.2C30.2 4.8 33.8 9.2 35.4 14.8C32.2 13.8 29.1 14.8 26.8 17.6C24.8 20 24.2 22.2 24.2 23.5H5.5Z"
          fill={`url(#${redGradId})`}
        />
        {/* Crisp highlight arc */}
        <path
          d="M10.5 16.5C12.6 10.6 17.4 7.2 23.2 7.2"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Fluffy white fur brim */}
        <rect
          x="2.8"
          y="21.5"
          width="23.4"
          height="6.8"
          rx="3.4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        {/* White pom-pom at the drooping tip */}
        <circle
          cx="35.2"
          cy="16.2"
          r="3.8"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
      </svg>
    </span>
  );
}

import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark'; // 'light' for dark backgrounds (footer), 'dark' for white surfaces (nav)
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'dark',
  showTagline = true,
}) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Inline SVG Logo Mark in Dark Blue #0a1c2f and Light Azure #b4dffc */}
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform hover:scale-105 ${
          variant === 'light'
            ? 'bg-[#b4dffc] text-[#0a1c2f]'
            : 'bg-[#0a1c2f] text-[#b4dffc]'
        } shadow-xs`}
      >
        <svg
          className="w-5 h-5"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Dynamic ascending line of ThinkLine */}
          <path
            d="M7 21L14 9L19 16L25 9"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Stable foundation line */}
          <path
            d="M7 24H25"
            stroke={variant === 'light' ? '#0a1c2f' : '#ffffff'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          {/* Apex node */}
          <circle cx="25" cy="9" r="2" fill="currentColor" />
        </svg>
      </div>

      {/* Brand Typography & Tagline */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline gap-1.5 leading-none">
          <span
            className={`font-bold tracking-tight text-lg sm:text-xl ${
              variant === 'light' ? 'text-white' : 'text-[#0a1c2f]'
            }`}
          >
            ThinkLine
          </span>
          <span
            className={`font-medium tracking-tight text-lg sm:text-xl ${
              variant === 'light' ? 'text-white/80' : 'text-[#0a1c2f]/80'
            }`}
          >
            Creatives
          </span>
        </div>
        {showTagline && (
          <span
            className={`text-[8.5px] sm:text-[9.5px] font-semibold tracking-[0.16em] uppercase mt-1 ${
              variant === 'light' ? 'text-[#b4dffc]' : 'text-slate-500'
            }`}
          >
            MEDIA • MARKETING • TECHNOLOGY
          </span>
        )}
      </div>
    </div>
  );
};

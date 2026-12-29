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
    <div className={`flex items-center gap-2 sm:gap-3 select-none ${className}`}>
      {/* 1. Actual uploaded PNG logo on the left - scaled for mobile & desktop */}
      <img
        src="./logo.png"
        alt="ThinkLine Creatives"
        className={`h-8 sm:h-10 md:h-12 w-auto object-contain shrink-0 ${
          variant === 'light'
            ? 'bg-white rounded-lg p-0.5 shadow-xs'
            : 'mix-blend-multiply'
        }`}
      />

      {/* 2. "ThinkLine Creatives" brand text & "MEDIA • MARKETING • TECHNOLOGY" tagline */}
      <div className="flex flex-col justify-center min-w-0">
        <div className="flex items-baseline gap-1 sm:gap-1.5 leading-none">
          <span
            className={`font-bold tracking-tight text-base sm:text-lg md:text-xl whitespace-nowrap ${
              variant === 'light' ? 'text-white' : 'text-[#0a1c2f]'
            }`}
          >
            ThinkLine
          </span>
          <span
            className={`font-medium tracking-tight text-base sm:text-lg md:text-xl whitespace-nowrap ${
              variant === 'light' ? 'text-white/80' : 'text-[#0a1c2f]/80'
            }`}
          >
            Creatives
          </span>
        </div>
        {showTagline && (
          <span
            className={`text-[7.5px] xs:text-[8px] sm:text-[9.5px] font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase mt-0.5 sm:mt-1 whitespace-nowrap truncate max-w-[170px] sm:max-w-none ${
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

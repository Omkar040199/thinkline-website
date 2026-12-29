import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'dark',
}) => {
  return (
    <img
      src="./logo.png"
      alt="ThinkLine Creatives"
      className={`h-10 w-auto object-contain ${
        variant === 'light' ? 'brightness-0 invert' : ''
      } ${className}`}
    />
  );
};

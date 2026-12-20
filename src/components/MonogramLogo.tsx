import React from 'react';

interface MonogramLogoProps {
  className?: string;
  inverted?: boolean;
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({
  className = 'w-9 h-9',
  inverted = false,
}) => {
  const strokeColor = inverted ? '#FF2020' : '#D50000';
  const accentColor = inverted ? '#FFFFFF' : '#111111';
  const bgClass = inverted
    ? 'bg-white/10 border-white/20'
    : 'bg-[#F5F5F5] border-[#111111]/15';

  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl border ${bgClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6"
      >
        {/* Geometric A */}
        <path
          d="M7 30L14.2 10H17.2L20.5 19.5"
          stroke={accentColor}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.2 23H18.4"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Interlocking Geometric R */}
        <path
          d="M21.5 30V10H27.8C30.8 10 32.8 11.8 32.8 14.6C32.8 17.4 30.8 19.2 27.8 19.2H21.5"
          stroke={strokeColor}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.2 19.2L33 30"
          stroke={accentColor}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

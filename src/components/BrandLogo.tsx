import React from 'react';

interface BrandLogoProps {
  dark?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ dark = false, onClick, size = 'md' }) => {
  const iconBox = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';
  const textSize = size === 'sm' ? 'text-[17px]' : 'text-[20px]';

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 group focus:outline-none cursor-pointer"
    >
      <span className={`relative inline-flex items-center justify-center ${iconBox} shrink-0`}>
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <g transform="translate(12 12) rotate(45)">
            <rect x="-8.5" y="-8.5" width="7.2" height="7.2" fill="#FFD52B" />
            <rect x="1.3" y="-8.5" width="7.2" height="7.2" fill={dark ? '#FFFFFF' : '#141414'} />
            <rect x="-8.5" y="1.3" width="7.2" height="7.2" fill={dark ? '#FFFFFF' : '#141414'} />
            <rect x="1.3" y="1.3" width="7.2" height="7.2" fill="#FFD52B" />
          </g>
        </svg>
      </span>
      <span
        className={`font-display font-bold tracking-[-0.04em] leading-none ${textSize} ${
          dark ? 'text-white' : 'text-[#141414]'
        }`}
      >
        the circuit
      </span>
    </button>
  );
};

import React from 'react';

interface NoorLogoProps {
  light?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showSubtext?: boolean;
}

export const NoorLogo: React.FC<NoorLogoProps> = ({
  light = false,
  size = 'md',
  showSubtext = false,
}) => {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 38 : 28;
  const textClass =
    size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-4xl' : 'text-2xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal Islamic Rub el Hizb inspired geometric emblem */}
        <rect
          x="8"
          y="8"
          width="24"
          height="24"
          rx="1.5"
          stroke={light ? '#F7F5EF' : '#354438'}
          strokeWidth="1.5"
        />
        <rect
          x="8"
          y="8"
          width="24"
          height="24"
          rx="1.5"
          transform="rotate(45 20 20)"
          stroke={light ? '#C8B99F' : '#A88B65'}
          strokeWidth="1.5"
        />
        <circle
          cx="20"
          cy="20"
          r="3.2"
          fill={light ? '#F7F5EF' : '#354438'}
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif-display tracking-[0.12em] ${textClass} ${
            light ? 'text-[#F7F5EF]' : 'text-[#202E28] dark:text-[#F2EFE9]'
          }`}
        >
          NOOR
        </span>
        {showSubtext && (
          <span
            className={`text-[10px] uppercase tracking-[0.22em] mt-1 ${
              light ? 'text-[#C8B99F]' : 'text-[#85877F]'
            }`}
          >
            Islam4Everyone
          </span>
        )}
      </div>
    </div>
  );
};

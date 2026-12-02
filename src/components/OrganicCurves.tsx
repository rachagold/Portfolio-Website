import React from 'react';
import { cn } from '../lib/utils';

interface OrganicCurvesProps {
  variant?: 'light' | 'gradient' | 'dark';
  className?: string;
}

/**
 * Flowing organic ribbon curves inspired directly by the RACHAGOLD
 * brand card and price list graphics.
 */
export function OrganicCurves({ variant = 'light', className }: OrganicCurvesProps) {
  const fill =
    variant === 'gradient'
      ? 'rgba(229, 220, 205, 0.11)'
      : variant === 'dark'
        ? 'rgba(229, 220, 205, 0.06)'
        : 'rgba(186, 171, 152, 0.34)';

  const secondaryFill =
    variant === 'gradient'
      ? 'rgba(229, 220, 205, 0.07)'
      : variant === 'dark'
        ? 'rgba(121, 150, 139, 0.09)'
        : 'rgba(186, 171, 152, 0.22)';

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden select-none', className)}
    >
      <svg
        viewBox="0 0 800 1100"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <path
          d="M 520 -80 C 310 140, 40 310, 10 580 C -15 805, 220 920, 490 790 C 710 684, 830 580, 900 540 L 900 715 C 770 790, 560 955, 290 1015 C 40 1070, -135 900, -110 620 C -80 280, 195 65, 365 -110 Z"
          fill={fill}
        />
        <path
          d="M 860 760 C 720 865, 585 985, 480 1140 L 665 1140 C 745 1030, 825 945, 910 890 Z"
          fill={secondaryFill}
        />
      </svg>
    </div>
  );
}

/**
 * Hand-crafted geometric + organic emblem that glides and rotates along
 * the Home split-screen scroll rail (inspired by danikabs.com's scroll motif,
 * tailored to RACHAGOLD's "Geo Graphic" philosophy).
 */
export function OrganicScrollMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('w-12 h-12', className)}
      aria-hidden="true"
    >
      {/* Organic 6-petal hand-drawn-feel botanical burst with geometric inner ring */}
      <path
        d="M40 7C43.5 19 46.5 27 40 36C33.5 27 36.5 19 40 7Z"
        fill="currentColor"
      />
      <path
        d="M40 73C36.5 61 33.5 53 40 44C46.5 53 43.5 61 40 73Z"
        fill="currentColor"
      />
      <path
        d="M11.4 23.5C23.5 26.5 31.5 28 36.5 38C25.5 39 19.5 32.5 11.4 23.5Z"
        fill="currentColor"
      />
      <path
        d="M68.6 56.5C56.5 53.5 48.5 52 43.5 42C54.5 41 60.5 47.5 68.6 56.5Z"
        fill="currentColor"
      />
      <path
        d="M68.6 23.5C60.5 32.5 54.5 39 43.5 38C48.5 28 56.5 26.5 68.6 23.5Z"
        fill="currentColor"
      />
      <path
        d="M11.4 56.5C19.5 47.5 25.5 41 36.5 42C31.5 52 23.5 53.5 11.4 56.5Z"
        fill="currentColor"
      />
      <circle cx="40" cy="40" r="6" fill="#E5DCCD" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

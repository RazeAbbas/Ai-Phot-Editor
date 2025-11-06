
import React from 'react';

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9.9 2.1 12 8l2.1-5.9" />
    <path d="M2.1 9.9 8 12l-5.9 2.1" />
    <path d="m16 8 6 2-6 2" />
    <path d="M12 16h0" />
    <path d="M14.1 14.1 16 12l-1.9-2.1" />
    <path d="m3 16 2-6-2-6" />
    <path d="M12 22h0" />
    <path d="M8 16h0" />
  </svg>
);

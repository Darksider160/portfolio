import React from 'react';

export function ToolIcon({ id }) {
  switch (id) {
    case 'claude':
      return (
        <svg viewBox="0 0 28 28" className="tool-svg" aria-hidden="true">
          <g stroke="#D97757" strokeWidth="2.2" strokeLinecap="round">
            <line x1="14" y1="4.2" x2="14" y2="23.8" />
            <line x1="4.2" y1="14" x2="23.8" y2="14" />
            <line x1="7.1" y1="7.1" x2="20.9" y2="20.9" />
            <line x1="20.9" y1="7.1" x2="7.1" y2="20.9" />
            <line x1="9.8" y1="4.9" x2="18.2" y2="23.1" />
            <line x1="18.2" y1="4.9" x2="9.8" y2="23.1" />
            <line x1="4.9" y1="9.8" x2="23.1" y2="18.2" />
            <line x1="23.1" y1="9.8" x2="4.9" y2="18.2" />
          </g>
          <circle cx="14" cy="14" r="3" fill="#D97757" />
        </svg>
      );

    case 'framer':
      return (
        <svg viewBox="0 0 28 28" className="tool-svg" aria-hidden="true">
          <path d="M7 5h14v6.5H14L7 5z" fill="#67B8FF" />
          <path d="M7 11.5h7l7 6.5H7v-6.5z" fill="#0088FF" />
          <path d="M7 18h7v6l-7-6z" fill="#0055FF" />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 28 28" className="tool-svg" aria-hidden="true">
          <path d="M10.5 4.5H14v6.3h-3.5a3.15 3.15 0 1 1 0-6.3z" fill="#F24E1E" />
          <path d="M14 4.5h3.5a3.15 3.15 0 1 1 0 6.3H14V4.5z" fill="#FF7262" />
          <path d="M14 10.8h3.5a3.15 3.15 0 1 1 0 6.3H14v-6.3z" fill="#1ABCFE" />
          <path d="M10.5 10.8H14v6.3h-3.5a3.15 3.15 0 1 1 0-6.3z" fill="#A259FF" />
          <path d="M10.5 17.1H14v3.15a3.15 3.15 0 1 1-3.15-3.15h-.35z" fill="#0ACF83" />
        </svg>
      );

    case 'lovable':
      return (
        <svg viewBox="0 0 28 28" className="tool-svg" aria-hidden="true">
          <defs>
            <linearGradient id="lovableGrad" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF5F6D" />
              <stop offset="50%" stopColor="#A64DFF" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <path
            d="M14 22.5s-7.4-4.7-7.4-10.3A4.5 4.5 0 0 1 14 9.1a4.5 4.5 0 0 1 7.4 3.1c0 5.6-7.4 10.3-7.4 10.3z"
            fill="url(#lovableGrad)"
          />
        </svg>
      );

    case 'cursor':
    default:
      return (
        <svg viewBox="0 0 28 28" className="tool-svg" aria-hidden="true">
          <polygon points="14,4 23,9 23,19 14,24 5,19 5,9" fill="#202024" stroke="#7A7A86" strokeWidth="1.2" />
          <polygon points="14,4 23,9 14,14 5,9" fill="#E5E5EA" />
          <polygon points="14,14 23,9 23,19 14,24" fill="#8E8E98" />
        </svg>
      );
  }
}

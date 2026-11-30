import React from 'react';
import logoSvg from '../assets/vit.svg';

// Official brand logo
export default function Logo({ className = 'h-9 w-9' }) {
  return (
    <img
      src={logoSvg}
      alt="Super Star Cafe Logo"
      className={className}
      style={{ objectFit: 'contain' }}
    />
  );
}

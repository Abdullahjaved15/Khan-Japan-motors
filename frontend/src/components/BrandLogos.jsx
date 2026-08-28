import React from 'react';

// Crisp Vector SVG Brand Emblems for Japanese Automakers
export const BrandIcon = ({ brand, className = "w-10 h-7" }) => {
  const b = (brand || '').toLowerCase().trim();

  switch (b) {
    case 'toyota':
      return (
        <svg className={className} viewBox="0 0 100 65" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="32.5" rx="47" ry="29" stroke="currentColor" strokeWidth="4" fill="none" />
          <ellipse cx="50" cy="24" rx="28" ry="12" stroke="currentColor" strokeWidth="3.5" fill="none" />
          <ellipse cx="50" cy="32.5" rx="14" ry="26" stroke="currentColor" strokeWidth="3.5" fill="none" />
        </svg>
      );

    case 'honda':
      return (
        <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 10H88C93 10 96 14 95 20L84 72C83 76 79 78 74 78H26C21 78 17 76 16 72L5 20C4 14 7 10 12 10Z" stroke="currentColor" strokeWidth="4" fill="none"/>
          <path d="M28 20L34 68H44L41 45H59L56 68H66L72 20H61L60 37H40L39 20H28Z" fill="currentColor"/>
        </svg>
      );

    case 'suzuki':
      return (
        <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M78 12L22 46H52L22 68L78 34H48L78 12Z" fill="currentColor" />
          <path d="M85 8L15 50H55L15 72L85 30H45L85 8Z" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      );

    case 'nissan':
      return (
        <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="40" r="35" stroke="currentColor" strokeWidth="4" fill="none" />
          <rect x="5" y="32" width="90" height="16" rx="2" fill="#0C0D13" stroke="currentColor" strokeWidth="3" />
          <text x="50" y="44" fill="currentColor" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" letterSpacing="2.5">
            NISSAN
          </text>
        </svg>
      );

    case 'daihatsu':
      return (
        <svg className={className} viewBox="0 0 100 70" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 15C15 15 45 10 70 25C90 37 88 55 70 60C45 68 25 58 15 52L22 42C30 46 45 52 62 48C74 44 75 34 62 26C45 18 25 22 22 22L15 15Z" fill="currentColor" />
          <path d="M15 15L15 55H25L25 15H15Z" fill="currentColor"/>
        </svg>
      );

    case 'mazda':
      return (
        <svg className={className} viewBox="0 0 100 70" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="35" rx="44" ry="30" stroke="currentColor" strokeWidth="4" fill="none"/>
          <path d="M18 32C30 48 45 42 50 25C55 42 70 48 82 32C70 54 48 50 50 36C48 50 30 54 18 32Z" fill="currentColor"/>
        </svg>
      );

    case 'mitsubishi':
      return (
        <svg className={className} viewBox="0 0 100 85" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Top Diamond */}
          <polygon points="50,5 65,30 50,55 35,30" fill="currentColor" />
          {/* Bottom Left Diamond */}
          <polygon points="35,55 5,55 20,80 50,80" fill="currentColor" />
          {/* Bottom Right Diamond */}
          <polygon points="65,55 95,55 80,80 50,80" fill="currentColor" />
        </svg>
      );

    case 'lexus':
      return (
        <svg className={className} viewBox="0 0 100 65" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="32.5" rx="46" ry="28" stroke="currentColor" strokeWidth="4" fill="none"/>
          <path d="M35 15V46H68L62 38H45V15H35Z" fill="currentColor"/>
          <path d="M45 22L70 42" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
        </svg>
      );

    default:
      return (
        <div className="text-xs font-black tracking-wider uppercase text-white font-display">
          {brand}
        </div>
      );
  }
};

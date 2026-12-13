import React, { useState, useEffect } from 'react';

interface TheBlackSheepLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  onEditLogoClick?: () => void;
}

export const TheBlackSheepLogo: React.FC<TheBlackSheepLogoProps> = ({
  className = '',
  size = 'md',
  showText = false,
  onEditLogoClick,
}) => {
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(null);

  // Sync logo from localStorage and backend
  useEffect(() => {
    const saved = localStorage.getItem('blacksheep_brand_logo');
    if (saved) {
      setCustomLogoUrl(saved);
    } else {
      // Check if backend has saved brand logo or public/brand-logo.png
      fetch('/api/admin/brand-logo')
        .then((res) => res.json())
        .then((data) => {
          if (data?.logoUrl) {
            setCustomLogoUrl(data.logoUrl);
            localStorage.setItem('blacksheep_brand_logo', data.logoUrl);
          }
        })
        .catch(() => {});
    }

    // Listen to real-time update events
    const handleUpdate = (e: any) => {
      setCustomLogoUrl(e.detail || null);
    };

    window.addEventListener('brand-logo-updated', handleUpdate);
    return () => window.removeEventListener('brand-logo-updated', handleUpdate);
  }, []);

  const sizeMap = {
    sm: { width: 36, height: 36, imgClass: 'w-9 h-9' },
    md: { width: 48, height: 48, imgClass: 'w-12 h-12' },
    lg: { width: 64, height: 64, imgClass: 'w-16 h-16' },
    xl: { width: 96, height: 96, imgClass: 'w-24 h-24' },
  };

  const { width, height, imgClass } = sizeMap[size];

  return (
    <div
      onClick={onEditLogoClick}
      className={`inline-flex items-center gap-2 select-none group relative ${onEditLogoClick ? 'cursor-pointer' : ''} ${className}`}
      title={onEditLogoClick ? 'Click to change/upload exact brand logo' : 'THE BLACK SHEEP'}
    >
      {customLogoUrl ? (
        /* The Exact Logo uploaded by User without modifications */
        <img
          src={customLogoUrl}
          alt="THE BLACK SHEEP"
          className={`${imgClass} object-contain shrink-0 transition-transform duration-300 group-hover:scale-105`}
        />
      ) : (
        /* Brand Emblem with Golden Ram and Crest (Isolated Transparent) */
        <svg
          width={width}
          height={height}
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        >
          <defs>
            <linearGradient id="goldFiligree" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="25%" stopColor="#eab308" />
              <stop offset="50%" stopColor="#ca8a04" />
              <stop offset="75%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#854d0e" />
            </linearGradient>

            <linearGradient id="ramHorns" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="30%" stopColor="#eab308" />
              <stop offset="60%" stopColor="#a16207" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>

            <linearGradient id="fleeceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3f3f46" />
              <stop offset="35%" stopColor="#27272a" />
              <stop offset="70%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>

            <radialGradient id="ramEye" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="70%" stopColor="#ca8a04" />
              <stop offset="100%" stopColor="#713f12" />
            </radialGradient>

            <path id="archTextPathExact" d="M 40 148 A 110 110 0 1 1 260 148" />
          </defs>

          {/* Arched Brand Name Typography */}
          <text
            fill="#ffffff"
            className="uppercase font-black"
            style={{
              fontFamily: "'Cinzel', 'Trajan Pro', 'Impact', sans-serif",
              fontWeight: 900,
              fontSize: '22px',
              letterSpacing: '4.5px',
            }}
          >
            <textPath href="#archTextPathExact" startOffset="50%" textAnchor="middle">
              THE BLACK SHEEP
            </textPath>
          </text>

          {/* Medallion Stars */}
          <polygon points="36,150 41,138 52,138 43,130 46,118 36,125 26,118 29,130 20,138 31,138" fill="url(#goldFiligree)" />
          <polygon points="264,150 269,138 280,138 271,130 274,118 264,125 254,118 257,130 248,138 259,138" fill="url(#goldFiligree)" />

          {/* Circular Gold Medallion Framing */}
          <circle cx="150" cy="150" r="102" stroke="url(#goldFiligree)" strokeWidth="4" fill="none" />
          <circle cx="150" cy="150" r="95" stroke="url(#goldFiligree)" strokeWidth="1.5" strokeDasharray="4 3" fill="none" opacity="0.8" />
          <circle cx="150" cy="150" r="88" stroke="url(#goldFiligree)" strokeWidth="2" fill="none" />

          {/* Left Spiraling Horn */}
          <path
            d="M 120 115 C 80 80 40 100 45 145 C 50 180 85 190 108 170 C 92 176 60 166 60 140 C 60 118 88 108 120 115 Z"
            fill="url(#ramHorns)"
            stroke="#451a03"
            strokeWidth="1.5"
          />
          <path d="M 68 118 Q 74 128 78 136" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 56 136 Q 63 144 71 150" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 58 155 Q 68 162 82 165" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 72 168 Q 85 172 96 168" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />

          {/* Right Spiraling Horn */}
          <path
            d="M 180 115 C 220 80 260 100 255 145 C 250 180 215 190 192 170 C 208 176 240 166 240 140 C 240 118 212 108 180 115 Z"
            fill="url(#ramHorns)"
            stroke="#451a03"
            strokeWidth="1.5"
          />
          <path d="M 232 118 Q 226 128 222 136" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 244 136 Q 237 144 229 150" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 242 155 Q 232 162 218 165" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 228 168 Q 215 172 204 168" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />

          {/* Ram Head & Fleece */}
          <ellipse cx="98" cy="132" rx="14" ry="7" transform="rotate(-25 98 132)" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
          <ellipse cx="202" cy="132" rx="14" ry="7" transform="rotate(25 202 132)" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />

          <path
            d="M 115 110 C 95 95 110 75 130 82 C 140 72 160 72 170 82 C 190 75 205 95 185 110 C 198 125 195 148 180 155 C 172 185 165 212 150 228 C 135 212 128 185 120 155 C 105 148 102 125 115 110 Z"
            fill="url(#fleeceGrad)"
            stroke="#27272a"
            strokeWidth="2"
          />

          <path
            d="M 130 128 C 130 114 170 114 170 128 C 170 158 164 190 150 206 C 136 190 130 158 130 128 Z"
            fill="#18181b"
          />

          {/* Snout */}
          <path
            d="M 138 180 C 138 174 162 174 162 180 C 162 192 156 198 150 198 C 144 198 138 192 138 180 Z"
            fill="#27272a"
          />
          <ellipse cx="144" cy="184" rx="2" ry="3.5" fill="#09090b" />
          <ellipse cx="156" cy="184" rx="2" ry="3.5" fill="#09090b" />
          <path d="M 150 186 L 150 194" stroke="#09090b" strokeWidth="1.5" />

          {/* Amber Eyes */}
          <ellipse cx="132" cy="138" rx="4.5" ry="3" fill="url(#ramEye)" />
          <ellipse cx="168" cy="138" rx="4.5" ry="3" fill="url(#ramEye)" />
          <line x1="128" y1="138" x2="136" y2="138" stroke="#09090b" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="164" y1="138" x2="172" y2="138" stroke="#09090b" strokeWidth="1.5" strokeLinecap="round" />

          {/* Lower Baroque Gold Filigree Scrolls */}
          <path
            d="M 58 206 C 72 248 110 272 150 272 C 190 272 228 248 242 206 C 228 234 195 256 150 256 C 105 256 72 234 58 206 Z"
            fill="url(#goldFiligree)"
          />
          <path
            d="M 85 228 C 102 254 125 264 150 264 C 175 264 198 254 215 228 C 200 245 178 252 150 252 C 122 252 100 245 85 228 Z"
            fill="url(#goldFiligree)"
            opacity="0.85"
          />
          <polygon points="150,282 155,274 150,266 145,274" fill="url(#goldFiligree)" />
        </svg>
      )}

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-serif tracking-widest font-black text-amber-500 uppercase text-[11px] sm:text-xs">
            THE
          </span>
          <span className="font-serif tracking-wider font-extrabold text-white uppercase text-sm sm:text-base -mt-0.5">
            BLACK SHEEP
          </span>
        </div>
      )}
    </div>
  );
};

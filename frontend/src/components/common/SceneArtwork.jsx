import React, { useId } from 'react';

const PALETTES = {
  halong: { sky1: '#0369A1', sky2: '#FDBA74', water: '#0284C7', hill1: '#0F172A', hill2: '#1E293B', accent: '#F97316', type: 'bay' },
  danang: { sky1: '#0EA5E9', sky2: '#FEF3C7', water: '#0284C7', hill1: '#1E3A8A', hill2: '#334155', accent: '#F59E0B', type: 'bay' },
  hoian: { sky1: '#1E293B', sky2: '#F97316', water: '#0F172A', hill1: '#7C2D12', hill2: '#B45309', accent: '#FACC15', type: 'lantern' },
  phuquoc: { sky1: '#0284C7', sky2: '#BAE6FD', water: '#0EA5E9', hill1: '#065F46', hill2: '#10B981', accent: '#F97316', type: 'island' },
  dalat: { sky1: '#6366F1', sky2: '#E0E7FF', water: '#94A3B8', hill1: '#1E293B', hill2: '#334155', accent: '#F472B6', type: 'pine' },
  sapa: { sky1: '#0F766E', sky2: '#CCFBF1', water: '#14B8A6', hill1: '#14532D', hill2: '#166534', accent: '#FBBF24', type: 'terrace' },
  nhatrang: { sky1: '#0284C7', sky2: '#7DD3FC', water: '#0369A1', hill1: '#0F172A', hill2: '#075985', accent: '#FB923C', type: 'island' },
  hue: { sky1: '#475569', sky2: '#FDE68A', water: '#1E293B', hill1: '#7F1D1D', hill2: '#991B1B', accent: '#F59E0B', type: 'bay' },
  haivan: { sky1: '#0F172A', sky2: '#F97316', water: '#0369A1', hill1: '#1E293B', hill2: '#334155', accent: '#FDBA74', type: 'bay' },
};

export default function SceneArtwork({ scene = 'halong', className = 'w-full h-full' }) {
  const uid = useId().replace(/:/g, '');
  const p = PALETTES[scene] || PALETTES.halong;

  return (
    <svg className={className} viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.sky1} />
          <stop offset="100%" stopColor={p.sky2} />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#${uid})`} />

      {p.type === 'bay' && (
        <>
          <circle cx="280" cy="72" r="26" fill={p.accent} opacity="0.85" />
          <path d="M0 140 Q60 65 120 135 T230 130 T360 140 L400 140 L400 220 L0 220 Z" fill={p.hill1} opacity="0.9" />
          <path d="M55 145 Q110 82 165 145 Z" fill={p.hill2} opacity="0.8" />
          <path d="M210 145 Q275 75 340 145 Z" fill={p.hill2} opacity="0.75" />
          <rect x="0" y="142" width="400" height="80" fill={p.water} opacity="0.88" />
          <path d="M135 162 L215 162 L205 175 L145 175 Z" fill="#FFFFFF" />
          <rect x="150" y="150" width="50" height="12" rx="2" fill="#F8FAFC" />
          <path d="M165 150 L175 130 L185 150 Z" fill={p.accent} />
        </>
      )}

      {p.type === 'lantern' && (
        <>
          <rect x="0" y="145" width="400" height="75" fill="#0F172A" />
          <path d="M0 110 L90 110 L90 145 L0 145 Z M110 95 L230 95 L230 145 L110 145 Z M250 105 L400 105 L400 145 L250 145 Z" fill="#78350F" />
          <circle cx="80" cy="70" r="14" fill="#F97316" />
          <circle cx="145" cy="58" r="16" fill="#FACC15" />
          <circle cx="220" cy="68" r="13" fill="#EF4444" />
          <circle cx="290" cy="60" r="15" fill="#FB923C" />
          <ellipse cx="145" cy="175" rx="35" ry="4" fill="#FACC15" opacity="0.55" />
          <ellipse cx="290" cy="182" rx="25" ry="3" fill="#F97316" opacity="0.5" />
        </>
      )}

      {p.type === 'pine' && (
        <>
          <circle cx="310" cy="58" r="22" fill="#FEF3C7" opacity="0.9" />
          <path d="M0 155 Q120 105 240 150 T400 135 L400 220 L0 220 Z" fill={p.hill2} opacity="0.7" />
          <path d="M0 175 Q180 125 400 170 L400 220 L0 220 Z" fill={p.hill1} />
          <polygon points="65,180 82,115 99,180" fill="#0F172A" />
          <polygon points="105,185 125,105 145,185" fill="#0F172A" />
          <polygon points="295,185 312,120 329,185" fill="#0F172A" />
          <ellipse cx="200" cy="158" rx="180" ry="12" fill="#FFFFFF" opacity="0.35" />
        </>
      )}

      {p.type === 'terrace' && (
        <>
          <path d="M0 120 Q110 70 220 118 T400 100 L400 220 L0 220 Z" fill={p.hill1} />
          <path d="M0 142 Q120 108 260 146 T400 135 L400 220 L0 220 Z" fill="#15803D" />
          <path d="M0 165 Q140 135 280 170 T400 155 L400 220 L0 220 Z" fill="#16A34A" />
          <path d="M0 190 Q160 162 400 185 L400 220 L0 220 Z" fill="#22C55E" />
        </>
      )}

      {p.type === 'island' && (
        <>
          <circle cx="315" cy="58" r="24" fill="#FEF08A" opacity="0.9" />
          <path d="M0 145 Q90 95 190 142 T400 138 L400 220 L0 220 Z" fill={p.hill1} opacity="0.85" />
          <rect x="0" y="148" width="400" height="72" fill={p.water} opacity="0.9" />
          <path d="M0 168 Q120 156 260 170 T400 165" stroke="#BAE6FD" strokeWidth="2" fill="none" opacity="0.6" />
          <path d="M85 162 L155 162 L145 173 L95 173 Z" fill="#FFFFFF" />
          <polygon points="118,162 118,136 142,155" fill={p.accent} />
        </>
      )}
    </svg>
  );
}

import type { NodeIconType } from '../types';

interface NodeIconSvgProps {
  type: NodeIconType;
  color: string;
  accent: string;
  x: number;
  y: number;
  size?: number;
}

/**
 * ByteByteGo-inspired pictorial architectural schematic icons rendered directly in SVG.
 * Uses pure SVG primitives so diagrams stay razor-sharp at 4K and serialize cleanly for Reels export.
 */
export function NodeIconSvg({
  type,
  color,
  accent,
  x,
  y,
  size = 26,
}: NodeIconSvgProps) {
  const scale = size / 28;
  return (
    <g transform={`translate(${x - size / 2}, ${y - size / 2}) scale(${scale})`}>
      {renderIconPath(type, color, accent)}
    </g>
  );
}

function renderIconPath(type: NodeIconType, color: string, accent: string) {
  switch (type) {
    case 'browser':
      return (
        <>
          <rect x="2" y="4" width="24" height="20" rx="3" fill="none" stroke={color} strokeWidth="1.8" />
          <line x1="2" y1="9.5" x2="26" y2="9.5" stroke={color} strokeWidth="1.5" />
          <circle cx="5.8" cy="6.8" r="1" fill={accent} />
          <circle cx="9.2" cy="6.8" r="1" fill={color} opacity="0.6" />
          <circle cx="12.6" cy="6.8" r="1" fill={color} opacity="0.4" />
          <rect x="6" y="13" width="9" height="3" rx="1" fill={accent} opacity="0.85" />
          <rect x="6" y="18" width="15" height="2.2" rx="1" fill={color} opacity="0.35" />
        </>
      );
    case 'mobile':
      return (
        <>
          <rect x="7" y="2" width="14" height="24" rx="3" fill="none" stroke={color} strokeWidth="1.8" />
          <line x1="11.5" y1="5.2" x2="16.5" y2="5.2" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <rect x="10" y="9" width="8" height="9" rx="1.5" fill={accent} opacity="0.25" stroke={accent} strokeWidth="1.2" />
          <circle cx="14" cy="22.3" r="1.2" fill={color} />
        </>
      );
    case 'dns':
      return (
        <>
          <circle cx="14" cy="14" r="10.5" fill="none" stroke={color} strokeWidth="1.7" />
          <ellipse cx="14" cy="14" rx="4.8" ry="10.5" fill="none" stroke={color} strokeWidth="1.3" />
          <line x1="3.5" y1="14" x2="24.5" y2="14" stroke={color} strokeWidth="1.3" />
          <line x1="5.5" y1="9" x2="22.5" y2="9" stroke={color} strokeWidth="1.1" opacity="0.65" />
          <line x1="5.5" y1="19" x2="22.5" y2="19" stroke={color} strokeWidth="1.1" opacity="0.65" />
          <circle cx="21" cy="7" r="3.4" fill={accent} />
          <path d="M19.8 7 L20.8 8 L22.5 6" fill="none" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
        </>
      );
    case 'cdn':
      return (
        <>
          <circle cx="14" cy="14" r="4" fill={accent} opacity="0.9" />
          <circle cx="14" cy="14" r="9.5" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="3 2.5" />
          <circle cx="14" cy="4.5" r="2.3" fill={color} />
          <circle cx="22.5" cy="18.8" r="2.3" fill={color} />
          <circle cx="5.5" cy="18.8" r="2.3" fill={color} />
          <line x1="14" y1="7" x2="14" y2="10" stroke={color} strokeWidth="1.4" />
          <line x1="17.5" y1="16" x2="20.5" y2="17.6" stroke={color} strokeWidth="1.4" />
          <line x1="10.5" y1="16" x2="7.5" y2="17.6" stroke={color} strokeWidth="1.4" />
        </>
      );
    case 'load-balancer':
      return (
        <>
          <circle cx="6" cy="14" r="2.8" fill={accent} />
          <path d="M9 14 H14 L20 7 H23" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 14 H23" fill="none" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M14 14 L20 21 H23" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="20.5,4.8 23.5,7 20.5,9.2" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <polyline points="20.5,11.8 23.5,14 20.5,16.2" fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
          <polyline points="20.5,18.8 23.5,21 20.5,23.2" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case 'api-gateway':
      return (
        <>
          <rect x="8.5" y="3" width="11" height="22" rx="2.2" fill={accent} opacity="0.18" stroke={accent} strokeWidth="1.7" />
          <line x1="2.5" y1="10" x2="8.5" y2="10" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <line x1="2.5" y1="18" x2="8.5" y2="18" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <line x1="19.5" y1="14" x2="25.5" y2="14" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <polyline points="23,11.5 25.8,14 23,16.5" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="14" cy="10" r="1.4" fill={accent} />
          <circle cx="14" cy="14" r="1.4" fill={accent} />
          <circle cx="14" cy="18" r="1.4" fill={accent} />
        </>
      );
    case 'server':
      return (
        <>
          <rect x="3" y="4" width="22" height="8" rx="2" fill="none" stroke={color} strokeWidth="1.7" />
          <rect x="3" y="16" width="22" height="8" rx="2" fill="none" stroke={color} strokeWidth="1.7" />
          <circle cx="7.5" cy="8" r="1.3" fill={accent} />
          <circle cx="7.5" cy="20" r="1.3" fill={accent} />
          <line x1="12" y1="8" x2="21" y2="8" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
          <line x1="12" y1="20" x2="21" y2="20" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
        </>
      );
    case 'microservice':
      return (
        <>
          <polygon
            points="14,3 23.5,8.5 23.5,19.5 14,25 4.5,19.5 4.5,8.5"
            fill={accent}
            opacity="0.16"
            stroke={color}
            strokeWidth="1.7"
          />
          <polyline points="4.5,8.5 14,14 23.5,8.5" fill="none" stroke={color} strokeWidth="1.4" />
          <line x1="14" y1="14" x2="14" y2="25" stroke={color} strokeWidth="1.4" />
          <circle cx="14" cy="14" r="2.2" fill={accent} />
        </>
      );
    case 'cache':
      return (
        <>
          <rect x="3.5" y="4" width="21" height="20" rx="3" fill={accent} opacity="0.15" stroke={color} strokeWidth="1.7" />
          <polygon
            points="15.5,7 9.5,15.5 14,15.5 12.5,21.5 18.8,12.5 14.2,12.5"
            fill={accent}
          />
        </>
      );
    case 'database':
      return (
        <>
          <ellipse cx="14" cy="6.8" rx="9" ry="3.3" fill={accent} opacity="0.22" stroke={color} strokeWidth="1.7" />
          <path d="M5 6.8 V21.2 C5 23 9 24.5 14 24.5 C19 24.5 23 23 23 21.2 V6.8" fill="none" stroke={color} strokeWidth="1.7" />
          <path d="M5 12 C5 13.8 9 15.2 14 15.2 C19 15.2 23 13.8 23 12" fill="none" stroke={color} strokeWidth="1.4" opacity="0.7" />
          <path d="M5 17 C5 18.8 9 20.2 14 20.2 C19 20.2 23 18.8 23 17" fill="none" stroke={color} strokeWidth="1.4" opacity="0.7" />
        </>
      );
    case 'replica':
      return (
        <>
          <ellipse cx="10.5" cy="7.5" rx="6.5" ry="2.4" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M4 7.5 V18.5 C4 19.8 7 20.8 10.5 20.8" fill="none" stroke={color} strokeWidth="1.5" />
          <ellipse cx="17.5" cy="12" rx="6.5" ry="2.4" fill={accent} opacity="0.24" stroke={accent} strokeWidth="1.6" />
          <path d="M11 12 V22.5 C11 23.8 14 24.8 17.5 24.8 C21 24.8 24 23.8 24 22.5 V12" fill="none" stroke={accent} strokeWidth="1.6" />
        </>
      );
    case 'queue':
      return (
        <>
          <rect x="2.5" y="7" width="23" height="14" rx="2.5" fill="none" stroke={color} strokeWidth="1.7" />
          <rect x="5.5" y="10" width="4" height="8" rx="1" fill={accent} />
          <rect x="11.5" y="10" width="4" height="8" rx="1" fill={accent} opacity="0.7" />
          <rect x="17.5" y="10" width="4" height="8" rx="1" fill={color} opacity="0.35" />
        </>
      );
    case 'worker':
      return (
        <>
          <circle cx="14" cy="14" r="4.2" fill={accent} opacity="0.25" stroke={accent} strokeWidth="1.8" />
          <circle cx="14" cy="14" r="9.2" fill="none" stroke={color} strokeWidth="1.7" strokeDasharray="4 3" />
          <circle cx="14" cy="14" r="1.8" fill={accent} />
        </>
      );
    case 'rate-limiter':
    case 'firewall':
      return (
        <>
          <path
            d="M14 3 L23 6.8 V13.5 C23 19.2 19.1 23.2 14 25.2 C8.9 23.2 5 19.2 5 13.5 V6.8 Z"
            fill={accent}
            opacity="0.18"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <line x1="10" y1="14" x2="18" y2="14" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="14" y1="10" x2="14" y2="18" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'token-bucket':
      return (
        <>
          <path
            d="M6 7 H22 L20 23.5 C19.8 24.4 18.8 25 17.5 25 H10.5 C9.2 25 8.2 24.4 8 23.5 Z"
            fill={accent}
            opacity="0.14"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="11.5" cy="19.5" r="2.2" fill={accent} />
          <circle cx="16.5" cy="19.5" r="2.2" fill={accent} />
          <circle cx="14" cy="14.5" r="2.2" fill={accent} opacity="0.85" />
          <path d="M14 2 V7" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeDasharray="2 2" />
        </>
      );
    case 'storage':
      return (
        <>
          <rect x="3" y="5" width="22" height="18" rx="2.5" fill="none" stroke={color} strokeWidth="1.7" />
          <line x1="3" y1="11" x2="25" y2="11" stroke={color} strokeWidth="1.3" />
          <line x1="3" y1="17" x2="25" y2="17" stroke={color} strokeWidth="1.3" />
          <rect x="6" y="7" width="5" height="2" rx="0.8" fill={accent} />
          <rect x="6" y="13" width="8" height="2" rx="0.8" fill={accent} opacity="0.7" />
          <rect x="6" y="19" width="6" height="2" rx="0.8" fill={accent} opacity="0.5" />
        </>
      );
    case 'monitor':
      return (
        <>
          <rect x="3" y="4.5" width="22" height="16" rx="2.2" fill="none" stroke={color} strokeWidth="1.7" />
          <polyline
            points="6.5,14.5 10.5,14.5 12.8,9.5 15.8,16.8 18,12.5 21.5,12.5"
            fill="none"
            stroke={accent}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="10" y1="24" x2="18" y2="24" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <line x1="14" y1="20.5" x2="14" y2="24" stroke={color} strokeWidth="1.7" />
        </>
      );
  }
}

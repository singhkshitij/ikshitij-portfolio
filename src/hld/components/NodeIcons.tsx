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
    case 'users':
      return (
        <>
          <circle cx="10.5" cy="9.5" r="3.4" fill={accent} opacity="0.2" stroke={color} strokeWidth="1.7" />
          <path d="M4 22 C4 17.8 6.8 15.5 10.5 15.5 C14.2 15.5 17 17.8 17 22" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="19" cy="10.5" r="2.6" fill="none" stroke={accent} strokeWidth="1.6" />
          <path d="M17.5 16.2 C20.8 16.4 23.5 18.2 23.8 22" fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'coordinator':
      return (
        <>
          <circle cx="14" cy="6" r="2.8" fill={accent} />
          <circle cx="6.5" cy="20" r="2.8" fill="none" stroke={color} strokeWidth="1.7" />
          <circle cx="21.5" cy="20" r="2.8" fill="none" stroke={color} strokeWidth="1.7" />
          <line x1="12.5" y1="8.5" x2="8" y2="17.5" stroke={color} strokeWidth="1.5" />
          <line x1="15.5" y1="8.5" x2="20" y2="17.5" stroke={color} strokeWidth="1.5" />
          <line x1="9.3" y1="20" x2="18.7" y2="20" stroke={accent} strokeWidth="1.6" strokeDasharray="2.5 2" />
        </>
      );
    case 'stream-processor':
      return (
        <>
          <path d="M3 9 C7.5 5 11.5 13 16 9 C19 6.5 22 8 24.5 9.5" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M3 15.5 C7.5 11.5 11.5 19.5 16 15.5 C19 13 22 14.5 24.5 16" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M3 21.5 C7.5 17.5 11.5 25 16 21.5 C19 19 22 20.5 24.5 22" fill="none" stroke={color} strokeWidth="1.4" opacity="0.6" strokeLinecap="round" />
          <polyline points="22,6.8 25,9.5 22,12" fill="none" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'analytics-db':
      return (
        <>
          <rect x="3.5" y="4" width="21" height="20" rx="2.5" fill="none" stroke={color} strokeWidth="1.7" />
          <rect x="7" y="15" width="3" height="6" rx="0.8" fill={color} opacity="0.7" />
          <rect x="12.5" y="11" width="3" height="10" rx="0.8" fill={accent} />
          <rect x="18" y="7.5" width="3" height="13.5" rx="0.8" fill={accent} opacity="0.8" />
        </>
      );
    case 'dashboard':
      return (
        <>
          <rect x="3" y="4" width="22" height="20" rx="2.5" fill="none" stroke={color} strokeWidth="1.7" />
          <line x1="3" y1="9" x2="25" y2="9" stroke={color} strokeWidth="1.3" />
          <circle cx="9.5" cy="16.5" r="3.6" fill={accent} opacity="0.22" stroke={accent} strokeWidth="1.6" />
          <path d="M9.5 12.9 V16.5 H13.1" fill="none" stroke={accent} strokeWidth="1.5" />
          <line x1="16" y1="14" x2="22" y2="14" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="16" y1="18" x2="20.5" y2="18" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </>
      );
    case 'llm':
      return (
        <>
          <rect x="6" y="6" width="16" height="16" rx="3.5" fill={accent} opacity="0.16" stroke={accent} strokeWidth="1.7" />
          <path d="M14 9.2 L15.4 12.6 L18.8 14 L15.4 15.4 L14 18.8 L12.6 15.4 L9.2 14 L12.6 12.6 Z" fill={accent} />
          <line x1="10" y1="3" x2="10" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="3" x2="18" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="10" y1="22" x2="10" y2="25" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="22" x2="18" y2="25" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="3" y1="14" x2="6" y2="14" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="22" y1="14" x2="25" y2="14" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case 'search':
      return (
        <>
          <circle cx="12.5" cy="12.5" r="7" fill={accent} opacity="0.14" stroke={color} strokeWidth="1.8" />
          <line x1="17.8" y1="17.8" x2="23.5" y2="23.5" stroke={accent} strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="12.5" cy="12.5" r="2.2" fill={accent} />
        </>
      );
    case 'redis':
      return (
        <>
          <path d="M4.2 18.8 L14 23.2 L23.8 18.8 V21.4 L14 25.6 L4.2 21.4 Z" fill="#A41E11" />
          <path d="M4.2 14.4 L14 18.8 L23.8 14.4 V17 L14 21.2 L4.2 17 Z" fill="#C62828" />
          <path d="M4.2 9.8 L14 14.2 L23.8 9.8 V12.5 L14 16.8 L4.2 12.5 Z" fill="#B71C1C" />
          <polygon points="14,5.2 23.8,9.8 14,14.2 4.2,9.8" fill="#DC382D" />
          <polygon points="14,6.4 15.8,8.1 12.2,8.1" fill="#FFFFFF" />
          <polygon points="9.2,8.5 9.8,9.5 11,9.7 10,10.3 10.3,11.4 9.2,10.7 8.1,11.4 8.4,10.3 7.4,9.7 8.6,9.5" fill="#FFFFFF" />
          <ellipse cx="18.4" cy="9.8" rx="1.7" ry="1.1" fill="#FFFFFF" />
          <polygon points="14,10.8 15.7,11.8 14,12.8 12.3,11.8" fill="#FFFFFF" />
        </>
      );
    case 'postgresql':
      return (
        <>
          <path
            d="M18.2 4.2 C22.4 4.2 25 7.4 24.4 12.6 C23.9 16.8 21.6 19.6 19.2 19.2 C18.1 19 17.7 17.8 17.8 16.4 C17 17.3 15.8 17.8 14.5 17.8 L13.8 22.8 C13.6 24.4 12.4 25.3 11 25.1 C9.6 24.9 9 23.6 9.4 22.2 C9.7 21.1 10.4 20.6 11 20.8 L11.4 16.6 C8.6 16 6.2 14.4 5.2 11.4 C4.1 8.1 6.4 4.2 11.2 4.2 C13.2 4.2 14.6 4.9 15.5 5.4 C16.3 4.6 17.2 4.2 18.2 4.2 Z"
            fill="#336791"
            stroke="#699ECA"
            strokeWidth="0.7"
          />
          <path d="M18.4 7.2 C20.8 7.4 21.8 9.8 21.3 13 C20.9 15.1 19.8 16.2 18.8 16" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M8.5 14.8 C7.3 16.8 6.4 17.8 5.2 17.6 C4.7 17.5 4.8 16.8 5.4 16.3 C6.4 15.5 7.1 14.5 7.5 13.4" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12.6 14.2 L12.1 21.4 C12 22.7 11.3 23.4 10.6 23.2" fill="none" stroke="#FFFFFF" strokeWidth="1.15" strokeLinecap="round" />
          <circle cx="10.2" cy="9.6" r="1.4" fill="#FFFFFF" />
          <circle cx="10" cy="9.6" r="0.65" fill="#1E3A5F" />
        </>
      );
    case 'mysql':
      return (
        <>
          <path
            d="M4.8 19.4 C6.2 13.4 10.4 7.6 16.8 6.6 C19.8 6.1 22.5 7.6 24.4 10.2 C22.6 9.8 20.8 10.1 19.4 11.2 C17.6 12.6 16.4 14.8 15.2 16.8 C13.2 16.4 11.6 17.4 10.4 19.4 C9.6 18 8.2 17.8 6.6 18.4 Z"
            fill="#00758F"
          />
          <path d="M11.6 9.4 L13.8 5.2 L15.4 8.1 Z" fill="#00758F" />
          <circle cx="19.5" cy="8.4" r="0.95" fill="#FFFFFF" />
          <path d="M5.2 22.4 C10.4 19.6 17.6 19.6 23 22.4" fill="none" stroke="#F29111" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'cassandra':
      return (
        <>
          <line x1="14" y1="5" x2="14" y2="8.1" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="9.2" y1="6.2" x2="10.6" y2="9" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="18.8" y1="6.2" x2="17.4" y2="9" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="5.4" y1="9.1" x2="7.4" y2="11.1" stroke="#38BDF8" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="22.6" y1="9.1" x2="20.6" y2="11.1" stroke="#38BDF8" strokeWidth="1.3" strokeLinecap="round" />
          <path
            d="M3.2 15.6 C6.5 10.2 21.5 10.2 24.8 15.6 C21.5 21 6.5 21 3.2 15.6 Z"
            fill="#0E7490"
            fillOpacity="0.22"
            stroke="#1287B1"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="15.6" r="4.1" fill="#1287B1" />
          <circle cx="14" cy="15.6" r="2.1" fill="#0C4A6E" />
          <circle cx="15.2" cy="14.4" r="0.95" fill="#BBE6FB" />
        </>
      );
    case 'kafka':
      return (
        <>
          <line x1="9.5" y1="8" x2="9.5" y2="20" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <line x1="12" y1="12.6" x2="17.4" y2="9" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="12" y1="15.4" x2="17.4" y2="19" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="9.5" cy="5.5" r="2.4" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="9.5" cy="14" r="3" fill={accent} fillOpacity="0.22" stroke={color} strokeWidth="2.1" />
          <circle cx="9.5" cy="22.5" r="2.4" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="19.6" cy="7.5" r="2.5" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="19.6" cy="20.5" r="2.5" fill="none" stroke={color} strokeWidth="2" />
        </>
      );
    case 'clickhouse':
      return (
        <>
          <rect x="3.8" y="5.8" width="3.1" height="12.4" rx="0.7" fill="#FFCC00" />
          <rect x="3.8" y="18.2" width="3.1" height="4.8" rx="0.7" fill="#FF0000" />
          <rect x="8.8" y="5.8" width="3.1" height="17.2" rx="0.7" fill="#FFCC00" />
          <rect x="13.8" y="5.8" width="3.1" height="17.2" rx="0.7" fill="#FFCC00" />
          <rect x="18.8" y="5.8" width="3.1" height="17.2" rx="0.7" fill="#FFCC00" />
          <rect x="23.4" y="11.8" width="2.6" height="5.2" rx="0.7" fill="#FFCC00" />
        </>
      );
    case 's3':
      return (
        <>
          <path d="M9 8.2 C9 4.4 19 4.4 19 8.2" fill="none" stroke="#84CC16" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5.5 9.2 L7.8 22.8 C8 24.1 10.8 25 14 25 C17.2 25 20 24.1 20.2 22.8 L22.5 9.2 Z" fill="#569A31" />
          <path d="M14 9.2 H22.5 L20.2 22.8 C20 24.1 17.2 25 14 25 Z" fill="#3F8624" />
          <ellipse cx="14" cy="9.2" rx="8.5" ry="2.7" fill="#7AA116" stroke="#BEF264" strokeWidth="0.95" />
          <ellipse cx="14" cy="9.2" rx="5.7" ry="1.35" fill="#285816" />
        </>
      );
    case 'elasticsearch':
      return (
        <>
          <path d="M7.4 8.4 C9.4 5.2 15.2 4 19.6 6.2 C21.2 7 22 8.8 20.8 10.2 C19.9 11.2 18.2 11.4 16.4 11.4 H8.6 C6.9 11.4 6.4 9.9 7.4 8.4 Z" fill="#FEC514" />
          <path d="M4.5 13.8 C4.5 11.8 6 10.6 8.2 10.6 H11.4 C9.6 12.2 9.6 15.8 11.4 17.4 H8.2 C6 17.4 4.5 16.2 4.5 13.8 Z" fill="#F04E98" />
          <rect x="8.6" y="11.4" width="14.6" height="5.2" rx="2.6" fill="#00BFB3" />
          <path d="M7.4 19.6 C9.4 22.8 15.2 24 19.6 21.8 C21.2 21 22 19.2 20.8 17.8 C19.9 16.8 18.2 16.6 16.4 16.6 H8.6 C6.9 16.6 6.4 18.1 7.4 19.6 Z" fill="#0077CC" />
          <circle cx="7.4" cy="18.2" r="2.05" fill="#93C90E" />
        </>
      );
    case 'mongodb':
      return (
        <>
          <path d="M14 3.2 C10.4 7.4 7.8 11.6 7.8 15.6 C7.8 19.2 10.2 21.8 13.6 22.8 L14 3.2 Z" fill="#13AA52" />
          <path d="M14 3.2 C17.6 7.4 20.2 11.6 20.2 15.6 C20.2 19.2 17.8 21.8 14.4 22.8 L14 3.2 Z" fill="#00ED64" />
          <rect x="13.2" y="21.5" width="1.6" height="3.8" rx="0.6" fill="#94A3B8" />
        </>
      );
    case 'dynamodb':
      return (
        <>
          <path d="M5.5 7.5 V20.5 C5.5 22.4 9.3 23.8 14 23.8 C18.7 23.8 22.5 22.4 22.5 20.5 V7.5 Z" fill="#3B48CC" />
          <ellipse cx="14" cy="7.5" rx="8.5" ry="3.1" fill="#527FFF" stroke="#93C5FD" strokeWidth="0.9" />
          <path d="M5.5 12 C5.5 13.7 9.3 15 14 15 C18.7 15 22.5 13.7 22.5 12" fill="none" stroke="#93C5FD" strokeWidth="1.1" opacity="0.7" />
          <polygon points="18.5,8.5 13.2,16 16.6,16 15.2,23.5 22.2,13.6 18.2,13.6" fill="#FACC15" stroke="#1E1B4B" strokeWidth="0.7" strokeLinejoin="round" />
        </>
      );
    case 'etcd':
      return (
        <>
          <polygon points="14,3 23.5,8.5 23.5,19.5 14,25 4.5,19.5 4.5,8.5" fill="#419EDA" fillOpacity="0.2" stroke="#419EDA" strokeWidth="2.1" strokeLinejoin="round" />
          <polyline points="11.2,10.2 8,14 11.2,17.8" fill="none" stroke="#419EDA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="16.8,10.2 20,14 16.8,17.8" fill="none" stroke="#419EDA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="12.5" y1="14" x2="15.5" y2="14" stroke="#419EDA" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'zookeeper':
      return (
        <>
          <polygon points="14,4.2 23,20.4 5,20.4" fill="#D97706" fillOpacity="0.16" stroke="#F59E0B" strokeWidth="1.9" strokeLinejoin="round" />
          <polygon points="14,10.4 17.4,15 14,19.2 10.6,15" fill="#F59E0B" />
          <circle cx="14" cy="4.8" r="2.3" fill="#F59E0B" />
          <circle cx="5.4" cy="20.4" r="2.3" fill="#38BDF8" />
          <circle cx="22.6" cy="20.4" r="2.3" fill="#38BDF8" />
        </>
      );
    case 'flink':
      return (
        <>
          <path
            d="M7.2 22.8 C4.2 19.6 4.2 12.6 8.2 8.2 C11.4 4.8 16.4 4.8 18.6 7.4 C19.6 8.6 19.2 10.6 17.6 11.2 C15.8 11.8 14.8 10 15.8 8.8 C14.2 8.2 11.8 9.2 10.8 11.8 C9.8 14.4 11.2 17.2 13.6 16.8 C15 16.6 16.2 14.8 17.8 13.8 C19.8 12.6 22.6 13.4 23.6 15.2 C22.2 16 21.4 17.2 21.6 18.6 C20.2 18.4 19 19.2 18.6 21.2 L19.6 22.8 H7.2 Z"
            fill="#E6526F"
          />
          <path d="M9.4 18.8 C7.6 16.6 7.8 12.2 10.6 9.6" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
          <circle cx="20.4" cy="15.2" r="0.9" fill="#FFFFFF" />
        </>
      );
    case 'spark':
      return (
        <>
          <polygon
            points="15.6,3.2 17.6,10.6 24.8,11.6 18.6,15.8 20.6,23.2 14,18.6 7.4,23.2 9.4,15.8 3.2,11.6 10.4,10.6"
            fill="#E25A1C"
            stroke="#FB923C"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          <polygon
            points="15,8.4 16.2,12.2 19.8,12.8 16.8,14.9 17.8,18.6 14.4,16.4 11,18.6 12,14.9 9,12.8 12.6,12.2"
            fill="#FDBA74"
            opacity="0.55"
          />
        </>
      );
    case 'prometheus':
      return (
        <>
          <circle cx="14" cy="13.5" r="9.6" fill="#E6522C" fillOpacity="0.16" stroke="#E6522C" strokeWidth="2.1" />
          <path d="M14 6.2 C15.8 8.6 17.4 10.4 17.2 12.8 C17.1 14.4 16 15.8 14 15.8 C12 15.8 10.9 14.4 10.8 12.8 C10.6 10.6 12.2 8.8 14 6.2 Z" fill="#E6522C" />
          <path d="M9.4 11.2 C8.5 13 9 15.2 10.8 16 H17.2 C19 15.2 19.5 13 18.6 11.2" fill="none" stroke="#E6522C" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="9.2" y1="18.6" x2="18.8" y2="18.6" stroke="#E6522C" strokeWidth="2" strokeLinecap="round" />
          <line x1="11.2" y1="21.5" x2="16.8" y2="21.5" stroke="#E6522C" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'grafana':
      return (
        <>
          <path
            d="M14 3.4 C16.6 3.6 18.8 5.2 19.8 7.4 C22.2 8.2 23.8 10.4 23.8 13 C23.8 15.4 22.4 17.4 20.6 18.6 C20.4 21.4 18.2 23.6 15.4 24.2 C12.8 24.6 10.4 23.4 9 21.6 C6.4 21 4.4 18.8 4.2 16 C4 13.4 5.4 11 7.4 9.6 C7.8 6.8 10.2 4.6 12.8 4.2"
            fill="none"
            stroke="#F46800"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="14" cy="14" r="5.2" fill="#F59E0B" fillOpacity="0.22" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="14" cy="14" r="2.1" fill="#F46800" />
        </>
      );
  }
}

import { useEffect, useId, useRef } from 'react';
import type {
  DiagramEdge,
  DiagramNode,
  DiagramStep,
  HldLesson,
  NodeStatus,
  PacketTone,
  RingOverlay,
} from '../types';
import { NodeIconSvg } from './NodeIcons';

interface HldDiagramSvgProps {
  lesson: HldLesson;
  step: DiagramStep;
  mode?: 'landscape' | 'reel';
  theme?: 'dark' | 'light';
  isPlaying?: boolean;
  speed?: number;
  selectedNodeId?: string | null;
  onSelectNode?: (node: DiagramNode) => void;
  svgRefExternal?: React.RefObject<SVGSVGElement | null>;
}

interface Palette {
  bg: string;
  dot: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  edgeIdle: string;
  edgeLabelBg: string;
  edgeLabelText: string;
  ringTrack: string;
}

const DARK_PALETTE: Palette = {
  bg: '#0c0c0f',
  dot: 'rgba(255,255,255,0.06)',
  cardBg: '#141419',
  cardBorder: '#27272e',
  textPrimary: '#f4f4f5',
  textSecondary: '#a1a1aa',
  edgeIdle: '#32323b',
  edgeLabelBg: '#141419',
  edgeLabelText: '#a1a1aa',
  ringTrack: '#27272f',
};

const LIGHT_PALETTE: Palette = {
  bg: '#f8fafc',
  dot: 'rgba(15,23,42,0.08)',
  cardBg: '#ffffff',
  cardBorder: '#e2e8f0',
  textPrimary: '#09090b',
  textSecondary: '#52525b',
  edgeIdle: '#cbd5e1',
  edgeLabelBg: '#ffffff',
  edgeLabelText: '#475569',
  ringTrack: '#cbd5e1',
};

const TONE_HEX: Record<PacketTone, { stroke: string; fill: string; text: string; bgSoft: string }> = {
  emerald: { stroke: '#10b981', fill: '#10b981', text: '#ffffff', bgSoft: 'rgba(16,185,129,0.14)' },
  blue: { stroke: '#3b82f6', fill: '#3b82f6', text: '#ffffff', bgSoft: 'rgba(59,130,246,0.14)' },
  amber: { stroke: '#f59e0b', fill: '#f59e0b', text: '#09090b', bgSoft: 'rgba(245,158,11,0.16)' },
  rose: { stroke: '#f43f5e', fill: '#f43f5e', text: '#ffffff', bgSoft: 'rgba(244,63,94,0.16)' },
  zinc: { stroke: '#71717a', fill: '#52525b', text: '#ffffff', bgSoft: 'rgba(113,113,122,0.16)' },
};

function getStatusStyles(status: NodeStatus, palette: Palette) {
  switch (status) {
    case 'active':
      return {
        border: '#10b981',
        accent: '#10b981',
        fill: palette.cardBg,
        opacity: 1,
        strokeWidth: 2.2,
        ring: 'rgba(16,185,129,0.22)',
      };
    case 'healthy':
      return {
        border: '#10b981',
        accent: '#10b981',
        fill: palette.cardBg,
        opacity: 1,
        strokeWidth: 1.6,
        ring: null,
      };
    case 'cached':
      return {
        border: '#f59e0b',
        accent: '#f59e0b',
        fill: palette.cardBg,
        opacity: 1,
        strokeWidth: 2,
        ring: 'rgba(245,158,11,0.2)',
      };
    case 'warning':
      return {
        border: '#f59e0b',
        accent: '#f59e0b',
        fill: palette.cardBg,
        opacity: 1,
        strokeWidth: 2,
        ring: 'rgba(245,158,11,0.2)',
      };
    case 'error':
      return {
        border: '#f43f5e',
        accent: '#f43f5e',
        fill: palette.cardBg,
        opacity: 1,
        strokeWidth: 2.2,
        ring: 'rgba(244,63,94,0.24)',
      };
    case 'dimmed':
      return {
        border: palette.cardBorder,
        accent: palette.textSecondary,
        fill: palette.cardBg,
        opacity: 0.42,
        strokeWidth: 1.2,
        ring: null,
      };
    case 'idle':
    default:
      return {
        border: palette.cardBorder,
        accent: '#3b82f6',
        fill: palette.cardBg,
        opacity: 0.92,
        strokeWidth: 1.3,
        ring: null,
      };
  }
}

function getZoneToneBorder(tone: string | undefined, isDark: boolean) {
  const map: Record<string, { border: string; fill: string; label: string }> = {
    emerald: {
      border: isDark ? 'rgba(16,185,129,0.28)' : 'rgba(16,185,129,0.35)',
      fill: isDark ? 'rgba(16,185,129,0.035)' : 'rgba(16,185,129,0.045)',
      label: isDark ? '#34d399' : '#059669',
    },
    blue: {
      border: isDark ? 'rgba(59,130,246,0.28)' : 'rgba(59,130,246,0.35)',
      fill: isDark ? 'rgba(59,130,246,0.035)' : 'rgba(59,130,246,0.045)',
      label: isDark ? '#60a5fa' : '#2563eb',
    },
    amber: {
      border: isDark ? 'rgba(245,158,11,0.28)' : 'rgba(245,158,11,0.38)',
      fill: isDark ? 'rgba(245,158,11,0.035)' : 'rgba(245,158,11,0.05)',
      label: isDark ? '#fbbf24' : '#d97706',
    },
    rose: {
      border: isDark ? 'rgba(244,63,94,0.3)' : 'rgba(244,63,94,0.38)',
      fill: isDark ? 'rgba(244,63,94,0.04)' : 'rgba(244,63,94,0.05)',
      label: isDark ? '#fb7185' : '#e11d48',
    },
    zinc: {
      border: isDark ? 'rgba(161,161,170,0.22)' : 'rgba(100,116,139,0.26)',
      fill: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(15,23,42,0.025)',
      label: isDark ? '#a1a1aa' : '#64748b',
    },
  };
  return map[tone ?? 'zinc'] ?? map.zinc;
}

function buildEdgePath(
  fromPos: { x: number; y: number },
  toPos: { x: number; y: number },
  curve = 0
): { d: string; dReverse: string; midX: number; midY: number } {
  const dx = toPos.x - fromPos.x;
  const dy = toPos.y - fromPos.y;
  const dist = Math.hypot(dx, dy) || 1;
  // Trim endpoints slightly so arrows terminate neatly at node borders
  const trim = 36;
  const ux = dx / dist;
  const uy = dy / dist;
  const sx = fromPos.x + ux * Math.min(trim, dist * 0.35);
  const sy = fromPos.y + uy * Math.min(trim, dist * 0.35);
  const ex = toPos.x - ux * Math.min(trim, dist * 0.35);
  const ey = toPos.y - uy * Math.min(trim, dist * 0.35);

  const nx = -uy;
  const ny = ux;
  const cx = (sx + ex) / 2 + nx * curve;
  const cy = (sy + ey) / 2 + ny * curve;

  // Quadratic Bezier midpoint at t=0.5
  const midX = 0.25 * sx + 0.5 * cx + 0.25 * ex;
  const midY = 0.25 * sy + 0.5 * cy + 0.25 * ey;

  return {
    d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    dReverse: `M ${ex.toFixed(1)} ${ey.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${sx.toFixed(1)} ${sy.toFixed(1)}`,
    midX,
    midY,
  };
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeClockwiseArc(
  cx: number,
  cy: number,
  r: number,
  fromDeg: number,
  toDeg: number
) {
  const start = polarToCartesian(cx, cy, r, fromDeg);
  const end = polarToCartesian(cx, cy, r, toDeg);
  const sweep = ((toDeg - fromDeg) % 360 + 360) % 360;
  const largeArc = sweep > 180 ? 1 : 0;
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

export function HldDiagramSvg({
  lesson,
  step,
  mode = 'landscape',
  theme = 'dark',
  isPlaying = true,
  speed = 1,
  selectedNodeId = null,
  onSelectNode,
  svgRefExternal,
}: HldDiagramSvgProps) {
  const uid = useId().replace(/:/g, '');
  const internalSvgRef = useRef<SVGSVGElement | null>(null);
  const svgRef = svgRefExternal ?? internalSvgRef;

  const isReel = mode === 'reel';
  const isDark = theme === 'dark';
  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
  const width = isReel ? 540 : 960;
  const height = isReel ? 620 : 500;
  const cardW = isReel ? 122 : 132;
  const cardH = isReel ? 64 : 68;

  // Sync SVG SMIL animations with Play/Pause state
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    try {
      if (isPlaying) {
        svg.unpauseAnimations?.();
      } else {
        svg.pauseAnimations?.();
      }
    } catch {
      // Some non-browser environments don't implement SMIL controls
    }
  }, [isPlaying, step.id, svgRef]);

  const nodeMap = new Map<string, DiagramNode>();
  for (const node of lesson.diagram.nodes) {
    nodeMap.set(node.id, node);
  }

  const visibleNodeSet = step.visibleNodes?.length
    ? new Set(step.visibleNodes)
    : null;
  const visibleEdgeSet = step.visibleEdges?.length
    ? new Set(step.visibleEdges)
    : null;
  const activeEdgeSet = new Set(step.activeEdges);

  const getPos = (node: DiagramNode) => (isReel ? node.reelPos : node.pos);

  // Build edge geometries
  const edgeGeos = new Map<
    string,
    { edge: DiagramEdge; d: string; dReverse: string; midX: number; midY: number }
  >();

  for (const edge of lesson.diagram.edges) {
    if (visibleEdgeSet && !visibleEdgeSet.has(edge.id)) continue;
    const fromNode = nodeMap.get(edge.from);
    const toNode = nodeMap.get(edge.to);
    if (!fromNode || !toNode) continue;
    const curve = isReel ? (edge.reelCurve ?? 0) : (edge.curve ?? 0);
    const geo = buildEdgePath(getPos(fromNode), getPos(toNode), curve);
    edgeGeos.set(edge.id, { edge, ...geo });
  }

  const renderRingOverlay = (ring: RingOverlay) => {
    const cx = isReel ? ring.reelCenterX : ring.centerX;
    const cy = isReel ? ring.reelCenterY : ring.centerY;
    const r = isReel ? ring.reelRadius : ring.radius;

    return (
      <g aria-label="Consistent Hashing Ring Topology">
        {/* Subtle inner radar circle */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={palette.ringTrack}
          strokeWidth="3.5"
        />
        <circle
          cx={cx}
          cy={cy}
          r={r - 12}
          fill="none"
          stroke={palette.ringTrack}
          strokeWidth="1"
          strokeDasharray="3 5"
          opacity="0.5"
        />

        {/* Degree compass labels */}
        {[
          { deg: 0, text: '0°' },
          { deg: 90, text: '90°' },
          { deg: 180, text: '180°' },
          { deg: 270, text: '270°' },
        ].map((tick) => {
          const p = polarToCartesian(cx, cy, r - 24, tick.deg);
          return (
            <text
              key={tick.deg}
              x={p.x}
              y={p.y + 3}
              textAnchor="middle"
              fill={palette.textSecondary}
              fontSize="10"
              fontFamily="Geist Mono, ui-monospace, monospace"
              opacity="0.7"
            >
              {tick.text}
            </text>
          );
        })}

        {/* Center Hash Ring caption */}
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          fill={palette.textPrimary}
          fontSize="12"
          fontWeight="600"
          fontFamily="Geist, system-ui, sans-serif"
        >
          HASH RING
        </text>
        <text
          x={cx}
          y={cy + 13}
          textAnchor="middle"
          fill={palette.textSecondary}
          fontSize="10"
          fontFamily="Geist Mono, ui-monospace, monospace"
        >
          CW ↻ 0 → 2³²-1
        </text>

        {/* Active clockwise arcs */}
        {ring.activeArcs?.map((arc, i) => {
          const tone = TONE_HEX[arc.tone];
          const midDeg =
            arc.fromDeg + (((arc.toDeg - arc.fromDeg) % 360) + 360) % 360 / 2;
          const labelPt = polarToCartesian(cx, cy, r + 26, midDeg);
          return (
            <g key={`arc-${i}`}>
              <path
                d={describeClockwiseArc(cx, cy, r, arc.fromDeg, arc.toDeg)}
                fill="none"
                stroke={tone.stroke}
                strokeWidth="5"
                strokeLinecap="round"
              />
              {arc.label && (
                <text
                  x={labelPt.x}
                  y={labelPt.y + 3}
                  textAnchor="middle"
                  fill={tone.stroke}
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="Geist Mono, ui-monospace, monospace"
                >
                  {arc.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Ring items (servers, virtual nodes, keys) */}
        {ring.items.map((item) => {
          const tone = TONE_HEX[item.tone];
          const pt = polarToCartesian(cx, cy, r, item.angleDeg);
          const labelPt = polarToCartesian(
            cx,
            cy,
            item.kind === 'key' ? r + 20 : r + (item.isVirtual ? 22 : 24),
            item.angleDeg
          );

          if (item.kind === 'key') {
            return (
              <g key={item.id}>
                <polygon
                  points={`${pt.x},${pt.y - 7} ${pt.x + 7},${pt.y} ${pt.x},${pt.y + 7} ${pt.x - 7},${pt.y}`}
                  fill={tone.fill}
                  stroke={palette.bg}
                  strokeWidth="1.8"
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y + 3.5}
                  textAnchor="middle"
                  fill={tone.stroke}
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="Geist Mono, ui-monospace, monospace"
                >
                  {item.label}
                </text>
              </g>
            );
          }

          return (
            <g key={item.id}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={item.isVirtual ? 7 : 10}
                fill={item.isFailed ? '#f43f5e' : tone.fill}
                stroke={palette.bg}
                strokeWidth="2.2"
              />
              <text
                x={labelPt.x}
                y={labelPt.y + 4}
                textAnchor="middle"
                fill={item.isFailed ? '#f43f5e' : palette.textPrimary}
                fontSize={item.isVirtual ? '9.5' : '11'}
                fontWeight="700"
                fontFamily="Geist Mono, ui-monospace, monospace"
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-labelledby={`${uid}-title ${uid}-desc`}
      className="h-full w-full select-none"
      style={{ background: palette.bg, borderRadius: isReel ? '16px' : '12px' }}
    >
      <title id={`${uid}-title`}>
        {`${lesson.diagram.ariaTitle} — ${step.title}`}
      </title>
      <desc id={`${uid}-desc`}>
        {`${lesson.diagram.ariaDescription}. ${step.explanation}`}
      </desc>

      <defs>
        {/* Architectural dot matrix background */}
        <pattern
          id={`${uid}-dots`}
          x="0"
          y="0"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill={palette.dot} />
        </pattern>

        {/* Crisp arrowheads per tone */}
        {(['idle', 'emerald', 'blue', 'amber', 'rose', 'zinc'] as const).map(
          (toneKey) => {
            const arrowColor =
              toneKey === 'idle' ? palette.edgeIdle : TONE_HEX[toneKey].stroke;
            return (
              <marker
                key={toneKey}
                id={`${uid}-arrow-${toneKey}`}
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={arrowColor} />
              </marker>
            );
          }
        )}

        {/* Hidden motion paths for packets */}
        {Array.from(edgeGeos.entries()).map(([edgeId, geo]) => (
          <g key={`mpaths-${edgeId}`}>
            <path id={`${uid}-path-${edgeId}-fwd`} d={geo.d} fill="none" />
            <path id={`${uid}-path-${edgeId}-rev`} d={geo.dReverse} fill="none" />
          </g>
        ))}

        {/* Soft glow filter for moving packets */}
        <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Canvas Background */}
      <rect width={width} height={height} fill={palette.bg} />
      <rect width={width} height={height} fill={`url(#${uid}-dots)`} />

      {/* Architectural Tier Zones */}
      {lesson.diagram.zones.map((zone) => {
        const box = isReel && zone.reel ? zone.reel : zone;
        const zTone = getZoneToneBorder(zone.tone, isDark);
        return (
          <g key={zone.id}>
            <rect
              x={box.x}
              y={box.y}
              width={box.width}
              height={box.height}
              rx="14"
              fill={zTone.fill}
              stroke={zTone.border}
              strokeWidth="1.2"
              strokeDasharray="5 4"
            />
            <text
              x={box.x + 12}
              y={box.y + 18}
              fill={zTone.label}
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="0.08em"
              fontFamily="Geist Mono, ui-monospace, monospace"
            >
              {zone.label}
            </text>
          </g>
        );
      })}

      {/* Optional Ring Overlay (e.g., Consistent Hashing) */}
      {step.ringOverlay && renderRingOverlay(step.ringOverlay)}

      {/* Edges / Connections */}
      {Array.from(edgeGeos.values()).map(({ edge, d, midX, midY }) => {
        const isActive = activeEdgeSet.has(edge.id);
        const packetForEdge = step.packets.find((p) => p.edgeId === edge.id);
        const edgeToneKey = isActive
          ? packetForEdge?.tone ?? 'emerald'
          : 'idle';
        const strokeColor =
          edgeToneKey === 'idle'
            ? palette.edgeIdle
            : TONE_HEX[edgeToneKey].stroke;
        const dashArray =
          edge.style === 'dashed'
            ? '6 5'
            : edge.style === 'dotted'
              ? '2.5 4'
              : undefined;

        return (
          <g key={edge.id}>
            <path
              d={d}
              fill="none"
              stroke={strokeColor}
              strokeWidth={isActive ? 2.4 : 1.5}
              strokeDasharray={dashArray}
              opacity={isActive ? 0.95 : 0.45}
              markerEnd={`url(#${uid}-arrow-${edgeToneKey})`}
              markerStart={
                edge.bidirectional
                  ? `url(#${uid}-arrow-${edgeToneKey})`
                  : undefined
              }
            />
            {/* Edge Label Pill */}
            {edge.label && (
              <g transform={`translate(${midX}, ${midY})`}>
                <rect
                  x={-(edge.label.length * 3.3 + 8)}
                  y="-9.5"
                  width={edge.label.length * 6.6 + 16}
                  height="19"
                  rx="6"
                  fill={palette.edgeLabelBg}
                  stroke={isActive ? strokeColor : palette.cardBorder}
                  strokeWidth="1"
                  opacity={isActive ? 0.96 : 0.72}
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fill={isActive ? palette.textPrimary : palette.edgeLabelText}
                  fontSize="9.5"
                  fontWeight={isActive ? '600' : '500'}
                  fontFamily="Geist Mono, ui-monospace, monospace"
                >
                  {edge.label}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Pictorial Architecture Nodes */}
      {lesson.diagram.nodes.map((node) => {
        if (visibleNodeSet && !visibleNodeSet.has(node.id)) return null;
        const pos = getPos(node);
        const status: NodeStatus = step.nodeStates[node.id] ?? 'idle';
        const style = getStatusStyles(status, palette);
        const badge = step.nodeBadges?.[node.id];
        const isSelected = selectedNodeId === node.id;

        return (
          <g
            key={node.id}
            transform={`translate(${pos.x}, ${pos.y})`}
            opacity={style.opacity}
            onClick={() => onSelectNode?.(node)}
            style={{ cursor: onSelectNode ? 'pointer' : 'default' }}
            role={onSelectNode ? 'button' : undefined}
            tabIndex={onSelectNode ? 0 : undefined}
            aria-label={`${node.label}: ${node.inspector.role}`}
            onKeyDown={(e) => {
              if (onSelectNode && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onSelectNode(node);
              }
            }}
          >
            {/* Outer highlight halo when active, error, or selected */}
            {(style.ring || isSelected) && (
              <rect
                x={-cardW / 2 - 4}
                y={-cardH / 2 - 4}
                width={cardW + 8}
                height={cardH + 8}
                rx="14"
                fill={isSelected ? 'rgba(16,185,129,0.22)' : style.ring ?? 'none'}
              />
            )}

            {/* Main Pictorial Card Body */}
            <rect
              x={-cardW / 2}
              y={-cardH / 2}
              width={cardW}
              height={cardH}
              rx="11"
              fill={style.fill}
              stroke={isSelected ? '#10b981' : style.border}
              strokeWidth={isSelected ? 2.4 : style.strokeWidth}
            />

            {/* Top subtle status bar inside card */}
            <rect
              x={-cardW / 2 + 10}
              y={-cardH / 2}
              width={cardW - 20}
              height="2.5"
              rx="1.2"
              fill={style.accent}
              opacity={status === 'dimmed' || status === 'idle' ? 0.35 : 0.9}
            />

            {/* Pictorial SVG Icon */}
            <NodeIconSvg
              type={node.icon}
              color={palette.textPrimary}
              accent={style.accent}
              x={-cardW / 2 + 22}
              y={0}
              size={isReel ? 23 : 26}
            />

            {/* Component Title & Sublabel */}
            <text
              x={-cardW / 2 + 41}
              y={node.sublabel ? -4 : 4}
              fill={palette.textPrimary}
              fontSize={isReel ? '11' : '11.5'}
              fontWeight="700"
              fontFamily="Geist, system-ui, sans-serif"
            >
              {node.label}
            </text>
            {node.sublabel && (
              <text
                x={-cardW / 2 + 41}
                y={12}
                fill={palette.textSecondary}
                fontSize={isReel ? '9' : '9.5'}
                fontFamily="Geist Mono, ui-monospace, monospace"
              >
                {node.sublabel}
              </text>
            )}

            {/* Floating Step Status Badge (e.g., CACHE MISS, 429, 100% CPU) */}
            {badge && (
              <g transform={`translate(0, ${-cardH / 2 - 12})`}>
                <rect
                  x={-(badge.text.length * 3.4 + 10)}
                  y="-9.5"
                  width={badge.text.length * 6.8 + 20}
                  height="19"
                  rx="9.5"
                  fill={TONE_HEX[badge.tone].fill}
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fill={TONE_HEX[badge.tone].text}
                  fontSize="9.2"
                  fontWeight="800"
                  letterSpacing="0.03em"
                  fontFamily="Geist Mono, ui-monospace, monospace"
                >
                  {badge.text}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Animated Moving Request / Data Packets */}
      {step.packets.map((pkt) => {
        if (!edgeGeos.has(pkt.edgeId)) return null;
        const tone = TONE_HEX[pkt.tone];
        const dur = `${Math.max(0.5, (pkt.durationSec ?? 1.8) / speed).toFixed(2)}s`;
        const begin = `${((pkt.delaySec ?? 0) / speed).toFixed(2)}s`;
        const pathHref = `#${uid}-path-${pkt.edgeId}-${pkt.reverse ? 'rev' : 'fwd'}`;
        const pillW = pkt.label.length * 6.1 + 18;

        return (
          <g key={`${step.id}-${pkt.id}`}>
            <g>
              <animateMotion
                dur={dur}
                begin={begin}
                repeatCount="indefinite"
                calcMode="spline"
                keySplines="0.4 0 0.2 1"
                keyTimes="0;1"
              >
                <mpath href={pathHref} />
              </animateMotion>

              {/* Glowing Packet Core */}
              <circle
                cx="0"
                cy="0"
                r="5.5"
                fill={tone.fill}
                stroke={palette.bg}
                strokeWidth="2"
                filter={`url(#${uid}-glow)`}
              />

              {/* Riding Packet Pill */}
              <g transform="translate(0, -17)">
                <rect
                  x={-pillW / 2}
                  y="-9"
                  width={pillW}
                  height="18"
                  rx="9"
                  fill={tone.fill}
                />
                <text
                  x="0"
                  y="3.2"
                  textAnchor="middle"
                  fill={tone.text}
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="Geist Mono, ui-monospace, monospace"
                >
                  {pkt.label}
                </text>
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

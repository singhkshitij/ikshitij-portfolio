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
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  edgeIdle: string;
  edgeLabelBg: string;
  edgeLabelText: string;
  ringTrack: string;
  zoneBorder: string;
  zoneFill: string;
  zoneLabel: string;
}

const DARK_PALETTE: Palette = {
  bg: '#0c0c0f',
  cardBg: '#16161b',
  cardBorder: '#2a2a32',
  textPrimary: '#fafafa',
  textSecondary: '#b4b4be',
  edgeIdle: '#3a3a45',
  edgeLabelBg: '#141418',
  edgeLabelText: '#b4b4be',
  ringTrack: '#2d2d36',
  zoneBorder: 'rgba(255,255,255,0.1)',
  zoneFill: 'rgba(255,255,255,0.015)',
  zoneLabel: '#8e8e9a',
};

const LIGHT_PALETTE: Palette = {
  bg: '#f8f9fb',
  cardBg: '#ffffff',
  cardBorder: '#d8dee6',
  textPrimary: '#111827',
  textSecondary: '#4b5563',
  edgeIdle: '#cbd5e1',
  edgeLabelBg: '#ffffff',
  edgeLabelText: '#475569',
  ringTrack: '#cbd5e1',
  zoneBorder: 'rgba(15,23,42,0.12)',
  zoneFill: 'rgba(15,23,42,0.018)',
  zoneLabel: '#64748b',
};

const TONE_HEX: Record<PacketTone, { stroke: string; fill: string; text: string }> = {
  emerald: { stroke: '#10b981', fill: '#10b981', text: '#ffffff' },
  blue: { stroke: '#3b82f6', fill: '#3b82f6', text: '#ffffff' },
  amber: { stroke: '#d97706', fill: '#f59e0b', text: '#111827' },
  rose: { stroke: '#e11d48', fill: '#f43f5e', text: '#ffffff' },
  zinc: { stroke: '#71717a', fill: '#52525b', text: '#ffffff' },
};

function getStatusStyles(status: NodeStatus, palette: Palette) {
  switch (status) {
    case 'active':
      return {
        border: '#10b981',
        accent: '#10b981',
        opacity: 1,
        strokeWidth: 2,
      };
    case 'healthy':
      return {
        border: '#10b981',
        accent: '#10b981',
        opacity: 1,
        strokeWidth: 1.5,
      };
    case 'cached':
    case 'warning':
      return {
        border: '#f59e0b',
        accent: '#f59e0b',
        opacity: 1,
        strokeWidth: 2,
      };
    case 'error':
      return {
        border: '#f43f5e',
        accent: '#f43f5e',
        opacity: 1,
        strokeWidth: 2,
      };
    case 'dimmed':
      return {
        border: palette.cardBorder,
        accent: palette.textSecondary,
        opacity: 0.38,
        strokeWidth: 1.1,
      };
    case 'idle':
    default:
      return {
        border: palette.cardBorder,
        accent: '#64748b',
        opacity: 0.94,
        strokeWidth: 1.2,
      };
  }
}

function buildEdgePath(
  fromPos: { x: number; y: number },
  toPos: { x: number; y: number },
  curve = 0
): { d: string; dReverse: string; midX: number; midY: number } {
  const dx = toPos.x - fromPos.x;
  const dy = toPos.y - fromPos.y;
  const dist = Math.hypot(dx, dy) || 1;
  const trim = 38;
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
  const cardW = isReel ? 128 : 144;
  const cardH = isReel ? 66 : 72;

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
      // ignore in non-SMIL environments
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
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={palette.ringTrack}
          strokeWidth="3"
        />

        {[
          { deg: 0, text: '0°' },
          { deg: 90, text: '90°' },
          { deg: 180, text: '180°' },
          { deg: 270, text: '270°' },
        ].map((tick) => {
          const p = polarToCartesian(cx, cy, r - 22, tick.deg);
          return (
            <text
              key={tick.deg}
              x={p.x}
              y={p.y + 4}
              textAnchor="middle"
              fill={palette.textSecondary}
              fontSize="11"
              fontFamily="Geist Mono, ui-monospace, monospace"
              opacity="0.75"
            >
              {tick.text}
            </text>
          );
        })}

        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          fill={palette.textPrimary}
          fontSize="13"
          fontWeight="600"
          fontFamily="Geist Variable, Geist, system-ui, sans-serif"
        >
          HASH RING
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          fill={palette.textSecondary}
          fontSize="11"
          fontFamily="Geist Mono, ui-monospace, monospace"
        >
          CW ↻ 0 → 2³²-1
        </text>

        {ring.activeArcs?.map((arc, i) => {
          const tone = TONE_HEX[arc.tone];
          const midDeg =
            arc.fromDeg + ((((arc.toDeg - arc.fromDeg) % 360) + 360) % 360) / 2;
          const labelPt = polarToCartesian(cx, cy, r + 28, midDeg);
          return (
            <g key={`arc-${i}`}>
              <path
                d={describeClockwiseArc(cx, cy, r, arc.fromDeg, arc.toDeg)}
                fill="none"
                stroke={tone.stroke}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {arc.label && (
                <text
                  x={labelPt.x}
                  y={labelPt.y + 4}
                  textAnchor="middle"
                  fill={tone.stroke}
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="Geist Mono, ui-monospace, monospace"
                >
                  {arc.label}
                </text>
              )}
            </g>
          );
        })}

        {ring.items.map((item) => {
          const tone = TONE_HEX[item.tone];
          const pt = polarToCartesian(cx, cy, r, item.angleDeg);
          const labelPt = polarToCartesian(
            cx,
            cy,
            item.kind === 'key' ? r + 22 : r + (item.isVirtual ? 23 : 26),
            item.angleDeg
          );

          if (item.kind === 'key') {
            return (
              <g key={item.id}>
                <polygon
                  points={`${pt.x},${pt.y - 7} ${pt.x + 7},${pt.y} ${pt.x},${pt.y + 7} ${pt.x - 7},${pt.y}`}
                  fill={tone.fill}
                  stroke={palette.bg}
                  strokeWidth="2"
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y + 4}
                  textAnchor="middle"
                  fill={tone.stroke}
                  fontSize="11.5"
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
                fontSize={item.isVirtual ? '10.5' : '12'}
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
      style={{ background: palette.bg, borderRadius: '10px' }}
    >
      <title id={`${uid}-title`}>
        {`${lesson.diagram.ariaTitle} — ${step.title}`}
      </title>
      <desc id={`${uid}-desc`}>
        {`${lesson.diagram.ariaDescription}. ${step.explanation}`}
      </desc>

      <defs>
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

        {Array.from(edgeGeos.entries()).map(([edgeId, geo]) => (
          <g key={`mpaths-${edgeId}`}>
            <path id={`${uid}-path-${edgeId}-fwd`} d={geo.d} fill="none" />
            <path id={`${uid}-path-${edgeId}-rev`} d={geo.dReverse} fill="none" />
          </g>
        ))}
      </defs>

      {/* Clean Minimal Canvas Background */}
      <rect width={width} height={height} fill={palette.bg} />

      {/* Quiet Architectural Tier Zones */}
      {lesson.diagram.zones.map((zone) => {
        const box = isReel && zone.reel ? zone.reel : zone;
        return (
          <g key={zone.id}>
            <rect
              x={box.x}
              y={box.y}
              width={box.width}
              height={box.height}
              rx="12"
              fill={palette.zoneFill}
              stroke={palette.zoneBorder}
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x={box.x + 12}
              y={box.y + 19}
              fill={palette.zoneLabel}
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.06em"
              fontFamily="Geist Mono, ui-monospace, monospace"
            >
              {zone.label}
            </text>
          </g>
        );
      })}

      {/* Optional Ring Overlay */}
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
              strokeWidth={isActive ? 2.2 : 1.4}
              strokeDasharray={dashArray}
              opacity={isActive ? 0.95 : 0.45}
              markerEnd={`url(#${uid}-arrow-${edgeToneKey})`}
              markerStart={
                edge.bidirectional
                  ? `url(#${uid}-arrow-${edgeToneKey})`
                  : undefined
              }
            />
            {edge.label && (
              <g transform={`translate(${midX}, ${midY})`}>
                <rect
                  x={-(edge.label.length * 3.5 + 9)}
                  y="-10.5"
                  width={edge.label.length * 7 + 18}
                  height="21"
                  rx="6"
                  fill={palette.edgeLabelBg}
                  stroke={isActive ? strokeColor : palette.cardBorder}
                  strokeWidth="1"
                  opacity={isActive ? 0.98 : 0.78}
                />
                <text
                  x="0"
                  y="3.8"
                  textAnchor="middle"
                  fill={isActive ? palette.textPrimary : palette.edgeLabelText}
                  fontSize="10.5"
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
            {/* Clean Card Body */}
            <rect
              x={-cardW / 2}
              y={-cardH / 2}
              width={cardW}
              height={cardH}
              rx="10"
              fill={palette.cardBg}
              stroke={isSelected ? '#10b981' : style.border}
              strokeWidth={isSelected ? 2.4 : style.strokeWidth}
            />

            {/* Pictorial SVG Icon */}
            <NodeIconSvg
              type={node.icon}
              color={palette.textPrimary}
              accent={style.accent}
              x={-cardW / 2 + 23}
              y={0}
              size={isReel ? 23 : 26}
            />

            {/* Readable Component Label & Sublabel */}
            <text
              x={-cardW / 2 + 43}
              y={node.sublabel ? -4 : 4}
              fill={palette.textPrimary}
              fontSize={isReel ? '11.5' : '12.5'}
              fontWeight="600"
              fontFamily="Geist Variable, Geist, system-ui, sans-serif"
            >
              {node.label}
            </text>
            {node.sublabel && (
              <text
                x={-cardW / 2 + 43}
                y={13}
                fill={palette.textSecondary}
                fontSize={isReel ? '9.5' : '10.5'}
                fontFamily="Geist Mono, ui-monospace, monospace"
              >
                {node.sublabel}
              </text>
            )}

            {/* Floating Step Status Badge */}
            {badge && (
              <g transform={`translate(0, ${-cardH / 2 - 12})`}>
                <rect
                  x={-(badge.text.length * 3.6 + 11)}
                  y="-10"
                  width={badge.text.length * 7.2 + 22}
                  height="20"
                  rx="10"
                  fill={TONE_HEX[badge.tone].fill}
                />
                <text
                  x="0"
                  y="3.8"
                  textAnchor="middle"
                  fill={TONE_HEX[badge.tone].text}
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="0.02em"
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
        const pillW = pkt.label.length * 6.5 + 18;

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

              <circle
                cx="0"
                cy="0"
                r="5.5"
                fill={tone.fill}
                stroke={palette.bg}
                strokeWidth="2"
              />

              <g transform="translate(0, -18)">
                <rect
                  x={-pillW / 2}
                  y="-10"
                  width={pillW}
                  height="20"
                  rx="10"
                  fill={tone.fill}
                />
                <text
                  x="0"
                  y="3.6"
                  textAnchor="middle"
                  fill={tone.text}
                  fontSize="10"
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

export type HldModuleId =
  | 'fundamentals'
  | 'scaling'
  | 'storage'
  | 'reliability'
  | 'messaging'
  | 'case-studies';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type NodeIconType =
  | 'browser'
  | 'mobile'
  | 'dns'
  | 'cdn'
  | 'load-balancer'
  | 'api-gateway'
  | 'server'
  | 'microservice'
  | 'cache'
  | 'database'
  | 'replica'
  | 'queue'
  | 'worker'
  | 'rate-limiter'
  | 'storage'
  | 'firewall'
  | 'monitor'
  | 'token-bucket';

export type NodeStatus =
  | 'idle'
  | 'active'
  | 'healthy'
  | 'warning'
  | 'error'
  | 'cached'
  | 'dimmed';

export type MetricTrend = 'good' | 'warn' | 'bad' | 'neutral';

export type EdgeStyle = 'solid' | 'dashed' | 'dotted';

export type PacketTone = 'emerald' | 'blue' | 'amber' | 'rose' | 'zinc';

export interface Coordinates {
  /** Horizontal position in SVG units. Landscape canvas: 0–960, Reel canvas: 0–540 */
  x: number;
  /** Vertical position in SVG units. Landscape canvas: 0–500, Reel canvas: 0–620 */
  y: number;
}

export interface DiagramZone {
  id: string;
  label: string;
  /** Landscape bounding box (canvas 960x500) */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Optional vertical Reel bounding box (canvas 540x620) */
  reel?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  tone?: 'zinc' | 'emerald' | 'blue' | 'amber' | 'rose';
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  icon: NodeIconType;
  /** Center position on 960x500 landscape canvas */
  pos: Coordinates;
  /** Center position on 540x620 vertical reel canvas */
  reelPos: Coordinates;
  /** Detailed info shown when user clicks/inspects the node */
  inspector: {
    role: string;
    examples: string[];
    bottleneck: string;
    scalingTip: string;
  };
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  style?: EdgeStyle;
  bidirectional?: boolean;
  /** Optional curve offset in px (positive bends one way, negative the other) */
  curve?: number;
  reelCurve?: number;
}

export interface PacketAnimation {
  id: string;
  edgeId: string;
  /** Optional override to flow from edge.to -> edge.from */
  reverse?: boolean;
  label: string;
  tone: PacketTone;
  /** Animation duration in seconds (default 1.8) */
  durationSec?: number;
  /** Start delay in seconds (default 0) */
  delaySec?: number;
}

export interface RingNodeItem {
  id: string;
  label: string;
  /** Angle in degrees around the ring (0 = top 12 o'clock, clockwise) */
  angleDeg: number;
  tone: PacketTone;
  isVirtual?: boolean;
  isFailed?: boolean;
  /** Optional key pin placed on the ring */
  kind: 'server' | 'key';
}

export interface RingOverlay {
  centerX: number;
  centerY: number;
  radius: number;
  reelCenterX: number;
  reelCenterY: number;
  reelRadius: number;
  items: RingNodeItem[];
  /** Optional clockwise arc highlight from startDeg to endDeg */
  activeArcs?: {
    fromDeg: number;
    toDeg: number;
    tone: PacketTone;
    label?: string;
  }[];
}

export interface MetricSnapshot {
  label: string;
  value: string;
  delta?: string;
  trend: MetricTrend;
}

export interface DiagramStep {
  id: string;
  stepNumber: number;
  title: string;
  /** Short punchy subtitle for 9:16 Reels (max 14 words) */
  reelCaption: string;
  /** Suggested Reel auto-advance duration in seconds (3.5–7) */
  reelDurationSec: number;
  /** Detailed step explanation (45–90 words) shown beside diagram and in crawler-visible transcript */
  explanation: string;
  /** Technical takeaway callout for this step */
  takeaway: string;
  /** IDs of nodes visible in this step (omit or empty = all nodes visible) */
  visibleNodes?: string[];
  /** IDs of edges visible in this step */
  visibleEdges?: string[];
  /** Per-node visual status overrides for this step */
  nodeStates: Record<string, NodeStatus>;
  /** Optional badge text rendered directly on top of a node (e.g., "MISS", "429", "98% CPU") */
  nodeBadges?: Record<string, { text: string; tone: PacketTone }>;
  /** Active edges highlighted with animated stroke */
  activeEdges: string[];
  /** Moving data packets rendered in this step */
  packets: PacketAnimation[];
  /** Live changing telemetry metrics HUD for this step */
  metrics: MetricSnapshot[];
  /** Optional ring topology overlay for consistent hashing / partitioning lessons */
  ringOverlay?: RingOverlay;
}

export interface DeepDiveSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bulletPoints?: {
    title: string;
    detail: string;
  }[];
  codeSnippet?: {
    language: string;
    title: string;
    code: string;
  };
}

export interface ComparisonTable {
  heading: string;
  summary: string;
  columns: string[];
  rows: string[][];
}

export interface CapacityEstimate {
  heading: string;
  scenario: string;
  assumptions: string[];
  calculations: {
    label: string;
    formula: string;
    result: string;
  }[];
  conclusion: string;
}

export interface InterviewCheatSheet {
  whenToUse: string[];
  whenToAvoid: string[];
  keyNumbers: {
    label: string;
    value: string;
  }[];
  commonMistakes: string[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReelConfig {
  /** High-retention 3-second hook displayed at top of 9:16 Reel (5–9 words) */
  hook: string;
  /** Short badge tag above hook (e.g. "SYSTEM DESIGN IN 45 SEC") */
  tag: string;
  /** Closing call-to-action on final step */
  cta: string;
  /** Accent color theme for Reel progress bar and highlight pill */
  accent: 'emerald' | 'blue' | 'amber' | 'rose';
}

export interface LessonSeo {
  /** 50–62 characters, includes primary keyword */
  metaTitle: string;
  /** 140–160 characters, compelling click-worthy summary */
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
}

export interface InfographicAsset {
  /** Public path to WebP or PNG flow infographic (e.g. /assets/hld/<slug>-infographic.webp) */
  src: string;
  /** Descriptive SEO alt text naming key flow components (min 25 chars) */
  alt: string;
  /** Concise figure caption displayed beneath the infographic */
  caption: string;
  width: number;
  height: number;
}

export interface HldLesson {
  slug: string;
  lessonNumber: number;
  moduleId: HldModuleId;
  title: string;
  subtitle: string;
  difficulty: DifficultyLevel;
  summary: string;
  seo: LessonSeo;
  infographic: InfographicAsset;
  reel: ReelConfig;
  diagram: {
    ariaTitle: string;
    ariaDescription: string;
    zones: DiagramZone[];
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  steps: DiagramStep[];
  deepDive: DeepDiveSection[];
  capacityMath: CapacityEstimate;
  comparison: ComparisonTable;
  cheatSheet: InterviewCheatSheet;
  quiz: QuizQuestion[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export interface PlannedLessonStub {
  slug: string;
  lessonNumber: number;
  moduleId: HldModuleId;
  title: string;
  difficulty: DifficultyLevel;
  teaser: string;
}

export interface HldModule {
  id: HldModuleId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  accent: 'emerald' | 'blue' | 'amber' | 'rose' | 'cyan' | 'zinc';
}

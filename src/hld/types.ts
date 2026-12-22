export type HldModuleId =
  | 'fundamentals'
  | 'scaling'
  | 'storage'
  | 'reliability'
  | 'messaging'
  | 'case-studies';

export type HldTrack = 'concept-lesson' | 'system-design-workflow';

export type SystemDesignCategoryId =
  | 'read-heavy-systems'
  | 'event-driven-systems'
  | 'async-jobs-workers'
  | 'distributed-storage'
  | 'transactional-systems'
  | 'batch-data-pipelines'
  | 'realtime-collaborative'
  | 'media-streaming'
  | 'agentic-ai-systems';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type NodeIconType =
  | 'browser'
  | 'mobile'
  | 'users'
  | 'dns'
  | 'cdn'
  | 'load-balancer'
  | 'api-gateway'
  | 'server'
  | 'microservice'
  | 'cache'
  | 'database'
  | 'replica'
  | 'coordinator'
  | 'queue'
  | 'worker'
  | 'stream-processor'
  | 'analytics-db'
  | 'dashboard'
  | 'rate-limiter'
  | 'storage'
  | 'firewall'
  | 'monitor'
  | 'token-bucket'
  | 'llm'
  | 'search'
  // Original brand datastore & data-infrastructure icons
  | 'redis'
  | 'postgresql'
  | 'mysql'
  | 'cassandra'
  | 'kafka'
  | 'clickhouse'
  | 's3'
  | 'elasticsearch'
  | 'mongodb'
  | 'dynamodb'
  | 'etcd'
  | 'zookeeper'
  | 'flink'
  | 'spark'
  | 'prometheus'
  | 'grafana';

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
  /** Horizontal position in SVG units. Standard canvas: 0–960, Workflow canvas: 0–1120, Reel canvas: 0–540 */
  x: number;
  /** Vertical position in SVG units. Standard canvas: 0–500, Workflow canvas: 0–760, Reel canvas: 0–620 */
  y: number;
}

export interface DiagramZone {
  id: string;
  label: string;
  /** Landscape bounding box (standard: 960x500, workflow: 1120x760) */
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
  tone?: 'zinc' | 'emerald' | 'blue' | 'amber' | 'rose' | 'cyan';
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  icon: NodeIconType;
  /** Center position on landscape canvas (960x500 standard or 1120x760 workflow) */
  pos: Coordinates;
  /** Center position on 540x620 vertical reel canvas */
  reelPos: Coordinates;
  /** Optional inline architectural callout note (e.g., TTL, RF, consistency, lease size) */
  note?: string;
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
  /** Optional workflow flow group ID (e.g., 'write', 'read', 'analytics', 'expiry') */
  flowId?: string;
  /** Optional edge tone override when part of a multi-path workflow diagram */
  tone?: PacketTone;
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
  /** Optional workflow flow group ID highlighted in this step (e.g., 'write', 'read', 'analytics', 'expiry') */
  flowId?: string;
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

export interface WorkflowFlowStepItem {
  /** Short flow hop identifier matching diagram edges (e.g., 'W1', 'R1–R2', 'A1–A4', 'E1–E2') */
  code: string;
  /** Concise 1-line description of what happens at this hop */
  summary: string;
  /** 1-indexed DiagramStep number to jump to when clicked */
  stepNumber: number;
  /** Optional node IDs to spotlight when hovering or clicking this numbered step */
  highlightNodes?: string[];
  /** Optional edge IDs to spotlight when hovering or clicking this numbered step */
  highlightEdges?: string[];
}

export interface WorkflowFlowDefinition {
  id: string;
  label: string;
  shortLabel: string;
  tone: PacketTone;
  lineStyle: EdgeStyle;
  /** 1-indexed step numbers belonging to this flow */
  stepNumbers: number[];
  /** Numbered step breakdown (W1–W8, R1–R9, A1–A4, E1–E2) */
  items: WorkflowFlowStepItem[];
}

export interface FailureModeItem {
  component: string;
  mitigation: string;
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
  infographic?: InfographicAsset;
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
  /** Track grouping within /hld/ (defaults to 'concept-lesson') */
  track?: HldTrack;
  /** Required when track === 'system-design-workflow' */
  systemDesignCategory?: SystemDesignCategoryId;
  title: string;
  subtitle: string;
  difficulty: DifficultyLevel;
  summary: string;
  seo: LessonSeo;
  infographic: InfographicAsset;
  reel: ReelConfig;
  diagram: {
    /** 'standard' = 960x500 (5-8 nodes), 'workflow' = 1120x760 multi-tier architecture (8-22 nodes) */
    layout?: 'standard' | 'workflow';
    ariaTitle: string;
    ariaDescription: string;
    zones: DiagramZone[];
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  /** Color-coded interactive workflow paths (Write, Read, Analytics, Expiry) for system-design-workflow lessons */
  workflowFlows?: WorkflowFlowDefinition[];
  /** Optional scannable failure handling & resilience matrix */
  failureModes?: FailureModeItem[];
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

export interface PlannedWorkflowStub {
  slug: string;
  lessonNumber: number;
  categoryId: SystemDesignCategoryId;
  title: string;
  difficulty: DifficultyLevel;
  teaser: string;
  /** If an existing concept/case-study lesson covers this topic, record its slug so we upgrade in-place instead of duplicating */
  replacesExistingSlug?: string;
}

export interface HldModule {
  id: HldModuleId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  accent: 'emerald' | 'blue' | 'amber' | 'rose' | 'cyan' | 'zinc';
}

export interface SystemDesignCategory {
  id: SystemDesignCategoryId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  accent: 'emerald' | 'blue' | 'amber' | 'rose' | 'cyan' | 'zinc';
}

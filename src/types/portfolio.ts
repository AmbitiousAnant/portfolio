export type NavItemId =
  | 'home'
  | 'about'
  | 'projects'
  | 'kaggle'
  | 'experience'
  | 'skills'
  | 'achievements'
  | 'contact';

export interface NavItem {
  id: NavItemId;
  label: string;
  code: string;
  href: string;
}

export interface CapabilityPanel {
  code: string;
  title: string;
  summary: string;
  modules: string[];
}

export type ProjectVisualType =
  | 'sentinel'
  | 'print-studio'
  | 'trinetra'
  | 'research';

export interface ArchitectureNode {
  step: string;
  label: string;
  detail: string;
}

export interface TechGroup {
  group: string;
  items: string[];
}

export interface EvaluationMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProjectDetail {
  overview: string;
  problemAndMotivation: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  technologyStack: TechGroup[];
  implementationAndContribution: {
    isCollaborative?: boolean;
    attributionNote?: string;
    implemented: string[];
    underDevelopment?: string[];
  };
  resultsAndEvaluation: {
    headline: string;
    disclaimer?: string;
    metrics: EvaluationMetric[];
  };
}

export interface ProjectVisualAsset {
  src: string;
  alt: string;
  caption: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  status: string;
  statusTone: 'research' | 'live' | 'award' | 'paper';
  shortDescription: string;
  cardTech: string[];
  visualType: ProjectVisualType;
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  verifiedAsset?: ProjectVisualAsset;
  detail: ProjectDetail;
}

export interface ExperienceItem {
  id: string;
  number: string;
  role: string;
  organization: string;
  period: string;
  track: string;
  kind: 'technical' | 'leadership';
  summary: string;
  highlights: string[];
}

export interface SkillNode {
  name: string;
  connectsTo: string[];
  usedIn: string[];
  detail?: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'ice' | 'violet';
  skills: SkillNode[];
}

export type AchievementKind = 'award' | 'ranking' | 'participation';

export interface AchievementItem {
  id: string;
  kind: AchievementKind;
  title: string;
  category: string;
  metric: string;
  detail: string;
  sourceNote?: string;
}

export type CredentialCategory =
  | 'Professional Certifications'
  | 'Technical Courses'
  | 'Workshops & Seminars';

export interface CertificationItem {
  id: string;
  category: CredentialCategory;
  issuer: string;
  title: string;
  credentialDetail: string;
  sourceLabel: string;
  credentialUrl?: string;
}

export type KaggleCategory =
  | 'Time-Series / Biosignals'
  | 'Tabular'
  | 'Computer Vision'
  | 'NLP';

export interface KaggleBadge {
  label: string;
  value: string;
  sublabel: string;
  tone: 'cyan' | 'ice' | 'violet';
}

export interface KagglePillar {
  step: string;
  title: string;
  summary: string;
  highlightMetric: string;
}

export interface KaggleMilestone {
  version: string;
  label: string;
  pipeline: string;
  cvScore?: string;
  publicLb: string;
  privateLb?: string;
  highlight?: boolean;
  note?: string;
}

export interface KaggleFilterBenchmark {
  mode: string;
  advAuc: string;
  muscleBandShift: string;
  mainsWall: string;
  isWinner?: boolean;
}

export interface KaggleForensicRejection {
  featureOrMethod: string;
  verdict: 'REJECTED';
  localGain: string;
  shiftEvidence: string;
  whyItFailed: string;
}

export interface KaggleModelFamily {
  family: string;
  models: {
    name: string;
    code: string;
    detail: string;
    score?: string;
  }[];
}

export interface KaggleOfficialResult {
  rankDisplay: string;
  rankConflictNote: string;
  publicLb: string;
  privateLb: string;
  submissionsCount: string;
}

export interface KagglePostDeadlineResearch {
  experimentLabel: string;
  privateScore: string;
  nestedCv: string;
  improvementSummary: string;
}

export interface KaggleCaseStudy {
  domain: string;
  recruiterOverview: string;
  executiveSummary: string;
  officialResult: KaggleOfficialResult;
  postDeadlineResearch: KagglePostDeadlineResearch;
  pillars: KagglePillar[];
  progression: KaggleMilestone[];
  filterEquation?: string;
  filterComparison?: KaggleFilterBenchmark[];
  rejectedTraps?: KaggleForensicRejection[];
  modelStack?: KaggleModelFamily[];
  postProcessing?: string;
  takeaways?: string[];
}

export interface KaggleCompetition {
  id: string;
  featured: boolean;
  title: string;
  year: string;
  category: KaggleCategory;
  rank: string;
  publicScore: string;
  privateScore: string;
  cvScore?: string;
  submissionsCount?: string;
  keyTechnique: string;
  summary: string;
  stack: string[];
  githubUrl: string;
  kaggleUrl: string;
  caseStudy?: KaggleCaseStudy;
}

export interface KaggleProfileMeta {
  handle: string;
  profileUrl: string;
  bestPublicLb: string;
  officialPrivateLb: string;
  postDeadlineNote: string;
  specialties: string[];
}

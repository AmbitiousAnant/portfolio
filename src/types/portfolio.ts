export type NavItemId =
  | 'home'
  | 'about'
  | 'projects'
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
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'ice' | 'violet';
  skills: SkillNode[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  metric: string;
  detail: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  credentialDetail: string;
}

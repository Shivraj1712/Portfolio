export type ProjectStatus = 'Live' | 'V1 Live · V2 Upgrade in Progress' | 'Completed';

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'live' | 'source' | 'docs' | 'api' | 'collaborator';
}

export interface ArchitectureLayerItem {
  layer: string;
  component: string;
  detail: string;
}

export interface EngineeringDecision {
  title: string;
  challenge: string;
  decision: string;
  outcome: string;
}

export interface StackGroup {
  category: string;
  items: string[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: 'spendgrid' | 'lattice' | 'noteitdown';
  index: string;
  name: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  purpose: string;
  engineeringProblem: string;
  collaboration?: {
    text: string;
    collaboratorName: string;
    collaboratorUrl: string;
  };
  architectureSummary: string;
  requestFlow: ArchitectureLayerItem[];
  decisions: EngineeringDecision[];
  stackGroups: StackGroup[];
  highlights: string[];
  links: ProjectLink[];
  v2Evolution?: {
    completedInV1: string[];
    inProgressOrPlannedV2: string[];
    note: string;
  };
}

export interface MentalModelLayer {
  id: string;
  index: string;
  name: string;
  role: string;
  description: string;
  responsibilities: string[];
  concreteExamples: {
    project: string;
    implementation: string;
  }[];
}

export interface CapabilityGroup {
  index: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface JourneyMilestone {
  index: string;
  phase: string;
  title: string;
  focus: string;
  summary: string;
  artifacts: string[];
}

export interface ContributionDay {
  date: string;
  level: number;
}

export interface GithubRepoSummary {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  pushedAt: string;
  stars: number;
}

export interface GithubTelemetryResponse {
  available: boolean;
  username: string;
  profileUrl: string;
  publicRepos?: number;
  followers?: number;
  following?: number;
  contributions: ContributionDay[];
  activeDaysCount?: number;
  recentRepos: GithubRepoSummary[];
  fetchedAt: string;
}


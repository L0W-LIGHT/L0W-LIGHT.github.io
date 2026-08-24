export interface ArchitectureStep {
  label: string;
  detail?: string;
}

export interface ArchitectureBranch {
  label: string;
  steps: string[];
  note?: string;
}

export interface ArchitectureFlow {
  label: string;
  steps: ArchitectureStep[];
  branches?: ArchitectureBranch[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status?: string;
  /** 1 = featured, 2 = highlighted other, 3 = standard other */
  priority: number;
  technologies: string[];
  shortDescription: string;
  description: string[];
  whyIBuiltIt: string;
  howItWorks?: string[];
  highlights: string[];
  architecture?: ArchitectureFlow;
  benchmark?: string[];
  githubUrl?: string;
  sourceNote?: string;
  achievement?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  points: string[];
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface HackathonItem {
  name: string;
  placement: string;
  org: string;
  year: string;
  project: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  cgpa: string;
}

export interface Certification {
  name: string;
}
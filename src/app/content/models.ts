export type IconName =
  | 'play' | 'plus' | 'check' | 'chevron-down' | 'arrow-right' | 'arrow-left'
  | 'arrow-up-right' | 'bell' | 'search' | 'volume-off' | 'volume-on' | 'info'
  | 'download' | 'code' | 'briefcase' | 'users';

export type Gradient = [from: string, to: string];

export type ProjectKind = 'Backend' | 'Full stack' | 'AI / ML' | 'Mobile' | 'Learning';

export interface BuildStep {
  title: string;
  tag: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  kind: ProjectKind;
  status: string;
  tagline: string;
  summary: string;
  tech: string[];
  gradient: Gradient;
  featured?: boolean;
  role: string;
  links: { demo?: string; source?: string };
  buildLog: BuildStep[];
  next?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface StackTile {
  name: string;
  gradient: Gradient;
}

export interface Chapter {
  label: string;
  title: string;
  body: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export type RoadmapColumn = 'Building now' | 'Up next' | 'Exploring';

export interface RoadmapItem {
  column: RoadmapColumn;
  kind: ProjectKind;
  title: string;
  body: string;
  tech: string;
  gradient: Gradient;
  slug?: string;
}

export interface Profile {
  id: string;
  label: string;
  hint: string;
  path: string;
  gradient: Gradient;
  icon: IconName;
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  summary: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  year: string;
}

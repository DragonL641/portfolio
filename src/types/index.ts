export interface NavItem {
  label: string;
  href: string;
}

export interface EducationEntry {
  period: string;
  university: string;
  major: string;
  courses: string;
  honor: string;
}

export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface LanguageProficiency {
  name: string;
  level: string;
}

export interface Certification {
  name: string;
  org: string;
  year: string;
}

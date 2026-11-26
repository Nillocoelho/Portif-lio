export type TechnologyCategory = {
  title: string;
  items: string[];
};

export type ProjectCategory = "Site" | "Aplicação web" | "Backend e API" | "Mobile";

export type ProjectItem = {
  title: string;
  category: ProjectCategory;
  status?: string;
  description: string;
  highlights: string[];
  techs: string[];
  image: { src: string; alt: string; caption: string };
  nextSteps?: string[];
  plannedTechs?: string[];
  github?: string;
  readme?: string;
  apiDocs?: string;
  demo?: string;
  demoLabel?: string;
};

export type ServiceItem = {
  id: "institutional" | "landing" | "system" | "integration";
  title: string;
  description: string;
  features: string[];
  message: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
};

export type WorkflowItem = {
  title: string;
  description: string;
};

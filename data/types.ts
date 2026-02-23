export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  details: string[];
  process: string;
  safety: string;
  icon: string;
  heroPlaceholder: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  placeholder: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  placeholder: string;
}

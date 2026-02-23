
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

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface LeadData {
  name: string;
  email: string;
  message: string;
}

export interface TayResponse {
  message: string;
  showLeadForm: boolean;
  error?: string;
}

export interface ApiResponse {
  success: boolean;
  data?: TayResponse;
  error?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  metricsHighlight: string;
  iconName: string;
}

export interface ClientCollaboration {
  name: string;
  category: string;
  description: string;
  outcome: string;
  deliverables: string[];
  imageSrc?: string;
  featured?: boolean;
}

export interface ContactFormData {
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

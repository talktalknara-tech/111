export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  category: 'blockage' | 'replacement' | 'facility' | 'leak';
  imageSrc: string;
  features: string[];
  estimatedPrice: string;
}

export interface Inquiry {
  id: string;
  customerName: string;
  phoneNumber: string;
  address: string;
  selectedService: string;
  detailText: string;
  status: 'pending' | 'completed' | 'canceled';
  createdAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CaseStep {
  step: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  tags: string[];
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  details: { label: string; value: string }[];
  steps: CaseStep[];
}

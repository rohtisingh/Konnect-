// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: string;
  features: string[];
}

// Partner Types
export interface Partner {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  price: number;
  estimatedCost: string;
  features: string[];
  image?: string;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  service?: string;
}

// City Types
export interface City {
  id: string;
  name: string;
  partners: number;
  startingPrice: string;
  image?: string;
}

// FAQ Types
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// Timeline Task Types
export interface TimelineTask {
  id: string;
  title: string;
  weeksBefore: number;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  description?: string;
}

// Cost Calculator Types
export interface CostCalculation {
  distance: number;
  propertySize: '1bhk' | '2bhk' | '3bhk' | '4bhk';
  packingService: boolean;
  insurance: boolean;
  storage: boolean;
  diyCost: number;
  professionalCost: number;
  savings: number;
}

// Form Types
export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}
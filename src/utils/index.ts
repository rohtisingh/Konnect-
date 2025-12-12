// Utility functions for the application

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

export const formatRating = (rating: number): string => {
  return rating.toFixed(1);
};

export const generateStars = (rating: number): string[] => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - Math.ceil(rating);
  
  const stars = [];
  
  // Full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push('★');
  }
  
  // Half star
  if (hasHalfStar) {
    stars.push('☆');
  }
  
  // Empty stars
  for (let i = 0; i < emptyStars; i++) {
    stars.push('☆');
  }
  
  return stars;
};

export const scrollToSection = (sectionId: string): void => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\s+/g, ''));
};

export const calculateMovingCost = (params: {
  distance: number;
  propertySize: string;
  packingService: boolean;
  insurance: boolean;
  storage: boolean;
}): { diyCost: number; professionalCost: number; savings: number } => {
  const { distance, propertySize, packingService, insurance, storage } = params;
  
  // Base costs per property size
  const baseCosts: Record<string, number> = {
    '1bhk': 3000,
    '2bhk': 5000,
    '3bhk': 8000,
    '4bhk': 12000
  };
  
  const baseCost = baseCosts[propertySize] || 5000;
  
  // Distance multiplier
  const distanceMultiplier = distance > 500 ? 1.5 : distance > 100 ? 1.2 : 1;
  
  // DIY cost calculation
  let diyCost = baseCost * distanceMultiplier;
  diyCost += packingService ? baseCost * 0.3 : 0;
  diyCost += insurance ? baseCost * 0.1 : 0;
  diyCost += storage ? baseCost * 0.2 : 0;
  diyCost += distance * 2; // Fuel and tolls
  
  // Professional cost calculation (usually 20-30% less due to efficiency)
  let professionalCost = diyCost * 0.75;
  
  // Add service charges
  professionalCost += 500; // Service fee
  
  const savings = Math.max(0, diyCost - professionalCost);
  
  return {
    diyCost: Math.round(diyCost),
    professionalCost: Math.round(professionalCost),
    savings: Math.round(savings)
  };
};

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

export const isClient = typeof window !== 'undefined';

export const getCurrentYear = (): number => {
  return new Date().getFullYear();
};
import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'home-office',
    title: 'Home & Office Shifting',
    description: 'Complete household and office relocation with professional packing and unpacking services.',
    price: 'From ₹3,999',
    icon: '🏠',
    features: ['Professional packing', 'Safe transportation', 'Unpacking service', 'Insurance coverage']
  },
  {
    id: 'car-transport',
    title: 'Car Transportation',
    description: 'Safe and secure car transport across India with insurance coverage and tracking.',
    price: 'From ₹5,999',
    icon: '🚗',
    features: ['Door-to-door service', 'Insurance coverage', 'Real-time tracking', 'Expert handling']
  },
  {
    id: 'bike-transport',
    title: 'Bike Transportation',
    description: 'Expert bike transport with specialized carriers and door-to-door delivery service.',
    price: 'From ₹1,999',
    icon: '🏍️',
    features: ['Specialized carriers', 'Door-to-door delivery', 'Secure packaging', 'Quick delivery']
  },
  {
    id: 'packing-storage',
    title: 'Packing & Storage',
    description: 'Professional packing services and secure storage solutions for short and long term.',
    price: 'From ₹999',
    icon: '📦',
    features: ['Quality materials', 'Secure storage', 'Flexible duration', 'Climate control']
  }
];
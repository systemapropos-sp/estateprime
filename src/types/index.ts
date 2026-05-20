export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: 'sale' | 'rent';
  category: 'house' | 'penthouse' | 'villa' | 'estate' | 'townhouse';
  image: string;
  images: string[];
  description: string;
  features: string[];
  agent: string;
  agentImage: string;
  agentPhone: string;
  yearBuilt: number;
  lotSize?: string;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  image: string;
  phone: string;
  email: string;
  sales: number;
  experience: number;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  property: string;
  rating: number;
}

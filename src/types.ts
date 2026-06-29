export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  featured: boolean;
  type: 'Villa' | 'Penthouse' | 'Estate' | 'Mansion';
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  imageUrl: string;
  phone: string;
  email: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  content: string;
  role: string;
}

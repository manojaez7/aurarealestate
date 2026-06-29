import { Property, Agent, Testimonial } from './types';

export const properties: Property[] = [
  {
    id: '1',
    title: 'The Summit Estate',
    price: 12500000,
    location: 'Beverly Hills, CA',
    beds: 6,
    baths: 8,
    sqft: 12500,
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000',
    featured: true,
    type: 'Estate',
  },
  {
    id: '2',
    title: 'Azure Penthouse',
    price: 8900000,
    location: 'Miami Beach, FL',
    beds: 4,
    baths: 4.5,
    sqft: 5200,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000',
    featured: true,
    type: 'Penthouse',
  },
  {
    id: '3',
    title: "Villa d'Or",
    price: 18750000,
    location: 'Lake Como, Italy',
    beds: 8,
    baths: 10,
    sqft: 15000,
    imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000',
    featured: true,
    type: 'Villa',
  },
  {
    id: '4',
    title: 'Modernist Mansion',
    price: 14200000,
    location: 'Aspen, CO',
    beds: 5,
    baths: 6,
    sqft: 8900,
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000',
    featured: false,
    type: 'Mansion',
  },
  {
    id: '5',
    title: 'Coastal Retreat',
    price: 6500000,
    location: 'Malibu, CA',
    beds: 4,
    baths: 3,
    sqft: 4200,
    imageUrl: 'https://images.unsplash.com/photo-1600607687644-aac4c15a5f65?auto=format&fit=crop&q=80&w=2000',
    featured: false,
    type: 'Villa',
  },
  {
    id: '6',
    title: 'Skyline Residence',
    price: 9400000,
    location: 'Manhattan, NY',
    beds: 3,
    baths: 3.5,
    sqft: 3800,
    imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2000',
    featured: false,
    type: 'Penthouse',
  }
];

export const agents: Agent[] = [
  {
    id: '1',
    name: 'Eleanor Vance',
    title: 'Principal Broker',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
    phone: '+1 (310) 555-0198',
    email: 'eleanor@aura.com',
  },
  {
    id: '2',
    name: 'Marcus Sterling',
    title: 'Luxury Estate Specialist',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
    phone: '+1 (310) 555-0245',
    email: 'marcus@aura.com',
  },
  {
    id: '3',
    name: 'Sophia Chen',
    title: 'International Director',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800',
    phone: '+1 (310) 555-0321',
    email: 'sophia@aura.com',
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    clientName: 'Alexander Rothschild',
    role: 'Private Investor',
    content: 'AURA provided an unparalleled level of discretion and expertise. They found the perfect off-market estate for our family. Truly the gold standard in luxury real estate.',
  },
  {
    id: '2',
    clientName: 'Isabella Laurent',
    role: 'Tech Executive',
    content: 'The attention to detail and curated selection of properties exceeded my expectations. Eleanor made the acquisition of my penthouse seamless and elegant.',
  }
];

import { properties } from '../data';
import { PropertyCard } from './PropertyCard';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function FeaturedProperties() {
  const featured = properties.filter(p => p.featured);

  return (
    <section id="properties" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
      >
        <div className="max-w-2xl">
          <span className="text-gold-500 text-xs tracking-[0.2em] uppercase font-semibold mb-4 block">
            Curated Selection
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white">
            Featured <span className="italic text-gray-400">Residences</span>
          </h2>
        </div>
        <a href="#all-properties" className="flex items-center gap-2 text-gold-500 hover:text-gold-400 transition-colors uppercase tracking-widest text-sm font-medium">
          View All Listings <ArrowRight className="w-4 h-4" />
        </a>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}

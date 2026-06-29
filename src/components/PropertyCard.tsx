import React from 'react';
import { motion } from 'motion/react';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { Property } from '../types';

export const PropertyCard: React.FC<{ property: Property }> = ({ property }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -10 }}
      className="group bg-charcoal-800 border border-white/5 overflow-hidden transition-all hover:border-gold-500/30"
    >
      <div className="relative h-[300px] overflow-hidden">
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          {property.featured && (
            <span className="bg-gold-500 text-charcoal-900 text-xs font-bold tracking-widest uppercase px-3 py-1">
              Featured
            </span>
          )}
          <span className="bg-black/60 backdrop-blur-sm text-white text-xs font-medium tracking-widest uppercase px-3 py-1">
            {property.type}
          </span>
        </div>
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 to-transparent opacity-80" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-gold-400 text-xl font-serif mb-1">{formatPrice(property.price)}</p>
          <h3 className="text-white text-2xl font-serif">{property.title}</h3>
        </div>
      </div>

      <div className="p-6">
        <p className="flex items-center gap-2 text-gray-400 text-sm mb-6">
          <MapPin className="w-4 h-4 text-gold-500" />
          {property.location}
        </p>
        
        <div className="flex items-center justify-between border-t border-white/10 pt-4 text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <Bed className="w-4 h-4 text-gold-500" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="w-4 h-4 text-gold-500" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2">
            <Square className="w-4 h-4 text-gold-500" />
            <span>{property.sqft.toLocaleString()} Sq Ft</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

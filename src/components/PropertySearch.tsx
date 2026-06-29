import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { motion } from 'motion/react';

export default function PropertySearch() {
  return (
    <section className="relative z-20 -mt-16 max-w-5xl mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="bg-charcoal-800 border border-white/10 p-6 md:p-8 shadow-2xl flex flex-col md:flex-row gap-6"
      >
        
        <div className="flex-1 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-6">
          <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold-500 mb-2">
            <MapPin className="w-3 h-3" /> Location
          </label>
          <select className="w-full bg-transparent text-white font-serif text-lg focus:outline-none appearance-none cursor-pointer">
            <option className="bg-charcoal-900">All Locations</option>
            <option className="bg-charcoal-900">Beverly Hills, CA</option>
            <option className="bg-charcoal-900">Miami Beach, FL</option>
            <option className="bg-charcoal-900">Manhattan, NY</option>
            <option className="bg-charcoal-900">Lake Como, Italy</option>
          </select>
        </div>

        <div className="flex-1 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-6 md:pl-6">
          <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold-500 mb-2">
            <Home className="w-3 h-3" /> Property Type
          </label>
          <select className="w-full bg-transparent text-white font-serif text-lg focus:outline-none appearance-none cursor-pointer">
            <option className="bg-charcoal-900">Any Type</option>
            <option className="bg-charcoal-900">Villa</option>
            <option className="bg-charcoal-900">Penthouse</option>
            <option className="bg-charcoal-900">Estate</option>
            <option className="bg-charcoal-900">Mansion</option>
          </select>
        </div>

        <div className="flex-1 pb-4 md:pb-0 md:pl-6">
          <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold-500 mb-2">
            <DollarSign className="w-3 h-3" /> Price Range
          </label>
          <select className="w-full bg-transparent text-white font-serif text-lg focus:outline-none appearance-none cursor-pointer">
            <option className="bg-charcoal-900">Any Price</option>
            <option className="bg-charcoal-900">$5M - $10M</option>
            <option className="bg-charcoal-900">$10M - $20M</option>
            <option className="bg-charcoal-900">$20M+</option>
          </select>
        </div>

        <div className="flex items-end">
          <button className="w-full md:w-auto bg-gold-500 hover:bg-gold-400 text-charcoal-900 p-4 transition-colors flex justify-center items-center">
            <Search className="w-6 h-6" />
          </button>
        </div>

      </motion.div>
    </section>
  );
}

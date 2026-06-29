import { motion } from 'motion/react';

export default function Statistics() {
  const stats = [
    { label: 'Properties Sold', value: '$2B+' },
    { label: 'Global Reach', value: '45' },
    { label: 'Years Experience', value: '25+' },
    { label: 'Exclusive Listings', value: '150+' },
  ];

  return (
    <section className="relative py-32 overflow-hidden border-y border-white/10">
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000"
          alt="Texture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal-900 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="text-5xl md:text-6xl font-serif text-gold-500 mb-4">{stat.value}</div>
              <div className="text-sm tracking-widest uppercase text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

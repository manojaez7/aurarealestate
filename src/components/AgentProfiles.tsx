import { agents } from '../data';
import { Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function AgentProfiles() {
  return (
    <section id="agents" className="py-32 px-6 md:px-12 bg-charcoal-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-gold-500 text-xs tracking-[0.2em] uppercase font-semibold mb-4 block">
            Our Experts
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white">
            Meet the <span className="italic text-gray-400">Advisors</span>
          </h2>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto font-light text-lg">
            A discreet and highly experienced team dedicated to connecting you with the world's most extraordinary properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group text-center"
            >
              <div className="relative mb-6 overflow-hidden mx-auto aspect-[3/4] w-full max-w-sm">
                <img
                  src={agent.imageUrl}
                  alt={agent.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex justify-center gap-4 bg-charcoal-900/90 backdrop-blur-md border-t border-white/10">
                  <a href={`tel:${agent.phone}`} className="w-10 h-10 rounded-full border border-gold-500 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-charcoal-900 transition-colors">
                    <Phone className="w-4 h-4" />
                  </a>
                  <a href={`mailto:${agent.email}`} className="w-10 h-10 rounded-full border border-gold-500 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-charcoal-900 transition-colors">
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <h3 className="text-2xl font-serif text-white mb-1">{agent.name}</h3>
              <p className="text-gold-500 text-sm tracking-widest uppercase">{agent.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

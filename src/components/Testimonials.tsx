import { testimonials } from '../data';
import { Quote } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section id="journal" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <span className="text-gold-500 text-xs tracking-[0.2em] uppercase font-semibold mb-4 block">
          Client Voices
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-white">
          A Legacy of <span className="italic text-gray-400">Trust</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {testimonials.map((testimonial, i) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="bg-charcoal-800/50 p-10 md:p-14 border border-white/5 relative"
          >
            <Quote className="absolute top-10 left-10 w-12 h-12 text-gold-500/20" />
            <p className="text-xl md:text-2xl font-serif text-gray-300 leading-relaxed mb-8 relative z-10">
              "{testimonial.content}"
            </p>
            <div className="border-t border-white/10 pt-6">
              <h4 className="text-white font-medium text-lg">{testimonial.clientName}</h4>
              <p className="text-gold-500 text-sm tracking-widest uppercase mt-1">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-charcoal-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold-500 text-xs tracking-[0.2em] uppercase font-semibold mb-4 block">
            Private Consultation
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">
            Elevate Your <br />
            <span className="italic text-gray-400">Expectations.</span>
          </h2>
          <p className="text-gray-400 font-light text-lg mb-12 max-w-md">
            Connect with our advisory team to discuss your real estate portfolio, request a private viewing, or inquire about off-market listings.
          </p>
          
          <div className="space-y-6 text-gray-300">
            <div>
              <p className="text-xs text-gold-500 tracking-widest uppercase mb-1">Global Headquarters</p>
              <p className="font-serif text-xl">450 North Roxbury Drive<br/>Beverly Hills, CA 90210</p>
            </div>
            <div>
              <p className="text-xs text-gold-500 tracking-widest uppercase mb-1">Direct Line</p>
              <p className="font-serif text-xl">+1 (310) 555-AURA</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-charcoal-900 p-8 md:p-12 border border-white/5"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">First Name</label>
                <input type="text" className="w-full bg-charcoal-800 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Last Name</label>
                <input type="text" className="w-full bg-charcoal-800 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" />
              </div>
            </div>
            
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
              <input type="email" className="w-full bg-charcoal-800 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Inquiry Type</label>
              <select className="w-full bg-charcoal-800 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors appearance-none">
                <option>Purchasing Property</option>
                <option>Selling Property</option>
                <option>Private Consultation</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Message</label>
              <textarea rows={4} className="w-full bg-charcoal-800 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors resize-none"></textarea>
            </div>

            <button className="w-full bg-gold-500 hover:bg-gold-400 text-charcoal-900 py-4 text-sm tracking-widest uppercase font-semibold transition-colors">
              Submit Inquiry
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

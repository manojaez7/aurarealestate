import { Diamond } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 border-t border-white/10 pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Diamond className="w-6 h-6 text-gold-500" />
            <span className="font-serif text-2xl tracking-widest text-white">AURA</span>
          </div>
          <p className="text-gray-400 font-light max-w-md">
            The pinnacle of luxury real estate representation. We serve ultra-high-net-worth individuals with unmatched discretion, access, and expertise.
          </p>
        </div>

        <div>
          <h4 className="text-white font-medium tracking-widest uppercase text-sm mb-6">Explore</h4>
          <ul className="space-y-4">
            {['Properties', 'Our Agents', 'Global Network', 'Journal'].map(item => (
              <li key={item}>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium tracking-widest uppercase text-sm mb-6">Legal</h4>
          <ul className="space-y-4">
            {['Privacy Policy', 'Terms of Service', 'Fair Housing', 'Disclosures'].map(item => (
              <li key={item}>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} AURA Luxury Real Estate. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold-500 transition-colors">Instagram</a>
          <a href="#" className="hover:text-gold-500 transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-gold-500 transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
}

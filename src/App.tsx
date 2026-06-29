/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertySearch from './components/PropertySearch';
import FeaturedProperties from './components/FeaturedProperties';
import Statistics from './components/Statistics';
import AgentProfiles from './components/AgentProfiles';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal-900 text-white font-sans selection:bg-gold-500 selection:text-charcoal-900">
      <Navbar />
      <Hero />
      <PropertySearch />
      <FeaturedProperties />
      <Statistics />
      <AgentProfiles />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

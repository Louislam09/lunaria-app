'use client';

import Hero from './components/Hero';
import Features from './components/Features';
import Privacy from './components/Privacy';
import Screenshots from './components/Screenshots';
import CTA from './components/CTA';
import Footer from './components/Footer';
import LanguageToggle from './components/LanguageToggle';

export default function Home() {
  return (
    <main className="min-h-screen">
      <LanguageToggle />
      <Hero />
      <Features />
      <Privacy />
      <Screenshots />
      <CTA />
      <Footer />
    </main>
  );
}

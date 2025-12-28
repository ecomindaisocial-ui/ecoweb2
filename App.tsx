
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Donation from './components/Donation';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import { Language, translations } from './translations';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [lang, setLang] = useState<Language>('en');

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'history', 'how-it-works', 'features', 'donation', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative selection:bg-brand-light/30 selection:text-brand-dark">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-light/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-100/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-lime-100/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <Navbar activeSection={activeSection} lang={lang} setLang={setLang} t={t.nav} />
      
      <main>
        <section id="home" className="scroll-mt-24">
          <Hero t={t.hero} />
        </section>

        <section id="history" className="py-24 bg-white/40 backdrop-blur-sm scroll-mt-24">
          <History t={t.history} />
        </section>

        <section id="how-it-works" className="py-24 bg-brand/5 scroll-mt-24">
          <HowItWorks t={t.howItWorks} />
        </section>

        <section id="features" className="py-24 scroll-mt-24">
          <Features t={t.features} />
        </section>

        <section id="donation" className="py-24 bg-gradient-to-b from-slate-900 to-brand-dark text-white scroll-mt-24">
          <Donation t={t.donation} />
        </section>

        <section id="contact" className="py-24 bg-white/60 scroll-mt-24">
          <Contact t={t.contact} />
        </section>
      </main>

      <Footer />
      <AIChat lang={lang} />
    </div>
  );
};

export default App;

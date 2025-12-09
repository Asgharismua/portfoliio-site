import React, { useEffect } from 'react';
import Hero from './Hero';
import Projects from './Projects';
import About from './About';
import Contact from './Contact';

const Home: React.FC = () => {
  useEffect(() => {
    // Check hash for scrollTo parameter
    const hash = window.location.hash;
    const qs = hash.split('?')[1];
    if (qs) {
      const params = new URLSearchParams(qs);
      const targetId = params.get('scrollTo');
      
      if (targetId) {
        // Small delay to ensure rendering
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) {
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;
            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth"
            });
            // Clean up the URL slightly without reloading, if supported
            if (window.history.replaceState) {
               // keep the hash as just / or /#targetId? 
               // For now just leave it or reset to /
               // window.history.replaceState(null, '', '#/'); 
            }
          }
        }, 100);
      }
    }
  }, []); // Run on mount

  return (
    <main>
      <Hero />
      <Projects />
      <About />
      <Contact />
    </main>
  );
};

export default Home;
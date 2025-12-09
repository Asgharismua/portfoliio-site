import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Privacy from './components/Privacy';
import Terms from './components/Terms';
import ContactPage from './components/ContactPage';
import AIChat from './components/AIChat';
import BackgroundAnimations from './components/BackgroundAnimations';
import CookieConsent from './components/CookieConsent';

// Simple custom hook for route
const useRoute = () => {
  const [route, setRoute] = useState(window.location.hash.replace(/^#/, '') || '/');
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash.replace(/^#/, '') || '/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  return route;
};

const ScrollToTop = () => {
  const route = useRoute();
  
  useEffect(() => {
    // Only scroll to top if we are not passing a scrollTo param (which is handled by Home)
    const hasScrollTo = route.includes('scrollTo=');
    if (!hasScrollTo) {
       window.scrollTo(0, 0);
    }
  }, [route]);
  
  return null;
}

const AppContent: React.FC = () => {
  const route = useRoute();
  const path = route.split('?')[0];

  let Component = Home;
  if (path === '/privacy') Component = Privacy;
  if (path === '/terms') Component = Terms;
  if (path === '/contact') Component = ContactPage;

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 font-sans selection:bg-indigo-500 selection:text-white relative">
      <ScrollToTop />
      <BackgroundAnimations />
      <div className="relative z-10">
        <Navbar />
        <Component />
        <AIChat />
        <CookieConsent />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
      <AppContent />
  );
};

export default App;
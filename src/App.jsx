
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import AccessoriesShowcase from './components/AccessoriesShowcase';
import BuyingGuide from './components/BuyingGuide';
import SupportSection from './components/SupportSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import './App.css';

function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  // Show the welcome popup once per session (clears when tab is closed)
  useEffect(() => {
    const shown = sessionStorage.getItem('onride_welcome_shown');
    if (!shown) {
      const timer = setTimeout(() => {
        setWelcomeOpen(true);
        sessionStorage.setItem('onride_welcome_shown', 'true');
      }, 1200); // small delay so page renders first
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="app">
      <Header />
      <Hero />
      <ProductShowcase />
      <AccessoriesShowcase />
      <BuyingGuide />
      <SupportSection />
      <Footer />

      {/* Welcome / Sign-up prompt popup */}
      <AuthModal
        isOpen={welcomeOpen}
        onClose={() => setWelcomeOpen(false)}
        initialMode="signup"
      />
    </div>
  )
}

export default App

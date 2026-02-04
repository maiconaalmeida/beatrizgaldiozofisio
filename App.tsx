
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Benefits from './components/Benefits';
import FAQ from './components/FAQ';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import WhatsappButton from './components/WhatsappButton';

function App() {
  return (
    <div className="bg-white text-brand-text font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Benefits />
        <FAQ />
        <CallToAction />
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}

export default App;

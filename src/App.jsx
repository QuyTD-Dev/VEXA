import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Features from './components/Features';
import MarketList from './components/MarketList';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <Ticker />
      <Features />
      <MarketList />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;

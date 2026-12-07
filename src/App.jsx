import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PuntosClave from './components/PuntosClave';
import AccionesReciclaje from './components/AccionesReciclaje';
import ComposteraLab from './components/ComposteraLab';
import CalculadoraImpacto from './components/CalculadoraImpacto';
import EcoBrigadas from './components/EcoBrigadas';
import Footer from './components/Footer';
import PasosModal from './components/PasosModal';
import EcoGame from './components/EcoGame';
import FloatingParticles from './components/FloatingParticles';
import CursorSparkles from './components/CursorSparkles';
import './App.css';

export default function App() {
  const [selectedAccion, setSelectedAccion] = useState(null);
  const [isGameOpen, setIsGameOpen] = useState(false);

  // Esc keyboard shortcut to close modals
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedAccion(null);
        setIsGameOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="eco-app">
      {/* Royalty-free Photography Background Wallpaper */}
      <div
        className="app-background-wallpaper"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1575783970733-1aaedde1db74?auto=format&fit=crop&w=1920&q=80')"
        }}
        aria-hidden="true"
      ></div>

      {/* Organic floating eco-particles */}
      <FloatingParticles />

      {/* Interactive pointer star/sparkle trail */}
      <CursorSparkles />

      {/* Main navigation */}
      <Navbar onOpenGame={() => setIsGameOpen(true)} />

      {/* Hero and main sections */}
      <main className="main-content-layer">
        <Hero onOpenGame={() => setIsGameOpen(true)} />
        <PuntosClave />
        <AccionesReciclaje onSelectAccion={(act) => setSelectedAccion(act)} />
        <ComposteraLab />
        <CalculadoraImpacto />
        <EcoBrigadas />
      </main>

      {/* Footer */}
      <Footer onOpenGame={() => setIsGameOpen(true)} />

      {/* Interactive Step-by-Step Modal */}
      {selectedAccion && (
        <PasosModal
          accion={selectedAccion}
          onClose={() => setSelectedAccion(null)}
        />
      )}

      {/* Interactive Eco-Reciclaje Game Modal */}
      <EcoGame
        isOpen={isGameOpen}
        onClose={() => setIsGameOpen(false)}
      />
    </div>
  );
}

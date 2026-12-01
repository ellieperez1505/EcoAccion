import React, { useState } from 'react';
import { playPop, playSuccess } from '../utils/audio';

export default function Hero({ onOpenGame }) {
  const [activeSpot, setActiveSpot] = useState(null);

  const spots = [
    { id: 'compost', title: '🪱 Compostera Escolar', desc: 'Transforma las servilletas sucias y restos de fruta en humus fértil para el suelo del patio.' },
    { id: 'huerto', title: '🪴 Huerto Vertical PET', desc: 'Macetas autorregantes hechas con botellas plásticas que ahorran 70% de agua por capilaridad.' },
    { id: 'mural', title: '🎨 Mural de Sensibilización', desc: 'Elaborado con recortes de revistas y periódicos para embellecer los muros del colegio.' },
    { id: 'tachos', title: '♻️ Batería de Tachos Clave', desc: 'Segregación en origen antes de que los residuos toquen y erosionen el suelo.' }
  ];

  return (
    <section id="inicio" className="hero-section">
      <div className="hero-content">
        <h2 className="hero-title">
          Transformando los Patios Escolares:<br />
          <span className="highlight-gradient">De Foco de Contaminación a Espacio Regenerativo</span>
        </h2>

        <p className="hero-desc">
          Durante el recreo, los patios de las instituciones educativas sufren la mayor acumulación de plásticos de un solo uso, envoltorios y servilletas. Este prototipo presenta un sistema integral de intervención física, separación en puntos clave y valorización de residuos para nutrir y proteger el suelo de nuestra institución.
        </p>

        {/* Quick CTA Actions */}
        <div className="hero-actions-row">
          <a href="#soluciones" className="btn-hero-primary" onClick={playPop}>
            <span>🛠️</span> Explorar 8 Soluciones
          </a>
          <button className="btn-hero-game" onClick={() => { playSuccess(); onOpenGame(); }}>
            <span>🎮</span> Desafío de Clasificación
          </button>
          <a href="#compostera" className="btn-hero-outline" onClick={playPop}>
            <span>🧪</span> Laboratorio de Compost
          </a>
        </div>

        {/* Interactive stats */}
        <div className="hero-stats">
          <div className="stat-card" onClick={playPop}>
            <span className="stat-num">1er</span>
            <span className="stat-label">Lugar de mayor contaminación escolar: Los Patios</span>
            <span className="stat-tag">Zona Crítica</span>
          </div>
          <div className="stat-card" onClick={playPop}>
            <span className="stat-num">8</span>
            <span className="stat-label">Líneas de acción y reciclaje aplicadas en aula</span>
            <span className="stat-tag">100% Prácticas</span>
          </div>
          <div className="stat-card" onClick={playPop}>
            <span className="stat-num">100%</span>
            <span className="stat-label">Residuos orgánicos y papel sucio transformados en abono</span>
            <span className="stat-tag">Cero Basura</span>
          </div>
        </div>

        {/* Panorama Ilustrado del Patio Escolar EcoAcción */}
        <div className="hero-panorama-banner interactive-panorama">
          <div className="panorama-hint">
            <span>💡 Pasa el cursor o haz clic en los elementos del patio para inspeccionar:</span>
            <div className="spot-tags">
              {spots.map((spot) => (
                <button
                  key={spot.id}
                  className={`spot-btn ${activeSpot === spot.id ? 'active' : ''}`}
                  onClick={() => {
                    playPop();
                    setActiveSpot(activeSpot === spot.id ? null : spot.id);
                  }}
                >
                  {spot.title}
                </button>
              ))}
            </div>
          </div>

          {activeSpot && (
            <div className="panorama-popup-card animate-scale-in">
              <button className="close-popup-btn" onClick={() => setActiveSpot(null)}>✕</button>
              <h4>{spots.find(s => s.id === activeSpot)?.title}</h4>
              <p>{spots.find(s => s.id === activeSpot)?.desc}</p>
            </div>
          )}

          <div className="hero-panorama-real">
            <img
              src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1200&q=80"
              alt="Patio escolar regenerado con áreas verdes EcoAcción"
              className="hero-panorama-img"
              loading="lazy"
            />
            <div className="hero-panorama-scrim">
              <div className="panorama-hotspots-grid">
                {spots.map((spot) => (
                  <button
                    key={spot.id}
                    className={`panorama-hotspot-card ${activeSpot === spot.id ? 'active' : ''}`}
                    onClick={() => {
                      playPop();
                      setActiveSpot(activeSpot === spot.id ? null : spot.id);
                    }}
                  >
                    <strong>{spot.title}</strong>
                    <span>Ver impacto ➔</span>
                  </button>
                ))}
              </div>
              <div className="panorama-footer-tag">
                🌱 Patio Regenerado • Proyecto Escolar EcoAcción
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


import React, { useState } from 'react';
import { TACHOS_INFO } from '../data/ecoData';
import { playPop, playSuccess } from '../utils/audio';
import tachoMarronImg from '../assets/tacho-marron.jpg';

export default function PuntosClave() {
  const [selectedTacho, setSelectedTacho] = useState(null);
  const [quickTestItem, setQuickTestItem] = useState(null);

  const testItems = [
    { label: '🍾 Botella de gaseosa vacía', tachoId: 'verde', explanation: '¡Al tacho verde! Es plástico PET limpio que se transformará en macetas autorregantes.' },
    { label: '🧻 Servilleta con grasa de empanada', tachoId: 'marron', explanation: '¡Al tacho marrón! Aporta carbono esencial que equilibra la humedad en la compostera escolar.' },
    { label: '🍟 Bolsa metalizada de galletas', tachoId: 'negro', explanation: '¡Al tacho negro! Los empaques con foil de aluminio van a rechazo o ecoladrillo si están limpios.' },
    { label: '🍌 Cáscara de plátano', tachoId: 'marron', explanation: '¡Al tacho marrón! Materia orgánica húmeda con nitrógeno para alimentar las lombrices.' },
    { label: '📄 Hoja de cuaderno usada', tachoId: 'verde', explanation: '¡Al tacho verde! Papel seco para reciclar o confeccionar libretas artesanales.' }
  ];

  const handleTestClick = (item) => {
    playSuccess();
    setQuickTestItem(item);
    setSelectedTacho(item.tachoId);
  };

  return (
    <section id="puntos-clave" className="section container">
      <div className="section-wrapper-card">
        <div className="section-header">
          <div className="section-tag">Segregación en Origen</div>
          <h2 className="section-title">📍 Tachos en Puntos Clave del Patio Escolar</h2>
          <p className="section-subtitle">
            Instalación de estaciones ecológicas en los lugares de mayor afluencia durante el recreo (kiosco escolar, graderías deportivas y zonas de sombra) para clasificar los residuos antes de que toquen y degraden el suelo.
          </p>
        </div>

        {/* Banner con fotografía real de Puntos Clave en el Patio */}
        <div className="section-art-banner banner-tachos-patio real-photo-banner real-photo-banner-tall">
          <img
            src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=1200&q=80"
            alt="Estaciones de reciclaje y separación de residuos"
            className="real-banner-img"
            loading="lazy"
          />
          <div className="real-banner-overlay real-banner-cards-row">
            <div className="banner-glass-step">
              <span className="banner-step-title">🏪 1. Kiosco de Refrigerios</span>
              <span className="banner-step-desc">Botellas PET y servilletas</span>
              <span className="banner-step-tag">Tacho Verde y Marrón</span>
            </div>
            <div className="banner-glass-step">
              <span className="banner-step-title">🏟️ 2. Graderías y Canchas</span>
              <span className="banner-step-desc">Envases y papeles secos</span>
              <span className="banner-step-tag">Batería Tri-Color</span>
            </div>
            <div className="banner-glass-step">
              <span className="banner-step-title">🌳 3. Zonas de Sombra</span>
              <span className="banner-step-desc">Frutas, restos orgánicos</span>
              <span className="banner-step-tag">Tacho Marrón</span>
            </div>
          </div>
        </div>

        {/* Simulador Rápido: ¿A qué tacho va este residuo? */}
        <div className="quick-sorter-box">
          <div className="sorter-title">
            <span>✨ Prueba Rápida Escolar:</span> Haz clic en un residuo común del recreo para ver su tacho correspondiente:
          </div>
          <div className="sorter-chips">
            {testItems.map((item, index) => (
              <button
                key={index}
                className={`sorter-chip ${quickTestItem?.label === item.label ? 'active' : ''}`}
                onClick={() => handleTestClick(item)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {quickTestItem && (
            <div className="sorter-result-banner animate-fade-in">
              <span className="sorter-result-icon">
                {quickTestItem.tachoId === 'verde' ? '🟢' : quickTestItem.tachoId === 'marron' ? '🟤' : '⚫'}
              </span>
              <div>
                <strong>{quickTestItem.label}:</strong> {quickTestItem.explanation}
              </div>
            </div>
          )}
        </div>

        {/* Guía de los Tachos en Puntos Clave */}
        <div className="tachos-grid">
          {TACHOS_INFO.map((tacho) => (
            <div
              key={tacho.id}
              className={`tacho-card tacho-${tacho.id} ${selectedTacho === tacho.id ? 'highlight-active-card' : ''}`}
              onClick={() => {
                playPop();
                setSelectedTacho(tacho.id);
              }}
            >
              <div className="tacho-art-box">
                {tacho.id === 'verde' && (
                  <img
                    src="https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=480&q=80"
                    alt="Botellas plásticas y materiales reciclables"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
                {tacho.id === 'marron' && (
                  <img
                    src={tachoMarronImg}
                    alt="Residuos orgánicos y restos vegetales para compostaje"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
                {tacho.id === 'negro' && (
                  <img
                    src="https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=480&q=80"
                    alt="Residuos comunes no aprovechables"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
              </div>

              <div className="tacho-header">
                <span className="tacho-bullet">{tacho.bullet}</span>
                <h4>{tacho.name}</h4>
              </div>

              <p className="tacho-ubication">
                <strong>Ubicación clave:</strong> {tacho.ubicacion}
              </p>

              <div className="tacho-items-list">
                <strong>Residuos admitidos:</strong>
                <ul>
                  {tacho.items.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ul>
              </div>

              <span className="tacho-destiny">Destino: {tacho.destino}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


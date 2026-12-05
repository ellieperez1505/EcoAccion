import React, { useState } from 'react';
import { ACCIONES } from '../data/ecoData';
import { playPop, playSuccess } from '../utils/audio';
import sueloCompostImg from '../assets/suelo-compost.jpg';
import papelMacheImg from '../assets/papel-mache.jpg';

export default function AccionesReciclaje({ onSelectAccion }) {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [likedCards, setLikedCards] = useState({});

  const filterCategories = [
    { id: 'todos', label: 'Todos' },
    { id: 'plastico', label: 'Plásticos PET' },
    { id: 'papel', label: 'Papel, Revistas & Cartón' },
    { id: 'organico', label: 'Compostaje de Suelo' }
  ];

  const handleLike = (id, e) => {
    e.stopPropagation();
    playSuccess();
    setLikedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredAcciones = ACCIONES.filter(item => {
    const matchesCat = activeCategory === 'todos' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.catLabel.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="soluciones" className="section container">
      <div className="section-wrapper-card">
        <div className="section-header text-center">
          <div className="section-tag">Economía Circular Escolar</div>
          <h2 className="section-title">🛠️ Prototipo de Acciones: Cómo Solucionamos la Contaminación</h2>
          <p className="section-subtitle">
            Cada residuo recogido en el patio tiene una ruta técnica de valorización dentro de la escuela. Haz clic en <strong>Pasos a seguir</strong> o en <strong>🎥 Video</strong> para ver la guía práctica interactiva y el video de referencia.
          </p>
        </div>

        {/* Banner real del Taller de Reciclaje */}
        <div className="section-art-banner banner-soluciones-overview real-photo-banner">
          <img
            src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&q=80"
            alt="Taller de economía circular escolar"
            className="real-banner-img"
            loading="lazy"
          />
          <div className="real-banner-overlay">
            <span className="real-banner-badge">🎨 TALLER DE ECONOMÍA CIRCULAR</span>
            <div className="real-banner-pills">
              <span>✂️ Macetas</span>
              <span>🧱 Ecoladrillos</span>
              <span>📰 Papel Maché</span>
              <span>🎨 Murales</span>
              <span>📒 Libretas</span>
              <span>📦 Cajas 2do Uso</span>
            </div>
          </div>
        </div>

        {/* Buscador & Filtros React */}
        <div className="filter-search-container">
          <div className="search-input-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Buscar proyecto, material o residuo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button className="clear-search-btn" onClick={() => setSearchTerm('')}>✕</button>
            )}
          </div>

          <div className="filter-bar">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => {
                  playPop();
                  setActiveCategory(cat.id);
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Contador de resultados */}
        <div className="results-count-bar">
          Mostrando <strong>{filteredAcciones.length}</strong> de {ACCIONES.length} proyectos de valorización
        </div>

        {/* Grilla de Acciones */}
        <div className="actions-grid">
          {filteredAcciones.map((act) => (
            <div 
              key={act.id} 
              className={`action-card ${act.id === 'compost_papel' ? 'featured' : ''}`}
            >
              <div className={`card-art-banner banner-${act.id}`}>
                {/* Fotos reales por acción */}
                {act.id === 'macetas' && (
                  <img
                    src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=480&q=80"
                    alt="Maceta con planta en botella PET"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
                {act.id === 'ecoladrillos' && (
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=480&q=80"
                    alt="Ecoladrillos de plástico comprimido"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
                {act.id === 'manualidades_botellas' && (
                  <img
                    src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=480&q=80"
                    alt="Manualidades recicladas para el aula"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
                {act.id === 'compost_papel' && (
                  <img
                    src={sueloCompostImg}
                    alt="Compost de papel y materia orgánica"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
                {act.id === 'papel_mache' && (
                  <img
                    src={papelMacheImg}
                    alt="Creación con papel maché usando periódicos y revistas"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
                {act.id === 'murales_revistas' && (
                  <img
                    src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=480&q=80"
                    alt="Mural comunitario colorido"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
                {act.id === 'libretas_artesanales' && (
                  <img
                    src="https://images.unsplash.com/photo-1517842645767-c639042777db?w=480&q=80"
                    alt="Libreta artesanal de papel reciclado"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
                {act.id === 'cajas_segundo_uso' && (
                  <img
                    src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=480&q=80"
                    alt="Cajas de cartón reutilizadas"
                    className="real-card-img"
                    loading="lazy"
                  />
                )}
              </div>

              <div className="action-icon-header">
                <span className="action-emoji">{act.emoji}</span>
                <span className={`action-cat-pill ${act.category}`}>{act.catLabel}</span>
                <button
                  className={`btn-like-heart ${likedCards[act.id] ? 'liked' : ''}`}
                  onClick={(e) => handleLike(act.id, e)}
                  title="Me interesa este proyecto"
                  aria-label="Votar"
                >
                  {likedCards[act.id] ? '❤️' : '🤍'}
                </button>
              </div>

              <h3 className="action-name">{act.name}</h3>

              <div className="action-meta-bar">
                <span>⏱️ {act.time}</span>
                <span>🎯 {act.difficulty}</span>
              </div>

              <p className="action-summary">{act.summary}</p>

              <div className="action-card-footer">
                <div className="action-buttons-group">
                  <button 
                    className="btn-paso-a-paso pulse-hover" 
                    onClick={() => {
                      playSuccess();
                      onSelectAccion(act);
                    }}
                  >
                    <span>Pasos a seguir</span> ➔
                  </button>
                  <a
                    href={act.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-card-video"
                    title={`Ver video de referencia: ${act.videoTitle}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      playPop();
                    }}
                  >
                    <span>🎥</span> Video
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


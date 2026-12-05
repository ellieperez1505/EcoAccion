import React, { useState } from 'react';
import { playSuccess } from '../utils/audio';
import compostajeImg from '../assets/compostaje.jpg';

export default function ComposteraLab() {
  const [valPapel, setValPapel] = useState(60);
  const [valOrganico, setValOrganico] = useState(40);
  const [isSimulatingHarvest, setIsSimulatingHarvest] = useState(false);
  const [harvestDone, setHarvestDone] = useState(false);

  const handlePapelChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setValPapel(val);
    setValOrganico(100 - val);
    setHarvestDone(false);
  };

  const handleOrganicoChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setValOrganico(val);
    setValPapel(100 - val);
    setHarvestDone(false);
  };

  // Diagnosis logic
  let statusText = 'Equilibrado Óptimo';
  let statusClass = 'status-optimal';
  let diagnosisMsg = '';
  let moisture = Math.round(valOrganico * 1.3);
  let temperature = 55;
  let smellGauge = 'Fresco a bosque 🌲';

  if (valPapel >= 55 && valPapel <= 70) {
    statusText = 'Equilibrado Óptimo (2 C : 1 N)';
    statusClass = 'status-optimal';
    temperature = 58;
    smellGauge = 'Aroma a bosque y tierra mojada 🌲';
    diagnosisMsg = '🎉 ¡Proporción ideal! La celulosa de las servilletas absorbe el exceso de líquido de las frutas y provee canales de oxígeno. Cero malos olores y humus de máxima calidad en 6 a 8 semanas.';
  } else if (valPapel < 55) {
    statusText = 'Exceso de Humedad (Poco Papel)';
    statusClass = 'status-warning';
    temperature = 42;
    smellGauge = 'Riesgo de putrefacción y moscas ⚠️';
    diagnosisMsg = '⚠️ Hay demasiados restos húmedos de fruta y pocas servilletas. La pila se compactará por falta de aire y generará malos olores. Añade más papel troceado o servilletas secas.';
  } else {
    statusText = 'Demasiado Seco (Falta Nitrógeno)';
    statusClass = 'status-dry';
    temperature = 30;
    smellGauge = 'Sin olor, pero descomposición muy lenta ⏳';
    diagnosisMsg = '⏳ Demasiado papel y pocas cáscaras de fruta. Falta humedad para que las bacterias y lombrices se reproduzcan. Añade cáscaras de fruta o humedece ligeramente la mezcla.';
  }

  const triggerFastHarvest = () => {
    playSuccess();
    setIsSimulatingHarvest(true);
    setTimeout(() => {
      setIsSimulatingHarvest(false);
      setHarvestDone(true);
    }, 1800);
  };

  return (
    <section id="compostera" className="section container">
      <div className="section-wrapper-card">
        <div className="section-header">
          <div className="section-tag">Biología & Suelo</div>
          <h2 className="section-title">🧪 El Poder del Papel Sucio en la Compostera Escolar</h2>
          <p className="section-subtitle">
            Muchas personas creen erróneamente que las servilletas sucias y trozos de papel de lonchera son basura inservible. Descubre cómo equilibrar el Carbono y el Nitrógeno para crear humus fértil para el patio.
          </p>
        </div>

        {/* Banner real del Ciclo del Compost */}
        <div className="section-art-banner banner-compost-diagram real-photo-banner real-photo-banner-tall">
          <img
            src={compostajeImg}
            alt="Compostera escolar con residuos orgánicos y guía de separación"
            className="real-banner-img"
            loading="lazy"
          />
          <div className="real-banner-overlay real-banner-cards-row">
            <div className="banner-glass-step">
              <span className="banner-step-title">📄 1. Recolección</span>
              <span className="banner-step-desc">Servilletas + Cáscaras</span>
              <span className="banner-step-tag">Tacho Marrón</span>
            </div>
            <div className="banner-glass-step">
              <span className="banner-step-title">⚖️ 2. Balance C:N</span>
              <span className="banner-step-desc">60% Papel / 40% Fruta</span>
              <span className="banner-step-tag">Regla 2 C : 1 N</span>
            </div>
            <div className="banner-glass-step">
              <span className="banner-step-title">🪱 3. Descomposición</span>
              <span className="banner-step-desc">Oxigenación sin olores</span>
              <span className="banner-step-tag">6 a 8 semanas</span>
            </div>
            <div className="banner-glass-step">
              <span className="banner-step-title">🌱 4. Suelo Vivo</span>
              <span className="banner-step-desc">Humus fértil nutritivo</span>
              <span className="banner-step-tag">Regeneración</span>
            </div>
          </div>
        </div>

        <div className="compost-layout">
          {/* Explicación Técnica */}
          <div className="compost-theory">
            <h3>¿Por qué el papel sucio salva el compostaje?</h3>
            <p>
              Los restos de fruta del recreo (cáscaras de plátano, manzanas, naranjas) son muy húmedos y ricos en <strong>Nitrógeno (N)</strong>. Si se dejan solos, se pudren, desprenden malos olores y atraen moscas al patio.
            </p>
            <p>
              Las <strong>servilletas usadas, papel kraft de envolver y papeles pequeños sin tinta plástica</strong> aportan <strong>Carbono (C) puro</strong>. Al triturarlos:
            </p>
            <ul className="check-list">
              <li><strong>Absorben el exceso de lixiviados (humedad)</strong> de las cáscaras de fruta.</li>
              <li><strong>Generan canales de oxígeno</strong> que evitan los malos olores en la escuela.</li>
              <li><strong>Aceleran la descomposición aeróbica</strong> por lombrices y bacterias benéficas.</li>
              <li><strong>Generan tierra fértil</strong> que se aplica a los jardines erosionados del colegio.</li>
            </ul>

            <div className="formula-box">
              <span className="formula-title">📐 Regla de Oro del Compost Escolar:</span>
              <p className="formula-text"><strong>2 Volúmenes de Papel Triturado (Carbono)</strong> + <strong>1 Volumen de Restos Orgánicos (Nitrógeno)</strong></p>
            </div>
          </div>

          {/* Simulador Interactivo de Mezcla en React */}
          <div className="compost-simulator">
            <div className="sim-header">
              <h4>Simulador Reactivo de Compost Escolar</h4>
              <span className={`sim-status ${statusClass}`}>{statusText}</span>
            </div>

            {/* Sliders React */}
            <div className="slider-group">
              <label htmlFor="rangePapel">
                <span>📄 Servilletas y Papel Sucio (Carbono C):</span>
                <strong className="badge-perc">{valPapel}%</strong>
              </label>
              <input
                type="range"
                id="rangePapel"
                min="10"
                max="90"
                value={valPapel}
                onChange={handlePapelChange}
                className="custom-range range-carbon"
              />
            </div>

            <div className="slider-group">
              <label htmlFor="rangeOrganico">
                <span>🍎 Cáscaras y Restos de Lonchera (Nitrógeno N):</span>
                <strong className="badge-perc">{valOrganico}%</strong>
              </label>
              <input
                type="range"
                id="rangeOrganico"
                min="10"
                max="90"
                value={valOrganico}
                onChange={handleOrganicoChange}
                className="custom-range range-nitrogen"
              />
            </div>

            {/* Indicadores en Tiempo Real */}
            <div className="compost-metrics-row">
              <div className="metric-chip">
                <span>💧 Humedad est.:</span> <strong>{moisture}%</strong>
              </div>
              <div className="metric-chip">
                <span>🌡️ Temperatura:</span> <strong>{temperature}°C</strong>
              </div>
              <div className="metric-chip">
                <span>👃 Olor:</span> <strong>{smellGauge}</strong>
              </div>
            </div>

            {/* Visual Tank Animado */}
            <div className="compost-tank">
              {!harvestDone ? (
                <>
                  <div
                    className="tank-layer layer-carbon"
                    style={{ height: `${valPapel}%` }}
                  >
                    <span>Capa Seca: Servilletas & Papel ({valPapel}%)</span>
                  </div>
                  <div
                    className="tank-layer layer-nitrogen"
                    style={{ height: `${valOrganico}%` }}
                  >
                    <span>Capa Húmeda: Frutas ({valOrganico}%)</span>
                  </div>
                </>
              ) : (
                <div className="tank-layer layer-humus animate-scale-in">
                  <span>✨ 100% Humus Maduro & Tierra Fértil de Patio ✨</span>
                </div>
              )}
            </div>

            <div className="sim-diagnosis">
              {diagnosisMsg}
            </div>

            {/* Botón de Simulación de Cosecha */}
            <div className="sim-action-footer">
              <button
                className={`btn-simulate-harvest ${isSimulatingHarvest ? 'loading' : ''}`}
                onClick={triggerFastHarvest}
                disabled={isSimulatingHarvest}
              >
                {isSimulatingHarvest ? '⏳ Biodescomponiendo 8 semanas...' : harvestDone ? '🔄 Reiniciar Mezcla' : '⏩ Simular Transformación en Humus (8 sem)'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

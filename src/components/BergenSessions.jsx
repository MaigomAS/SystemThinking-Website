import { useState, useRef } from 'react';
import redGlobal from '../assets/partners/red-global-mx-noruega.jpg';
import './BergenSessions.css';

const sessions = [
  [4, 'Michael Ben-Eli', 'The Sustainability Laboratory'],
  [5, 'Roger Strand', 'University of Bergen'],
  [2, 'Ugo Bardi', 'Club of Rome'],
  [2, 'Bugge Holm Hansen', 'Copenhagen Institute for Futures Studies'],
  [2, 'Hans Egil Offerdal'],
  [10, 'Carlos Mendieta Z. · Marisol Fernández Alonso · Elisa Estrada Treviño', 'Panel'],
  [12, 'Roger Strand', 'University of Bergen'],
  [13, 'Imish Kuj'],
];

export default function BergenSessions({ copy }) {
  const [start, setStart] = useState(0);
  const touch = useRef(null);
  const move = step => setStart(i => (i + step + sessions.length) % sessions.length);
  return (
    <section className="bergen" aria-labelledby="bergen-title">
      <small>{copy.date}</small>
      <header>
        <h2 id="bergen-title">{copy.title}</h2>
        <div>
          <button aria-label={copy.prev} onClick={() => move(-1)}>←</button>
          <button aria-label={copy.next} onClick={() => move(1)}>→</button>
        </div>
      </header>
      <p>{copy.intro}</p>
      <div className="bergen-cards" aria-live="polite" aria-atomic="true"
        onTouchStart={e => { touch.current = e.touches[0]; }}
        onTouchEnd={e => {
          if (!touch.current) return;
          const end = e.changedTouches[0];
          const dx = end.clientX - touch.current.clientX;
          if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - touch.current.clientY))) move(dx < 0 ? 1 : -1);
          touch.current = null;
        }}>
        {[0, 1, 2].map(offset => {
          const i = (start + offset) % sessions.length;
          const [day, speaker, affiliation] = sessions[i];
          return (
            <article key={i}>
              <div className="bergen-photo">
                <time dateTime={'2026-11-' + String(day).padStart(2, '0')}>{day}<small>Nov</small></time>
              </div>
              <h3>{speaker}</h3>
              {affiliation && <strong>{affiliation}</strong>}
              <p>{copy.titles[i]}</p>
              <div className="bergen-detail">{copy.details[i]}</div>
            </article>
          );
        })}
      </div>
      <div className="bergen-dots">
        {copy.titles.map((title, i) => (
          <button key={title} aria-label={title} aria-current={i === start} onClick={() => setStart(i)} />
        ))}
      </div>
      <div className="bergen-supporters">
        <h3>{copy.supporters}</h3>
        <div lang="es">
          <a href="https://redglobalmx.no/">
            <img src={redGlobal} alt="Red Global MX Noruega" width="180" height="108" loading="lazy" />
          </a>
          <a href="https://embamex.sre.gob.mx/noruega/">
            <b>México</b>
            Embajada de México en Noruega
          </a>
          <a href="https://www.gob.mx/imme">
            <b>IMME</b>
            Instituto de Mexicanas y Mexicanos en el Exterior
          </a>
        </div>
      </div>
    </section>
  );
}

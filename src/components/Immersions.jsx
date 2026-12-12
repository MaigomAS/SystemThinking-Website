import Container from './ui/Container.jsx';
import Button from './ui/Button.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Immersions({ onChoose }) {
  const { t: { season: s } } = useLanguage();
  return (
    <>
      <section className="fjord">
        <Container>
          <p className="edition">{s.place} · 2027</p>
          <h1>System Thinking</h1>
          <p className="fjord-copy">{s.intro}</p>
          <Button as="a" href="#programa">{s.explore} ↓</Button>
        </Container>
      </section>
      <section id="programa" className="immersion">
        <Container>
          <p className="edition">{s.next} · 2027</p>
          <h2>{s.heading}</h2>
          <div className="immersion-grid">
            {s.programs.map((program, i) => (
              <article key={program.name}>
                <div className="edition"><span>0{i + 1}</span>{program.meta}</div>
                <h3>{program.name}</h3>
                <p className="immersion-date">{program.date} 2027</p>
                <p>{program.copy}</p>
                <ul>{program.points.map(point => <li key={point}>{point}</li>)}</ul>
                <Button as="a" href="#contacto" onClick={() => onChoose(i)}>{program.action} →</Button>
              </article>
            ))}
          </div>
          <aside className="tailor">
            <div><h3>{s.custom}</h3><p>{s.tailor}</p></div>
            <a href="#contacto" onClick={() => onChoose(2)}>{s.proposal} →</a>
          </aside>
          <div className="story">
            <div><p className="edition">{s.month}</p><h2>{s.history}</h2></div>
            <p>{s.story}</p>
          </div>
        </Container>
      </section>
    </>
  );
}

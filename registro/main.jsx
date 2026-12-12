import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import '../src/styles/tokens.css';
import '../src/styles/global.css';
import '../src/registro/registro.css';
import './review.css';
import FieldInput from '../src/registro/components/FieldInput.jsx';
import FieldTextarea from '../src/registro/components/FieldTextarea.jsx';
import FieldSelect from '../src/registro/components/FieldSelect.jsx';
import FieldCheckbox from '../src/registro/components/FieldCheckbox.jsx';
import SectionCard from '../src/registro/sections/SectionCard.jsx';
import { validateRegistration } from '../src/registro/lib/schema.js';
import { createEmptyRegistration } from '../src/registro/types/registration.types.js';

const reference = n => [
  ['reference'+n+'FullName','Nombre completo','Full name'],
  ['reference'+n+'Organization','Organización','Organization'],
  ['reference'+n+'Role','Cargo','Position'],
  ['reference'+n+'Email','Correo electrónico','Email','email'],
  ['reference'+n+'Phone','Teléfono','Phone','tel'],
];
const steps = [
  [
    ['fullName','Nombre completo','Full name'],
    ['email','Correo electrónico','Email','email'],
    ['phone','Teléfono','Phone','tel'],
    ['residenceCountry','País de residencia','Country of residence'],
    ['birthDate','Fecha de nacimiento','Date of birth','date'],
    ['organization','Organización','Organization'],
    ['role','Cargo actual','Current role'],
    ['workArea','Área de trabajo','Field of work'],
    ['educationLevel','Nivel de estudios','Education','select'],
  ],
  [
    ['bio','Resume tu trayectoria profesional en 4 a 6 líneas.','Describe your professional background in 4–6 lines.'],
    ['leadershipChallenge','¿Qué reto complejo enfrenta hoy tu organización?','What complex challenge does your organization face today?'],
    ['leadershipQuestion','¿Qué decisión te gustaría explorar con otros líderes?','Which decision would you like to explore with fellow leaders?'],
    ['currentProjects','¿En qué proyectos aplicarías lo aprendido?','Which projects could benefit from what you learn?'],
    ['encounterExpectation','¿Qué esperas llevarte de la semana en Bergen?','What do you hope to take away from the week in Bergen?'],
  ],
  [
    ...reference(1), ...reference(2),
    ['referralSource','¿Cómo conociste el programa?','How did you hear about the program?', 'text', true],
    ['accessibilityNeeds','Necesidades de accesibilidad o alimentación','Accessibility or dietary needs','text',true],
    ['personalBoundaries','Consideraciones personales','Personal considerations','text',true],
    ['consentData','Autorizo el tratamiento de mis datos para gestionar mi solicitud y las comunicaciones del programa.','I authorize the processing of my data for this application and program communications.','privacy'],
    ['consentCommunity','Acepto los lineamientos de la comunidad ANNiA.','I agree to the ANNiA community guidelines.','community'],
  ],
];
const empty = () => createEmptyRegistration('systems-leadership-2027-executive');

function Review() {
  const [en, setEn] = useState(new URLSearchParams(location.search).get('lang') === 'en');
  const [step, setStep] = useState(0);
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState({});
  const t = (es, english) => en ? english : es;
  const lang = t('es','en');
  const titles = t(['Perfil','Liderazgo','Referencias y permisos'],['Profile','Leadership','References & consent']);
  useEffect(() => {
    document.documentElement.lang = lang;
    history.replaceState(null, '', '?lang=' + lang);
    document.title = t('Postulación','Application') + ' · Systems Leadership 2027';
  }, [lang]);
  useEffect(() => { window.scrollTo(0,0); }, [step]);

  function next(event) {
    event.preventDefault();
    const result = validateRegistration(data);
    const invalid = steps[step].find(([key]) => result.errors[key]);
    if (invalid) {
      setErrors(result.errors);
      requestAnimationFrame(() => document.getElementById(invalid[0])?.querySelector('input,textarea,select')?.focus());
      return;
    }
    setErrors({});
    if (step === 2) setData(empty());
    setStep(step + 1);
  }

  function field([key, es, english, type = 'text', optional]) {
    const update = value => {
      setData(prev => ({ ...prev, [key]: value }));
      setErrors(prev => ({ ...prev, [key]: '' }));
    };
    const error = errors[key] && (en ? (errors[key].includes('email') ? 'Enter a valid email.' : 'This field is required.') : errors[key]);
    const label = t(es,english);
    const props = {
      label: label + (optional ? t(' (opcional)',' (optional)') : ''),
      required: !optional, value: data[key], error, onChange: e => update(e.target.value),
    };
    const levels = ['Secundaria','Técnico o tecnólogo','Pregrado','Especialización','Maestría','Doctorado','Otro'];
    const options = t(levels, ['Secondary school','Technical education','Bachelor’s degree','Specialization','Master’s degree','Doctorate','Other']);
    let control;
    if (key.startsWith('consent')) {
      control = <FieldCheckbox checked={data[key]} onChange={update} error={error}>
        {label} <a href={'/'+type+'/?lang='+lang} target="_blank" rel="noreferrer">
          {type === 'privacy' ? t('Privacidad','Privacy policy') : t('Lineamientos','Guidelines')}
        </a>
      </FieldCheckbox>;
    } else if (type === 'select') {
      control = <FieldSelect {...props} placeholder={t('Selecciona una opción','Choose an option')}
        options={options} value={options[levels.indexOf(data[key])] || ''}
        onChange={e=>update(levels[options.indexOf(e.target.value)] || '')} />;
    } else {
      control = step === 1 ? <FieldTextarea {...props} /> : <FieldInput {...props} type={type} />;
    }
    return <div id={key} key={key}>{control}</div>;
  }

  return <main className="registro-shell review">
    <div className="review-bar">
      <strong className="brandmark">ANNiA</strong>
      <div className="language-switch">{['es','en'].map(code =>
        <button key={code} aria-pressed={lang===code} className={'language-switch__button '+(lang===code?'is-active':'')}
          onClick={()=>setEn(code==='en')}>{code.toUpperCase()}</button>)}</div>
    </div>
    <article className="registro-page-card">
      <header className="review-hero">
        <p className="edition">Executive Cohort · Bergen</p>
        <h1>#SystemsLeadership2027</h1>
        <p>{t('Liderar más allá de los límites de tu organización','Leading beyond the boundaries of your organization')}</p>
        <div>{t('15–19 de marzo de 2027 · En inglés · USD 3.500 por persona','15–19 March 2027 · In English · USD 3,500 per person')}</div>
      </header>
      <div className="review-content">
        <p className="review-note">{t('Vista previa · Usa datos ficticios. No se envían ni guardan datos y no se realizan cobros.','Preview · Use fictional details. No data is sent or saved and no payment is taken.')}</p>
        {step === 3 ? <section className="review-done">
          <h2>{t('Simulación completada','Preview complete')}</h2>
          <p>{t('No se ha reservado ninguna plaza.','No place has been reserved.')}</p>
          <button className="registro-button" onClick={()=>setStep(0)}>{t('Volver al inicio','Start again')}</button>
        </section> : <form noValidate autoComplete="off" onSubmit={next}>
          <ol>{titles.map((title,i)=><li key={title} aria-current={step===i?'step':undefined}>0{i+1} · {title}</li>)}</ol>
          <SectionCard title={titles[step]} description={[
            t('Cuéntanos dónde trabajas y qué rol desempeñas.','Tell us where you work and what you do.'),
            t('Piensa en una decisión real que quieras trabajar en Bergen.','Think of a real decision you want to work on in Bergen.'),
            t('Incluye dos referencias profesionales. Para esta prueba, usa nombres y contactos ficticios.','Provide two professional references. Use fictional names and contacts for this preview.'),
          ][step]}>
            {step < 2 ? <div className={'registro-grid '+(step===0?'registro-grid--2':'')}>{steps[step].map(field)}</div> :
              <>
                {[0,1].map(i=><div className="registro-subblock" key={i}>
                  <h3>{t('Referencia','Reference')} {i+1}</h3>
                  <div className="registro-grid registro-grid--2">{steps[2].slice(i*5,i*5+5).map(field)}</div>
                </div>)}
                <h3>{t('Participación','Participation')}</h3>
                {steps[2].slice(10).map(field)}
              </>}
          </SectionCard>
          <div className="review-nav">
            {step>0 && <button type="button" className="registro-button registro-button--ghost" onClick={()=>{setErrors({});setStep(step-1);}}>{t('Atrás','Back')}</button>}
            <button className="registro-button" type="submit">{step===2?t('Simular envío','Simulate submission'):t('Continuar →','Continue →')}</button>
          </div>
        </form>}
      </div>
    </article>
    <footer className="registro-footer"><p>#SystemsLeadership2027</p>ANNiA · Vida al Centro</footer>
  </main>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<Review />);

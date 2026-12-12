import React from 'react';
import ReactDOM from 'react-dom/client';
import { RegistroPage } from '../src/registro/index.js';
import '../src/styles/tokens.css';
import '../src/styles/global.css';

// This review branch never calls the registration API or automation services.
const services = { registrationService: { async submitRegistration() {} } };
const config = {
  texts: {
    actions: { submit: 'Simular envío', nextSteps: 'Volver al formulario' },
    success: {
      title: 'Simulación completada',
      description: 'Los datos pasaron la validación local. No se creó una postulación ni se envió ningún correo.',
      steps: [],
    },
  },
  urls: { privacyPolicy: '/privacy/', communityGuidelines: '/community/', nextSteps: '/' },
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <aside style={{ background: '#7ae7ff', color: '#0a0f1f', padding: '10px', textAlign: 'center' }}>
      <strong>Vista previa · 2026</strong> — Usa datos ficticios. El formulario no envía ni guarda información.
    </aside>
    <RegistroPage config={config} services={services} />
  </React.StrictMode>,
);

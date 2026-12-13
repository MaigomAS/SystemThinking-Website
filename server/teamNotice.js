import { escapeHtml } from './inquiry.js';

const label = 'font:bold 11px/17px Arial,sans-serif;letter-spacing:1.6px;color:#526582';

export function teamNotice(language, payload) {
  const en = language === 'en';
  const name = payload.nombre.trim().replace(/\s+/g, ' ');
  const first = name.split(' ')[0];
  const address = encodeURIComponent(payload.email).replace('%40', '@');
  const role = payload.rol_organizacion.trim();
  const interest = payload.interes.trim();
  const kind = payload.program || (interest.startsWith('Executive Cohort') ? 'executive'
    : interest.startsWith('Industry Cohort') ? (/Abril|April/.test(interest) ? 'industry' : 'custom') : 'other');
  const [programme, date, next] = new Map([
    ['executive', ['Executive Cohort', '15–19 de marzo de 2027', 'Comparte el resumen ejecutivo y explica cómo postularse.']],
    ['industry', ['Industry Cohort', '5–9 de abril de 2027', 'Confirma el tamaño del grupo y los objetivos de la visita.']],
    ['custom', ['Industry Cohort', 'Fechas por acordar', 'Revisa las fechas propuestas y pregunta por las prioridades del grupo.']],
  ]).get(kind) || ['Systems Leadership', 'Consulta general', 'Pregunta qué información necesita para orientar la conversación.'];
  const lang = en ? 'Inglés' : 'Español';
  const subject = 'Nueva consulta · ' + programme + ' · ' + name;
  const draft = en ? 'Hi ' + first + ',\n\nThank you for your interest in Systems Leadership 2027.' :
    'Hola, ' + first + ':\n\nGracias por tu interés en Systems Leadership 2027.';
  const reply = 'mailto:' + address + '?subject=' + encodeURIComponent('Systems Leadership 2027 · ' + programme)
    + '&amp;body=' + encodeURIComponent(draft);
  const text = [subject, date, role, payload.email, 'Idioma del formulario · ' + lang, interest, next].join('\n');
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>@media(max-width:520px){.pad{padding:22px!important}.hero{font-size:29px!important}}</style></head>
<body style="margin:0;background:#edf2f8">
<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(role)} · ${date} · ${lang}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#edf2f8"><tr><td align="center" style="padding:20px 8px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="table-layout:fixed;width:100%;max-width:600px;border-radius:18px;overflow:hidden;text-align:left;word-wrap:break-word;font:16px/24px Arial,sans-serif;color:#182947">
<tr><td class="pad" bgcolor="#10203b" background="https://registro.annia.no/mail/bergen-2027.jpg" style="padding:28px 34px;color:white;background-position:center;background-size:cover">
<strong style="letter-spacing:5px">ANNiA</strong> &nbsp; / &nbsp; Systems Leadership
<div style="padding-top:36px;${label};color:#9ef5eb">NUEVA CONSULTA</div>
<h1 class="hero" style="font:bold 36px/40px Arial;margin:5px 0">${programme}</h1>${date} · Bergen</td></tr>
<tr><td class="pad" style="padding:30px 34px">
<div style="${label}">CONTACTO</div>
<h2 style="font:bold 25px/32px Arial;margin:5px 0 2px">${escapeHtml(name)}</h2>
${escapeHtml(role)}<br><a style="color:#305dba;word-break:break-all" href="mailto:${address}">${escapeHtml(payload.email)}</a>
<div style="border-top:1px solid #dce4f0;margin-top:22px;padding-top:18px">
<div style="${label};margin-bottom:5px">INTERÉS · FORMULARIO EN ${lang.toUpperCase()}</div>
${escapeHtml(interest)}</div>
<div style="margin:22px 0;padding:15px 18px;background:#ecf8f6;border-left:3px solid #148477">
<div style="${label};color:#10655d;margin-bottom:4px">SIGUIENTE PASO SUGERIDO</div>${next}</div>
<a href="${reply}" style="display:inline-block;background:#162748;color:white;border-radius:28px;padding:13px 22px;text-decoration:none;font-weight:bold">Responder a ${escapeHtml(first)} →</a>
<div style="font:13px/19px Arial;color:#526582;margin-top:12px">Abre un borrador en ${en ? 'inglés' : 'español'} solo para el contacto.</div>
</td></tr></table></td></tr></table></body></html>`;
  return { subject, text, html };
}

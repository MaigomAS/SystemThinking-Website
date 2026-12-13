export const escapeHtml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

export function inquiryReceipt(language, payload) {
  const en = language === 'en';
  const t = (es, english) => en ? english : es;
  const photo = 'https://registro.annia.no/mail/bergen-2027.jpg';
  const url = 'https://systemsleadership.annia.no/?lang=' + language;
  const subject = t('Gracias por tu interés', 'Thank you for your interest') + ' | Systems Leadership 2027';
  const name = payload.nombre.trim().split(/\s+/)[0];
  const greeting = t('Hola, ' + name + ':', 'Hi ' + name + ',');
  const status = t('Consulta recibida', 'Inquiry received');
  const date = t('Bergen, Noruega', 'Bergen, Norway');
  const heading = t('Tu interés es el primer paso.', 'Your interest is the first step.');
  const team = t('Equipo ANNiA', 'The ANNiA team');
  const regards = t('Un cordial saludo,', 'Warm regards,');
  const contact = t('También puedes escribirnos a', 'You can also reach us at');
  const note = t('Si tienes preguntas, responde a este correo.', 'If you have questions, just reply to this email.');
  const cta = t('Explorar el programa', 'Explore the programme');
  const kind = payload.program || (payload.interes.startsWith('Executive Cohort') ? 'executive'
    : payload.interes.startsWith('Industry Cohort') ? (/Abril|April/.test(payload.interes) ? 'industry' : 'custom') : 'other');
  const executive = kind === 'executive';
  const industry = kind === 'industry' || kind === 'custom';
  const programme = executive ? 'Executive Cohort' : industry ? 'Industry Cohort' : 'Systems Leadership 2027';
  const details = executive ? t('15–19 de marzo de 2027 · En inglés', '15–19 March 2027 · In English')
    : kind === 'industry' ? t('5–9 de abril de 2027', '5–9 April 2027')
    : kind === 'custom' ? t('Fechas por acordar', 'Dates by arrangement') : '';
  const intro = t('Gracias por tu interés en Systems Leadership 2027. Hemos recibido tu consulta.',
    'Thank you for your interest in Systems Leadership 2027. We’ve received your inquiry.');
  const review = industry ? t('Nos pondremos en contacto para conocer los objetivos de tu organización y explorar una visita a Bergen adaptada a tu grupo.',
    'We’ll be in touch to learn about your organisation’s goals and discuss a visit to Bergen tailored to your group.')
    : executive ? t('Te contactaremos para compartir el resumen ejecutivo, responder tus preguntas y explicarte cómo postularte.',
    'We’ll contact you with the programme overview, answer your questions and explain how to apply.')
    : t('Nuestro equipo te contactará para responder tus preguntas y orientarte sobre los próximos pasos.',
    'Our team will be in touch to answer your questions and discuss next steps.');
  const text = [greeting, intro, [programme, details, date].filter(Boolean).join(' · '), review, cta + ' ' + url,
    note, regards + '\n' + team, 'ANNiA · Vida al Centro · info@annia.no'].join('\n\n');
  const html = `<!doctype html><html lang="${en?'en':'es'}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>@media(max-width:520px){.pad{padding:22px!important}.title{font-size:28px!important;line-height:34px!important}}</style></head>
<body style="margin:0;background:#eff2f8;font-family:Arial,sans-serif">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${intro}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#eff2f8"><tr><td align="center" style="padding:16px 8px">
<table role="presentation" width="620" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="width:100%;max-width:620px;border-radius:16px;overflow:hidden;text-align:left;font:16px/25px Arial,sans-serif;color:#37435c">
<tr><td class="pad" bgcolor="#101b34" background="${photo}" style="background-image:url('${photo}');background-position:center;background-size:cover;padding:26px 36px;color:white">
<strong style="letter-spacing:5px">ANNiA</strong>
<div style="padding-top:46px;color:#90efff;font:bold 12px/18px Arial;letter-spacing:2px">${heading}</div>
<h1 class="title" style="margin:6px 0;font:bold 36px/42px Arial;letter-spacing:-1px">Systems Leadership 2027</h1>${date}</td></tr>
<tr><td class="pad" style="padding:30px 36px">
<span style="background:#e5f7f1;color:#106955;font:bold 13px Arial;border-radius:18px;padding:7px 13px">✓ &nbsp;${status}</span>
<h2 style="margin:20px 0 6px;color:#111d39;font:bold 27px/33px Arial;overflow-wrap:anywhere">${escapeHtml(greeting)}</h2>
${intro}
<div style="margin:18px 0;background:#f3f6fc;padding:15px 18px;border-left:3px solid #6684e6"><strong style="color:#111d39">${programme}</strong>${details ? '<br>' + details : ''}<br>${date}</div>
${review}
<p style="margin:22px 0"><a href="${url}" style="display:inline-block;background:#162748;color:#fff;padding:12px 20px;border-radius:24px;text-decoration:none;font-weight:bold">${cta} →</a></p>
${note}<br><br>${regards}<br><strong style="color:#111d39">${team}</strong><br>Vida al Centro</td></tr>
<tr><td bgcolor="#101b34" class="pad" style="padding:18px 36px;color:#dae4f8;font:14px/21px Arial">${contact} <a style="color:#91ebff" href="mailto:info@annia.no">info@annia.no</a></td></tr>
</table></td></tr></table></body></html>`;
  return {subject,text,html};
}

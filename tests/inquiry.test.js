import test from 'node:test';
import assert from 'node:assert/strict';
import nodemailer from 'nodemailer';
import handler from '../api/quick-request.js';

test('localized inquiry receipts and separate team notices', async t => {
  Object.assign(process.env, {SMTP_HOST:'example.invalid', SMTP_PORT:'465', SMTP_USER:'team@example.invalid',
    SMTP_PASS:'mock', MAIL_TO:'inbox@example.invalid', MAIL_FROM:'team@example.invalid'});
  const sent = [];
  t.mock.method(nodemailer, 'createTransport', () => ({sendMail: async mail => sent.push(mail)}));
  for (const language of ['es','en']) {
    for (const program of ['executive','industry','custom','other']) {
      const body = {language,program,nombre:'Ana García',email:'ana@example.invalid',rol_organizacion:'<img>',interes:program};
      sent.length = 0;
      await handler({method:'POST',body}, {status(code){assert.equal(code,200);return this},json(){}});
      assert.equal(sent.length,2);
      const [internal, receipt] = sent;
      assert.equal(internal.to,process.env.MAIL_TO);
      assert.equal(internal.cc, 'systemthinking@annia.no');
      assert.equal(internal.replyTo, body.email);
      assert.ok(internal.html.includes("mailto:ana@example.invalid?subject="));
      assert.ok(internal.html.includes(language === "en" ? "Hi%20Ana" : "Hola%2C%20Ana"));
      assert.ok(internal.html.includes(body.interes));
      assert.equal(receipt.cc, undefined);
      assert.ok(!internal.html.includes('<img>'));
      assert.equal(receipt.to,body.email);
      for (const part of [receipt.text,receipt.html]) {
        assert.ok(part.includes(language === 'es' ? 'Hola, Ana' : 'Hi Ana'));
        assert.ok(part.includes('https://systemsleadership.annia.no/?lang=' + language));
        assert.equal(part.includes('15–19'),program === 'executive');
        assert.equal(part.includes('5–9'),program === 'industry');
        assert.equal(part.includes('Industry Cohort'),['industry','custom'].includes(program));
      }
    }
  }
});

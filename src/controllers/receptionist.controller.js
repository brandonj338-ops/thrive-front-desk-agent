const { resolve } = require('./_client');
const hoursSvc = require('../services/hours.service');

function matchFaq(client, q) {
  return (client.faqs || []).find((f) => {
    const words = f.q.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter((w) => w.length > 3);
    return words.filter((w) => q.includes(w)).length >= Math.min(2, words.length);
  });
}

function answer(req, res) {
  const { client, error } = resolve(req.body);
  if (error) return res.status(400).json({ ok: false, error });
  const q = String(req.body.question || req.body.text || '').toLowerCase();
  const lang = req.body.language === 'es' ? 'es' : 'en';
  const b = client.business;

  let topic = 'general', response;

  if (/hour|open|close|abierto|horario/.test(q)) {
    topic = 'hours';
    const st = hoursSvc.isOpen(client);
    response = `We're open ${hoursSvc.humanHours(client)}. Right now we're ${st.open ? 'open' : 'closed'}.`;
  } else if (/where|location|address|located|direccion|donde/.test(q)) {
    topic = 'location'; response = `We're located at ${b.address}.`;
  } else if (matchFaq(client, q)) {
    topic = 'faq'; response = matchFaq(client, q).a;
  } else if (/service|offer|provide|servicio|what do you do/.test(q)) {
    topic = 'services'; response = `We offer: ${(client.services || []).join(', ')}. Want me to help you book or connect you with someone?`;
  } else {
    response = `Thanks for calling ${b.name}. I can help with our services, hours, location, booking an appointment, or taking a message. What do you need?`;
  }
  return res.json({ ok: true, client: client.id, topic, language: lang, response });
}

module.exports = { answer };

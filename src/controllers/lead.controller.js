const { resolve } = require('./_client');
const sheets = require('../connectors/googleSheets');
const gmail = require('../connectors/gmail');

async function capture(req, res) {
  const { client, error } = resolve(req.body);
  if (error) return res.status(400).json({ ok: false, error });
  if (!client.features?.leadCapture) return res.json({ ok: true, captured: false });
  const b = req.body;
  await sheets.appendCallRow({
    callerType: 'lead', fullName: b.name, phone: b.phone, email: b.email,
    summary: `[${client.business.name}] Interested in: ${b.interest || 'general'}`,
  });
  await gmail.sendEmail({
    to: client.notifications.ownerEmail,
    subject: `New lead - ${client.business.name} (${b.name || 'caller'})`,
    text: `Name: ${b.name || ''}\nPhone: ${b.phone || ''}\nEmail: ${b.email || ''}\nInterested in: ${b.interest || ''}\nNotes: ${b.notes || ''}`,
  });
  return res.json({ ok: true, client: client.id, captured: true, response: "Got it - I've passed your info to the team and someone will follow up shortly." });
}

module.exports = { capture };

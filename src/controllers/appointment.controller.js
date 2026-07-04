const { resolve } = require('./_client');
const calendar = require('../connectors/googleCalendar');
const gmail = require('../connectors/gmail');
const twilio = require('../connectors/twilio');
const { requireFields } = require('../utils/validate');

async function schedule(req, res) {
  const { client, error } = resolve(req.body);
  if (error) return res.status(400).json({ ok: false, error });
  if (!client.features?.appointments) return res.status(400).json({ ok: false, error: 'Appointments not enabled for this client.' });
  const b = req.body;
  const err = requireFields(b, ['startISO', 'endISO', 'purpose']);
  if (err) return res.status(400).json({ ok: false, error: err });

  const event = await calendar.createEvent({
    summary: `${b.purpose} - ${b.name || 'Caller'} (${client.business.name})`,
    description: b.notes || `Booked via ${client.business.name} AI receptionist.`,
    startISO: b.startISO, endISO: b.endISO, attendeeEmail: b.email, attendeeName: b.name,
    // NOTE: calendar connector uses env calendarId in demo; production reads client.scheduling.calendarId
  });
  const when = new Date(b.startISO).toLocaleString('en-US', { timeZone: client.business.timezone });
  const msg = `${client.business.name}: your ${b.purpose} is booked for ${when}. Call us if you need to change it.`;

  const confirmations = {};
  if (b.email) confirmations.email = await gmail.sendEmail({ to: b.email, subject: `Your ${client.business.name} appointment is confirmed`, text: msg });
  if (b.phone) confirmations.sms = await twilio.sendSMS({ to: b.phone, body: msg });
  // notify owner
  await gmail.sendEmail({ to: client.notifications.ownerEmail, subject: `New booking: ${b.purpose} - ${b.name || 'caller'}`, text: msg });

  return res.json({ ok: true, client: client.id, event, confirmations });
}

module.exports = { schedule };

const { resolve } = require('./_client');
const sheets = require('../connectors/googleSheets');
const gmail = require('../connectors/gmail');
const twilio = require('../connectors/twilio');
const summary = require('../services/summary.service');
const hoursSvc = require('../services/hours.service');
const { requireFields } = require('../utils/validate');

async function take(req, res) {
  const { client, error } = resolve(req.body);
  if (error) return res.status(400).json({ ok: false, error });
  const b = req.body;
  const err = requireFields(b, ['message']);
  if (err) return res.status(400).json({ ok: false, error: err });

  const isCrisis = client.features?.crisis && (b.priority === 'crisis');
  const afterHours = !hoursSvc.isOpen(client).open;
  const kind = isCrisis ? 'crisis' : afterHours ? 'voicemail (after-hours)' : 'message';

  await sheets.appendCallRow({
    callerType: b.callerType || kind, fullName: b.name, phone: b.phone, email: b.email,
    flags: isCrisis ? ['crisis'] : [], summary: `[${client.business.name}] ${b.message}`,
  });

  const body = summary.build({
    client, callerType: kind, caller: { name: b.name, phone: b.phone, email: b.email },
    outcome: `Message taken for ${b.routeTo || 'the team'}`, details: { Message: b.message },
  });
  const subject = isCrisis
    ? `URGENT crisis follow-up - ${client.business.name} (${b.name || 'caller'})`
    : `New ${kind} - ${client.business.name} (${b.name || 'caller'})`;
  await gmail.sendEmail({ to: client.notifications.ownerEmail, subject, text: body });
  if (isCrisis && client.notifications.ownerSms) {
    await twilio.sendSMS({ to: client.notifications.ownerSms, body: `CRISIS: ${b.name || 'caller'} ${b.phone || ''} - check email.` });
  }

  return res.json({ ok: true, client: client.id, kind, alertedOwner: true });
}

module.exports = { take };

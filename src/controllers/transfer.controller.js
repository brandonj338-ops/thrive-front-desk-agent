const { resolve } = require('./_client');
const hoursSvc = require('../services/hours.service');

// Returns transfer instructions for the voice agent. In Vapi, the agent uses this to
// decide whether to invoke its transferCall tool and to which number.
function request(req, res) {
  const { client, error } = resolve(req.body);
  if (error) return res.status(400).json({ ok: false, error });
  const t = client.transfer || {};
  if (!client.features?.transfer || !t.enabled) {
    return res.json({ ok: true, transfer: false, message: "We can't transfer right now, but I can take a message and have someone call you back." });
  }
  const open = hoursSvc.isOpen(client).open;
  if (!open) {
    return res.json({ ok: true, transfer: false, reason: 'closed', message: "We're closed right now, so no one's available to take the call - but I can take a detailed message and the team will call you back." });
  }
  return res.json({ ok: true, transfer: true, number: t.number, message: 'One moment - let me connect you with a team member now.' });
}

module.exports = { request };

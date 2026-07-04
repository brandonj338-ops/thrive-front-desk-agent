const { resolve } = require('./_client');
const hoursSvc = require('../services/hours.service');
function status(req, res) {
  const { client, error } = resolve(req.body);
  if (error) return res.status(400).json({ ok: false, error });
  const st = hoursSvc.isOpen(client);
  return res.json({ ok: true, client: client.id, open: st.open, weekday: st.weekday, hours: hoursSvc.humanHours(client) });
}
module.exports = { status };

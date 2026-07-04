// Adapter for Vapi voice assistants. Each client's assistant points at:
//   https://YOUR-URL/api/vapi/tool?clientId=<their id>
// so the same tool set works for every client; the URL carries the tenant.
const receptionist = require('./receptionist.controller');
const appointment = require('./appointment.controller');
const message = require('./message.controller');
const transfer = require('./transfer.controller');
const lead = require('./lead.controller');
const hours = require('./hours.controller');

const MAP = {
  ask: receptionist.answer,
  schedule: appointment.schedule,
  message: message.take,
  transfer: transfer.request,
  lead: lead.capture,
  hours: hours.status,
};

function runController(fn, body) {
  return new Promise((resolve) => {
    const req = { body, query: {}, header: () => undefined };
    let statusCode = 200;
    const res = {
      status(c) { statusCode = c; return this; },
      json(payload) { resolve({ statusCode, payload }); return this; },
    };
    Promise.resolve(fn(req, res)).catch((e) => resolve({ statusCode: 500, payload: { ok: false, error: e.message } }));
  });
}

async function handle(req, res) {
  const clientId = req.query.clientId || req.body?.clientId;
  const toolCalls = req.body?.message?.toolCalls || req.body?.toolCalls || [];
  const results = [];

  for (const call of toolCalls) {
    const name = call.function?.name || call.name;
    let args = call.function?.arguments ?? call.arguments ?? {};
    if (typeof args === 'string') { try { args = JSON.parse(args); } catch { args = {}; } }
    if (clientId && !args.clientId) args.clientId = clientId;

    const fn = MAP[name];
    let out;
    if (!fn) out = { ok: false, error: `Unknown tool '${name}'. Valid: ${Object.keys(MAP).join(', ')}` };
    else out = (await runController(fn, args)).payload;

    results.push({ toolCallId: call.id, result: JSON.stringify(out).replace(/\s*\n\s*/g, ' ') });
  }
  return res.json({ results });
}

module.exports = { handle };

const express = require('express');
const router = express.Router();
const receptionist = require('../controllers/receptionist.controller');
const appointment = require('../controllers/appointment.controller');
const message = require('../controllers/message.controller');
const transfer = require('../controllers/transfer.controller');
const lead = require('../controllers/lead.controller');
const hours = require('../controllers/hours.controller');
const vapiTool = require('../controllers/vapiTool.controller');
const { getClient, listClients } = require('../clients/loader');

// Direct endpoints (each needs clientId in the body)
router.post('/ask', receptionist.answer);
router.post('/appointment', appointment.schedule);
router.post('/message', message.take);
router.post('/transfer', transfer.request);
router.post('/lead', lead.capture);
router.post('/hours', hours.status);

// Single Vapi webhook (clientId via ?clientId= or body)
router.post('/vapi/tool', vapiTool.handle);

// Client info helpers
router.get('/clients', (_req, res) => res.json({ ok: true, clients: listClients() }));
router.get('/clients/:id/greeting', (req, res) => {
  const c = getClient(req.params.id);
  if (!c) return res.status(404).json({ ok: false, error: 'Client not found' });
  res.json({ ok: true, greeting: c.greeting });
});

module.exports = router;

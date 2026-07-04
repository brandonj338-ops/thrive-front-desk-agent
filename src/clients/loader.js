const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', '..', 'clients');
const cache = {};

// Loads a client's config by id (e.g. "brightsmile"). Cached after first read.
function getClient(clientId) {
  const id = String(clientId || '').toLowerCase().trim();
  if (!id) return null;
  if (cache[id]) return cache[id];
  const file = path.join(DIR, `${id}.json`);
  if (!fs.existsSync(file) || id.startsWith('_')) return null;
  const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
  cache[id] = cfg;
  return cfg;
}

function listClients() {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => f.replace('.json', ''));
}

module.exports = { getClient, listClients };

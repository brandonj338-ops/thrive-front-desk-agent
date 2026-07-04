const { getClient } = require('../clients/loader');
// Every tool call carries a clientId. Resolve it or return a 400-style error object.
function resolve(body) {
  const client = getClient(body.clientId || body.client || body.tenant);
  if (!client) return { error: `Unknown or missing clientId. Include "clientId" in the tool call.` };
  return { client };
}
module.exports = { resolve };

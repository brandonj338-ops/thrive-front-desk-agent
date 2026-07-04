// Builds a short call summary string for the owner notification.
function build({ client, callerType, caller = {}, outcome = '', details = {} }) {
  const lines = [
    `Business: ${client.business?.name}`,
    `Caller type: ${callerType || 'general'}`,
    caller.name ? `Name: ${caller.name}` : null,
    caller.phone ? `Phone: ${caller.phone}` : null,
    caller.email ? `Email: ${caller.email}` : null,
    `Outcome: ${outcome}`,
  ].filter(Boolean);
  for (const [k, v] of Object.entries(details)) lines.push(`${k}: ${v}`);
  return lines.join('\n');
}
module.exports = { build };

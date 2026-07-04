// Determines if a client is currently open, using their timezone + hours config.
const DAYS = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];

function nowParts(timezone) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone || 'America/New_York',
    weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
  return { weekday: parts.weekday.toLowerCase(), hhmm: `${parts.hour}:${parts.minute}` };
}

function isOpen(client) {
  const hours = client.hours || {};
  const { weekday, hhmm } = nowParts(client.business?.timezone);
  const today = hours[weekday];
  if (!today || !today.open || !today.close) return { open: false, weekday, now: hhmm };
  const open = hhmm >= today.open && hhmm < today.close;
  return { open, weekday, now: hhmm, todayHours: today };
}

function humanHours(client) {
  const h = client.hours || {};
  return DAYS.filter((d) => d !== 'sunday' || h[d])
    .map((d) => {
      const t = h[d];
      const label = d.charAt(0).toUpperCase() + d.slice(1);
      return t && t.open ? `${label} ${t.open}-${t.close}` : `${label} closed`;
    })
    .join(', ');
}

module.exports = { isOpen, humanHours };

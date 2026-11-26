const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function matchesDateRange(createdAt, from = '', to = '') {
  if (!from && !to) return true;
  if (!createdAt || Number.isNaN(new Date(createdAt).getTime())) return false;
  const parts = Object.fromEntries(dateFormatter.formatToParts(new Date(createdAt)).map(p => [p.type, p.value]));
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  return (!from || date >= from) && (!to || date <= to);
}

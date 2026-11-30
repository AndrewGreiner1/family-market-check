const SESSION_LABEL = {
  morning: 'Morning',
  evening: 'Evening',
};

export function sessionName(session) {
  return SESSION_LABEL[session] || session;
}

export function formatDate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

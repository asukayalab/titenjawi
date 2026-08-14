function pad(n) {
  return String(n).padStart(2, '0');
}

function toDateStamp(date) {
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
}

export function createGCalLink({ title, date, details = '' }) {
  const end = new Date(date);
  end.setDate(end.getDate() + 1);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${toDateStamp(date)}/${toDateStamp(end)}`,
    details,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

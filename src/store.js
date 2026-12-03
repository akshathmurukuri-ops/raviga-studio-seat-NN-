// Bookings persisted in the browser: { "YYYY-MM-DD": { seatId: name } }
const KEY = "studio-seats:v1";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function save(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable: bookings last for this page view only */
  }
}

let data = load();

export function bookingsFor(date) {
  return { ...(data[date] || {}) };
}

export function book(date, seatId, name) {
  const day = data[date] || {};
  if (day[seatId]) return { ok: false, reason: `${seatId} is already taken.` };
  const existing = Object.keys(day).find((s) => day[s].toLowerCase() === name.toLowerCase());
  if (existing) return { ok: false, reason: `You already have ${existing} on this day.` };
  day[seatId] = name;
  data[date] = day;
  save(data);
  return { ok: true };
}

export function release(date, seatId) {
  if (!data[date]) return;
  delete data[date][seatId];
  if (!Object.keys(data[date]).length) delete data[date];
  save(data);
}

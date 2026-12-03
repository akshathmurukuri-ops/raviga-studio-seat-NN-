import { ZONES, allSeats } from "./seats.js";
import { bookingsFor, book, release } from "./store.js";

const $ = (id) => document.getElementById(id);
const dateEl = $("date");
const nameEl = $("name");
const floorEl = $("floor");
const listEl = $("bookings");
const summaryEl = $("summary");
const messageEl = $("message");

const SEATS = allSeats();
const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateEl.value = today;
dateEl.min = today;
try { nameEl.value = localStorage.getItem("studio-seats:name") || ""; } catch {}

function say(text, kind = "") {
  messageEl.textContent = text;
  messageEl.dataset.kind = kind;
}

function me() {
  return nameEl.value.trim();
}

function render() {
  const date = dateEl.value;
  const day = bookingsFor(date);
  const name = me().toLowerCase();

  floorEl.replaceChildren(
    ...ZONES.map((z) => {
      const wrap = document.createElement("div");
      wrap.className = "zone";
      const h = document.createElement("h3");
      h.textContent = `${z.id} · ${z.name}`;
      const grid = document.createElement("div");
      grid.className = "grid";
      grid.style.setProperty("--cols", z.cols);
      for (const s of SEATS.filter((s) => s.zone === z.id)) {
        const who = day[s.id];
        const state = !who ? "free" : who.toLowerCase() === name && name ? "mine" : "taken";
        const b = document.createElement("button");
        b.className = `seat ${state}`;
        b.textContent = s.id;
        b.dataset.seat = s.id;
        b.title = who ? `${s.id}: ${who}` : `${s.id}: free`;
        b.setAttribute("aria-label", b.title);
        b.disabled = state === "taken";
        grid.append(b);
      }
      wrap.append(h, grid);
      return wrap;
    })
  );

  const entries = Object.entries(day).sort(([a], [b]) => a.localeCompare(b));
  listEl.replaceChildren(
    ...(entries.length
      ? entries.map(([seat, who]) => {
          const li = document.createElement("li");
          li.innerHTML = `<strong></strong><span></span>`;
          li.querySelector("strong").textContent = seat;
          li.querySelector("span").textContent = who;
          return li;
        })
      : [Object.assign(document.createElement("li"), { className: "empty", textContent: "No bookings yet." })])
  );

  summaryEl.textContent = `${SEATS.length - entries.length} of ${SEATS.length} seats free`;
}

floorEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button.seat");
  if (!btn) return;
  const seat = btn.dataset.seat;
  const date = dateEl.value;
  if (!date) return say("Choose a date first.", "error");
  if (!me()) {
    nameEl.focus();
    return say("Enter your name to book a seat.", "error");
  }
  if (btn.classList.contains("mine")) {
    release(date, seat);
    say(`Released ${seat}.`, "ok");
  } else {
    const r = book(date, seat, me());
    say(r.ok ? `Booked ${seat} for ${date}.` : r.reason, r.ok ? "ok" : "error");
  }
  render();
});

dateEl.addEventListener("change", () => { say(""); render(); });
nameEl.addEventListener("input", () => {
  try { localStorage.setItem("studio-seats:name", me()); } catch {}
  render();
});

render();

# Studio Seats

A small web app for reserving a desk in the studio for a given day.

- Choose a date and enter your name.
- Click a free seat to book it; click your own (blue) seat again to release it.
- One seat per person per day.
- Bookings are kept in your browser (`localStorage`), so they're per-device for now.

## Run it

No build step. ES modules need to be served over HTTP, so from the repository root:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Layout

- `index.html`: page shell
- `src/seats.js`: floor plan (zones, rows, columns); edit this to match the studio
- `src/store.js`: booking storage and rules
- `src/app.js`: rendering and interaction
- `src/styles.css`: styles, including dark mode

// Studio floor plan: zones of desks laid out in rows.
export const ZONES = [
  { id: "A", name: "Window bench", rows: 1, cols: 6 },
  { id: "B", name: "Quiet room", rows: 2, cols: 4 },
  { id: "C", name: "Open studio", rows: 3, cols: 5 },
];

export function allSeats() {
  return ZONES.flatMap((z) => {
    const seats = [];
    for (let r = 0; r < z.rows; r++) {
      for (let c = 0; c < z.cols; c++) {
        const n = r * z.cols + c + 1;
        seats.push({ id: `${z.id}${String(n).padStart(2, "0")}`, zone: z.id });
      }
    }
    return seats;
  });
}

// Facts taken from the owner's Vidhi World layout plan drawing.
export const project = {
  name: "Vidhi World",
  location: "Rasoolpur Tikaniyamau, Mohanlalganj, Lucknow",
  coordinates: "26°47'36.5\"N 81°08'04.9\"E",
  mapUrl: "https://www.google.com/maps?q=26.79347,81.13469",
};

export const projectFacts = [
  { value: "98", label: "Residential plots", note: "Block A and Block B" },
  { value: "2", label: "Commercial plots", note: "CP-1 and CP-2" },
  { value: "9 m", label: "Internal roads", note: "With an 18 m main road" },
  { value: "15%", label: "Green & park area", note: "4,059.30 sq m of the layout" },
];

export const areaStatement = [
  { label: "Total land area", value: "27,137.33 sq m" },
  { label: "Plotted area", value: "12,362.50 sq m (45.81%)" },
  { label: "Road area", value: "8,024.20 sq m (29.73%)" },
  { label: "Green & park area", value: "4,059.30 sq m (15.04%)" },
  { label: "Commercial area", value: "2,542.00 sq m (9.42%)" },
];

export const nearby = [
  { label: "Lucknow–Sultanpur Road", value: "Approx. 3 km" },
  { label: "Nizampur Chauraha", value: "Approx. 2 km" },
  { label: "Gosaiganj Tiraha", value: "Approx. 1 km" },
];

export type PlotRow = { plots: string; size: string; area: number; count: number };

export const plotSchedule: { block: string; rows: PlotRow[] }[] = [
  {
    block: "Block A",
    rows: [
      { plots: "A-1 to A-6", size: "8.00 × 13.70", area: 109.6, count: 6 },
      { plots: "A-7", size: "10.00 × 13.70", area: 137, count: 1 },
      { plots: "A-7A", size: "6.00 × 13.70", area: 82.2, count: 1 },
      { plots: "A-8", size: "9.40 × 16.00", area: 150.4, count: 1 },
      { plots: "A-9 to A-11", size: "8.00 × 16.00", area: 128, count: 3 },
      { plots: "A-12 to A-13", size: "9.80 × 16.00", area: 156.8, count: 2 },
      { plots: "A-14 to A-16", size: "8.00 × 16.00", area: 128, count: 3 },
      { plots: "A-17", size: "9.40 × 16.00", area: 150.4, count: 1 },
      { plots: "A-18", size: "6.00 × 15.00", area: 90, count: 1 },
      { plots: "A-19 to A-29", size: "7.50 × 15.00", area: 112.5, count: 11 },
      { plots: "A-30 to A-31", size: "12.00 × 15.00", area: 180, count: 2 },
      { plots: "A-32 to A-42", size: "7.50 × 15.00", area: 112.5, count: 11 },
      { plots: "A-43 to A-44", size: "6.00 × 15.00", area: 90, count: 2 },
      { plots: "A-45 to A-55", size: "7.50 × 15.00", area: 112.5, count: 11 },
      { plots: "A-56", size: "12.00 × 15.00", area: 180, count: 1 },
      { plots: "A-57", size: "11.90 × 18.00", area: 214.2, count: 1 },
      { plots: "A-58", size: "11.50 × 18.00", area: 207, count: 1 },
      { plots: "A-59 to A-60", size: "15.00 × 18.00", area: 270, count: 2 },
      { plots: "A-61", size: "20.00 × 21.70", area: 434, count: 1 },
    ],
  },
  {
    block: "Block B",
    rows: [
      { plots: "B-1", size: "15.00 × 12.00", area: 180, count: 1 },
      { plots: "B-2 to B-10", size: "7.50 × 15.00", area: 112.5, count: 9 },
      { plots: "B-11", size: "6.50 × 15.00", area: 97.5, count: 1 },
      { plots: "B-12", size: "10.00 × 12.00", area: 120, count: 1 },
      { plots: "B-13 to B-17", size: "8.00 × 12.00", area: 96, count: 5 },
      { plots: "B-18 to B-20", size: "8.00 × 15.00", area: 120, count: 3 },
      { plots: "B-21", size: "12.00 × 15.00", area: 180, count: 1 },
      { plots: "B-22", size: "18.00 × 15.60", area: 280.8, count: 1 },
      { plots: "B-23 to B-29", size: "8.00 × 12.00", area: 96, count: 7 },
      { plots: "B-30", size: "8.40 × 12.00", area: 100.8, count: 1 },
      { plots: "B-31 to B-35", size: "9.00 × 12.00", area: 108, count: 5 },
      { plots: "B-36", size: "9.00 × 18.00", area: 162, count: 1 },
    ],
  },
  {
    block: "Commercial",
    rows: [
      { plots: "CP-1", size: "Irregular", area: 1846, count: 1 },
      { plots: "CP-2", size: "24.00 × 29.00", area: 696, count: 1 },
    ],
  },
];

export const SQFT_PER_SQM = 10.7639;

export function sqft(sqmValue: number) {
  return Math.round(sqmValue * SQFT_PER_SQM);
}

export function sqm(squareFeet: number) {
  return Math.round((squareFeet / SQFT_PER_SQM) * 10) / 10;
}

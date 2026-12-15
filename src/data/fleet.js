// Each vehicle points to its own image under public/assets/fleet/.
// Drop a replacement JPG at the matching path (same filename) and it's
// picked up automatically — no code changes needed.
export const fleet = [
  { id: "club-wagon", name: "Club Wagon", category: "Passenger Van", image: "/assets/fleet/club-wagon.jpg" },
  { id: "suburban", name: "Suburban", category: "Full-Size SUV", image: "/assets/fleet/suburban.jpg" },
  { id: "mkt", name: "MKT", category: "Luxury SUV", image: "/assets/fleet/mkt.jpg" },
  { id: "escape-hybrid", name: "Escape Hybrid", category: "Hybrid SUV", image: "/assets/fleet/escape-hybrid.jpg" },
  { id: "sedan", name: "Sedan", category: "Luxury Sedan", image: "/assets/fleet/sedan.jpg" },
  { id: "toyota", name: "Toyota", category: "Sedan", image: "/assets/fleet/toyota.jpg" },
];

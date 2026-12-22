// Each vehicle points to its own image under public/assets/fleet/.
// Drop a replacement JPG at the matching path (same filename) and it's
// picked up automatically — no code changes needed.
export const fleet = [
  { id: "club-wagon", name: "Club Wagon", category: "Passenger Van", passengerCapacity: 15, luggageCapacity: "8 standard bags", image: "/assets/fleet/club-wagon.jpg" },
  { id: "suburban", name: "Suburban", category: "Full-Size SUV", passengerCapacity: 7, luggageCapacity: "6 standard bags", image: "/assets/fleet/suburban.jpg" },
  { id: "toyota-highlander", name: "Toyota Highlander", category: "Midsize SUV", passengerCapacity: 5, luggageCapacity: "3 standard bags", image: "/assets/fleet/toyota-highlander.avif" },
  { id: "toyota-avalon", name: "Toyota Avalon", category: "Full-Size Sedan", passengerCapacity: 4, luggageCapacity: "3 standard bags", image: "/assets/fleet/toyota-avalon.jpg" },
  { id: "sedan", name: "Sedan", category: "Luxury Sedan", passengerCapacity: 3, luggageCapacity: "2–3 standard bags", image: "/assets/fleet/sedan.jpg" },
  { id: "toyota", name: "Toyota", category: "Sedan", passengerCapacity: 3, luggageCapacity: "2–3 standard bags", image: "/assets/fleet/toyota.jpg" },
];

export const maxPassengerCapacity = Math.max(...fleet.map((vehicle) => vehicle.passengerCapacity));

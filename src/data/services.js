import { MapPin, Plane, TrainFront } from "lucide-react";

export const services = [
  {
    id: "local-town-rides",
    title: "Local Town Rides",
    description: "Comfortable transportation throughout Princeton and nearby towns.",
    longDescription:
      "Short hops across Princeton and Mercer County or longer in-state trips, with the same professional drivers and clean, well-maintained vehicles every time.",
    icon: MapPin,
    image: "/assets/services/local-rides.jpg",
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    description: "Reliable airport pickup and drop-off transportation.",
    longDescription:
      "Flight-tracked pickups and drop-offs at JFK, LaGuardia, Newark, Philadelphia, Teterboro, Atlantic City, and Mercer (Trenton), timed so you're never left waiting.",
    icon: Plane,
    image: "/assets/services/airport-transfer.jpg",
  },
  {
    id: "train-station-transfers",
    title: "Train Station Transfers",
    description: "Convenient rides to and from Princeton-area train stations.",
    longDescription:
      "Dependable connections to Hamilton, Princeton, Princeton Junction, and Trenton stations, on your schedule.",
    icon: TrainFront,
    image: "/assets/services/train-station.jpg",
  },
];

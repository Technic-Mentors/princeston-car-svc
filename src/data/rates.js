export const inTownRates = [
  { vehicle: "Sedan", hourlyRate: 45 },
  { vehicle: "7 Passengers SUV", hourlyRate: 55 },
  { vehicle: "15 Passengers Van", hourlyRate: 75 },
];

// Per-mile rates by distance band
export const outOfTownRates = [
  { vehicle: "Sedan", under5: 4.0, upTo15: 3.5, upTo25: 3.0, upTo50: 2.5, over50: 2.0 },
  { vehicle: "7 Passengers SUV", under5: 6.0, upTo15: 5.0, upTo25: 4.5, upTo50: 4.0, over50: 3.0 },
  { vehicle: "15 Passengers Van", under5: 8.0, upTo15: 7.0, upTo25: 6.0, upTo50: 5.0, over50: 4.0 },
];

export const outOfTownRateColumns = [
  { key: "under5", label: "Under 5 Miles", shortLabel: "<5 mi" },
  { key: "upTo15", label: "Up to 15 Miles", shortLabel: "≤15 mi" },
  { key: "upTo25", label: "Up to 25 Miles", shortLabel: "≤25 mi" },
  { key: "upTo50", label: "Up to 50 Miles", shortLabel: "≤50 mi" },
  { key: "over50", label: "Over 50 Miles", shortLabel: ">50 mi" },
];

export const ratesNotice = "Toll, Parking, Taxes and Gratuity are excluded.";

export const vehicleTypeOptions = ["Sedan", "7 Passengers SUV", "15 Passengers Van"];

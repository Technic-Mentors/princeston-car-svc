import { Briefcase, Check, Users } from "lucide-react";

export default function VehiclePicker({ vehicles, value, onChange, error, passengerCount }) {
  const maxCapacity = Math.max(...vehicles.map((vehicle) => vehicle.passengerCapacity));
  const recommendedVehicle = Number.isInteger(passengerCount) && passengerCount > 0
    ? vehicles
        .filter((vehicle) => vehicle.passengerCapacity >= passengerCount)
        .sort((a, b) => a.passengerCapacity - b.passengerCapacity)[0]
    : undefined;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-neutral-600">
        Type of Vehicle<span className="text-brand-red"> *</span>
      </span>
      {passengerCount > maxCapacity ? (
        <p className="text-xs text-brand-red">
          No single vehicle is listed for more than {maxCapacity} passengers. Please call us to arrange your ride.
        </p>
      ) : recommendedVehicle ? (
        <p className="text-xs text-neutral-600" aria-live="polite">
          Recommended for {passengerCount} passengers: <strong>{recommendedVehicle.name}</strong>
        </p>
      ) : null}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {vehicles.map((vehicle) => {
          const selected = value === vehicle.name;
          const overCapacity = passengerCount > vehicle.passengerCapacity;
          const recommended = recommendedVehicle?.id === vehicle.id;
          return (
            <button
              type="button"
              key={vehicle.id}
              onClick={() => onChange(vehicle.name)}
              disabled={overCapacity}
              aria-pressed={selected}
              className={`relative rounded-lg overflow-hidden border-2 text-left bg-white transition-all ${
                selected
                  ? "border-brand-red ring-2 ring-brand-red/25"
                  : "border-neutral-200 hover:border-neutral-300"
              } ${overCapacity ? "cursor-not-allowed opacity-50" : ""}`}
            >
              <div className="aspect-[700/257] overflow-hidden bg-neutral-100">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-2.5 py-2">
                <div className="flex items-center justify-between gap-1">
                  <p className="text-xs font-semibold text-ink">{vehicle.name}</p>
                  {recommended && (
                    <span className="text-[9px] font-semibold text-brand-red">Best fit</span>
                  )}
                </div>
                <p className="text-[11px] text-neutral-500">{vehicle.category}</p>
                <div className="mt-1.5 flex flex-col gap-1 text-[10px] text-neutral-600">
                  <span className="flex items-center gap-1">
                    <Users size={12} className="shrink-0 text-brand-red" />
                    Up to {vehicle.passengerCapacity} passengers
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase size={12} className="shrink-0 text-brand-red" />
                    {vehicle.luggageCapacity}
                  </span>
                </div>
                {overCapacity && (
                  <p className="mt-1 text-[10px] font-medium text-brand-red">
                    Too small for {passengerCount}
                  </p>
                )}
              </div>
              {selected && (
                <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-brand-red flex items-center justify-center shadow">
                  <Check size={12} className="text-white" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <span className="text-[11px] text-neutral-500">
        Approximate capacities; passengers exclude the driver. Luggage space varies by bag size and group size.
      </span>
      {error && <span className="text-xs text-brand-red">{error}</span>}
    </div>
  );
}

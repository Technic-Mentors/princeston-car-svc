import { Check } from "lucide-react";

export default function VehiclePicker({ vehicles, value, onChange, error }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-neutral-600">
        Type of Vehicle<span className="text-brand-red"> *</span>
      </span>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {vehicles.map((vehicle) => {
          const selected = value === vehicle.name;
          return (
            <button
              type="button"
              key={vehicle.id}
              onClick={() => onChange(vehicle.name)}
              aria-pressed={selected}
              className={`relative rounded-lg overflow-hidden border-2 text-left bg-white transition-all ${
                selected
                  ? "border-brand-red ring-2 ring-brand-red/25"
                  : "border-neutral-200 hover:border-neutral-300"
              }`}
            >
              <div className="aspect-[700/257] overflow-hidden bg-neutral-100">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-2.5 py-2">
                <p className="text-xs font-semibold text-ink">{vehicle.name}</p>
                <p className="text-[11px] text-neutral-500">{vehicle.category}</p>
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
      {error && <span className="text-xs text-brand-red">{error}</span>}
    </div>
  );
}

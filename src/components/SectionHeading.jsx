export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-2 max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <div className="flex items-center gap-2">
          <span className="h-[2px] w-6 bg-brand-red" />
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`text-2xl sm:text-3xl font-bold leading-tight ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-sm sm:text-base ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

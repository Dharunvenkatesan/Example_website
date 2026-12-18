interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeaderProps) {
  const alignment = align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl";

  return (
    <div className={alignment}>
      <p
        className={`text-[11px] font-semibold uppercase tracking-[0.2em] mb-4 ${
          light ? "text-ice-100/80" : "text-navy-700"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] leading-[1.16] ${
          light ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base sm:text-[17px] leading-[1.7] ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

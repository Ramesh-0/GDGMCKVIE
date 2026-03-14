function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8">
      <p className="section-eyebrow text-xs font-semibold uppercase tracking-[0.22em] text-gBlue">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;

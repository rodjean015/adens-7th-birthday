type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** "inverse" for headings that sit on a dark or coloured background. */
  tone?: "default" | "inverse";
};

export function SectionHeading({ eyebrow, title, subtitle, tone = "default" }: Props) {
  const inverse = tone === "inverse";
  return (
    <header className="reveal-heading mx-auto mb-14 max-w-2xl text-center">
      <p
        className={`mb-4 inline-block rounded-md border-[3px] border-ink px-3 py-1 text-xs font-extrabold tracking-[0.2em] uppercase shadow-[0_3px_0_0_var(--color-ink)] ${
          inverse ? "bg-gold text-ink" : "bg-[#1f6fd1] text-white"
        }`}
      >
        {eyebrow}
      </p>
      <h2 className={`font-display text-4xl sm:text-5xl ${inverse ? "title-3d" : ""}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-4 text-lg ${inverse ? "font-semibold text-white" : "text-ink/70"}`}>{subtitle}</p>
      )}
    </header>
  );
}

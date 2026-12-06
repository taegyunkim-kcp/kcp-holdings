import Link from "next/link";

export default function ServiceCta({
  title,
  description,
  inquiry,
  label,
}: {
  title: string;
  description: string;
  inquiry: string;
  label: string;
}) {
  return (
    <section className="section-divider py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 rounded-lg border border-accent/40 bg-panel p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">CONSULTATION</p>
            <h2 className="font-display text-2xl font-bold md:text-3xl">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{description}</p>
          </div>
          <Link
            href={`/?inquiry=${inquiry}#contact`}
            className="inline-flex shrink-0 justify-center rounded-md bg-accent px-6 py-3 text-sm font-medium text-text transition-colors hover:bg-accent/90"
          >
            {label}
          </Link>
        </div>
      </div>
    </section>
  );
}

import { capabilityMatrix } from "@/lib/datacenter";

export default function CapabilityMatrix() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {capabilityMatrix.map((c) => (
        <div key={c.who} className="rounded-lg border border-border bg-panel p-6">
          <h3 className="font-display text-lg font-bold">{c.who}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{c.role}</p>
        </div>
      ))}
    </div>
  );
}

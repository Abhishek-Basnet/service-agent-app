import { notFound } from "next/navigation";
import { getProvider, getAllSlugs } from "@/lib/providers";
import ChatWidget from "./ChatWidget";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default function ProviderPage({ params }: { params: { slug: string } }) {
  const provider = getProvider(params.slug);
  if (!provider) notFound();

  const initials = provider.businessName
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main
      style={
        {
          "--accent": provider.brand.accent,
          "--accent-dark": provider.brand.accentDark,
        } as React.CSSProperties
      }
      className="min-h-screen bg-paper"
    >
      <div className="mx-auto max-w-lg px-4 py-8 sm:py-12">
        {/* Job ticket signature element */}
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <div
            className="flex items-center gap-4 px-6 py-6"
            style={{ background: "var(--accent)" }}
          >
            {provider.brand.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={provider.brand.logoUrl}
                alt={provider.businessName}
                className="h-12 w-12 rounded-full bg-white object-contain p-1"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white font-display text-lg font-bold" style={{ color: "var(--accent-dark)" }}>
                {initials}
              </div>
            )}
            <div>
              <p className="font-display text-xl font-bold text-white">
                {provider.businessName}
              </p>
              <p className="text-sm text-white/85">{provider.tagline}</p>
            </div>
          </div>

          <div className="perforation h-0" />

          <div className="grid grid-cols-2 gap-4 px-6 py-5 font-mono text-xs">
            <div>
              <p className="text-neutral-400">TRADE</p>
              <p className="mt-0.5 text-sm text-ink">{provider.tradeType}</p>
            </div>
            <div>
              <p className="text-neutral-400">RATE</p>
              <p className="mt-0.5 text-sm text-ink">
                ${provider.hourlyRate}/hr
              </p>
            </div>
            <div>
              <p className="text-neutral-400">SERVICE AREA</p>
              <p className="mt-0.5 text-sm text-ink">{provider.serviceArea}</p>
            </div>
            <div>
              <p className="text-neutral-400">STATUS</p>
              <p className="mt-0.5 text-sm text-ink">{provider.availabilityNote}</p>
            </div>
          </div>
        </div>

        {/* Chat */}
        <div className="mt-6">
          <ChatWidget provider={provider} />
        </div>
      </div>
    </main>
  );
}

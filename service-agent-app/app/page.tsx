import Link from "next/link";
import { providers } from "@/lib/providers";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="font-display text-2xl font-bold">Service Agent</h1>
      <p className="mt-2 text-sm text-neutral-600">
        Each provider below has their own branded page and assistant, live at{" "}
        <code className="font-mono text-xs">/&lt;slug&gt;</code>.
      </p>
      <ul className="mt-8 space-y-3">
        {Object.values(providers).map((p) => (
          <li key={p.slug}>
            <Link
              href={`/${p.slug}`}
              className="block rounded-lg border border-neutral-200 px-4 py-3 hover:border-neutral-400"
            >
              <span className="font-medium">{p.businessName}</span>
              <span className="ml-2 text-sm text-neutral-500">{p.tradeType}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

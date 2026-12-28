import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { liveProducts, plannedFeatures } from "@/lib/products";
import { site } from "@/lib/site";
import { PageShell, Section, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "Products | Hallcraft",
  path: "/products",
  description:
    "Live now: the measured floor plan studio, the layout generator, the item library, seating and capacity, and plan exports.",
});

export default function ProductsPage() {
  return (
    <PageShell
      eyebrow="Products"
      title="Five parts of one measured plan. All live."
      intro="Hallcraft is a single studio. The plan, the library, the seating and the exports all read the same measurements, so nothing drifts between them. Everything listed as live works today, free, in your browser."
      meta={`Live at ${site.domain}`}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {liveProducts.map((product) => (
          <div key={product.name} className="rounded-xl border border-[#e2dccf] bg-[#f8f4ea] p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="flex items-center gap-2 text-[14.5px] font-semibold text-[#111]">
                {product.name}
                <span className="inline-flex items-center gap-1 rounded-full bg-[#e3efc3] px-2 py-0.5 text-[9.5px] font-semibold text-[#4b5b23]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7d9a68]" />
                  Live
                </span>
              </h2>
              <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9a9488]">
                {product.audience}
              </span>
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-[#6f695e]">{product.copy}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {product.points.map((point) => (
                <li
                  key={point}
                  className="rounded-full border border-[#e2dccf] bg-[#fdfbf6] px-2.5 py-1 text-[10px] text-[#6f695e]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Section title="Planned, not yet available">
        <Bullets items={plannedFeatures} />
      </Section>

      <Section title="Who Hallcraft serves">
        <p>
          Planners producing one-off rooms, venues that need a measured layout before agreeing a
          booking, and the production teams who have to make the drawing real. If your layout
          currently travels as a photograph of a sketch, that is the problem Hallcraft removes.
        </p>
      </Section>

      <Section title="Occasions">
        <p>
          Awards nights, weddings, galas, conferences, exhibitions and launches - anywhere seating,
          sight lines and access routes all have to be true at the same time.
        </p>
      </Section>

      <p>
        <Link
          href="/contact"
          className="font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]"
        >
          Talk to {site.company}
        </Link>{" "}
        or{" "}
        <Link
          href="/dashboard"
          className="font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]"
        >
          open the studio
        </Link>
        .
      </p>
    </PageShell>
  );
}

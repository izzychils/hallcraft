import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { liveProducts, plannedFeatures } from "@/lib/products";
import { site } from "@/lib/site";
import { PageShell, Section, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "Company Verification | Hallcraft",
  description:
    "Official company information for Hallcraft: name, website, business email, location, products and current development stage.",
  path: "/verify",
});

const linkClass =
  "font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]";

const details: { label: string; value: string; href?: string }[] = [
  { label: "Company name", value: site.company },
  ...(site.registrationNumber
    ? [{ label: "Registration number", value: site.registrationNumber }]
    : []),
  { label: "Product", value: `${site.name}, a floor plan studio for events` },
  { label: "Official website", value: site.url, href: site.url },
  { label: "Business email", value: site.email, href: `mailto:${site.email}` },
  { label: "Location", value: site.location },
  { label: "Development stage", value: "Live and open to the public" },
  { label: "Price", value: "Free to use" },
];

export default function VerifyPage() {
  return (
    <PageShell
      eyebrow="Company Verification"
      title="Official Hallcraft company information."
      intro="Use this page to confirm who Hallcraft is, how to reach us, what the product does and which parts of it are live today."
      meta={`Last updated ${site.lastUpdated}`}
    >
      <Section title="Company details">
        <dl className="grid gap-3 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="rounded-xl border border-[#e2dccf] bg-[#f8f4ea] p-4">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9a9488]">
                {item.label}
              </dt>
              <dd className="mt-1 break-words text-[12.5px] font-semibold text-[#111]">
                {item.href ? (
                  <a href={item.href} className="hover:underline">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="What Hallcraft does">
        <p>{site.description}</p>
        <p>
          It is used in a web browser at{" "}
          <a className={linkClass} href={site.url}>
            {site.url}
          </a>
          , with nothing to install. Plans are stored on the device they were made on.
        </p>
      </Section>

      <Section title="Live today">
        <Bullets items={liveProducts.map((product) => `${product.name}: ${product.copy}`)} />
      </Section>

      <Section title="Planned, not yet available">
        <Bullets items={plannedFeatures} />
      </Section>

      <Section title="How to confirm you are dealing with Hallcraft">
        <Bullets
          items={[
            `The official website is ${site.url}. The address without www redirects to it.`,
            `The official business email is ${site.email}, on the same domain as the website.`,
            `To check a message or an offer that uses our name, write to that address and ask us to confirm it.`,
          ]}
        />
      </Section>

      <p>
        <Link href="/about" className={linkClass}>
          Read about Hallcraft
        </Link>
        ,{" "}
        <Link href="/products" className={linkClass}>
          see the products
        </Link>{" "}
        or{" "}
        <Link href="/contact" className={linkClass}>
          contact us
        </Link>
        .
      </p>
    </PageShell>
  );
}

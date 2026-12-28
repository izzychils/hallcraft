import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { PageShell, Section, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "About | Hallcraft",
  path: "/about",
  description:
    "Hallcraft is a floor plan studio for events: draw the room, seat the guests and share an exact plan.", // "Hallcraft is a floor plan studio for events from Ivents: draw the room, seat the guests and share an exact plan.",
});

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="Every room only happens once. Plan it to the centimetre."
      intro={`Hallcraft is an event space design studio based in ${site.location}. It replaces the sketched layout on the back of a brief with a measured floor plan you can seat, check and share.`}
      meta={`${site.location}. Live now.`}
    >
      <Section title="What Hallcraft does">
        <p>
          Describe your event in plain language and AI generates a measured floor plan with tables,
          staging, bars and walkways already positioned. You can then refine the layout and the
          seating, and Hallcraft checks clearances as you go, so a layout that looks fine in
          a sketch does not fail on the night.
        </p>
        <p>
          AI assists throughout: from generating the first draft to suggesting optimal layouts,
          checking for spatial conflicts, and counting capacity automatically. The finished plan
          exports as an image, a PDF or a data file, so the venue, the caterer and the production team work from one version instead
          of three PDFs and a photograph of a whiteboard.
        </p>
      </Section>

      <Section title="Who it is for">
        <Bullets
          items={[
            "Event planners and producers who need a plan the venue will accept.",
            "Venues that want to see a measured layout before they agree to a booking.",
            "Caterers and production teams who need sight lines, access routes and clearances.",
            "Anyone planning a room that cannot be test-fitted before the day.",
          ]}
        />
      </Section>

      <Section title="How it is built">
        <p>
          Hallcraft combines AI with real measurements rather than decoration: a plan is only useful
          if the numbers are true. AI reads your brief and generates layouts using measured items that
          carry their footprint and clearance. Seats belong to tables, so the seat count always
          comes from the plan itself.
        </p>
        <p>
          AI assists with spatial reasoning, capacity counting, and safety checks while you maintain
          full control over the design. Hallcraft is live and runs in your browser: plans
          and seating stay on your device and are never uploaded.
        </p>
      </Section>

      <Section title="Who builds it">
        <p>
          {site.company} is built in {site.location}. For commercial enquiries, venue partnerships or a walkthrough of a real
          room, write to{" "}
          <a
            className="font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
          .
        </p>
      </Section>

      <p>
        <Link
          href="/products"
          className="font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]"
        >
          See what Hallcraft includes
        </Link>{" "}
        or{" "}
        <Link
          href="/contact"
          className="font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]"
        >
          contact the studio
        </Link>
        . Company details are on the{" "}
        <Link
          href="/verify"
          className="font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]"
        >
          verification page
        </Link>
        .
      </p>
    </PageShell>
  );
}

import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { PageShell, Section, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "Privacy Policy | Hallcraft",
  path: "/privacy",
  description: `How ${site.name} handles floor plans, guest lists and seating. Everything stays in your browser.`,
});

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Privacy Policy"
      title="A floor plan can name a person. We treat it that way."
      intro={`${site.name} runs in your browser, with no server-side storage of plans and no analytics service connected. This page explains exactly what that means for the plans and guest lists you build here.`}
      meta={`Last updated ${site.lastUpdated}`}
    >
      <Section title="Who we are">
        <p>
          {site.name} is operated from {site.location}. For any privacy question, or
          to ask that something be removed, write to{" "}
          <a
            className="font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
          .
        </p>
      </Section>

      <Section title="What is stored">
        <p>
          Floor plans, items, guests and seating assignments are kept in your browser's local
          storage on the device you used. Nothing is sent to a {site.name} server and no plan is
          uploaded anywhere.
        </p>
      </Section>

      <Section title="What we do not collect">
        <Bullets
          items={[
            "No analytics, advertising identifiers or tracking pixels.",
            "No payment or card details.",
            "No uploaded files are transmitted or stored.",
            "No guest list is shared with a venue unless you share the plan yourself.",
            "No location data beyond the address you type into the plan.",
          ]}
        />
      </Section>

      <Section title="Guest and attendee data">
        <p>
          Seating charts often include names, dietary needs or accessibility requirements - personal
          data about people who have not agreed to use our software. What
          you enter stays in the browser you entered it in, and leaves it only when you export a
          plan yourself.
        </p>
        <p>
          If you enter other people's details into a shared plan, you are responsible for having a
          basis to do so.
        </p>
      </Section>

      <Section title="Your choices">
        <p>
          Clear site data for this address in your browser settings to remove every plan and guest
          list stored there. To make a request about information you sent us by email, use the
          address above.
        </p>
      </Section>
    </PageShell>
  );
}

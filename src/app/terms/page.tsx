import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { PageShell, Section, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "Terms of Service | Hallcraft",
  path: "/terms",
  description: `The terms that apply to using ${site.name}, an event floor plan studio.`,
});

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Terms of Service"
      title="What you can expect from us, and what we expect from you."
      intro={`These terms govern your use of ${site.name}, an event space design studio. By using the site you accept them.`}
      meta={`Last updated ${site.lastUpdated}`}
    >
      <Section title="Who you are agreeing with">
        <p>
          {site.name} is operated from {site.location}. Where these terms say "we" or
          "us", that is {site.company}; "you" means the person or business using the site.
        </p>
      </Section>

      <Section title="The service today">
        <p>
          {site.name} is live and free to use. It runs in your browser with no server-side storage:
          plans, guest counts and seating live only on your device and disappear if you clear site
          data. No fee is charged and no service obligation is created by using it.
        </p>
      </Section>

      <Section title="A plan is not a safe structure">
        <p>
          {site.name} checks dimensions and clearances from the values you enter. It does not certify
          structural safety, fire capacity, licensing or accessibility compliance. A plan produced
          here still needs the venue's approval and, where required, a qualified professional's
          sign-off before the room is built.
        </p>
        <p>
          You are responsible for the accuracy of the room's measurements and of the items you place
          in it.
        </p>
      </Section>

      <Section title="Acceptable use">
        <Bullets
          items={[
            "Use the studio to plan events you are responsible for.",
            "Do not enter other people's personal data without a basis to do so.",
            "Do not attempt to disrupt, reverse engineer or overload the site or its infrastructure.",
            "Do not copy the library, design or code into another product without permission.",
            "Do not present a Hallcraft plan as a certified capacity or safety assessment.",
          ]}
        />
      </Section>

      <Section title="Accounts">
        <p>
          Accounts are stored in your browser and do not carry over to other devices. You are
          responsible for keeping credentials secure and for activity under your account, and you
          must tell us promptly if you believe access has been compromised.
        </p>
      </Section>

      <Section title="Intellectual property">
        <p>
          The {site.name} name, design, item library, copy and code belong to {site.company} or its
          licensors. Your plans, guest lists and photographs remain yours; you grant us only the
          permission needed to display and share them for you.
        </p>
      </Section>

      <Section title="Availability and changes">
        <p>
          The service is provided as is, without warranties of any kind. We may change, suspend or
          withdraw it at any time. We may update these terms; the date at the top of this page will
          change when we do.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>
          To the extent the law allows, {site.company} is not liable for indirect or consequential
          loss, lost profits, lost data or the outcome of an event planned with a layout produced
          here. Nothing limits liability that cannot lawfully be limited.
        </p>
      </Section>

      <Section title="Questions">
        <p>
          Contact{" "}
          <a
            className="font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>{" "}
          about these terms, or read the{" "}
          <a
            href="/privacy"
            className="font-semibold text-[#111] underline decoration-[#c9c1b0] underline-offset-2 hover:decoration-[#7d9a68]"
          >
            privacy policy
          </a>
          .
        </p>
      </Section>
    </PageShell>
  );
}

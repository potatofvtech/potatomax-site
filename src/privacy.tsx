import "./fonts";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Fill, LegalPage, Section } from "@/components/LegalPage";
import { SUPPORT_EMAIL } from "@/content";

// DRAFT. Fill in every [bracketed] blank and have it checked before you rely on it.
function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated={<Fill>date</Fill>}>
      <Section title="Who we are">
        <p>
          PotatoMax is made and sold by <Fill>your name or business name</Fill>. For anything about your data, email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </Section>

      <Section title="This website">
        <p>
          This site sets no cookies, runs no analytics, and has no forms. It is hosted on GitHub Pages. GitHub may
          log your IP address when you visit, for security. See{" "}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            GitHub's privacy statement
          </a>
          .
        </p>
      </Section>

      <Section title="When you buy">
        <p>
          Payments are handled by <a href="https://polar.sh">Polar</a>, which sells PotatoMax on our behalf. We never
          see your card details. From Polar we receive your name, email address, country and order details, which we
          use to send your license key, answer support questions and handle refunds. See{" "}
          <a href="https://polar.sh/legal/privacy">Polar's privacy policy</a>.
        </p>
      </Section>

      <Section title="The app">
        <p>
          <Fill>
            Say what the app sends over the internet, if anything, such as license or update checks. If it sends
            nothing, say that.
          </Fill>
        </p>
      </Section>

      <Section title="When you email us">
        <p>We keep your message and address so we can answer you and help with later questions.</p>
      </Section>

      <Section title="Your choices">
        <p>
          Email us to see the data we hold about you or to have it deleted. We answer within{" "}
          <Fill>number</Fill> days.
        </p>
      </Section>

      <Section title="Changes">
        <p>If this policy changes, we update the date at the top of this page.</p>
      </Section>
    </LegalPage>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Privacy />
  </StrictMode>,
);

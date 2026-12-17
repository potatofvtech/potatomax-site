import "./fonts";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Fill, LegalPage, Section } from "@/components/LegalPage";
import { PCS, PRICE, REFUND_DAYS, SUPPORT_EMAIL } from "@/content";

// DRAFT. Fill in every [bracketed] blank and have it checked before you rely on it.
function Terms() {
  return (
    <LegalPage title="Terms" updated={<Fill>date</Fill>}>
      <Section title="Who you're buying from">
        <p>
          PotatoMax is sold by <Fill>your name or business name</Fill>. By buying or using it, you agree to these
          terms.
        </p>
      </Section>

      <Section title="Your license">
        <ul>
          <li>
            One purchase of ${PRICE} lets you use PotatoMax on up to {PCS} PCs.
          </li>
          <li>The license is for you. Please don't share or resell it.</li>
          <li>Your purchase includes all future updates to PotatoMax at no extra charge.</li>
        </ul>
      </Section>

      <Section title="Refunds">
        <p>
          If PotatoMax isn't right for you, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> within{" "}
          {REFUND_DAYS} days of buying for a full refund.
        </p>
      </Section>

      <Section title="What the app changes">
        <p>
          PotatoMax changes Windows settings, but only the tweaks you choose. Settings can be switched back from
          inside the app. Cleanup tweaks delete files, such as temporary files and caches, and cannot be undone.
        </p>
      </Section>

      <Section title="No warranty">
        <p>
          PotatoMax is provided as is. To the extent the law allows, we make no promises that it will suit your
          needs or work on every PC, and our total liability to you is limited to the amount you paid.
        </p>
      </Section>

      <Section title="Governing law">
        <p>
          These terms are governed by the laws of <Fill>your country or state</Fill>.
        </p>
      </Section>

      <Section title="Changes">
        <p>If these terms change, we update the date at the top of this page.</p>
      </Section>
    </LegalPage>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Terms />
  </StrictMode>,
);

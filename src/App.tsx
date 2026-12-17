import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { BuyButton, BuyNote, Footer, Header, SkipLink, Toaster } from "@/components/chrome";
import { TweakDemo } from "@/components/TweakDemo";
import { CATEGORIES, FAQ, ONE_TIME_COUNT, PCS, PRICE, REFUND_DAYS, SUPPORT_EMAIL, TAGLINE, TWEAK_COUNT } from "@/content";

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Changes />
        <Faq />
        <Pricing />
        <Support />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 md:grid-cols-[1.05fr_1fr] md:pb-28 md:pt-16">
      <div>
        <h1 className="type-hero">{TAGLINE}</h1>
        <p className="type-lead mt-6 max-w-md">
          PotatoMax is a Windows app with {TWEAK_COUNT} tweaks that cut what runs behind your games. Each one says
          what it does in plain words. Turn on the ones you want, and switch any of them back later.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <BuyButton />
          <p className="text-sm text-muted-foreground">
            ${PRICE} once · {PCS} PCs · Windows only
          </p>
        </div>
        <BuyNote className="mt-4 max-w-md" />
      </div>
      <TweakDemo />
    </section>
  );
}

function Changes() {
  return (
    <section id="changes" aria-labelledby="changes-h" className="scroll-mt-6 border-y bg-muted/50">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="max-w-2xl">
          <h2 id="changes-h" className="type-section">
            {TWEAK_COUNT} tweaks, each in plain words.
          </h2>
          <p className="type-lead mt-4">
            Each tweak says what it does and what you give up. Don't like one? Switch it off and that setting goes
            back to how it was. The only exceptions are the {ONE_TIME_COUNT} one-time cleanups, because deleted files
            can't come back.
          </p>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
          {CATEGORIES.map((c) => (
            <li key={c.title} className="bg-card p-6 sm:p-7 sm:last:odd:col-span-2">
              <h3 className="flex items-baseline justify-between gap-3 text-lg font-semibold">
                {c.title}
                <span className="text-sm font-normal tabular-nums text-muted-foreground">{c.count} tweaks</span>
              </h3>
              <p className="mt-1 text-muted-foreground">{c.desc}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {c.examples.map((e) => (
                  <li key={e} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {e}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-h" className="scroll-mt-6">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_minmax(0,40rem)] md:py-28">
        <div className="max-w-md">
          <h2 id="faq-h" className="type-section">
            Is it safe?
          </h2>
          <p className="type-lead mt-4">What people ask before they change anything on their gaming PC.</p>
        </div>
        <div className="faq divide-y border-y">
          {FAQ.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-lg font-medium hover:text-primary-ink">
                {f.q}
              </summary>
              <p className="pb-5 pr-8 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const items = [
    "No subscription",
    `Use it on ${PCS} PCs`,
    "Lifetime updates",
    `Full refund within ${REFUND_DAYS} days`,
    "Windows only",
  ];
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="scroll-mt-6 border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_minmax(0,26rem)] md:py-28">
        <div className="max-w-md">
          <h2 id="pricing-h" className="type-section">
            One price. Pay it once.
          </h2>
          <p className="type-lead mt-4">
            No subscription and no tiers. You buy PotatoMax once and keep getting updates. Windows only.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-7 text-card-foreground sm:p-8">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-6xl tabular-nums">${PRICE}</span>
            <span className="text-muted-foreground">once</span>
          </p>
          <ul className="mt-6 space-y-3">
            {items.map((i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" />
                {i}
              </li>
            ))}
          </ul>
          <BuyButton className="mt-8 w-full" />
          <BuyNote className="mt-3" />
        </div>
      </div>
    </section>
  );
}

function Support() {
  async function copy() {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      toast.success(`Copied ${SUPPORT_EMAIL}`);
    } catch {
      toast.error(`Couldn't copy. The address is ${SUPPORT_EMAIL}`);
    }
  }
  return (
    <section id="support" aria-labelledby="support-h" className="scroll-mt-6 border-t">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <h2 id="support-h" className="type-section">
          Questions or a refund?
        </h2>
        <p className="type-lead mt-3">Email us. A person reads every message.</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex min-h-11 min-w-0 items-center text-xl [overflow-wrap:anywhere] underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            {SUPPORT_EMAIL}
          </a>
          <Button variant="outline" className="h-11" onClick={copy}>
            Copy address
          </Button>
        </div>
      </div>
    </section>
  );
}

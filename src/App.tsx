import { useEffect, useRef, useState } from "react";
import NumberFlow from "@number-flow/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { BuyButton, Footer, Header, SkipLink, Toaster } from "@/components/chrome";
import { TweakDemo } from "@/components/TweakDemo";
import { PCS, PRICE, REFUND_DAYS, SUPPORT_EMAIL, TAGLINE, TWEAK_COUNT } from "@/content";

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Count />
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
        <h1 className="font-display text-5xl leading-[1.02] text-balance sm:text-6xl lg:text-7xl">{TAGLINE}</h1>
        <p className="mt-6 max-w-md text-lg text-muted-foreground text-pretty">
          PotatoMax is a Windows app with {TWEAK_COUNT} tweaks. Turn on the ones you want. If one isn't for you,
          undo it.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <BuyButton />
          <p className="text-sm text-muted-foreground">
            ${PRICE} once, for {PCS} PCs
          </p>
        </div>
      </div>
      <TweakDemo />
    </section>
  );
}

function Count() {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(TWEAK_COUNT);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setValue(TWEAK_COUNT);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="count-h" className="border-y bg-muted/50">
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-6xl items-end gap-6 px-5 py-16 sm:px-8 md:grid-cols-[auto_1fr] md:gap-14 md:py-20"
      >
        <p aria-hidden="true" className="font-display text-[7rem] leading-[0.8] text-primary-ink sm:text-[10rem]">
          <NumberFlow value={value} />
        </p>
        <div className="max-w-lg pb-2">
          <h2 id="count-h" className="font-display text-3xl text-balance sm:text-4xl">
            {TWEAK_COUNT} tweaks. Every one can be undone.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Nothing PotatoMax changes is permanent. Trying a tweak costs you nothing, because you can always switch
            it back.
          </p>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const items = [
    `Use it on ${PCS} PCs`,
    "Lifetime updates",
    `Full refund within ${REFUND_DAYS} days`,
  ];
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="scroll-mt-6">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_minmax(0,26rem)] md:py-28">
        <div className="max-w-md">
          <h2 id="pricing-h" className="font-display text-4xl text-balance sm:text-5xl">
            One price. Pay it once.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            No subscription and no tiers. You buy PotatoMax and keep getting updates.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-7 text-card-foreground sm:p-8">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-6xl">${PRICE}</span>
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
        <h2 id="support-h" className="font-display text-3xl sm:text-4xl">
          Questions or a refund?
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">Email us. A person reads every message.</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex min-h-11 items-center text-xl underline decoration-1 underline-offset-4 hover:decoration-2"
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

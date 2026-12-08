import { Button } from "@/components/ui/button";
import { BUY_HREF, HAS_STORE, PRICE, SUPPORT_EMAIL } from "@/content";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Toaster as Sonner } from "sonner";

export function BuyButton({ className }: { className?: string }) {
  const label = HAS_STORE ? `Buy for $${PRICE}` : "Email us to buy";
  return (
    <Button asChild size="lg" className={className}>
      <a href={BUY_HREF}>{label}</a>
    </Button>
  );
}

// Says what the buy button does while it is still a mailto link, and gives the address
// for PCs with no email app, where clicking the button does nothing. Hidden once STORE_URL is set.
export function BuyNote({ className }: { className?: string }) {
  if (HAS_STORE) return null;
  return (
    <p className={cn("text-sm text-muted-foreground [overflow-wrap:anywhere]", className)}>
      The button opens your email app. If nothing opens, write to{" "}
      <span className="select-all text-foreground">{SUPPORT_EMAIL}</span>.
    </p>
  );
}

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-3"
    >
      Skip to content
    </a>
  );
}

export function Header({ home = true }: { home?: boolean }) {
  const base = home ? "" : "./";
  const navLink =
    "inline-flex min-h-11 items-center px-3 text-sm text-muted-foreground hover:text-foreground transition-colors";
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
      <a href={home ? "#main" : "./"} className="font-display -ml-1 inline-flex min-h-11 items-center px-1 text-xl">
        PotatoMax
      </a>
      <nav aria-label="Main" className="flex items-center gap-1">
        <a href={`${base}#pricing`} className={cn(navLink, "hidden sm:inline-flex")}>
          Pricing
        </a>
        <a href={`${base}#faq`} className={cn(navLink, "hidden sm:inline-flex")}>
          Is it safe?
        </a>
        <a href={`${base}#support`} className={cn(navLink, "hidden sm:inline-flex")}>
          Support
        </a>
        <BuyButton className="ml-2" />
      </nav>
    </header>
  );
}

export function Footer() {
  const link = "inline-flex min-h-11 items-center [overflow-wrap:anywhere] hover:text-foreground transition-colors";
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 PotatoMax</p>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <a className={link} href="./privacy.html">
              Privacy policy
            </a>
          </li>
          <li>
            <a className={link} href="./terms.html">
              Terms
            </a>
          </li>
          <li>
            <a className={link} href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export function Toaster() {
  // On phones, toasts span the bottom of the screen; showing one at a time keeps them off the demo's rows.
  const [narrow, setNarrow] = useState(() => matchMedia("(max-width: 639px)").matches);
  useEffect(() => {
    const mq = matchMedia("(max-width: 639px)");
    const on = () => setNarrow(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return (
    <Sonner
      theme="dark"
      // Bottom-right on desktop keeps toasts off the demo and the text. On phones Sonner
      // pins them to the bottom edge; the demo's controls sit at its top, so nothing is hidden.
      position="bottom-right"
      visibleToasts={narrow ? 1 : 3}
      toastOptions={{
        style: {
          background: "var(--card)",
          color: "var(--card-foreground)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          fontFamily: "var(--ff-body)",
        },
        actionButtonStyle: {
          background: "var(--primary)",
          color: "var(--primary-foreground)",
          height: "32px",
          padding: "0 14px",
          fontSize: "14px",
        },
      }}
    />
  );
}

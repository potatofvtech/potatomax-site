import type { ReactNode } from "react";
import { Footer, Header, SkipLink } from "@/components/chrome";

export function LegalPage({ title, updated, children }: { title: string; updated: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <Header home={false} />
      <main id="main" className="mx-auto w-full max-w-2xl flex-1 px-5 pb-24 pt-10 sm:px-8 md:pt-16">
        <h1 className="font-display text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-3 text-muted-foreground">Last updated: {updated}</p>
        <div className="mt-12 space-y-10 leading-relaxed [&_a]:underline [&_a]:underline-offset-4 [&_h2]:font-display [&_h2]:text-2xl [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-3 [&_ul]:mt-3 [&_ul]:space-y-2">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

// A blank the site owner still has to fill in. Shown in brackets on purpose so it can't slip through unnoticed.
export function Fill({ children }: { children: ReactNode }) {
  return <mark className="rounded-sm bg-primary/20 px-1 text-foreground">[{children}]</mark>;
}

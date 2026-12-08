import { useRef, useState } from "react";
import NumberFlow from "@number-flow/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SAMPLE_TWEAKS, TWEAK_COUNT } from "@/content";

type Tweak = (typeof SAMPLE_TWEAKS)[number];

export function TweakDemo() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  // Mirrors `on` so a toast's Undo, clicked seconds later, acts on the current state, not the state it was made in.
  const live = useRef(on);
  live.current = on;
  const applied = SAMPLE_TWEAKS.filter((t) => on[t.id]).length;

  function toggle(t: Tweak, next: boolean) {
    if (!!live.current[t.id] === next) return;
    live.current = { ...live.current, [t.id]: next };
    setOn(live.current);
    // One toast per tweak: flipping a switch quickly replaces its toast instead of stacking new ones.
    if (next) {
      toast(`Applied: ${t.name}`, {
        id: t.id,
        action: { label: "Undo", onClick: () => toggle(t, false) },
      });
    } else {
      // Sonner keeps the replaced toast's options, so the Undo button has to be cleared by hand.
      toast(`Undone: ${t.name}`, { id: t.id, action: undefined });
    }
  }

  function undoAll() {
    const count = SAMPLE_TWEAKS.filter((t) => live.current[t.id]).length;
    if (count === 0) return;
    SAMPLE_TWEAKS.forEach((t) => toast.dismiss(t.id));
    live.current = {};
    setOn({});
    toast(`Undid ${count} ${count === 1 ? "tweak" : "tweaks"}`, { id: "undo-all" });
  }

  return (
    <figure className="w-full">
      <div className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-[0_1px_0_var(--border),0_18px_40px_-24px_rgb(0_0_0/0.35)]">
        <div className="flex items-center justify-between border-b bg-muted/60 pl-4 text-sm">
          <span className="font-medium">PotatoMax</span>
          {/* Drawn to match Windows 11's caption buttons: 10px glyphs, 1px stroke. Decorative only. */}
          <span aria-hidden="true" className="flex text-muted-foreground">
            <svg className="h-9 w-11 p-[13px_17px]" viewBox="0 0 10 10" fill="none" stroke="currentColor">
              <path d="M0 5.5h10" />
            </svg>
            <svg className="h-9 w-11 p-[13px_17px]" viewBox="0 0 10 10" fill="none" stroke="currentColor">
              <rect x="0.5" y="0.5" width="9" height="9" rx="1" />
            </svg>
            <svg className="h-9 w-11 p-[13px_17px]" viewBox="0 0 10 10" fill="none" stroke="currentColor">
              <path d="M0.5 0.5l9 9M9.5 0.5l-9 9" />
            </svg>
          </span>
        </div>

        <ul className="divide-y">
          {SAMPLE_TWEAKS.map((t) => (
            <li key={t.id}>
              <label
                htmlFor={`tw-${t.id}`}
                className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-4 py-3 hover:bg-muted/40"
              >
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <span className="block font-medium leading-snug">{t.name}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{t.desc}</span>
                </span>
                <Switch
                  id={`tw-${t.id}`}
                  checked={!!on[t.id]}
                  onCheckedChange={(v) => toggle(t, v)}
                />
              </label>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between gap-4 border-t bg-muted/40 px-4 py-3 text-sm">
          <p>
            <span aria-hidden="true"><NumberFlow value={applied} className="font-semibold tabular-nums" /> applied</span>
            <span className="sr-only" aria-live="polite">{applied} applied</span>
          </p>
          <Button variant="outline" className="h-11" onClick={undoAll} disabled={applied === 0}>
            Undo all
          </Button>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        Try it. Five sample tweaks, not the app's real screen. PotatoMax has {TWEAK_COUNT}.
      </figcaption>
    </figure>
  );
}

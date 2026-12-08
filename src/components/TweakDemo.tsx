import { useState } from "react";
import NumberFlow from "@number-flow/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SAMPLE_TWEAKS, TWEAK_COUNT } from "@/content";

type Tweak = (typeof SAMPLE_TWEAKS)[number];

export function TweakDemo() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const applied = SAMPLE_TWEAKS.filter((t) => on[t.id]).length;

  function toggle(t: Tweak, next: boolean) {
    setOn((prev) => ({ ...prev, [t.id]: next }));
    if (next) {
      toast(`Applied: ${t.name}`, {
        action: { label: "Undo", onClick: () => toggle(t, false) },
      });
    } else {
      toast(`Undone: ${t.name}`);
    }
  }

  function undoAll() {
    const count = applied;
    setOn({});
    toast(`Undid ${count} ${count === 1 ? "tweak" : "tweaks"}`);
  }

  return (
    <figure className="w-full">
      <div className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-[0_1px_0_var(--border),0_18px_40px_-24px_rgb(0_0_0/0.35)]">
        <div className="flex items-center justify-between border-b bg-muted/60 pl-4 text-sm">
          <span className="font-medium">PotatoMax</span>
          <span aria-hidden="true" className="flex text-muted-foreground">
            <span className="grid h-9 w-11 place-items-center">&#x2500;</span>
            <span className="grid h-9 w-11 place-items-center">&#x25A1;</span>
            <span className="grid h-9 w-11 place-items-center">&#x2715;</span>
          </span>
        </div>

        <ul className="divide-y">
          {SAMPLE_TWEAKS.map((t) => (
            <li key={t.id}>
              <label
                htmlFor={`tw-${t.id}`}
                className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-4 hover:bg-muted/40"
              >
                <span className="font-label text-[0.95rem]">{t.name}</span>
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

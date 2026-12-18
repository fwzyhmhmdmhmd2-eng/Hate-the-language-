import type { ReactNode } from "react";

import { dodoSvg, type DodoMood } from "@/lib/hate/dodo-svg";
import { cn } from "@/lib/utils";

export function Dodo({ mood = "sleepy", className }: { mood?: DodoMood; className?: string }) {
  return (
    <span
      className={cn("dodo-breathe inline-block shrink-0 [&>svg]:block [&>svg]:size-full", className)}
      dangerouslySetInnerHTML={{ __html: dodoSvg(mood) }}
    />
  );
}

/** Dodo with a speech bubble. Mirrors itself in right-to-left languages. */
export function DodoSays({
  mood = "sleepy",
  children,
  size = "md",
}: {
  mood?: DodoMood;
  children: ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <div className="flex items-end gap-2">
      <Dodo mood={mood} className={size === "lg" ? "size-28 sm:size-36" : "size-20"} />
      <p
        aria-live="polite"
        className="mb-3 min-w-0 flex-1 rounded-3xl rounded-es-md border border-border bg-card px-4 py-3 text-[0.95rem] leading-relaxed shadow-cozy"
      >
        {children}
      </p>
    </div>
  );
}

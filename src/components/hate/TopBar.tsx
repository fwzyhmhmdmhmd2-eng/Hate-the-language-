import { Volume2, VolumeX } from "lucide-react";

import { Dodo } from "./Dodo";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { NATIVE_NAMES, t, targetName } from "@/lib/hate/i18n";
import type { Native } from "@/lib/hate/types";

const NATIVES: Native[] = ["ar", "es"];

export function TopBar({
  native,
  muted,
  onNative,
  onToggleMute,
}: {
  native: Native;
  muted: boolean;
  onNative: (n: Native) => void;
  onToggleMute: () => void;
}) {
  const dir = native === "ar" ? "rtl" : "ltr";
  return (
    <header className="border-b border-border bg-card/70 backdrop-blur-sm">
      <div className="mx-auto flex max-w-2xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Dodo mood="sleepy" className="size-10" />
            <div className="min-w-0">
              <p dir="ltr" className="font-display text-xl leading-none font-bold tracking-tight text-start">
                Hatethe<span className="text-terracotta">language</span>
              </p>
              <p className="mt-1 truncate text-xs text-muted-foreground">{t("tagline", native)}</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="size-9 shrink-0 rounded-full sm:hidden"
            aria-label={t(muted ? "unmuteSound" : "muteSound", native)}
            aria-pressed={muted}
            onClick={onToggleMute}
          >
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </Button>
        </div>
        <div className="flex items-end gap-2">
          <label className="grid flex-1 gap-1 text-xs font-semibold text-muted-foreground">
            {t("iSpeak", native)}
            <Select dir={dir} value={native} onValueChange={(v) => onNative(v as Native)}>
              <SelectTrigger className="h-9 rounded-full bg-background text-sm text-foreground" aria-label={t("iSpeak", native)}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {NATIVES.map((n) => (
                  <SelectItem key={n} value={n}>
                    {NATIVE_NAMES[n]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>
          <div className="grid flex-1 gap-1 text-xs font-semibold text-muted-foreground">
            {t("forced", native)}
            <span className="flex h-9 items-center rounded-full bg-sage-soft px-3 text-sm whitespace-nowrap text-foreground">
              {targetName("en", native)}
            </span>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="hidden size-9 shrink-0 rounded-full sm:inline-flex"
            aria-label={t(muted ? "unmuteSound" : "muteSound", native)}
            aria-pressed={muted}
            onClick={onToggleMute}
          >
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </Button>
        </div>
      </div>
    </header>
  );
}

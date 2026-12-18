import { Trash2 } from "lucide-react";

import { SpeakButton } from "./ReadSteps";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { t } from "@/lib/hate/i18n";
import { loc, type Native, type PocketItem } from "@/lib/hate/types";

export function PocketModal({
  open,
  onOpenChange,
  items,
  native,
  onRemove,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: PocketItem[];
  native: Native;
  onRemove: (id: string) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto rounded-3xl bg-card sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-bold">
            📓 {t("pocketOpen", native)}
          </DialogTitle>
        </DialogHeader>

        {items.length === 0 ? (
          <p className="rounded-2xl bg-muted p-6 text-center text-sm text-muted-foreground">
            {t("pocketEmpty", native)}
          </p>
        ) : (
          <ul className="grid gap-3 pt-2">
            {items.map((item) => (
              <li
                key={item.id}
                className="grid gap-1.5 rounded-2xl border border-border bg-background p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="mb-1 inline-block rounded-full bg-sage-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">
                      {item.kind === "vocab" ? t("vocabTitle", native) : t("step1", native)}
                    </span>
                    <p dir="ltr" className="font-display text-base leading-snug font-bold text-start">
                      {item.text}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <SpeakButton text={item.text} target="en" native={native} />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full text-muted-foreground hover:text-destructive"
                      aria-label={t("pocketRemoveAria", native)}
                      onClick={() => onRemove(item.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
                {loc(item.translation, native) && (
                  <p className="text-sm font-semibold text-terracotta">
                    {loc(item.translation, native)}
                  </p>
                )}
                {item.example && (
                  <p dir="ltr" className="text-start text-xs text-muted-foreground italic">
                    {item.example}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </DialogContent>
    </Dialog>
  );
}

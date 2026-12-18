import { toast } from "sonner";

import { DodoSays } from "./Dodo";
import type { UpdateSession } from "./Session";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { demoFeedback } from "@/lib/hate/build-scene";
import { t } from "@/lib/hate/i18n";
import { playChime } from "@/lib/hate/sound";
import type { Native, SessionState } from "@/lib/hate/types";

const MOOD = { great: "impressed", ok: "sarcastic", oops: "bored" } as const;

export function WritingStep({
  session,
  native,
  update,
}: {
  session: SessionState;
  native: Native;
  update: UpdateSession;
}) {
  const { scene, writing, feedback } = session;

  const submit = () => {
    const text = writing.trim().slice(0, 600);
    if (!text) {
      toast(t("writeFirst", native));
      return;
    }
    const base = demoFeedback(text, scene, native);
    const hasCap = /^[A-Z]/.test(text);
    const hasEnd = /[.!?]$/.test(text);
    const tip =
      base.verdict !== "oops" && (!hasCap || !hasEnd)
        ? native === "ar"
          ? " ملاحظة صغيرة: ابدأ بحرف كبير وانهِ الجملة بنقطة أو علامة تعجب."
          : " Pequeño tip: empieza con mayúscula y termina con punto o exclamación."
        : "";
    playChime();
    update((s) => ({
      ...s,
      feedback: { ...base, comment: `${base.comment}${tip}`, demo: false },
    }));
  };

  return (
    <section className="grid gap-4">
      <DodoSays mood="sarcastic">{t("s4Dodo", native)}</DodoSays>

      {scene.vocab.length > 0 && (
        <div className="grid gap-2">
          <p className="text-xs font-bold text-muted-foreground">{t("vocabChips", native)}</p>
          <ul dir="ltr" className="flex flex-wrap gap-1.5">
            {scene.vocab.map((v) => (
              <li key={v.term} className="rounded-full bg-sage-soft px-3 py-1 text-sm font-semibold">
                {v.term}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Textarea
        dir="ltr"
        value={writing}
        maxLength={600}
        onChange={(e) => update((s) => ({ ...s, writing: e.target.value }))}
        placeholder={t("writePlaceholder", native)}
        aria-label={t("step4", native)}
        className={`min-h-28 rounded-3xl bg-card p-4 text-base ${native === "ar" ? "placeholder:text-right" : ""}`}
      />
      <Button variant="secondary" className="h-12 rounded-full text-base font-bold" onClick={submit}>
        {t("askDodo", native)}
      </Button>

      {feedback && (
        <div className="grid gap-3">
          <DodoSays mood={MOOD[feedback.verdict]}>{feedback.comment}</DodoSays>
        </div>
      )}
    </section>
  );
}

import { Download, Lock, RefreshCw, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

import { DodoSays } from "./Dodo";
import { Button } from "@/components/ui/button";
import { canShareFile, downloadBlob, renderCertificate, shareBlob } from "@/lib/hate/certificate";
import { tipAt, type DodoSecret } from "@/lib/hate/extras";
import { t, targetName } from "@/lib/hate/i18n";
import { playFanfare } from "@/lib/hate/sound";
import type { Native, SessionState } from "@/lib/hate/types";

const FILE = "hatethelanguage-survival-card.png";

export function Certificate({
  session,
  native,
  secret,
  onHome,
}: {
  session: SessionState;
  native: Native;
  secret: DodoSecret;
  onHome: () => void;
}) {
  const { scene } = session;
  const [card, setCard] = useState<{ blob: Blob; url: string } | null>(null);
  const [tipIdx, setTipIdx] = useState<number>(() => Math.floor(Math.random() * 4));

  useEffect(() => {
    playFanfare();
  }, []);

  useEffect(() => {
    let url = "";
    let cancelled = false;
    void renderCertificate({
      title: t("certTitle", native),
      quote: scene.quote,
      line: t("certLine", native, { lang: targetName(scene.target, native) }),
      date: new Date().toLocaleDateString(native === "ar" ? "ar" : "es", { dateStyle: "long" }),
      rtl: native === "ar",
    }).then((blob) => {
      if (cancelled) return;
      url = URL.createObjectURL(blob);
      setCard({ blob, url });
    });
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [native, scene.quote, scene.target]);

  return (
    <section className="grid gap-5">
      <DodoSays mood="impressed" size="lg">
        {t("certDodo", native)}
      </DodoSays>

      <div className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl shadow-cozy">
        {card ? (
          <img
            src={card.url}
            alt={t("certAlt", native)}
            width={1080}
            height={1350}
            referrerPolicy="no-referrer"
            className="block h-auto w-full"
          />
        ) : (
          <div className="grid aspect-[4/5] place-items-center bg-sage-soft p-6 text-center text-sm text-muted-foreground">
            {t("certMaking", native)}
          </div>
        )}
      </div>

      {/* Rotating Sarcastic Real-World Tip (kept ONLY on Certificate) */}
      <div className="grid gap-2 rounded-3xl border-2 border-dashed border-sage bg-sage-soft/60 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wide text-terracotta uppercase">
            💡 {t("tipLabel", native)}
          </span>
          <button
            type="button"
            onClick={() => setTipIdx((i) => i + 1)}
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold text-muted-foreground hover:text-foreground"
          >
            <RefreshCw className="size-3" /> {t("tipNext", native)}
          </button>
        </div>
        <p className="text-sm leading-relaxed font-semibold text-foreground">{tipAt(native, tipIdx)}</p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Button className="h-12 rounded-full text-base" disabled={!card} onClick={() => card && downloadBlob(card.blob, FILE)}>
          <Download /> {t("download", native)}
        </Button>
        <Button
          variant="secondary"
          className="h-12 rounded-full text-base font-bold"
          disabled={!card}
          onClick={() => {
            if (!card) return;
            if (canShareFile(card.blob, FILE)) void shareBlob(card.blob, FILE, "Hatethelanguage");
            else downloadBlob(card.blob, FILE);
          }}
        >
          <Share2 /> {t("share", native)}
        </Button>
      </div>

      {/* Locked Tomorrow's Mystery Card */}
      <div className="grid gap-2 rounded-3xl border-2 border-dashed border-terracotta/70 bg-terracotta-soft/60 p-5 text-center shadow-cozy">
        <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-card shadow-sm">
          <Lock className="size-5 text-terracotta" />
        </div>
        <h3 className="font-display text-lg font-bold text-foreground">{t("mysteryTitle", native)}</h3>
        <p className="text-sm font-bold text-foreground">{secret.teaser[native]}</p>
        <p className="text-xs text-muted-foreground">{t("mysteryHint", native)}</p>
      </div>

      <Button variant="ghost" className="h-11 rounded-full" onClick={onHome}>
        {t("backHome", native)}
      </Button>
    </section>
  );
}

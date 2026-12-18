import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

import { Dodo } from "@/components/hate/Dodo";
import { Home } from "@/components/hate/Home";
import { MemoryCheck } from "@/components/hate/MemoryCheck";
import { Session, type UpdateSession } from "@/components/hate/Session";
import { TopBar } from "@/components/hate/TopBar";
import { t } from "@/lib/hate/i18n";
import { stopSpeaking } from "@/lib/hate/speech";
import { newSession, useAppState } from "@/lib/hate/store";
import { loc, type Scene } from "@/lib/hate/types";

const TITLE = "Hatethelanguage — Hate the language, learn it lazily, you lazy!";
const DESCRIPTION =
  "Hate the language, learn it lazily, you lazy! Learn English in 20 cozy minutes with Dodo, explained in Arabic or Spanish. 100% browser-based, no sign-up.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "/og-image.jpg" },
    ],
  }),
  component: Index,
});

function Index() {
  const {
    state,
    setState,
    ready,
    wasAbsent,
    pastVocab,
    addPastVocab,
    pocket,
    togglePocket,
    removePocket,
    isSaved,
    streak,
    isStreakPaused,
    mystery,
    currentSecret,
    isMysteryReadyToUnlock,
    recordSessionComplete,
    revealMystery,
  } = useAppState();
  const [inSession, setInSession] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const { native } = state;

  useEffect(() => {
    document.documentElement.lang = native;
    document.documentElement.dir = native === "ar" ? "rtl" : "ltr";
  }, [native]);

  const update = useCallback<UpdateSession>(
    (fn) => setState((s) => (s.session ? { ...s, session: fn(s.session) } : s)),
    [setState],
  );

  const hasQuizWords = pastVocab.some((v) => v.term.trim() && loc(v.meaning, native).trim());

  const start = (scene: Scene) => {
    window.scrollTo({ top: 0 });
    setState((s) => ({ ...s, target: scene.target, session: newSession(scene) }));
    setShowQuiz(hasQuizWords);
    setInSession(true);
  };

  const leave = () => {
    stopSpeaking();
    window.scrollTo({ top: 0 });
    setShowQuiz(false);
    setInSession(false);
  };

  if (!ready)
    return (
      <main className="grid min-h-screen place-items-center bg-background">
        <Dodo mood="asleep" className="size-32" />
      </main>
    );

  return (
    <div className="min-h-screen bg-background">
      <TopBar
        native={native}
        muted={Boolean(state.muted)}
        onNative={(n) => setState((s) => ({ ...s, native: n }))}
        onToggleMute={() => setState((s) => ({ ...s, muted: !s.muted }))}
      />
      <main className="mx-auto max-w-2xl px-4 pt-6 pb-16">
        <h1 className="sr-only">{TITLE}</h1>
        {inSession && state.session ? (
          showQuiz ? (
            <MemoryCheck
              pastVocab={pastVocab}
              native={native}
              onDone={() => {
                window.scrollTo({ top: 0 });
                setShowQuiz(false);
              }}
            />
          ) : (
            <Session
              session={state.session}
              native={native}
              secret={currentSecret}
              voiceGender={state.voiceGender ?? "female"}
              onVoiceGender={(g) => setState((s) => ({ ...s, voiceGender: g }))}
              update={update}
              isSaved={isSaved}
              onTogglePocket={togglePocket}
              onQuit={leave}
              onComplete={() => {
                if (state.session?.scene.vocab.length) {
                  addPastVocab(state.session.scene.vocab);
                }
                recordSessionComplete();
                setState((s) =>
                  s.session ? { ...s, completed: s.completed + 1, session: { ...s.session, done: true } } : s,
                );
              }}
              onHome={() => {
                setState((s) => ({ ...s, session: null }));
                leave();
              }}
            />
          )
        ) : (
          <Home
            state={state}
            wasAbsent={wasAbsent}
            pocket={pocket}
            streak={streak}
            isStreakPaused={isStreakPaused}
            mystery={mystery}
            currentSecret={currentSecret}
            isMysteryReadyToUnlock={isMysteryReadyToUnlock}
            onRevealMystery={revealMystery}
            onRemovePocket={removePocket}
            onStart={start}
            onResume={() => {
              window.scrollTo({ top: 0 });
              setShowQuiz(false);
              setInSession(true);
            }}
            onDiscard={() => setState((s) => ({ ...s, session: null }))}
          />
        )}
      </main>
    </div>
  );
}

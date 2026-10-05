"use client";

import {
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { format } from "@/lib/format";
import { getLenis } from "@/components/motion/smooth-scroll";
import {
  areaGroups,
  initialState,
  parseState,
  readStorage,
  scoreOf,
  writeStorage,
  type Answer,
  type CheckCopy,
  type QualifyKey,
  type QuizState,
} from "./quiz-model";
import { QuestionsView } from "./questions-view";
import { QualifyView } from "./qualify-view";
import { ResultView } from "./result-view";
import styles from "./check.module.css";

type Props = {
  copy: CheckCopy;
  form: Dictionary["form"];
  locale: Locale;
  /** First answer given on the homepage teaser (?q1=), to start at question 2. */
  initialQ1: Answer | null;
  privacyHref: string;
  labels: { region: string; whatsapp: string };
  /** Anchor target for the intro's start link. */
  id?: string;
};

const ease = [0.16, 1, 0.3, 1] as const;

// sessionStorage has no change events within a tab; the snapshot is re-read on render.
const subscribe = () => () => {};
const serverSnapshot = () => null;

const keyToAnswer: Record<string, Answer> = { "1": "yes", y: "yes", "2": "no", n: "no", "3": "unsure" };

/**
 * Once the visitor answers here, the teaser's ?q1= has done its job. Dropping it
 * from the address means a reload restores the saved run (even a finished one)
 * instead of starting again at question two.
 */
function forgetTeaserAnswer() {
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("q1")) return;
    url.searchParams.delete("q1");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  } catch {
    // Some embedded browsers block history changes; a reload then simply starts at question two.
  }
}

/**
 * The marketing health check: ten questions, three qualifying questions, a
 * result. State lives in this component and is mirrored to sessionStorage so a
 * reload or a detour does not lose progress. The server renders the first
 * screen; restoring a saved run happens right after hydration.
 */
export function HealthCheck({
  copy,
  form,
  locale,
  initialQ1,
  privacyHref,
  labels,
  id = "check-quiz",
}: Props) {
  const total = copy.questions.length;
  const reduce = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLElement>(null);

  const groups = useMemo(() => areaGroups(copy.questions), [copy.questions]);
  const fresh = useMemo(() => initialState(total, initialQ1), [total, initialQ1]);
  const optionCounts = useMemo(
    () => ({
      business: copy.qualify.business.options.length,
      goal: copy.qualify.goal.options.length,
      who: copy.qualify.who.options.length,
    }),
    [copy.qualify],
  );

  const saved = useSyncExternalStore(subscribe, readStorage, serverSnapshot);
  const restored = useMemo(() => {
    const parsed = parseState(saved, total, optionCounts);
    if (!parsed) return null;
    // An answer from the teaser starts a new run, unless it continues the same unfinished one.
    if (initialQ1 && (parsed.answers[0] !== initialQ1 || parsed.view !== "questions")) return null;
    return parsed;
  }, [saved, total, optionCounts, initialQ1]);

  /** Set once the visitor acts in this visit; until then the saved or fresh state shows. */
  const [local, setLocal] = useState<QuizState | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [flash, setFlash] = useState<{ answer: Answer; n: number } | null>(null);

  const state = local ?? restored ?? fresh;
  const interacted = local !== null;

  function commit(next: QuizState) {
    setLocal(next);
    writeStorage(next);
    if (initialQ1) forgetTeaserAnswer();
  }

  /** Bring the top of the quiz back into view when the screen changes (qualify, result, retake). */
  function scrollToStage() {
    const stage = stageRef.current;
    if (!stage) return;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (Math.abs(stage.getBoundingClientRect().top - padding) < 8) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(stage, { immediate: reduce });
    else stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  function answer(value: Answer) {
    if (state.view !== "questions") return;
    const answers = state.answers.slice();
    answers[state.index] = value;
    const last = state.index >= total - 1;
    setDirection(1);
    setFlash((previous) => ({ answer: value, n: (previous?.n ?? 0) + 1 }));
    commit({
      ...state,
      answers,
      index: last ? state.index : state.index + 1,
      view: last ? "qualify" : "questions",
    });
    if (last) scrollToStage();
  }

  function back() {
    setDirection(-1);
    setFlash(null);
    if (state.view === "qualify") {
      commit({ ...state, view: "questions", index: total - 1 });
      scrollToStage();
    } else if (state.index > 0) {
      commit({ ...state, index: state.index - 1 });
    }
  }

  function choose(key: QualifyKey, option: number) {
    commit({ ...state, qualify: { ...state.qualify, [key]: option } });
  }

  function seeResult() {
    setDirection(1);
    commit({ ...state, view: "result" });
    scrollToStage();
  }

  function retake() {
    setDirection(1);
    setFlash(null);
    setLocal(initialState(total));
    writeStorage(null);
    scrollToStage();
  }

  // Keyboard: 1/2/3 and Y/N answer while the quiz is on screen and no field has focus.
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (state.view !== "questions") return;
    if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable]")) return;
    const value = keyToAnswer[event.key.toLowerCase()];
    const stage = stageRef.current;
    if (!value || !stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.bottom < 120 || rect.top > window.innerHeight - 120) return;
    event.preventDefault();
    answer(value);
  });

  useEffect(() => {
    const handler = (event: KeyboardEvent) => onKeyDown(event);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Arriving from the homepage teaser with the first answer: continue where they left off.
  const arrive = useEffectEvent(() => {
    scrollToStage();
    stageRef.current?.querySelector<HTMLElement>("[data-step-heading]")?.focus({ preventScroll: true });
  });

  useEffect(() => {
    if (!initialQ1) return;
    const timer = window.setTimeout(() => arrive(), 160);
    return () => window.clearTimeout(timer);
  }, [initialQ1]);

  const score = scoreOf(state.answers);
  const announcement =
    state.view === "questions"
      ? format(copy.progress, { n: state.index + 1, total })
      : state.view === "qualify"
        ? copy.qualify.title
        : `${copy.result.title}: ${score} ${copy.result.outOf}`;

  // Same resting state either way, so hydration never sees a style mismatch.
  const screen = reduce
    ? {
        initial: { opacity: 0, y: 0 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 0 },
        transition: { duration: 0.2 },
      }
    : {
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -24, transition: { duration: 0.3, ease } },
        transition: { duration: 0.6, ease },
      };

  return (
    <section ref={stageRef} id={id} aria-label={labels.region} className={`page-x ${styles.stage}`}>
      <p aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {state.view === "questions" ? (
          <motion.div key="questions" {...screen}>
            <QuestionsView
              copy={copy}
              groups={groups}
              state={state}
              direction={direction}
              flash={flash}
              interacted={interacted}
              reduce={reduce}
              onAnswer={answer}
              onBack={back}
            />
          </motion.div>
        ) : state.view === "qualify" ? (
          <motion.div key="qualify" {...screen}>
            <QualifyView
              copy={copy}
              groups={groups}
              state={state}
              interacted={interacted}
              reduce={reduce}
              onChoose={choose}
              onBack={back}
              onSubmit={seeResult}
            />
          </motion.div>
        ) : (
          <motion.div key="result" {...screen}>
            <ResultView
              copy={copy}
              form={form}
              locale={locale}
              groups={groups}
              state={state}
              interacted={interacted}
              reduce={reduce}
              privacyHref={privacyHref}
              whatsappLabel={labels.whatsapp}
              onRetake={retake}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

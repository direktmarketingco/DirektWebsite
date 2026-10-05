import { useEffect, useId } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { Arrow } from "@/components/ui/arrow";
import { format } from "@/lib/format";
import {
  answerKeys,
  type Answer,
  type AreaGroup,
  type AreaKey,
  type CheckCopy,
  type QuizState,
} from "./quiz-model";
import { Progress } from "./progress";
import styles from "./check.module.css";

const ease = [0.16, 1, 0.3, 1] as const;

const shortcuts: Record<Answer, string> = { yes: "1 Y", no: "2 N", unsure: "3" };

/**
 * Rolls through a mask: forward rises up, back drops down. Reduced motion
 * crossfades instead. The resting state is identical in both, so the server
 * markup matches whatever the visitor's setting turns out to be.
 */
function rollVariants(reduce: boolean): Variants {
  const center = { y: "0%", opacity: 1 };
  if (reduce) {
    return { enter: { y: "0%", opacity: 0 }, center, exit: { y: "0%", opacity: 0 } };
  }
  return {
    enter: (direction: number) => ({ y: direction > 0 ? "105%" : "-105%", opacity: 1 }),
    center,
    exit: (direction: number) => ({ y: direction > 0 ? "-105%" : "105%", opacity: 1 }),
  };
}

type Props = {
  copy: CheckCopy;
  groups: AreaGroup[];
  state: QuizState;
  direction: 1 | -1;
  flash: { answer: Answer; n: number } | null;
  /** True once the visitor has answered or navigated in this visit. */
  interacted: boolean;
  reduce: boolean;
  onAnswer: (answer: Answer) => void;
  onBack: () => void;
};

/**
 * One question per screen. Only the words change: the question and the area
 * name roll through their masks, while the three answers stay exactly where
 * they are, so answering ten in a row needs no hunting.
 */
export function QuestionsView({
  copy,
  groups,
  state,
  direction,
  flash,
  interacted,
  reduce,
  onAnswer,
  onBack,
}: Props) {
  const uid = useId();
  const total = copy.questions.length;
  const index = state.index;
  const question = copy.questions[index];
  const area = question.area as AreaKey;
  const headingId = `${uid}-q${index}`;
  const chosen = state.answers[index];
  const variants = rollVariants(reduce);
  const transition = { duration: reduce ? 0.2 : 0.8, ease };

  // A new question takes focus, so screen readers and keyboards follow along.
  useEffect(() => {
    if (!interacted) return;
    document.getElementById(headingId)?.focus({ preventScroll: true });
  }, [headingId, interacted]);

  return (
    <div className={styles.questions}>
      <div className={styles.meta}>
        <div className={styles.rollMask}>
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.span
              key={area}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
              className={styles.areaName}
            >
              {copy.areas[area]}
            </motion.span>
          </AnimatePresence>
        </div>
        <span aria-hidden="true" className="type-small type-num shrink-0 text-muted">
          {format(copy.progress, { n: index + 1, total })}
        </span>
      </div>

      <Progress groups={groups} done={index} reduce={reduce} className="mt-3" />

      <div className={styles.questionMask}>
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.h2
            key={index}
            id={headingId}
            tabIndex={-1}
            data-step-heading=""
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
            className={`type-h2 ${styles.question}`}
          >
            {question.q}
          </motion.h2>
        </AnimatePresence>
      </div>

      <div className={styles.answersBlock}>
        <div role="group" aria-labelledby={headingId} className={styles.answers}>
          {answerKeys.map((key, position) => (
            <button
              key={key}
              type="button"
              onClick={() => onAnswer(key)}
              aria-pressed={chosen ? chosen === key : undefined}
              aria-keyshortcuts={shortcuts[key]}
              className={styles.answer}
            >
              {flash?.answer === key ? (
                <span key={flash.n} aria-hidden="true" className={styles.flash} />
              ) : null}
              <span>{copy[key]}</span>
              <span aria-hidden="true" className={styles.answerKey}>
                {position + 1}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex min-h-11 items-center justify-between gap-6 md:mt-5">
          <button
            type="button"
            onClick={onBack}
            data-dir="back"
            className={`${styles.textButton} ${index === 0 ? "invisible" : ""}`}
          >
            <span className={styles.glyph}>
              <Arrow direction="left" className="size-3.5" />
            </span>
            <span className={styles.textLabel}>{copy.back}</span>
          </button>
          <p className={styles.keysHint}>{copy.keysHint}</p>
        </div>
      </div>
    </div>
  );
}

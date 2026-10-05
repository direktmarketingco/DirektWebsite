import { useEffect, useId, useRef, useState } from "react";
import { Arrow, ArrowSwap } from "@/components/ui/arrow";
import { buttonClasses } from "@/components/ui/button";
import {
  qualifyKeys,
  type AreaGroup,
  type CheckCopy,
  type QualifyKey,
  type QuizState,
} from "./quiz-model";
import { Progress } from "./progress";
import styles from "./check.module.css";

type Props = {
  copy: CheckCopy;
  groups: AreaGroup[];
  state: QuizState;
  interacted: boolean;
  reduce: boolean;
  onChoose: (key: QualifyKey, option: number) => void;
  onBack: () => void;
  onSubmit: () => void;
};

/** Three short questions as chip radio groups, so the advice fits the business. */
export function QualifyView({ copy, groups, state, interacted, reduce, onChoose, onBack, onSubmit }: Props) {
  const uid = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [focusOnMount] = useState(interacted);
  const total = copy.questions.length;

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus({ preventScroll: true });
  }, [focusOnMount]);

  return (
    <div className={styles.qualify}>
      <Progress groups={groups} done={total} reduce={reduce} />

      <form
        className="mt-10 grid grid-cols-12 gap-x-4 gap-y-10 md:mt-14 md:gap-x-6 lg:mt-20"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <div className="col-span-12 lg:col-span-5">
          <h2
            ref={headingRef}
            tabIndex={-1}
            data-step-heading=""
            className="type-h2 max-w-[16ch] outline-none lg:sticky lg:top-[calc(var(--header-h)+2rem)]"
          >
            {copy.qualify.title}
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          {qualifyKeys.map((key) => {
            const group = copy.qualify[key];
            return (
              <fieldset key={key} className={styles.fieldset}>
                <legend className={`type-h3 ${styles.legend}`}>{group.label}</legend>
                <div className={styles.chips}>
                  {group.options.map((option, optionIndex) => (
                    <label key={option} className={styles.chip}>
                      <input
                        type="radio"
                        name={`${uid}-${key}`}
                        value={optionIndex}
                        checked={state.qualify[key] === optionIndex}
                        onChange={() => onChoose(key, optionIndex)}
                        className="sr-only"
                      />
                      <span className={styles.chipFace}>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          })}

          <div className="flex flex-col-reverse items-start gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={onBack} data-dir="back" className={styles.textButton}>
              <span className={styles.glyph}>
                <Arrow direction="left" className="size-3.5" />
              </span>
              <span className={styles.textLabel}>{copy.back}</span>
            </button>
            <button type="submit" className={buttonClasses("primary", "lg")}>
              <span>{copy.qualify.seeResult}</span>
              <ArrowSwap />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

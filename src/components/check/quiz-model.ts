import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Health check state and scoring. Pure functions only, so the server page can
 * validate ?q1= and the client quiz can share the same rules.
 */

export type Answer = "yes" | "no" | "unsure";
export const answerKeys: readonly Answer[] = ["yes", "no", "unsure"];

export type View = "questions" | "qualify" | "result";

export type QualifyKey = "business" | "goal" | "who";
export const qualifyKeys: readonly QualifyKey[] = ["business", "goal", "who"];

export type CheckCopy = Dictionary["check"];
export type AreaKey = keyof CheckCopy["areas"];

export type QuizState = {
  answers: (Answer | null)[];
  /** The question on screen (0-based). */
  index: number;
  view: View;
  /** Chosen option index per qualifying question. */
  qualify: Record<QualifyKey, number | null>;
};

/** A contiguous run of questions that belong to one area. */
export type AreaGroup = { key: AreaKey; start: number; count: number };

export const STORAGE_KEY = "direkt:health-check:v1";

/** Each yes is worth this many points; ten questions make 100. */
export const POINTS = 10;

export function isAnswer(value: unknown): value is Answer {
  return value === "yes" || value === "no" || value === "unsure";
}

export function initialState(total: number, q1: Answer | null = null): QuizState {
  const answers: (Answer | null)[] = Array.from({ length: total }, () => null);
  if (q1) answers[0] = q1;
  return {
    answers,
    index: q1 && total > 1 ? 1 : 0,
    view: "questions",
    qualify: { business: null, goal: null, who: null },
  };
}

/** Restore a saved state, or null when it is missing, stale or malformed. */
export function parseState(
  raw: string | null,
  total: number,
  optionCounts: Record<QualifyKey, number>,
): QuizState | null {
  if (!raw) return null;
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object") return null;
    const value = data as Partial<QuizState>;
    if (!Array.isArray(value.answers) || value.answers.length !== total) return null;
    const answers = value.answers.map((answer) => (isAnswer(answer) ? answer : null));
    const index =
      typeof value.index === "number" && Number.isInteger(value.index)
        ? Math.min(Math.max(value.index, 0), total - 1)
        : 0;
    const complete = answers.every((answer) => answer !== null);
    const view: View =
      (value.view === "qualify" || value.view === "result") && complete ? value.view : "questions";
    const qualify = { business: null, goal: null, who: null } as QuizState["qualify"];
    for (const key of qualifyKeys) {
      const option = value.qualify?.[key];
      qualify[key] =
        typeof option === "number" && Number.isInteger(option) && option >= 0 && option < optionCounts[key]
          ? option
          : null;
    }
    return { answers, index, view, qualify };
  } catch {
    return null;
  }
}

export function readStorage(): string | null {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function writeStorage(state: QuizState | null) {
  try {
    if (state) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode or storage disabled: the quiz still works, it just forgets on reload.
  }
}

export function scoreOf(answers: (Answer | null)[]) {
  return answers.filter((answer) => answer === "yes").length * POINTS;
}

export type Band = keyof CheckCopy["result"]["bands"];

export function bandOf(score: number): Band {
  if (score < 50) return "low";
  if (score < 80) return "mid";
  return "high";
}

/** Group consecutive questions by area, in question order. */
export function areaGroups(questions: CheckCopy["questions"]): AreaGroup[] {
  const groups: AreaGroup[] = [];
  questions.forEach((question, index) => {
    const key = question.area as AreaKey;
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.count += 1;
    else groups.push({ key, start: index, count: 1 });
  });
  return groups;
}

export function areaScores(groups: AreaGroup[], answers: (Answer | null)[]) {
  return groups.map((group) => {
    const slice = answers.slice(group.start, group.start + group.count);
    return { key: group.key, score: scoreOf(slice), max: group.count * POINTS };
  });
}

/** The fixes to show first: clear "no" answers, then unsure or skipped ones. */
export function topFixes(
  answers: (Answer | null)[],
  questions: CheckCopy["questions"],
  limit = 5,
) {
  const rank = (answer: Answer | null) => (answer === "no" ? 0 : 1);
  return questions
    .map((question, index) => ({ index, area: question.area as AreaKey, fix: question.fix, answer: answers[index] }))
    .filter((item) => item.answer !== "yes")
    .sort((a, b) => rank(a.answer) - rank(b.answer) || a.index - b.index)
    .slice(0, limit);
}

/** easeOutExpo, shared by the count-up and the ruler so they land together. */
export const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** When (0 to 1 of the count duration) the counter passes `value` on its way to `target`. */
export function timeToReach(value: number, target: number) {
  if (target <= 0 || value <= 0) return 0;
  if (value >= target) return 1;
  return Math.min(1, -Math.log2(1 - value / target) / 10);
}

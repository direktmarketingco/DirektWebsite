import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { format } from "@/lib/format";
import { VideoSlot } from "@/components/ui/video-slot";
import { areaGroups, POINTS, type AreaKey } from "./quiz-model";

/** Score ranges, matching bandOf() in quiz-model. */
const levels = [
  { band: "low", from: 0, to: 40, tone: "border border-line bg-bg text-ink" },
  { band: "mid", from: 50, to: 70, tone: "bg-ink text-bg" },
  { band: "high", from: 80, to: 100, tone: "bg-accent text-on-accent" },
] as const;

/**
 * Everything around the quiz: what it checks (the real ten questions by area),
 * how to read the score, what you get, and the questions people ask about it.
 * Job: make the check feel worth three minutes before and after taking it.
 */
export function CheckGuide({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const c = dict.check;
  const g = c.guide;
  const groups = areaGroups(c.questions);

  return (
    <>
      <section aria-labelledby="check-areas-title" className="section-y border-t border-line">
        <div className="page-x">
          <div className="max-w-[44rem]">
            <h2 id="check-areas-title" className="type-h2">
              {g.areasTitle}
            </h2>
            <p className="type-lead mt-4 text-muted">{g.areasSub}</p>
          </div>

          <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
            {groups.map((group) => (
              <article key={group.key} className="flex flex-col rounded-[var(--radius-md)] border border-line p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="type-h3">{c.areas[group.key as AreaKey]}</h3>
                  <span className="type-num shrink-0 rounded-full bg-surface-2 px-3 py-1 text-[0.8125rem] font-[650]">
                    {format(g.points, { n: group.count * POINTS })}
                  </span>
                </div>
                <ol className="mt-5 flex flex-col border-b border-line">
                  {c.questions.slice(group.start, group.start + group.count).map((q, i) => (
                    <li key={q.q} className="flex gap-3 border-t border-line py-3.5 text-[1rem] leading-snug">
                      <span className="type-num w-5 shrink-0 font-[700] text-accent-ink">{group.start + i + 1}</span>
                      {q.q}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="check-scale-title" className="section-y bg-surface-2">
        <div className="page-x grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="check-scale-title" className="type-h2">
              {g.scaleTitle}
            </h2>
            <p className="type-lead mt-4 text-muted">{g.scaleSub}</p>
          </div>
          <ol className="col-span-12 grid gap-3 md:grid-cols-3 lg:col-span-8">
            {levels.map((level) => {
              const band = c.result.bands[level.band];
              return (
                <li key={level.band} className={`flex flex-col rounded-[var(--radius-md)] p-6 ${level.tone}`}>
                  <span className="type-num text-[clamp(2.25rem,1.6rem+1.4vw,3rem)] leading-none font-[830] whitespace-nowrap tracking-[-0.04em] [font-stretch:115%]">
                    {level.from}-{level.to}
                  </span>
                  <span className="mt-4 text-[1.25rem] leading-tight font-[720] [font-stretch:106%]">{band.title}</span>
                  <span className="mt-2 text-[0.9375rem] leading-snug opacity-80">{band.body}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="check-get-title" className="section-y-sm">
        <div className="page-x grid grid-cols-12 items-center gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-6">
            <h2 id="check-get-title" className="type-h2">
              {g.getTitle}
            </h2>
            <ul className="mt-8 border-b border-line">
              {g.get.map((line) => (
                <li key={line} className="flex gap-3 border-t border-line py-4 text-[1.0625rem] leading-snug font-[540]">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <VideoSlot
              name="checkGrowth"
              locale={locale}
              tone="dark"
              controls={{ pause: dict.home.studio.pause, play: dict.home.studio.play }}
              className="aspect-[4/3] rounded-[var(--radius-lg)]"
            />
          </div>
        </div>
      </section>
    </>
  );
}

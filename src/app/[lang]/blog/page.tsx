import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { posts } from "@/content/blog";
import { serviceSlugs } from "@/content/services";
import { format } from "@/lib/format";
import { Avatar } from "@/components/ui/logo";
import { Photo } from "@/components/ui/photo";
import { FinalCta } from "@/components/sections/final-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: paths.blog,
    title: dict.meta.pageTitles.blog,
    description: dict.blog.sub,
  });
}

/**
 * The blog as a magazine front page: the latest article large on the left,
 * the others stacked on the right, then topics that lead to the services.
 * Job: answer the questions owners search for, and keep them reading.
 */
export default async function BlogPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.blog;
  const dateFormat = new Intl.DateTimeFormat(locale === "sq" ? "sq-AL" : "en-GB", { dateStyle: "long" });
  const [first, ...rest] = posts;

  const meta = (published: string, minutes: number) => (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.875rem] text-muted">
      <Avatar className="size-7" />
      <strong className="font-[650] text-ink">direkt</strong>
      <time dateTime={published}>{dateFormat.format(new Date(published))}</time>
      <span>{format(t.read, { n: minutes })}</span>
    </p>
  );

  return (
    <>
      <header className="page-x pt-10 pb-10 md:pt-16 md:pb-14">
        <h1 className="type-h1 max-w-[16ch]">{t.title}</h1>
        <p className="type-lead mt-5 max-w-[50ch] text-muted">{t.sub}</p>
      </header>

      <section aria-label={t.title} className="page-x pb-16 md:pb-24">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          {first ? (
            <article className="col-span-12 lg:col-span-7">
              <Link href={localePath(locale, paths.post(first.slug))} className="group block">
                <div className="relative">
                  <Photo
                    name={first.media}
                    locale={locale}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="aspect-[4/3] rounded-[var(--radius-lg)]"
                    imgClassName="transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                    eager
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1 text-[0.8125rem] font-[650] text-on-accent">
                    {t.featured}
                  </span>
                </div>
                <div className="mt-5">
                  {meta(first.published, first.readMinutes)}
                  <h2 className="mt-3 text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-[1.04] font-[800] tracking-[-0.035em] [font-stretch:114%] text-balance group-hover:text-accent-ink">
                    {first.content[locale].title}
                  </h2>
                  <p className="type-lead mt-3 max-w-[52ch] text-muted">{first.content[locale].excerpt}</p>
                  <span className="mt-4 inline-block font-[620] underline decoration-1 underline-offset-[5px]">{t.more}</span>
                </div>
              </Link>
            </article>
          ) : null}

          <div className="col-span-12 flex flex-col gap-8 lg:col-span-5">
            {rest.map((post) => (
              <article key={post.slug} className="border-t border-line pt-6">
                <Link
                  href={localePath(locale, paths.post(post.slug))}
                  className="group grid grid-cols-[minmax(0,1fr)_112px] gap-5 sm:grid-cols-[minmax(0,1fr)_160px]"
                >
                  <div>
                    {meta(post.published, post.readMinutes)}
                    <h2 className="mt-2.5 text-[1.375rem] leading-[1.12] font-[740] tracking-[-0.02em] [font-stretch:108%] group-hover:text-accent-ink">
                      {post.content[locale].title}
                    </h2>
                    <p className="mt-2 text-[0.9375rem] leading-snug text-muted">{post.content[locale].excerpt}</p>
                  </div>
                  <Photo
                    name={post.media}
                    locale={locale}
                    sizes="160px"
                    className="aspect-[4/5] rounded-[var(--radius-md)]"
                    imgClassName="transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                  />
                </Link>
              </article>
            ))}

            <nav aria-labelledby="topics-title" className="rounded-[var(--radius-md)] bg-surface-2 p-6">
              <h2 id="topics-title" className="text-[1rem] font-[700]">
                {t.topicsTitle}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {serviceSlugs.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={localePath(locale, paths.service(slug))}
                      className="inline-flex h-10 items-center rounded-full border border-line bg-bg px-4 text-[0.9375rem] font-[600] transition-colors hover:border-accent hover:text-accent-ink"
                    >
                      {dict.services.items[slug].story}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <FinalCta locale={locale} dict={dict} source="blog" />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { posts } from "@/content/blog";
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

/** The blog as a feed of posts. Job: answer the questions owners search for. */
export default async function BlogPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.blog;
  const dateFormat = new Intl.DateTimeFormat(locale === "sq" ? "sq-AL" : "en-GB", { dateStyle: "long" });

  return (
    <>
      <header className="page-x pt-10 pb-10 md:pt-16 md:pb-14">
        <h1 className="type-h1 max-w-[16ch]">{t.title}</h1>
        <p className="type-lead mt-5 max-w-[50ch] text-muted">{t.sub}</p>
      </header>

      <section aria-label={t.title} className="page-x pb-16 md:pb-24">
        <ul className="mx-auto flex max-w-[40rem] flex-col gap-6">
          {posts.map((post, i) => {
            const c = post.content[locale];
            const href = localePath(locale, paths.post(post.slug));
            return (
              <li key={post.slug}>
                <article className="overflow-hidden rounded-[var(--radius-md)] border border-line">
                  <header className="flex items-center gap-2.5 px-4 py-3 text-[0.875rem]">
                    <Avatar className="size-8" />
                    <strong className="font-[650]">direkt</strong>
                    <time dateTime={post.published} className="text-muted">
                      {dateFormat.format(new Date(post.published))}
                    </time>
                    <span className="ml-auto text-muted">{format(t.read, { n: post.readMinutes })}</span>
                  </header>
                  <Link href={href} className="group block">
                    <Photo
                      name={post.media}
                      locale={locale}
                      className="aspect-square"
                      sizes="(min-width: 768px) 640px, 100vw"
                    />
                    <div className="px-4 py-5 md:px-5">
                      {i === 0 ? (
                        <h2 className="type-h3 group-hover:text-accent-ink">{c.title}</h2>
                      ) : (
                        <h2 className="text-[1.25rem] leading-tight font-[720] tracking-[-0.015em] [font-stretch:106%] group-hover:text-accent-ink">
                          {c.title}
                        </h2>
                      )}
                      <p className="mt-2 text-[1rem] leading-snug text-muted">{c.excerpt}</p>
                      <span className="mt-4 inline-block font-[620] underline decoration-1 underline-offset-[5px]">
                        {t.more}
                      </span>
                    </div>
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      <FinalCta locale={locale} dict={dict} source="blog" />
    </>
  );
}

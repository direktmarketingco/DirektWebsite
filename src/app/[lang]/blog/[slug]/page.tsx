import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { localeTags } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { getPost, posts, type Block } from "@/content/blog";
import { absoluteUrl, site } from "@/content/site";
import { format } from "@/lib/format";
import { JsonLd } from "@/components/ui/json-ld";
import { Avatar } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { FinalCta } from "@/components/sections/final-cta";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const locale = await getLocale();
  const c = post.content[locale];
  return pageMetadata({ locale, path: paths.post(slug), title: c.title, description: c.description });
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === "h2")
          return (
            <h2 key={i} className="type-h3 mt-12 mb-4">
              {block.text}
            </h2>
          );
        if (block.type === "p")
          return (
            <p key={i} className="mt-4 text-[1.125rem] leading-[1.7]">
              {block.text}
            </p>
          );
        const List = block.type === "ol" ? "ol" : "ul";
        return (
          <List
            key={i}
            className={`mt-4 flex flex-col gap-3 pl-6 text-[1.125rem] leading-[1.6] ${
              block.type === "ol" ? "list-decimal marker:font-[700]" : "list-disc marker:text-accent"
            }`}
          >
            {block.items.map((item) => (
              <li key={item} className="pl-1">
                {item}
              </li>
            ))}
          </List>
        );
      })}
    </>
  );
}

/** One article: readable column, the matching service, then the DM band. */
export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.blog;
  const c = post.content[locale];
  const service = dict.services.items[post.service];
  const url = absoluteUrl(localePath(locale, paths.post(slug)));
  const dateFormat = new Intl.DateTimeFormat(locale === "sq" ? "sq-AL" : "en-GB", { dateStyle: "long" });
  const others = posts.filter((p) => p.slug !== slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: c.title,
          description: c.description,
          datePublished: post.published,
          inLanguage: localeTags[locale].html,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, logo: absoluteUrl("/brand/direkt-logo.svg") },
        }}
      />
      <article className="page-x pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="mx-auto max-w-[42rem]">
          <nav aria-label="Breadcrumb" className="text-[0.875rem] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href={localePath(locale)} className="hover:text-ink">
                  {dict.nav.homeTab}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={localePath(locale, paths.blog)} className="hover:text-ink">
                  {dict.nav.blog}
                </Link>
              </li>
            </ol>
          </nav>

          <h1 className="mt-6 text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] leading-[1.02] font-[800] tracking-[-0.04em] [font-stretch:115%] text-balance">
            {c.title}
          </h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem]">
            <Avatar className="size-8" />
            <strong className="font-[650]">{site.name}</strong>
            <span className="text-muted">
              {t.published}{" "}
              <time dateTime={post.published}>{dateFormat.format(new Date(post.published))}</time>
            </span>
            <span className="text-muted">{format(t.read, { n: post.readMinutes })}</span>
          </p>
          <p className="type-lead mt-6 text-muted">{c.description}</p>
        </div>

        <Photo
          name={post.media}
          locale={locale}
          className="mx-auto mt-10 aspect-[4/3] max-w-[42rem] rounded-[var(--radius-md)]"
          sizes="(min-width: 720px) 672px, 100vw"
        />

        <div className="mx-auto max-w-[42rem]">
          <Body blocks={c.body} />

          <aside className="mt-14 rounded-[var(--radius-md)] bg-surface-2 p-6 md:p-8">
            <p className="text-[0.9375rem] font-[620] text-muted">{t.relatedTitle}</p>
            <p className="type-h3 mt-2">{service.name}</p>
            <p className="mt-2 text-[1.0625rem] leading-snug text-muted">{service.short}</p>
            <ButtonLink href={localePath(locale, paths.service(post.service))} className="mt-6">
              {t.relatedCta}
            </ButtonLink>
          </aside>

          {others.length ? (
            <nav aria-labelledby="others-title" className="mt-14">
              <h2 id="others-title" className="type-label text-muted">
                {t.others}
              </h2>
              <ul className="mt-3 border-b border-line">
                {others.map((p) => (
                  <li key={p.slug} className="border-t border-line">
                    <Link
                      href={localePath(locale, paths.post(p.slug))}
                      className="block py-4 text-[1.125rem] leading-snug font-[640] hover:text-accent-ink"
                    >
                      {p.content[locale].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </article>
      <FinalCta locale={locale} dict={dict} source={`blog-${slug}`} />
    </>
  );
}

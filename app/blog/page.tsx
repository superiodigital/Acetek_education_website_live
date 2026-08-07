import type { Metadata } from "next";
import { FinalCta, PageHero } from "../components/sections";
import { blogArticles, pages } from "../data/content";

export const metadata: Metadata = {
  title: pages.blog.metaTitle,
  description: pages.blog.metaDescription,
};

/**
 * Article index.
 *
 * The content document lists titles only — no article bodies, dates or authors
 * exist yet. The cards are therefore NOT links: pointing them at routes that do
 * not exist would produce eight 404s, and inventing article copy or publication
 * dates would be fabricated content. Add the articles and these become links.
 */
export default function BlogPage() {
  const { title, lede } = pages.blog;

  return (
    <>
      <PageHero title={title} lede={lede} />

      <section id="articles">
        <div className="projGrid">
          {blogArticles.map((article, i) => (
            <article className="proj" key={article} data-reveal>
              <span className="proj__n">/{String(i + 1).padStart(2, "0")}</span>
              <b>{article}</b>
            </article>
          ))}
        </div>

        <p className="muted" style={{ marginTop: 30, textAlign: "center" }}>
          Articles are being written — check back soon.
        </p>
      </section>

      <FinalCta />
    </>
  );
}

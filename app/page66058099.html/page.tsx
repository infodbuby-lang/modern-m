import articles from "@/content/articles.json";
import { Article } from "@/components/article";
import { Cta } from "@/components/cta";
import { pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.lightingArticle);

export default function LightingArticlePage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <p className="text-sm text-white/70">03-31-2025</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">{pages.lightingArticle.h1}</h1>
        </div>
      </section>
      <article className="mx-auto max-w-3xl px-4 py-14">
        <Article blocks={articles["page66058099.html"]} />
      </article>
      <Cta />
    </>
  );
}

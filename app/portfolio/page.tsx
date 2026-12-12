import { Cta } from "@/components/cta";
import { pageMetadata, pages, projects } from "@/lib/site";

export const metadata = pageMetadata(pages.portfolio);

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-semibold md:text-5xl">{pages.portfolio.h1}</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl space-y-16 px-4 py-14">
        {projects.map((project) => (
          <article key={project.title} className="grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <div>
              <h2 className="text-2xl font-semibold text-[#270d47]">{project.title}</h2>
              <p className="mt-3 text-sm font-medium">Нами выполнено:</p>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-[#2a2140]">
                {project.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.images.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} className="aspect-[4/3] w-full rounded-2xl object-cover" />
              ))}
            </div>
          </article>
        ))}
      </section>
      <Cta />
    </>
  );
}

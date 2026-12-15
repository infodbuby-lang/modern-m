import { ConsultBand } from "@/components/consult-band";
import { HomeCarousel } from "@/components/home-carousel";
import { PageCover } from "@/components/page-cover";
import { pageMetadata, pages, projects, reviews } from "@/lib/site";

export const metadata = pageMetadata(pages.portfolio);

export default function PortfolioPage() {
  return (
    <>
      <PageCover image="/media/covers/plain.svg" title={pages.portfolio.h1} height="30vh" />
      {projects.map((project) => (
        <section key={project.title} className="mx-auto max-w-[1200px] px-5 py-[60px]">
          <h2 className="max-w-[960px] text-[32px] leading-[1.2] font-medium md:text-[42px] md:leading-[50px]">{project.title}</h2>
          <p className="mt-4 text-[20px] leading-[31px] font-semibold">Нами выполнено:</p>
          <ul className="mt-2 max-w-[720px] space-y-1 text-[18px] leading-[1.5]">
            {project.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-8">
            <HomeCarousel images={project.images} columns={2} imageClass="h-[500px] w-[560px] max-w-full rounded-[10px] object-cover" />
          </div>
        </section>
      ))}
      <section className="mx-auto max-w-[1200px] px-5 py-10">
        <h2 className="pb-5 text-center text-[32px] leading-[1.2] font-medium md:text-[42px] md:leading-[50px]">Отзывы</h2>
        <HomeCarousel images={reviews} columns={3} imageClass="h-[500px] w-[350px] max-w-full rounded-[10px] bg-white object-contain" />
      </section>
      <ConsultBand />
    </>
  );
}

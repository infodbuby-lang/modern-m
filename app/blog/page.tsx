import Link from "next/link";
import { ConsultBand } from "@/components/consult-band";
import { PageCover } from "@/components/page-cover";
import { pageMetadata, pages } from "@/lib/site";

const posts = [
  {
    href: "/classes",
    date: "05-08-2025",
    title: "Классы сложности объектов строительства в РБ| Блог",
    image: "/media/blog-1.webp",
  },
  {
    href: "/page66058099.html",
    date: "03-31-2025",
    title: "Энергоэффективное освещение | Блог",
    image: "/media/blog-2.webp",
  },
];

export const metadata = pageMetadata(pages.blog);

export default function BlogPage() {
  return (
    <>
      <PageCover image="/media/covers/plain.svg" title={pages.blog.h1} height="30vh" />
      <section className="mx-auto grid max-w-[1200px] gap-10 px-5 py-[90px] md:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.href} href={post.href} className="block w-full max-w-[360px]">
            <img src={post.image} alt="" className="h-[234px] w-full object-cover" />
            <p className="mt-4 text-[12px] leading-[14px] text-[#777]">{post.date}</p>
            <h2 className="mt-2 h-16 text-[20px] leading-[1.25] font-semibold text-black">{post.title}</h2>
          </Link>
        ))}
      </section>
      <ConsultBand />
    </>
  );
}

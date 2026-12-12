import Link from "next/link";
import { Cta } from "@/components/cta";
import { pageMetadata, pages } from "@/lib/site";

const posts = [
  {
    href: "/classes",
    date: "05-08-2025",
    title: "Классы сложности объектов строительства в РБ| Блог",
  },
  {
    href: "/page66058099.html",
    date: "03-31-2025",
    title: "Энергоэффективное освещение | Блог",
  },
];

export const metadata = pageMetadata(pages.blog);

export default function BlogPage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-semibold md:text-5xl">{pages.blog.h1}</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 md:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.href} href={post.href} className="rounded-2xl border border-[#e3ddea] bg-white p-6">
            <p className="text-sm text-[#5c5470]">{post.date}</p>
            <h2 className="mt-2 text-xl font-semibold">{post.title}</h2>
          </Link>
        ))}
      </section>
      <Cta />
    </>
  );
}

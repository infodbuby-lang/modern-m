import Link from "next/link";
import { Cta } from "@/components/cta";
import { catalog, pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.prices);

export default function PricesPage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-semibold md:text-5xl">{pages.prices.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            От автоматизации и освещения до видеонаблюдения и зарядных станций
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="max-w-2xl text-lg">Цена фиксируется в договоре, без скрытых доплат.</p>
        <ul className="mt-8 divide-y divide-[#e3ddea] rounded-2xl border border-[#e3ddea] bg-white">
          {catalog.map((item) => (
            <li key={item.href} className="px-5 py-4">
              <Link href={item.href} className="font-medium hover:text-[#262eff]">{item.title}</Link>
              <p className="mt-1 text-sm leading-6 text-[#5c5470]">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
    </>
  );
}

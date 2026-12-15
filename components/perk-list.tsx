import { perkIcon } from "@/lib/visual";

export function PerkList({
  title,
  items,
  icons,
}: {
  title: string;
  items: { title: string; text: string }[];
  icons: string[];
}) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10 md:py-[60px]">
      <h2 className="mx-auto mb-8 max-w-[1030px] text-center text-[32px] leading-[1.23] font-semibold md:text-[42px] md:leading-[52px]">{title}</h2>
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
        <ul className="space-y-6">
          {items.map((item, index) => (
            <li key={item.title} className="flex gap-4">
              <img src={perkIcon(icons[index] ?? "quality")} alt="" className="mt-1 size-10 shrink-0" />
              <span>
                <span className="block text-[20px] leading-[27px] font-semibold">{item.title}</span>
                <span className="mt-1 block max-w-[465px] text-[16px] leading-[24.8px]">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <img src="/media/perk-photo.webp" alt="" className="h-[373px] w-full rounded-[30px] object-cover md:w-[560px]" />
      </div>
    </section>
  );
}

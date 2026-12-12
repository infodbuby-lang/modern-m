import { company } from "@/lib/site";

const light = "inline-flex h-11 items-center rounded-lg bg-white px-5 text-sm font-medium text-[#270d47]";
const ghost = "inline-flex h-11 items-center rounded-lg border border-white/40 px-5 text-sm font-medium text-white";

export function Cta() {
  return (
    <section className="bg-[#270d47] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Закажите консультацию</h2>
          <p className="mt-3 max-w-xl text-white/80">
            Наши технические специалисты с удовольствием проконсультируют вас
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className={light} href={company.telegram}>Написать в Telegram</a>
          <a className={ghost} href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
          <a className={ghost} href={company.viber}>Написать в Viber</a>
        </div>
      </div>
    </section>
  );
}

import { company } from "@/lib/site";

function x(value: number) {
  return `${(value / 1200) * 100}%`;
}
function y(value: number, height: number) {
  return `${(value / height) * 100}%`;
}

export function ConsultBand() {
  return (
    <section className="relative overflow-hidden bg-[#270d47] text-white">
      <div className="relative hidden w-full md:block" style={{ containerType: "inline-size" }}>
        <div className="relative w-full" style={{ paddingBottom: `${(518 / 1200) * 100}%` }}>
          <img
            src="/media/cta-consult.webp"
            alt=""
            className="absolute object-contain"
            style={{ top: y(99, 518), left: x(30), width: x(416), height: y(416, 518) }}
          />
          <h2 className="absolute font-medium" style={{ top: y(155, 518), left: x(476), width: x(492), fontSize: "3.333cqw" }}>
            Закажите консультацию
          </h2>
          <p className="absolute" style={{ top: y(212, 518), left: x(476), width: x(617), fontSize: "1.417cqw" }}>
            Наши технические специалисты с удовольствием проконсультируют вас
          </p>
          <a
            href={company.telegram}
            className="absolute flex items-center justify-center rounded-full bg-[#252dff] font-medium"
            style={{ top: y(260, 518), left: x(476), width: x(200), height: y(59, 518), fontSize: "1.417cqw" }}
          >
            Связаться с нами
          </a>
          <a
            href={`tel:${company.phoneTel}`}
            className="absolute flex items-center justify-center rounded-full bg-[#fd4639]"
            style={{ top: y(259, 518), left: x(706), width: x(60), height: y(60, 518) }}
            aria-label="Позвонить"
          >
            <img src="/media/icons/phone-handset.svg" alt="" className="h-[53%] w-[53%]" />
          </a>
          <a href={`tel:${company.phoneTel}`} className="absolute font-medium" style={{ top: y(275, 518), left: x(776), fontSize: "2cqw" }}>
            +375(29)5269503
          </a>
          <img
            src="/media/wire-white.svg"
            alt=""
            className="pointer-events-none absolute max-w-none"
            style={{ top: y(330, 518), left: x(736), width: x(464), height: y(188, 518) }}
          />
        </div>
      </div>
      <div className="mx-auto grid max-w-[1200px] gap-4 px-4 py-10 md:hidden">
        <img src="/media/cta-consult.webp" alt="" className="w-56" />
        <h2 className="text-3xl font-medium">Закажите консультацию</h2>
        <p>Наши технические специалисты с удовольствием проконсультируют вас</p>
        <a href={company.telegram} className="inline-flex h-11 w-fit items-center rounded-full bg-[#252dff] px-5 text-sm font-medium">
          Связаться с нами
        </a>
        <a href={`tel:${company.phoneTel}`} className="text-xl font-medium">
          +375(29)5269503
        </a>
      </div>
    </section>
  );
}

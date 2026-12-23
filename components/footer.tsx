import Link from "next/link";
import { company } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-white text-[#270d47]">
      <div className="relative mx-auto hidden h-[388px] w-full max-w-[1200px] md:block">
        <img src="/media/logo-footer.webp" alt="" className="absolute top-[52px] left-[100px] h-[166px] w-[200px] object-contain" />
        <p className="absolute top-[229px] left-[106px] w-[187px] text-[24px] font-semibold">МодернМонтаж</p>
        <p className="absolute top-[283px] left-[35px] w-[330px] text-[17px]">Современные электротехнические решения</p>
        <p className="absolute top-[52px] left-[646px] text-[22px] font-semibold">Страницы</p>
        <Link href="/" className="absolute top-[122px] left-[646px] text-[17px] hover:text-[#252dff]">Главная</Link>
        <Link href="/montazhelectro" className="absolute top-[158px] left-[646px] text-[17px] hover:text-[#252dff]">Услуги</Link>
        <Link href="/portfolio" className="absolute top-[195px] left-[646px] text-[17px] hover:text-[#252dff]">Портфолио</Link>
        <Link href="/contacts" className="absolute top-[232px] left-[646px] text-[17px] hover:text-[#252dff]">Контакты</Link>
        <p className="absolute top-[53px] left-[923px] text-[22px] font-semibold">Контакты</p>
        <a href={`tel:${company.phoneTel}`} className="absolute top-[103px] left-[958px] text-[17px] hover:text-[#252dff]">+375(29) 5269503</a>
        <a href={`mailto:${company.email}`} className="absolute top-[156px] left-[963px] text-[17px] hover:text-[#252dff]">{company.email}</a>
        <p className="absolute top-[198px] left-[965px] w-[180px] text-[17px]">г. Минск, ул.Тимирязева 65А, офис 603</p>
      </div>
      <div className="grid gap-8 px-5 py-10 md:hidden">
        <div>
          <p className="text-[24px] font-semibold">МодернМонтаж</p>
          <p className="mt-2 text-[17px]">Современные электротехнические решения</p>
        </div>
        <div className="text-[17px]">
          <p className="text-[22px] font-semibold">Страницы</p>
          <ul className="mt-3 space-y-2">
            <li><Link href="/">Главная</Link></li>
            <li><Link href="/montazhelectro">Услуги</Link></li>
            <li><Link href="/portfolio">Портфолио</Link></li>
            <li><Link href="/contacts">Контакты</Link></li>
          </ul>
        </div>
        <div className="text-[17px]">
          <p className="text-[22px] font-semibold">Контакты</p>
          <p className="mt-3"><a href={`tel:${company.phoneTel}`}>+375(29) 5269503</a></p>
          <p className="mt-2"><a href={`mailto:${company.email}`}>{company.email}</a></p>
          <p className="mt-2">г. Минск, ул.Тимирязева 65А, офис 603</p>
        </div>
      </div>
    </footer>
  );
}

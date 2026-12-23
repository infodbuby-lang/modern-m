import { HeroVideo } from "@/components/hero-video";

export function PageCover({
  image,
  title,
  lead,
  height = "50vh",
  video = false,
}: {
  image: string;
  title: string;
  lead?: string;
  height?: string;
  video?: boolean;
}) {
  return (
    <section className="px-4 md:px-10">
      <div className="relative flex items-center justify-center overflow-hidden" style={{ height }}>
        {video ? <HeroVideo /> : <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 mx-auto w-full max-w-[960px] px-6 py-10 text-center text-white">
          {title ? <h1 className="text-[36px] leading-[1.23] font-semibold md:text-[52px] md:leading-[64px]">{title}</h1> : null}
          {lead ? <p className="mt-4 text-[18px] leading-[1.55] md:text-[22px] md:leading-[34px]">{lead}</p> : null}
        </div>
      </div>
    </section>
  );
}

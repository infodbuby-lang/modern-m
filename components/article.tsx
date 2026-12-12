import { splitArticle } from "@/lib/article";

export function Article({ blocks }: { blocks: string[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((block) => (
        <div key={block.slice(0, 48)} className="space-y-3">
          {splitArticle(block).map((paragraph) => {
            const list = /^[✔•]/.test(paragraph) || /^\d+\.\d+\s/.test(paragraph);
            return (
              <p
                key={paragraph.slice(0, 80)}
                className={
                  list
                    ? "border-l-2 border-[#262eff] pl-3 text-[15px] leading-7 text-[#2a2140]"
                    : "text-[15px] leading-7 text-[#2a2140]"
                }
              >
                {paragraph}
              </p>
            );
          })}
        </div>
      ))}
    </div>
  );
}

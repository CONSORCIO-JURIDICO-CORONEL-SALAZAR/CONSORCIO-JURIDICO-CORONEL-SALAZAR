import { authorities } from "@/lib/site";

export function Authorities() {
  return (
    <section className="border-y border-[#F5B54A]/15 bg-black/20 px-6 py-8">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-3">
        <span className="cs-display mr-2 text-[11px] tracking-[0.2em] text-[#8FB0DB]">
          LITIGAMOS ANTE
        </span>
        {authorities.map((a) => (
          <span
            key={a}
            className="cs-display rounded-full border border-[#F5B54A]/40 px-4 py-1.5 text-xs text-[#F2B35E]"
          >
            {a}
          </span>
        ))}
      </div>
    </section>
  );
}

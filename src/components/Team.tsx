import { IconMail, IconPhone } from "@tabler/icons-react";
import { lawyers, telHref } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./ui";

export function Team() {
  return (
    <section id="equipo" className="px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionTitle eyebrow="NUESTRO EQUIPO">Abogados</SectionTitle>
        </Reveal>
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {lawyers.map((l) => (
            <Reveal key={l.name}>
              <article className="cs-card relative p-8 text-center">
                <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border border-[#F5B54A]/40 bg-white/5 text-[10px] italic text-[#8A857C]">
                  [Fotografía por confirmar]
                </div>
                <h3 className="cs-display mt-5 text-lg text-[#F2B35E]">
                  {l.name}
                </h3>
                <a
                  href={telHref(l.tel)}
                  className="cs-link mt-4 flex items-center justify-center gap-2"
                >
                  <IconPhone size={18} stroke={1.2} className="text-[#F5B54A]" />
                  Tel. {l.tel}
                </a>
                <a
                  href={`mailto:${l.mail}`}
                  className="cs-link mt-2 flex items-center justify-center gap-2 break-all"
                >
                  <IconMail size={18} stroke={1.2} className="text-[#F5B54A]" />
                  {l.mail}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

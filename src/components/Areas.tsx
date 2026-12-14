import {
  IconBriefcase,
  IconBuildingBank,
  IconGavel,
  IconHeartHandshake,
  IconScale,
  IconShield,
  type Icon,
} from "@tabler/icons-react";
import { areas, type AreaId } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionTitle, SuggestedTag } from "./ui";

const icons: Record<AreaId, Icon> = {
  amparo: IconShield,
  administrativo: IconBuildingBank,
  laboral: IconBriefcase,
  civil: IconScale,
  familiar: IconHeartHandshake,
  penal: IconGavel,
};

export function Areas() {
  return (
    <section id="areas" className="relative px-6 py-24">
      <SuggestedTag />
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionTitle eyebrow="ESPECIALIDADES">Áreas de práctica</SectionTitle>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => {
            const AreaIcon = icons[area.id];
            return (
              <Reveal key={area.id}>
                <article className="cs-card flex h-full flex-col p-7">
                  <AreaIcon size={36} stroke={1} className="text-[#F5B54A]" />
                  <h3 className="cs-display mt-5 text-xl text-[#F2B35E]">
                    {area.title}
                  </h3>
                  {area.sub && (
                    <p className="mt-1 text-[#F2EEE6]/80">{area.sub}</p>
                  )}
                  <p className="mt-3 flex-1 text-[#F2EEE6]/75">
                    {area.description}
                  </p>
                  <a
                    href="#contacto"
                    className="cs-link cs-display mt-5 text-xs tracking-[0.2em] text-[#F5B54A]"
                  >
                    CONSULTAR →
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

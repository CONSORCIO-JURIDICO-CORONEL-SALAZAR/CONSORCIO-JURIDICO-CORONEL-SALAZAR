import { IconScale } from "@tabler/icons-react";
import { authorities } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Multas() {
  return (
    <section id="multas" className="px-6 py-20">
      <Reveal className="mx-auto grid max-w-[1200px] gap-10 border border-[#F5B54A]/30 bg-gradient-to-br from-[#16282F]/70 to-transparent p-8 md:grid-cols-2 md:p-14">
        <div>
          <h2 className="cs-display cs-gold-text text-3xl">
            Litigio contra multas
          </h2>
          <div className="cs-rule my-5" />
          <p className="text-xl text-[#F2EEE6]/90">
            Litigio contra multas impuestas por COFEPRIS, IMSS, SAT, SENER, CFE
            y demás autoridades.
          </p>
          <a href="#contacto" className="cs-btn cs-btn-primary mt-8">
            Solicitar consulta
          </a>
        </div>
        <ul className="space-y-3 self-center">
          {authorities.map((a) => (
            <li
              key={a}
              className="cs-display flex items-center gap-3 border-b border-[#F5B54A]/15 pb-3 text-sm text-[#F2B35E]"
            >
              <IconScale size={20} stroke={1.2} className="text-[#F5B54A]" />
              {a}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

"use client";

import { IconMail, IconPhone } from "@tabler/icons-react";
import { useState, type FormEvent } from "react";
import { areas, lawyers, telHref } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionTitle, SuggestedTag } from "./ui";

const options = [
  ...areas.map((a) => a.title),
  "Litigio contra multas",
  "Trámites",
];

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contacto" className="px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionTitle eyebrow="CONTACTO">Solicite su consulta</SectionTitle>
        </Reveal>
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <form onSubmit={onSubmit} className="space-y-4">
            <input required className="cs-input" placeholder="Nombre" aria-label="Nombre" />
            <div className="grid gap-4 sm:grid-cols-2">
              <input required type="tel" className="cs-input" placeholder="Teléfono" aria-label="Teléfono" />
              <input required type="email" className="cs-input" placeholder="Correo electrónico" aria-label="Correo" />
            </div>
            <select className="cs-input" aria-label="Área de interés" defaultValue="">
              <option value="" disabled>
                Área de interés
              </option>
              {options.map((o) => (
                <option key={o} className="text-black">
                  {o}
                </option>
              ))}
            </select>
            <textarea rows={5} className="cs-input" placeholder="Mensaje" aria-label="Mensaje" />
            <label className="flex items-start gap-3 text-base text-[#F2EEE6]/80">
              <input required type="checkbox" className="mt-1.5 accent-[#F5B54A]" />
              <span>
                He leído y acepto el{" "}
                <a href="#aviso" className="cs-link underline">
                  Aviso de privacidad
                </a>
                .
              </span>
            </label>
            <button type="submit" className="cs-btn cs-btn-primary">
              Enviar
            </button>
            {sent && (
              <p className="text-[#F2B35E]" role="status">
                Gracias. Nos comunicaremos con usted a la brevedad.
              </p>
            )}
          </form>

          <div className="space-y-8">
            {lawyers.map((l) => (
              <div key={l.name}>
                <h3 className="cs-display text-lg text-[#F2B35E]">{l.name}</h3>
                <a href={telHref(l.tel)} className="cs-link mt-2 flex items-center gap-2">
                  <IconPhone size={18} stroke={1.2} className="text-[#F5B54A]" />
                  {l.tel}
                </a>
                <a href={`mailto:${l.mail}`} className="cs-link mt-1 flex items-center gap-2 break-all">
                  <IconMail size={18} stroke={1.2} className="text-[#F5B54A]" />
                  {l.mail}
                </a>
              </div>
            ))}
            <div className="relative border border-dashed border-[#F5B54A]/30 p-5 pt-8 text-[#F2EEE6]/70">
              <SuggestedTag />
              <p>[Dirección por confirmar]</p>
              <p>[Horario por confirmar]</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { IconPhone } from "@tabler/icons-react";
import { SITE, telHref } from "@/lib/site";
import { Rays } from "./ui";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24"
    >
      <Rays />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SITE.logo}
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
      />
      <div className="cs-fade relative z-10 flex max-w-3xl flex-col items-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE.logo}
          alt="Monograma CS/JC"
          className="h-48 w-auto md:h-64"
        />
        <h1 className="cs-display cs-gold-text mt-4 text-4xl md:text-6xl">
          CORONEL SALAZAR
        </h1>
        <p className="cs-display mt-2 text-sm tracking-[0.45em] text-[#F2EEE6]">
          CONSORCIO JURÍDICO
        </p>
        <div className="cs-rule-blue my-6 w-48" />
        <p className="max-w-xl text-xl text-[#F2EEE6]/90 md:text-2xl">
          Amparo, litigio administrativo y gestión de trámites ante autoridades
          federales y locales
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a href={telHref(SITE.mainPhone)} className="cs-btn cs-btn-primary">
            <IconPhone size={18} />
            Llamar ahora
          </a>
          <a href="#contacto" className="cs-btn cs-btn-ghost">
            Solicitar consulta
          </a>
        </div>
      </div>
    </section>
  );
}

import { Reveal } from "./Reveal";

export function Tramites() {
  return (
    <section id="tramites" className="px-6 py-16">
      <Reveal className="mx-auto max-w-[1200px] text-center">
        <div className="cs-rule mb-10" />
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:text-left">
          <div>
            <h2 className="cs-display cs-gold-text text-3xl">
              Gestión de trámites
            </h2>
            <p className="mt-3 text-xl text-[#F2EEE6]/90">
              Gestión de trámites ante autoridades federales y locales.
            </p>
          </div>
          <a href="#contacto" className="cs-btn cs-btn-ghost shrink-0">
            Solicitar consulta
          </a>
        </div>
        <div className="cs-rule mt-10" />
      </Reveal>
    </section>
  );
}

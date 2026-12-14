import { SITE, lawyers, nav, telHref } from "@/lib/site";
import { Rays } from "./ui";

export function Footer() {
  return (
    <footer
      id="aviso"
      className="relative overflow-hidden border-t border-[#F5B54A]/20 px-6 py-16"
    >
      <Rays className="opacity-60" />
      <div className="relative mx-auto grid max-w-[1200px] gap-10 md:grid-cols-3">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE.logo}
            alt="Coronel Salazar"
            className="h-28 w-auto"
          />
          <p className="cs-display mt-3 text-sm text-[#F5B54A]">CORONEL SALAZAR</p>
          <p className="cs-display text-[10px] tracking-[0.3em]">CONSORCIO JURÍDICO</p>
        </div>
        <nav className="flex flex-col gap-2">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="cs-link">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="space-y-3 text-base">
          {lawyers.map((l) => (
            <p key={l.name}>
              <a href={telHref(l.tel)} className="cs-link block">
                {l.tel}
              </a>
              <a href={`mailto:${l.mail}`} className="cs-link block break-all">
                {l.mail}
              </a>
            </p>
          ))}
          <a href="#aviso" className="cs-link underline">
            Aviso de privacidad
          </a>
        </div>
      </div>
      <p className="relative mt-12 text-center text-sm text-[#8A857C]">
        © {new Date().getFullYear()} Coronel Salazar – Consorcio Jurídico
      </p>
    </footer>
  );
}

"use client";

import { IconMenu2, IconPhone, IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { SITE, nav, telHref } from "@/lib/site";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        solid || open
          ? "bg-[#12121C]/95 shadow-lg backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-6">
        <a href="#inicio" className="flex shrink-0 items-center gap-3 whitespace-nowrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE.logo}
            alt="Monograma Coronel Salazar"
            className="h-14 w-auto"
          />
          <span className="leading-tight">
            <span className="cs-display block text-sm text-[#F5B54A]">
              CORONEL SALAZAR
            </span>
            <span className="cs-display block text-[9px] tracking-[0.3em] text-[#F2EEE6]/80">
              CONSORCIO JURÍDICO
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="cs-link cs-display whitespace-nowrap text-[11px] tracking-[0.12em]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contacto" className="cs-btn cs-btn-primary hidden whitespace-nowrap lg:inline-flex">
          Contactar
        </a>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={telHref(SITE.mainPhone)}
            aria-label="Llamar"
            className="rounded-full border border-[#F5B54A]/60 p-2 text-[#F5B54A]"
          >
            <IconPhone size={20} />
          </a>
          <button
            type="button"
            aria-label="Menú"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="p-2 text-[#F5B54A]"
          >
            {open ? <IconX /> : <IconMenu2 />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 px-6 pb-6 lg:hidden">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="cs-display text-sm"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="cs-btn cs-btn-primary"
          >
            Contactar
          </a>
        </nav>
      )}
    </header>
  );
}

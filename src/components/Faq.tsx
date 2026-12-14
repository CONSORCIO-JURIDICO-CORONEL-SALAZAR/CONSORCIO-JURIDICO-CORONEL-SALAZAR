"use client";

import { IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";
import { faqs } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionTitle, SuggestedTag } from "./ui";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative px-6 py-24">
      <SuggestedTag />
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionTitle eyebrow="DUDAS FRECUENTES">
            Preguntas frecuentes
          </SectionTitle>
        </Reveal>
        {faqs.map((item, i) => (
          <div key={item.q} className="border-b border-[#F5B54A]/20">
            <button
              type="button"
              aria-expanded={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="cs-link flex w-full cursor-pointer items-center justify-between py-5 text-left text-xl"
            >
              {item.q}
              <IconChevronDown
                className={`shrink-0 text-[#F5B54A] transition ${
                  openIndex === i ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === i && (
              <p className="pb-5 text-[#F2EEE6]/75">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

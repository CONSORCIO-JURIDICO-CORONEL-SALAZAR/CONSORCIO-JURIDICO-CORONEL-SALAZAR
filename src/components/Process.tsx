import { processSteps } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionTitle, SuggestedTag } from "./ui";

export function Process() {
  return (
    <section className="relative px-6 py-24">
      <SuggestedTag />
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionTitle eyebrow="PROCESO">Cómo trabajamos</SectionTitle>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.title} className="text-center">
              <div className="cs-display mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#F5B54A] text-xl text-[#F5B54A]">
                {i + 1}
              </div>
              <h3 className="cs-display mt-4 text-base text-[#F2B35E]">
                {step.title}
              </h3>
              <p className="mt-2 text-[#F2EEE6]/75">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

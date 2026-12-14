import type { ReactNode } from "react";

export function SuggestedTag() {
  return (
    <span className="absolute right-4 top-3 text-[10px] italic text-[#8A857C] md:right-8">
      Elemento sugerido · no avalado por el cliente
    </span>
  );
}

export function Rays({ className = "" }: { className?: string }) {
  const right =
    "[background:linear-gradient(270deg,rgba(255,210,63,.9),transparent)]";
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <span className="cs-ray left-0 top-10 origin-left rotate-[28deg]" />
      <span className="cs-ray left-0 top-24 w-60 origin-left rotate-[40deg] opacity-60" />
      <span
        className={`cs-ray right-0 top-10 origin-right rotate-[-28deg] ${right}`}
      />
      <span
        className={`cs-ray right-0 top-24 w-60 origin-right rotate-[-40deg] opacity-60 ${right}`}
      />
    </div>
  );
}

export function SectionTitle({
  children,
  eyebrow,
}: {
  children: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="mb-10 text-center">
      {eyebrow && (
        <p className="cs-display mb-2 text-xs tracking-[0.3em] text-[#8FB0DB]">
          {eyebrow}
        </p>
      )}
      <h2 className="cs-display cs-gold-text text-3xl md:text-4xl">
        {children}
      </h2>
      <div className="cs-rule mx-auto mt-5 max-w-xs" />
    </div>
  );
}

import { IconBrandWhatsapp } from "@tabler/icons-react";
import { whatsappHref } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25D366] p-3 text-white shadow-lg md:hidden"
    >
      <IconBrandWhatsapp size={28} />
    </a>
  );
}

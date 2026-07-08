import { WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

/** Persistent floating WhatsApp button — high-converting for this business. */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(
        `Hello ${site.name}, I'd like to enquire about your CCTV products.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-[#25D366]/20 transition-transform hover:scale-110"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

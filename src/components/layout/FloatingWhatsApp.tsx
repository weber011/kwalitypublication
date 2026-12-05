import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage());

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kwality Publications on WhatsApp"
      className="group fixed bottom-5 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#5CE62E] bg-[#DCFFD0] px-4 text-sm font-extrabold text-[#15752A] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C6FFBA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#29C7FF] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-current/15" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}

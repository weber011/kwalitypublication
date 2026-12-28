import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WelcomeEnquiryModal } from '../ui/WelcomeEnquiryModal';

export function FloatingWhatsApp() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        aria-label="Open quick enquiry form"
        aria-haspopup="dialog"
        aria-expanded={isModalOpen}
        className="cta-shine group fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#16A34A] bg-[#15803D] px-3.5 text-sm font-extrabold text-white shadow-[0_0_22px_rgba(34,197,94,0.55)] transition-all duration-200 hover:bg-[#16A34A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] sm:bottom-6 sm:right-6 sm:px-4"
      >
        <MessageCircle className="h-5 w-5 shrink-0 fill-current/15" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </button>

      <WelcomeEnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

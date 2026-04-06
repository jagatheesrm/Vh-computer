import { MessageCircle } from 'lucide-react';

import { CONTACT } from '@/config/contact';

const WhatsAppFloat = () => {
  const handleClick = () => {
    window.open(
      `https://wa.me/${CONTACT.whatsapp.number}?text=Hi, I'm interested in your products.`,
      '_blank'
    );
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-whatsapp text-whatsapp-foreground rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-200 animate-pulse-slow"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </button>
  );
};

export default WhatsAppFloat;

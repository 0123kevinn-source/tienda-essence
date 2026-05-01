import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = ({
  phoneNumber = process.env.REACT_APP_WHATSAPP_NUMBER,
  message = "Hola! Quiero conocer tus perfumes 😍"
}) => {

  const openWhatsApp = () => {

    const phone = phoneNumber || '573203049349';

    const text = encodeURIComponent(message);

    window.open(
      `https://wa.me/${phone}?text=${text}`,
      '_blank'
    );
  };

  return (
    <button
      onClick={openWhatsApp}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl z-50 transition-all duration-300 hover:scale-110"
    >
      <MessageCircle size={28} />
    </button>
  );
};

export default WhatsAppButton;
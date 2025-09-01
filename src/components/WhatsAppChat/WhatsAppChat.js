import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppChat.css';

const WhatsAppChat = () => {
  return (
    <a
      href="https://wa.link/kyjuyu"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
    >
      <FaWhatsapp className="whatsapp-icon" />
    </a>
  );
};

export default WhatsAppChat;
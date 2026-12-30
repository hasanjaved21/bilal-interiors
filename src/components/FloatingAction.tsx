import { motion } from 'motion/react';

const STUDIO_WHATSAPP_URL =
  'https://wa.me/923112910568?text=Hello%20BILAL%20INTERIOR%2C%20I%20would%20like%20to%20book%20a%20consultation.';

export default function FloatingAction() {
  return (
    <motion.a
      href={STUDIO_WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp with BILAL INTERIOR (+92 311 2910568)"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.1, y: -3 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 right-6 z-40 w-15 h-15 flex items-center justify-center rounded-full drop-shadow-[0_10px_22px_rgba(23,23,23,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
    >
      <img
        src="/assets/aistudio/WhatsApp_icon_bdade3fc.png"
        alt="WhatsApp"
        className="w-full h-full object-contain"
      />
    </motion.a>
  );
}

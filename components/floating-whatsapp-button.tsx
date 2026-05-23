'use client'


import { MessageCircle } from "lucide-react"
import { motion } from 'framer-motion'

export default function FloatingWhatsAppButton() {

  const phoneNumber = '966501234567' // غيّر الرقم هنا
  const message = encodeURIComponent(
    'مرحبا، أود الاستفسار عن برامج الدراسة بالخارج'
  )

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/${phoneNumber}?text=${message}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <motion.button
      onClick={handleWhatsAppClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="
        fixed bottom-6 right-6 z-50
        bg-green-500 hover:bg-green-600
        text-white rounded-full p-4
        shadow-xl transition-all
        flex items-center justify-center
      "
      aria-label="Contact via WhatsApp"
      title="تواصل معنا عبر واتساب"
    >
     <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="currentColor"
  className="w-6 h-6"
>
  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.34 4.98L2 22l5.28-1.39c1.46.8 3.11 1.23 4.76 1.23 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.13c-1.54 0-3.05-.41-4.36-1.19l-.31-.18-3.13.82.84-3.05-.2-.32a7.9 7.9 0 0 1-1.21-4.19c0-4.38 3.57-7.95 7.95-7.95s7.95 3.57 7.95 7.95-3.57 7.95-7.95 7.95zm4.34-5.94c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.42-1.34-1.66-.14-.24-.02-.36.1-.48.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.42-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.86.84-.86 2.04 0 1.2.88 2.36 1 2.52.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/>
</svg>
    </motion.button>
  )
}
'use client'

import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function FloatingWhatsAppButton() {
  const handleWhatsAppClick = () => {
    const phoneNumber = '966501234567'
    const message = encodeURIComponent('مرحبا، أود الاستفسار عن برامج الدراسة بالخارج')
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  return (
    <motion.button
      onClick={handleWhatsAppClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle size={24} />
    </motion.button>
  )
}

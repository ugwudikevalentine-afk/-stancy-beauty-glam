'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { getGeneralWhatsAppURL } from '@/lib/utils/whatsapp'

export default function WhatsAppFAB() {
  const url = getGeneralWhatsAppURL()

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: [
          '0 0 0 0 rgba(37, 211, 102, 0.5)',
          '0 0 0 10px rgba(37, 211, 102, 0)',
        ],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
      }}
    >
      <div className="bg-[#25D366] text-white p-4 rounded-full shadow-lg">
        <MessageCircle size={24} />
      </div>
    </motion.a>
  )
}
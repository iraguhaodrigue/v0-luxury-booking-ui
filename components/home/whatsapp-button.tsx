'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

// Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env, e.g. 250788123456 (no + or spaces).
// The button stays hidden until a number is set.
const NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '')

export function WhatsAppButton() {
  const pathname = usePathname()
  const [show, setShow] = useState(false)

  // Appear once the visitor starts scrolling, so it never covers the hero search
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Not needed inside admin / owner / dashboard screens
  if (!NUMBER || /^\/(admin|owner|dashboard)/.test(pathname || '')) return null

  const text = encodeURIComponent('Hello KILUVA, I would like help with a booking.')

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={`https://wa.me/${NUMBER}?text=${text}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ scale: 0.6, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#1F7A4D] py-3 pl-3 pr-5 text-white shadow-[0_12px_30px_-8px_rgba(23,33,28,0.6)]"
        >
          <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden>
            <path d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 2 6.6L3 29l7.1-2.2c1.8 1 3.9 1.5 6 1.5 7 0 12.7-5.6 12.7-12.5S23 3 16 3zm0 22.8c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.2 1.3 1.4-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.2 5.2 16 5.2s10.6 4.6 10.6 10.3S21.8 25.8 16 25.8zm5.8-7.7c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.6-1.6-1-.8-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
          </svg>
          <span className="text-sm font-semibold">Chat with us</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './PageLoader.css'

export default function PageLoader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="page-loader"
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(4px)' }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="loader-content">
            <svg width="48" height="48" viewBox="0 0 36 36" fill="none">
              <rect width="36" height="36" rx="8" fill="#0B5FFF" />
              <path d="M10 12h16l-3 12H13l-3-12z" fill="white" opacity="0.9" />
              <path d="M13 8h10l-1 4H14l-1-4z" fill="white" />
            </svg>
            <div className="loader-bar">
              <div className="loader-bar-fill" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

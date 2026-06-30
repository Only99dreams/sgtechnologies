import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { HiArrowRight } from 'react-icons/hi'

export default function Hero() {
  const bgRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 8
      const y = (e.clientY / window.innerHeight - 0.5) * 8
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          x, y, duration: 1.5, ease: 'power2.out',
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" ref={bgRef}>
        <img
          src="/hero1.jpg"
          alt=""
          className="hero-bg-image"
          loading="eager"
        />
        <div className="hero-bg-overlay" />
      </div>

      <div className="hero-content container">
        <div className="hero-text">
          <motion.span
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Technology & Innovation
          </motion.span>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Technology That<br />
            <span className="gradient-text">Moves Africa Forward</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            SG Technologies (Sui Generis Technologies) is a technology company that
            builds digital products, platforms, and infrastructure for the African
            market. We turn ambitious ideas into reliable, high-impact technology
            solutions.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <a href="#shopafrica" className="btn btn-primary btn-ripple">
              Our Work <HiArrowRight />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

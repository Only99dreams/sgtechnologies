import { motion } from 'framer-motion'
import { useCountUp } from '../../hooks/useCountUp'

const stats = [
  { end: 5000, suffix: '+', label: 'Merchants' },
  { end: 50, suffix: 'K+', label: 'Products' },
  { end: 30, suffix: '+', label: 'Countries Reached' },
  { end: 5, suffix: '', label: 'Years' },
  { end: 100, suffix: '%', label: 'Commitment' },
]

function StatItem({ end, suffix, label }) {
  const { count, ref } = useCountUp(end)
  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-number">
        {count}{suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default function Statistics() {
  return (
    <section className="statistics-section">
      <div className="statistics-bg">
        <div className="statistics-gradient" />
      </div>
      <div className="container">
        <motion.div
          className="statistics-grid"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

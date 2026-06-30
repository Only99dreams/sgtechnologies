import { motion } from 'framer-motion'

const industries = [
  { name: 'Technology', icon: '💻' },
  { name: 'Finance', icon: '🏦' },
  { name: 'Real Estate', icon: '🏗️' },
  { name: 'Agriculture', icon: '🌾' },
  { name: 'Manufacturing', icon: '🏭' },
  { name: 'Logistics', icon: '🚚' },
  { name: 'Healthcare', icon: '🏥' },
  { name: 'Education', icon: '📚' },
  { name: 'Renewable Energy', icon: '☀️' },
  { name: 'Construction', icon: '🏛️' },
]

export default function Industries() {
  return (
    <section className="section industries" id="industries">
      <div className="container">
        <motion.div
          className="industries-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Industries We Operate In</span>
          <h2 className="section-title">Sectors Where We <span className="gradient-text">Excel</span></h2>
          <p className="section-subtitle">
            Our diversified portfolio spans ten critical sectors, enabling us to drive
            economic growth and create value across the spectrum of modern industry.
          </p>
        </motion.div>

        <div className="industries-grid">
          {industries.map((industry, i) => (
            <motion.div
              key={i}
              className="industry-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="industry-icon">{industry.icon}</span>
              <h3 className="industry-name">{industry.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

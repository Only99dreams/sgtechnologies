import { motion } from 'framer-motion'

const partners = [
  'TechVentures', 'GlobalLink', 'Meridian Group', 'Apex Industries',
  'Crest Capital', 'Pinnacle Partners', 'Horizon Corp', 'Vertex Ltd',
  'Summit Group', 'Nexus Enterprises',
]

export default function Partners() {
  const doubled = [...partners, ...partners]

  return (
    <section className="section partners" id="partners">
      <div className="container">
        <motion.div
          className="partners-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Our Partners</span>
          <h2 className="section-title">Trusted by Industry <span className="gradient-text">Leaders</span></h2>
        </motion.div>

        <div className="partners-track-wrapper">
          <motion.div
            className="partners-track"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 30,
              ease: 'linear',
              repeat: Infinity,
            }}
          >
            {doubled.map((name, i) => (
              <div key={i} className="partner-logo">
                <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
                  <rect x="0" y="0" width="120" height="40" rx="6" fill="currentColor" opacity="0.06" />
                  <text x="60" y="26" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600" opacity="0.35">{name}</text>
                </svg>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

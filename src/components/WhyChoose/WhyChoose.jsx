import { motion } from 'framer-motion'

const reasons = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Long-Term Vision',
    desc: 'We think in decades, not quarters. Our investments are guided by a long-term perspective that prioritizes sustainable growth over short-term gains.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
      </svg>
    ),
    title: 'Sustainable Growth',
    desc: 'Every business in our portfolio is built on a foundation of responsible practices, operational efficiency, and a commitment to environmental stewardship.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Global Partnerships',
    desc: 'Our network of strategic partners and alliances spans the globe, giving us access to world-class expertise, technology, and markets.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Operational Excellence',
    desc: 'We bring best-in-class management practices, rigorous governance, and continuous improvement methodologies to every business we own.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    title: 'Innovation',
    desc: 'We foster a culture of innovation across our portfolio, encouraging new ideas, technologies, and business models that create competitive advantage.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" />
      </svg>
    ),
    title: 'Strong Governance',
    desc: 'Our corporate governance framework ensures transparency, accountability, and ethical conduct at every level of the organization.',
  },
]

export default function WhyChoose() {
  return (
    <section className="section whychoose" id="whychoose">
      <div className="container">
        <motion.div
          className="whychoose-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Why Choose SG Technologies</span>
          <h2 className="section-title">Built to <span className="gradient-text">Last</span></h2>
          <p className="section-subtitle">
            What sets us apart is not just what we do, but how we do it — with discipline,
            integrity, and an unwavering focus on long-term value creation.
          </p>
        </motion.div>

        <div className="whychoose-grid">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              className="whychoose-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="whychoose-icon">{reason.icon}</div>
              <h3 className="whychoose-title">{reason.title}</h3>
              <p className="whychoose-desc">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'

const principles = [
  'Innovative thinking that solves real-world problems',
  'Reliable infrastructure built for scale',
  'Impact-driven solutions for the African market',
]

export default function CompanyOverview() {
  return (
    <section className="section overview" id="overview">
      <div className="container">
        <div className="overview-grid">
          <motion.div
            className="overview-image-wrapper"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=650&q=80"
              alt="SG Technologies corporate office"
              className="overview-image"
              loading="lazy"
            />
            <div className="overview-image-accent" />
          </motion.div>

          <motion.div
            className="overview-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="section-label">Who We Are</span>
            <h2 className="section-title">Technology <span className="gradient-text">for Africa</span></h2>
            <p className="overview-text">
              SG Technologies is a technology company that builds digital products,
              platforms, and infrastructure for the African market. From e-commerce
              to enterprise systems, we turn complex challenges into reliable,
              scalable technology solutions.
            </p>

            <div className="overview-boxes">
              <div className="overview-box">
                <span className="overview-box-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </span>
                <div>
                  <h4 className="overview-box-title">Our Mission</h4>
                  <p className="overview-box-text">To build technology that solves real problems and creates opportunity for African businesses and consumers.</p>
                </div>
              </div>

              <div className="overview-box">
                <span className="overview-box-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
                <div>
                  <h4 className="overview-box-title">Our Approach</h4>
                  <p className="overview-box-text">User-focused, engineering-driven, and built for scale — we create technology that performs and delivers impact.</p>
                </div>
              </div>
            </div>

            <div className="overview-principles">
              <h4 className="overview-principles-title">Our Principles</h4>
              <ul>
                {principles.map((p, i) => (
                  <li key={i} className="overview-principle">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <a href="#shopafrica" className="btn btn-primary">
              Our Products <HiArrowRight />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

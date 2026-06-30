import { motion } from 'framer-motion'
import { HiPhone, HiMail, HiOfficeBuilding, HiArrowRight } from 'react-icons/hi'

const contactInfo = [
  { icon: HiPhone, label: 'Phone', value: '+234 (1) 234 5678' },
  { icon: HiMail, label: 'Email', value: 'info@sgtechnologies.com' },
  { icon: HiOfficeBuilding, label: 'Head Office', value: '1A Adeola Odeku Street, Victoria Island, Lagos, Nigeria' },
]

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Contact Us</span>
          <h2 className="section-title">Get in <span className="gradient-text">Touch</span></h2>
          <p className="section-subtitle">
            Have a question, partnership proposal, or investment opportunity? We would love to hear from you.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-image-wrapper"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <img
              src="https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=600&q=80"
              alt="SG Technologies office"
              className="contact-image"
              loading="lazy"
            />
            <div className="contact-image-overlay">
              {contactInfo.map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="contact-image-info-item">
                    <div className="contact-image-info-icon">
                      <Icon />
                    </div>
                    <div>
                      <div className="contact-image-info-label">{item.label}</div>
                      <div className="contact-image-info-value">{item.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="Your name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="you@company.com" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input type="text" id="company" placeholder="Company name" />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="How can we help?" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Tell us more about your inquiry..." />
            </div>
            <button type="submit" className="btn btn-primary contact-submit">
              Send Message <HiArrowRight />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

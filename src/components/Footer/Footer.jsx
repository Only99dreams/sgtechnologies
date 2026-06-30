import { motion } from 'framer-motion'
import { FiTwitter, FiLinkedin, FiInstagram } from 'react-icons/fi'

const companyLinks = ['About Us', 'ShopAfrica', 'Careers', 'News']
const businessLinks = ['ShopAfrica']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                  <rect width="36" height="36" rx="8" fill="#0B5FFF" />
                  <path d="M10 12h16l-3 12H13l-3-12z" fill="white" opacity="0.9" />
                  <path d="M13 8h10l-1 4H14l-1-4z" fill="white" />
                </svg>
                <span>SG Technologies</span>
              </div>
              <p className="footer-desc">
                The parent company behind ShopAfrica — an e-commerce platform connecting African
                merchants and artisans with customers worldwide.
              </p>
              <div className="footer-socials">
                <a href="#twitter" aria-label="Twitter"><FiTwitter /></a>
                <a href="#linkedin" aria-label="LinkedIn"><FiLinkedin /></a>
                <a href="#instagram" aria-label="Instagram"><FiInstagram /></a>
              </div>
            </div>

            <div className="footer-links">
              <h4>Company</h4>
              <ul>
                {companyLinks.map((l) => (
                  <li key={l}><a href={`#${l.toLowerCase().replace(/\s/g, '')}`}>{l}</a></li>
                ))}
              </ul>
            </div>

            <div className="footer-links">
              <h4>Our Business</h4>
              <ul>
                {businessLinks.map((b) => (
                  <li key={b}><a href="https://shopafrica.online" target="_blank" rel="noopener noreferrer">{b}</a></li>
                ))}
              </ul>
            </div>

            <div className="footer-newsletter">
              <h4>Stay Updated</h4>
              <p>Subscribe to receive the latest news and updates about ShopAfrica and SG Technologies.</p>
              <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email address" />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>

          <motion.div
            className="footer-bottom"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p>&copy; 2026 SG Technologies (Sui Generis Technologies). All rights reserved.</p>
            <p>Parent company of <a href="https://shopafrica.online" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'underline' }}>ShopAfrica</a>.</p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

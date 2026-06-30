import { motion } from 'framer-motion'
import { HiArrowRight, HiShoppingCart, HiGlobe, HiUsers } from 'react-icons/hi'

export default function ShopAfrica() {
  return (
    <section className="section shopafrica" id="shopafrica">
      <div className="container">
        <motion.div
          className="shopafrica-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Flagship Product</span>
          <h2 className="section-title">
            <span className="gradient-text">ShopAfrica</span>
          </h2>
          <p className="section-subtitle">
            An e-commerce platform connecting African merchants and artisans with customers worldwide.
          </p>
        </motion.div>

        <div className="shopafrica-content">
          <motion.div
            className="shopafrica-image-wrapper"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=650&q=80"
              alt="ShopAfrica e-commerce platform"
              className="shopafrica-image"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            className="shopafrica-info"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="shopafrica-description">
              Built by SG Technologies, <strong>ShopAfrica</strong> is a full-featured
              e-commerce platform that empowers African merchants to sell their products
              to customers across the continent and beyond. From handmade crafts to
              consumer goods, ShopAfrica makes cross-border trade accessible, secure,
              and profitable.
            </p>

            <div className="shopafrica-features">
              <div className="shopafrica-feature">
                <div className="shopafrica-feature-icon">
                  <HiShoppingCart />
                </div>
                <div>
                  <h4>Merchant Marketplace</h4>
                  <p>Thousands of African sellers reaching global customers.</p>
                </div>
              </div>
              <div className="shopafrica-feature">
                <div className="shopafrica-feature-icon">
                  <HiGlobe />
                </div>
                <div>
                  <h4>Cross-Border Payments</h4>
                  <p>Multi-currency support with secure payment processing.</p>
                </div>
              </div>
              <div className="shopafrica-feature">
                <div className="shopafrica-feature-icon">
                  <HiUsers />
                </div>
                <div>
                  <h4>Logistics Network</h4>
                  <p>Integrated shipping and delivery across 30+ countries.</p>
                </div>
              </div>
            </div>

            <a
              href="https://shopafrica.online"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Visit ShopAfrica <HiArrowRight />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

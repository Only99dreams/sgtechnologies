import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'

const articles = [
  {
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=500&q=80',
    category: 'Corporate',
    date: 'March 15, 2026',
    title: 'SG Technologies Expands Renewable Energy Portfolio with New Solar Investment',
    excerpt: 'SG Energy announces a strategic investment in utility-scale solar infrastructure across three countries, reinforcing our commitment to sustainable energy.',
  },
  {
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&q=80',
    category: 'Growth',
    date: 'February 28, 2026',
    title: 'SG Capital Leads Series B Funding Round for African Fintech Startup',
    excerpt: 'Our investment arm spearheads a $15M funding round, backing innovative financial technology solutions that expand access to banking across the continent.',
  },
  {
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=500&q=80',
    category: 'Acquisition',
    date: 'January 12, 2026',
    title: 'SG Digital Acquires Leading Cloud Infrastructure Firm to Boost Technology Arm',
    excerpt: 'The acquisition strengthens our digital transformation capabilities and expands our footprint in the rapidly growing cloud services market.',
  },
]

export default function LatestNews() {
  return (
    <section className="section news" id="news">
      <div className="container">
        <motion.div
          className="news-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Latest News</span>
          <h2 className="section-title">Recent <span className="gradient-text">Updates</span></h2>
          <p className="section-subtitle">
            Stay informed about the latest developments, investments, and milestones across
            the SG Technologies group of companies.
          </p>
        </motion.div>

        <div className="news-grid">
          {articles.map((article, i) => (
            <motion.article
              key={i}
              className="news-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="news-card-image">
                <img src={article.image} alt={article.title} loading="lazy" />
                <span className="news-card-category">{article.category}</span>
              </div>
              <div className="news-card-body">
                <span className="news-card-date">{article.date}</span>
                <h3 className="news-card-title">{article.title}</h3>
                <p className="news-card-excerpt">{article.excerpt}</p>
                <a href="#news" className="news-card-link">
                  Read More <HiArrowRight />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

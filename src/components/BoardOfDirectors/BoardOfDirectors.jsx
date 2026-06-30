import { motion } from 'framer-motion'
import { FiLinkedin, FiMail } from 'react-icons/fi'

const directors = [
  {
    name: 'Miracle Joshua Nwasuka',
    position: 'Member BOD',
    bio: 'A Nigerian entrepreneur, software engineer, and digital innovator , passionate about building technology that solves real-world problems. His mission is to build scalable technology products that create lasting impact in Africa and beyond.',
    image: '/photo1.jpg',
    linkedin: ' https://www.linkedin.com/in/mirak00l',
    email: 'nwasukam@gmail.com',
  },
  {
    name: 'Idemudia Ikponmwosa Augustine',
    position: 'Member BOD',
    bio: 'A purpose-driven known for his strategic mindset, integrity, and commitment to excellence. He approaches challenges with curiosity, resilience, and a continuous desire to learn and grow. Passionate about innovation and meaningful impact, he values authenticity, strong relationships, and delivering results that create lasting value. His leadership style is defined by vision, discipline, and an unwavering commitment to personal and professional development.',
    image: '/photo2.jpg',
    linkedin: 'https://www.linkedin.com/in/augustine-idemudia-208bb634b',
    email: 'idemudiaaugustine77@gmail.com',
  },
  {
    name: 'Emmanuel Ogie Thompson',
    position: 'Member BOD',
    bio: 'A software engineer, entrepreneur, and technology innovator passionate about building businesses that solve real-world problems. Driven by a vision to create lasting impact, she is committed to advancing innovation, empowering businesses through technology, and developing sustainable solutions that improve lives across Africa and beyond.',
    image: '/photo3.jpg',
    linkedin: '#',
    email: 'Ogiethompson11@gmail.com',
  },
]

export default function BoardOfDirectors() {
  return (
    <section className="section board" id="leadership">
      <div className="container">
        <motion.div
          className="board-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Board of Directors</span>
          <h2 className="section-title">Our <span className="gradient-text">Leadership</span></h2>
          <p className="section-subtitle">
            Guided by experience, driven by purpose — our board brings decades of collective
            wisdom to every decision we make.
          </p>
        </motion.div>

        <div className="board-grid">
          {directors.map((director, i) => (
            <motion.div
              key={i}
              className="board-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="board-card-image">
                <img src={director.image} alt={director.name} loading="lazy" />
                <div className="board-card-overlay" />
              </div>
              <div className="board-card-body">
                <h3 className="board-card-name">{director.name}</h3>
                <span className="board-card-position">{director.position}</span>
                <p className="board-card-bio">{director.bio}</p>
                <div className="board-card-links">
                  <a href={director.linkedin} className="board-card-link" aria-label="LinkedIn">
                    <FiLinkedin />
                  </a>
                  <a href={`mailto:${director.email}`} className="board-card-link" aria-label="Email">
                    <FiMail />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

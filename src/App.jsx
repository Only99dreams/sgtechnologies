import { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar/Navbar'
import './components/Navbar/Navbar.css'
import Hero from './components/Hero/Hero'
import './components/Hero/Hero.css'
import CompanyOverview from './components/CompanyOverview/CompanyOverview'
import './components/CompanyOverview/CompanyOverview.css'
import Industries from './components/Industries/Industries'
import './components/Industries/Industries.css'
import WhyChoose from './components/WhyChoose/WhyChoose'
import './components/WhyChoose/WhyChoose.css'
import Statistics from './components/Statistics/Statistics'
import './components/Statistics/Statistics.css'
import BoardOfDirectors from './components/BoardOfDirectors/BoardOfDirectors'
import './components/BoardOfDirectors/BoardOfDirectors.css'
import CorporateValues from './components/CorporateValues/CorporateValues'
import './components/CorporateValues/CorporateValues.css'
import LatestNews from './components/LatestNews/LatestNews'
import './components/LatestNews/LatestNews.css'
import ShopAfrica from './components/ShopAfrica/ShopAfrica'
import './components/ShopAfrica/ShopAfrica.css'
import Partners from './components/Partners/Partners'
import './components/Partners/Partners.css'
import Contact from './components/Contact/Contact'
import './components/Contact/Contact.css'
import Footer from './components/Footer/Footer'
import './components/Footer/Footer.css'
import ScrollProgress from './components/ScrollProgress/ScrollProgress'
import './components/ScrollProgress/ScrollProgress.css'
import BackToTop from './components/BackToTop/BackToTop'
import './components/BackToTop/BackToTop.css'
import PageLoader from './components/PageLoader/PageLoader'
import './components/PageLoader/PageLoader.css'
import CursorGlow from './components/CursorGlow/CursorGlow'
import './components/CursorGlow/CursorGlow.css'
import './App.css'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <Hero />
      <CompanyOverview />
      <Industries />
      <WhyChoose />
      <Statistics />
      <BoardOfDirectors />
      <CorporateValues />
      <LatestNews />
      <ShopAfrica />
      <Partners />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  )
}

export default App

import Hero from '../components/Hero'
import About from '../components/About'
import Suites from '../components/Suites'
import Venues from '../components/Venues'
import HomeExperiences from '../components/HomeExperiences'
import Rooftop from '../components/Rooftop'
import Footer from '../components/Footer'
import BookBar from '../components/BookBar'

export default function Home({ ready }) {
  return (
    <main id="top" className="overflow-x-clip">
      <Hero ready={ready} />
      <About />
      {/* "No todo lujo necesita hacer ruido." y el recorrido por la suite, justo después de "Sobre" */}
      <Suites />
      {/* Envy Rooftop, Real Eatery y Gimnasio */}
      <Venues />
      <Rooftop />
      <HomeExperiences />
      <Footer />
      <BookBar dates />
    </main>
  )
}

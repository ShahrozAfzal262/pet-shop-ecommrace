import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Cta from '../components/Cta'

function Home() {
  return (
    <>
      <div className="hero-band">
        <div className="frame">
          <Navbar />
          <Hero />
        </div>
      </div>
      <About />
      <Cta />
    </>
  )
}

export default Home

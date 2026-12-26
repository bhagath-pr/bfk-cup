import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Schedule from './components/Schedule.jsx'
import Standings from './components/Standings.jsx'
import Glimpses from './components/Glimpses.jsx'
import Info from './components/Info.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Schedule />
        <Standings />
        <Glimpses />
        <Info />
      </main>
      <Footer />
    </>
  )
}

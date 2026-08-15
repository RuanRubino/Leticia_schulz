import { useState } from "react"
import LoadingScreen from "./components/LoadingScreen"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import SkillsMarquee from "./components/SkillsMarquee"
import Experience from "./components/Experience"
import Education from "./components/Education"
import Courses from "./components/Courses"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <div style={{ visibility: loaded ? "visible" : "hidden" }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <SkillsMarquee />
          <Experience />
          <Education />
          <Courses />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App

import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Portfolio } from "./components/Portfolio"
import { Services } from "./components/Services"
import { About } from "./components/About"
import { VideoStrip } from "./components/VideoStrip"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

function App() {
  return (
    <div className="min-h-svh bg-ink text-bone">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-bone focus:bg-ink focus:px-4 focus:py-2 focus:text-sm"
      >
        Aller au contenu principal
      </a>
      <Nav />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <About />
        <VideoStrip />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

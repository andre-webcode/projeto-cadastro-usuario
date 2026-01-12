import { Colors } from "./components/Colors"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import { Highlight } from "./components/Highlight"
import { Intro } from "./components/Intro"
import { NavBar } from "./components/NavBar"

function App() {
  return (
    <div>
      <NavBar />
      <Hero />
      <Intro />
      <Highlight />
      <Colors />
      <Footer/>
    </div>
  )
}

export default App
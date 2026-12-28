import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProductionBanner } from "./components/ProductionBanner";
import { About } from "./components/About";
import { AIWorkflow } from "./components/AIWorkflow";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Timeline } from "./components/Timeline";
import { Contact } from "./components/Contact";

function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <ProductionBanner />
        <About />
        <AIWorkflow />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
    </>
  );
}

export default App;

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import "./pages/Home.module.css";

const App = () => {
  return (
    <div className="scroll-smooth">
      <Navbar />

      {/* Push all content below fixed navbar */}
      <main className="pt-16">
        <section id="home" className="scroll-mt-16">
          <Home />
        </section>

        <section id="about" className="scroll-mt-16">
          <About />
        </section>

        <section id="education" className="scroll-mt-16">
          <Education />
        </section>

        <section id="skills" className="scroll-mt-16">
          <Skills />
        </section>

        <section id="projects" className="scroll-mt-16">
          <Projects />
        </section>

        <section id="contact" className="scroll-mt-16">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;

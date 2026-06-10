import About from "./Components/about";
import Hero from "./components/hero";
import Navbar from "./Components/navbar";
import Skills from "./Components/skills";
import Contact from "./Components/contact";
import Projects from "./Components/project";
import './App.css';
import ProjectCard from "./Components/ProjectCard";


function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Contact />
      <Projects />
      <ProjectCard/>

    </div>
  );
}


export default App;
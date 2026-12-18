import About from "./components/about/about";
import Hero from "./components/hero/hero";
import Experience from "./components/experience/experience";
import Projects from "./components/projectsPart/projects";

export default function Home() {
  return (
    <div className="space-y-10 sm:space-y-16">
      <Hero />
      <About />
      <Experience />
      <Projects />
    </div>
  );
}
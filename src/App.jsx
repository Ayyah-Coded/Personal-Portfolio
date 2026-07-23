import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Navbar from "./components/layout/Navbar";
import Skills from "./components/sections/Skills";

const App = () => {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
      </main>
    </div>
  );
};

export default App;
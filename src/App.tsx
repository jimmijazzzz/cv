import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Destinations from './components/Destinations';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Hero />
      <About />
      <Experience />
      <Destinations />
      <Gallery />
      <Contact />
    </div>
  );
}

export default App;

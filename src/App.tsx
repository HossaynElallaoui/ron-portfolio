import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import CV from './components/CV';

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30 scroll-smooth">
      <Navbar />
      <main className="container mx-auto px-6 max-w-7xl">
        <Hero />
        <Projects />
        <Certifications />
        <CV />
      </main>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-sm text-zinc-500 mt-20 bg-zinc-950">
        <p>&copy; {new Date().getFullYear()} El Houcine El Allaoui. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

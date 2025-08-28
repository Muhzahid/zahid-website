import './App.css';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import { Suspense, lazy } from 'react';


// Lazy loaded components
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Career = lazy(() => import('./pages/Career'));
const Project = lazy(() => import('./pages/Project'));

function App() {
  return (
<>
      <div>
      <Navbar />
        <section id="home" className="min-h-screen">
          <Home />
        </section>
        <section id="about" className="min-h-screen">
          <About />
        </section>
        <section id="Career" className="min-h-screen">
          <Career />
        </section>
        <section id="project" className="min-h-screen">
          <Project/>
        </section>
      <Footer />
    </div>
</>
  );
}

export default App;

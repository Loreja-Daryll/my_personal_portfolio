import { Routes, Route } from 'react-router-dom';
import GalaxyBackground from './components/GalaxyBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import Reels from './components/Reels';
import Services from './components/Services';
import Experience from './components/Experience';
import Footer from './components/Footer';
import ContactPage from './components/ContactPage';
import Education from './components/Education';
import ScrollToHash from './components/ScrollToHash';

function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Portfolio />
      <Reels />
      {/* Services is optional — remove this line if Sheena decides against it */}
      <Services />
      <Experience />
      <Education />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="relative min-h-screen w-full text-white">
      {/*
        GalaxyBackground renders ONCE here and only here, outside the
        Routes, so it's shared by both the home page and the new Contact
        page and never resets between them. It is position:fixed with a
        negative z-index, so it never scrolls and never resets.
        DO NOT add any background color, gradient, or a second copy of this
        component inside any page/section — every page below must stay
        fully transparent so this one continuous layer shows through
        everywhere without seams.
      */}
      <GalaxyBackground />

      <Navbar />

      {/* Handles scrolling to a section (e.g. #work) after navigating back
          to the home page from a different route like /contact — React
          Router doesn't do this automatically. */}
      <ScrollToHash />

      <main className="relative z-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

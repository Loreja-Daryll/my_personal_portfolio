import { Navigate, Route, Routes } from 'react-router-dom';
import About from './components/About';
import Backdrop from './components/Backdrop';
import Booking from './components/Booking';
import Experience from './components/Experience';
import Faq from './components/Faq';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Quote from './components/Quote';
import Results from './components/Results';
import ScrollToHash from './components/ScrollToHash';
import Services from './components/Services';
import ToolsStrip from './components/ToolsStrip';
import { VideoPlayerProvider } from './components/VideoPlayer';
import VideoIntro from './components/VideoIntro';
import Work from './components/Work';
import Workflow from './components/Workflow';
import { QUOTE_APPROVED } from './data/content';
import { moveSpotlight } from './hooks/spotlight';

function HomePage() {
  return (
    <VideoPlayerProvider>
      <div className="page" onPointerMove={moveSpotlight}>
        <Backdrop />
        <Navbar />
        <main>
          <Hero />
          <ToolsStrip />
          <VideoIntro />
          <Services />
          <Results />
          <Work />
          <Experience />
          <Workflow />
          {/* While waiting for approval, the quote shows on localhost only. */}
          {(QUOTE_APPROVED || import.meta.env.DEV) && <Quote />}
          <About />
          <Faq />
          <Booking />
        </main>
        <Footer />
      </div>
    </VideoPlayerProvider>
  );
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* The old contact page is now the booking section. */}
        <Route path="/contact" element={<Navigate to="/#book" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

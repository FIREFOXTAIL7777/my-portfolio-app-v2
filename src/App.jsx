import { Routes, Route } from 'react-router';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Portfolio } from './Pages/Portfolio/Portfolio';
import { Blogs } from './Pages/Blog/Blogs';
import { Contact } from './Pages/Contact/Contact';

import { BottomGradientOverlay } from './components/BottomGradientOverlay.jsx';
import { Modal } from './components/Modal';
import PlatformerVideo from './assets/videos/PlatformerVideo.mp4';
import WebVideo from './assets/videos/WebVideo.mp4';
import WhackamoleVideo from './assets/videos/WhackamoleVideo.mp4';

import './App.css';

function App() {
  return (
    <div className="bg-base-200">
      <Header />

      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/Blogs" element={<Blogs />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <BottomGradientOverlay />

      <Modal video={PlatformerVideo} id={'PlatformerVideo'} />
      <Modal video={WebVideo} id={'WebVideo'} />
      <Modal video={WhackamoleVideo} id={'WhackamoleVideo'} />

      <Footer />
    </div>
  );
}

export default App;

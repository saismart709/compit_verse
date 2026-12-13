import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import HomePage from './pages/HomePage';
import ProgramsPage from './pages/ProgramsPage';
import VideosPage from './pages/VideosPage';
import JournalsPage from './pages/JournalsPage';
import ResourcesPage from './pages/ResourcesPage';
import PracticePage from './pages/PracticePage';
import SavedPage from './pages/SavedPage';

export default function App() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <StudyProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-slate-50">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage onOpenVideo={setActiveVideo} />} />
              <Route path="/programs" element={<ProgramsPage />} />
              <Route path="/videos" element={<VideosPage onOpenVideo={setActiveVideo} />} />
              <Route path="/journals" element={<JournalsPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/saved" element={<SavedPage onOpenVideo={setActiveVideo} />} />
              <Route path="*" element={<HomePage onOpenVideo={setActiveVideo} />} />
            </Routes>
          </main>
          <Footer />
          <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
        </div>
      </BrowserRouter>
    </StudyProvider>
  );
}

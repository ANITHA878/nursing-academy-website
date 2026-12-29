import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CoursesPage from './pages/CoursesPage';
import SaudiPrometricPage from './pages/SaudiPrometricPage';
import CpdHoursPage from './pages/CpdHoursPage';
import TncneHoursPage from './pages/TncneHoursPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-charcoal">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/saudi-prometric-coaching" element={<SaudiPrometricPage />} />
          <Route path="/cpd-hours" element={<CpdHoursPage />} />
          <Route path="/tncne-hours" element={<TncneHoursPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

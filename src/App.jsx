import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import TheGurdwara from './pages/TheGurdwara';
import Sikhism from './pages/Sikhism';
import Services from './pages/Services';
import Education from './pages/Education';
import Donations from './pages/Donations';
import ContactUs from './pages/ContactUs';
import MissionVision from './pages/MissionVision';
import LangarHeritage from './pages/LangarHeritage';
import VisitorGuide from './pages/VisitorGuide';
import GurpurbCalendar from './pages/GurpurbCalendar';
import FAQ from './pages/FAQ';

import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Navigation />
        
        <main style={{ minHeight: '60vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/the-gurdwara" element={<TheGurdwara />} />
            <Route path="/sikhism" element={<Sikhism />} />
            <Route path="/services" element={<Services />} />
            <Route path="/education" element={<Education />} />
            <Route path="/donations" element={<Donations />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/mission-vision" element={<MissionVision />} />
            <Route path="/langar-heritage" element={<LangarHeritage />} />
            <Route path="/visitor-guide" element={<VisitorGuide />} />
            <Route path="/gurpurb-calendar" element={<GurpurbCalendar />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;

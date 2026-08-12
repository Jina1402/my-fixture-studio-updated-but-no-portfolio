/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import FinancialAppPage from './pages/FinancialAppPage';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import DIYTemplatesPage from './pages/DIYTemplatesPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/financial-app" element={<FinancialAppPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/templates" element={<DIYTemplatesPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

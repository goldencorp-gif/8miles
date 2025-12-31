
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import PropertyManagement from './pages/PropertyManagement';
import Sales from './pages/Sales';
import PropertiesLease from './pages/PropertiesLease';
import PropertiesSale from './pages/PropertiesSale';
import PropertyDetails from './pages/PropertyDetails';
import Appraisal from './pages/Appraisal';
import InfoPack from './pages/InfoPack';
import Areas from './pages/Areas';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Login from './pages/Login';
import PortalShell from './pages/PortalShell'; 
import ProtectedRoute from './components/Auth/ProtectedRoute';
import { PrivacyPolicy, Disclaimer } from './pages/Legal';
import { propertyService } from './services/propertyService';
import { LanguageProvider } from './context/LanguageContext';
import { SiteSettingsProvider } from './context/SiteSettingsContext';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// This helper determines if we should hide the Real Estate Header/Footer
const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isPortal = location.pathname === '/app' || location.pathname.startsWith('/app/');

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white text-slate-800">
      {!isPortal && <Header />}
      <main className="flex-grow">
        {children}
      </main>
      {!isPortal && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  useEffect(() => {
    propertyService.init();
  }, []);

  return (
    <SiteSettingsProvider>
      <LanguageProvider>
        <Router>
          <ScrollToTop />
          <LayoutWrapper>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/property-management" element={<PropertyManagement />} />
              <Route path="/sales" element={<Sales />} />
              <Route path="/properties/lease" element={<PropertiesLease />} />
              <Route path="/properties/sale" element={<PropertiesSale />} />
              <Route path="/property/:id" element={<PropertyDetails />} />
              <Route path="/appraisal" element={<Appraisal />} />
              <Route path="/landlord-info" element={<InfoPack />} />
              <Route path="/areas" element={<Areas />} />
              <Route path="/contact" element={<Contact />} />
              
              <Route path="/admin" element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              } />
              
              <Route path="/login" element={<Login />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/disclaimer" element={<Disclaimer />} />

              <Route path="/app/*" element={
                <ProtectedRoute>
                  <PortalShell />
                </ProtectedRoute>
              } />
            </Routes>
          </LayoutWrapper>
        </Router>
      </LanguageProvider>
    </SiteSettingsProvider>
  );
};

export default App;

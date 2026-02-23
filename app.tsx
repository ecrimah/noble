import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.tsx';
import Home from './pages/Home.tsx';
import About from './pages/About.tsx';
import ServiceDetail from './pages/ServiceDetail.tsx';
import ServicesIndex from './pages/services/index.tsx';
import EquipmentRentalPage from './pages/services/equipment-rental.tsx';
import ConsumablesPage from './pages/services/consumables.tsx';
import TrainingPage from './pages/services/training.tsx';
import Projects from './pages/Projects.tsx';
import Contact from './pages/Contact.tsx';
import ExecutiveBio from './pages/ExecutiveBio.tsx';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesIndex />} />
          <Route path="/services/equipment-rental" element={<EquipmentRentalPage />} />
          <Route path="/services/consumables" element={<ConsumablesPage />} />
          <Route path="/services/training" element={<TrainingPage />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/executive-bio" element={<ExecutiveBio />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;

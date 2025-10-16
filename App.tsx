import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CareersPage from './pages/CareersPage';
import ServicePage from './pages/ServicePage';
import NotFoundPage from './pages/NotFoundPage';
import ScrollToTop from './components/ScrollToTop';
import { servicesData } from './data/servicesData';
import type { ServiceData } from './data/servicesData';

const typedServicesData = servicesData as unknown as Record<string, ServiceData>;

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route 
            path="architectural-design" 
            element={<ServicePage {...typedServicesData.architecturalDesign} />} 
          />
          <Route 
            path="engineering-consultancy" 
            element={<ServicePage {...typedServicesData.engineeringConsultancy} />} 
          />
          <Route 
            path="project-management" 
            element={<ServicePage {...typedServicesData.projectManagement} />} 
          />
           <Route 
            path="sustainability-energy" 
            element={<ServicePage {...typedServicesData.sustainabilityEnergy} />} 
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ApkProvider } from './context/ApkContext';
import Layout from './components/Layout';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';
import WhatsNew from './pages/WhatsNew';
import NotFound from './pages/NotFound';

function App() {
  return (
    <ApkProvider>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/whats-new" element={<WhatsNew />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ApkProvider>
  );
}

export default App;

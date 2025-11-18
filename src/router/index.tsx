import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazily load page components
const Home = lazy(() => import('../pages/Home'));
const Catalog = lazy(() => import('../pages/Catalog'));
const Submit = lazy(() => import('../pages/Submit'));
const SpeciesDetailPage = lazy(() => import('../pages/SpeciesDetailPage'));
const NotFound = lazy(() => import('../pages/NotFound'));

const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}> {/* Add Suspense for lazy loading */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/species/:speciesId" element={<SpeciesDetailPage />} />
        <Route path="/submit" element={<Submit />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;

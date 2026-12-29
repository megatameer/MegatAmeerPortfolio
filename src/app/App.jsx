import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import SiteLayout from '../components/layout/SiteLayout.jsx';
import HomePage from '../pages/HomePage.jsx';
import ProjectDetailPage from '../pages/ProjectDetailPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import { projects } from '../data/projects.js';

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1));
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          {Object.values(projects).map((project) => (
            <Route
              key={project.slug}
              path={`/projects/${project.slug}`}
              element={<ProjectDetailPage project={project} />}
            />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}

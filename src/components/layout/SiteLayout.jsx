import { Outlet, useLocation } from 'react-router';
import Navbar from '../navigation/Navbar.jsx';
import SectionIndex from '../navigation/SectionIndex.jsx';
import Footer from './Footer.jsx';

export default function SiteLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="site-shell">
      <Navbar />
      {isHome && <SectionIndex />}
      <main id="main-content" className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

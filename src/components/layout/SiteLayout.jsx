import { Outlet } from 'react-router';
import Navbar from '../navigation/Navbar.jsx';
import Footer from './Footer.jsx';

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <a className="skipLink" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

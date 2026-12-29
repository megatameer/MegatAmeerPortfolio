import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import styles from './Navbar.module.css';
import { profile } from '../../data/profile.js';

const links = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const resumeHref = profile.resumePath;
  const sectionHref = (id) => (isHome ? `#${id}` : `/#${id}`);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.wordmark} to="/" aria-label="Megat Ameer Izzuddin home" onClick={closeMenu}>
          megat<span>.</span>ameer
        </Link>
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {links.map((link) => <a key={link.id} href={sectionHref(link.id)}>{link.label}</a>)}
        </nav>
        {resumeHref ? (
          <a className={styles.resumeLink} href={resumeHref} download>My resume <ArrowUpRight size={14} /></a>
        ) : (
          <span className={`${styles.resumeLink} ${styles.resumePending}`} aria-label="Resume PDF will be added before launch">My resume · soon</span>
        )}
        <button className={styles.menuButton} type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div className={styles.mobilePanel} id="mobile-navigation" hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {links.map((link, index) => <a key={link.id} href={sectionHref(link.id)} onClick={closeMenu}><span>0{index + 1}</span>{link.label}</a>)}
          {resumeHref ? <a className={styles.mobileResume} href={resumeHref} download onClick={closeMenu}>Download resume <ArrowUpRight size={15} /></a> : <span className={`${styles.mobileResume} ${styles.resumePending}`}>Resume PDF coming soon</span>}
        </nav>
      </div>
    </header>
  );
}

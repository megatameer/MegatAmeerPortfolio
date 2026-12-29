import { ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router';
import styles from './Footer.module.css';
import { profile } from '../../data/profile.js';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <span className={styles.kicker}>MADE BY MEGAT</span>
          <p className={styles.name}>Thanks for stopping by!</p>
          <span className={styles.descriptor}>COMPUTER SCIENCE STUDENT · MALAYSIA</span>
        </div>
        <div className={styles.links}>
          <a href={`mailto:${profile.email}`}><Mail size={14} /> Email <ArrowUpRight size={12} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a>
          <Link to="/">Back to top ↑</Link>
        </div>
        <span className={styles.copyright}>© {new Date().getFullYear()} MEGAT AMEER IZZUDDIN · BUILT WITH REACT</span>
      </div>
    </footer>
  );
}

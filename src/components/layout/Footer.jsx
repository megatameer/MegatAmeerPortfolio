import { ArrowUpRight } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <span className={styles.kicker}>MA / TECHNICAL FIELD JOURNAL</span>
          <p className={styles.name}>Megat Ameer Izzuddin</p>
        </div>
        <div className={styles.links}>
          <a href="mailto:megatameer2004@gmail.com">Email <ArrowUpRight size={13} /></a>
          <a href="https://www.linkedin.com/in/megatameerizzuddinzulhasnor" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
        </div>
        <span className={styles.copyright}>© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span>
      </div>
    </footer>
  );
}

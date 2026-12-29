import { useEffect, useState } from 'react';
import styles from './SectionIndex.module.css';

const sections = [
  { id: 'profile', label: 'Profile' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Selected work' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'education', label: 'Education' },
  { id: 'distinctions', label: 'Distinctions' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionIndex() {
  const [activeId, setActiveId] = useState('profile');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('cover');
    const sectionNodes = sections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const heroObserver = new IntersectionObserver(([entry]) => {
      setIsVisible(!entry.isIntersecting);
    }, { threshold: 0.15 });

    if (hero) heroObserver.observe(hero);

    const sectionObserver = new IntersectionObserver((entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visibleEntries[0]) setActiveId(visibleEntries[0].target.id);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });

    sectionNodes.forEach((node) => sectionObserver.observe(node));

    return () => {
      heroObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <aside className={`${styles.index} ${isVisible ? styles.visible : ''}`} aria-label="Page section index">
      <span className={styles.indexTitle}>INDEX</span>
      {sections.map((section, index) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className={activeId === section.id ? styles.active : ''}
          aria-current={activeId === section.id ? 'location' : undefined}
          aria-label={`${String(index + 1).padStart(2, '0')} ${section.label}`}
        >
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span className={styles.sectionLabel}>{section.label}</span>
        </a>
      ))}
    </aside>
  );
}

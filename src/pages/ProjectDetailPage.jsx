import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import Container from '../components/ui/Container.jsx';
import styles from './ProjectDetailPage.module.css';

export default function ProjectDetailPage({ project }) {
  return (
    <div className={styles.page}>
      <Container>
        <Link className={styles.backLink} to="/"><ArrowLeft size={14} /> Back to archive</Link>
        <div className={styles.headingRow}>
          <div>
            <p className={styles.kicker}>EXHIBIT {project.number} / {project.type.toUpperCase()}</p>
            <h1>{project.name}</h1>
            <p className={styles.subtitle}>{project.subtitle}</p>
          </div>
          <span className={styles.year}>{project.year}</span>
        </div>
        <div className={styles.specimen}>
          <span>VISUAL EVIDENCE / PENDING</span>
          <p>{project.visualStatus}</p>
          <small>Replace this area with verified, approved project material.</small>
        </div>
        <section className={styles.contentBlock}>
          <p className={styles.kicker}>01 / OVERVIEW</p>
          <h2>Project context</h2>
          <p>{project.summary}</p>
        </section>
        {project.metrics.length > 0 && (
          <section className={styles.contentBlock}>
            <p className={styles.kicker}>02 / EXPERIMENTAL RESULTS</p>
            <div className={styles.metrics}>
              {project.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
            </div>
            <p className={styles.disclaimer}>Performance figures are experimental results reported for the project and should not be interpreted as guaranteed real-world performance.</p>
          </section>
        )}
        <section className={styles.contentBlock}>
          <p className={styles.kicker}>TECHNOLOGY INDEX</p>
          <div className={styles.technologyList}>{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
        </section>
        <div className={styles.nextProject}><span>MORE FROM THE ARCHIVE</span><Link to="/">Return to selected work <ArrowUpRight size={15} /></Link></div>
      </Container>
    </div>
  );
}

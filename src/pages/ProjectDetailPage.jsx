import { useEffect } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lightbulb, Wrench } from 'lucide-react';
import Container from '../components/ui/Container.jsx';
import PhotoFrame from '../components/ui/PhotoFrame.jsx';
import styles from './ProjectDetailPage.module.css';
import { projects } from '../data/projects.js';

function ProjectGallery({ items = [] }) {
  if (!items.length) return null;
  return (
    <div className={styles.photoGrid}>
      {items.map((item, index) => (
        <article className={styles.photoCard} key={item.title}>
          <PhotoFrame src={item.src} alt={`${item.title}: ${item.detail}`} title={item.title} note={`Add: public${item.src}`} aspect={item.aspect || 'landscape'} fit={item.fit || 'cover'} tone={item.tone || 'blue'} />
          <div className={styles.photoCaption}><span>PHOTO 0{index + 1}</span><div><strong>{item.title}</strong><small>{item.detail}</small></div></div>
        </article>
      ))}
    </div>
  );
}

function MetricCards({ metrics = [] }) {
  if (!metrics.length) return null;
  return <div className={styles.metricsGrid}>{metrics.map((metric) => <div className={styles.metricCard} key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>;
}

function FeatureCards({ features = [] }) {
  if (!features.length) return null;
  return <div className={styles.featureGrid}>{features.map((feature, index) => <article className={styles.featureCard} key={feature.title}><span>0{index + 1}</span><h3>{feature.title}</h3><p>{feature.detail}</p></article>)}</div>;
}

function SectionTitle({ number, title, description }) {
  return <div className={styles.sectionTitle}><span>{number}</span><div><h2>{title}</h2>{description && <p>{description}</p>}</div></div>;
}

function KeretaCareSections({ project }) {
  return <>
    <section className={styles.projectSection}>
      <SectionTitle number="01" title="What is KeretaCare?" description={project.overview} />
      <FeatureCards features={project.features} />
    </section>
    <section className={styles.projectSection}>
      <SectionTitle number="02" title="How the system works" description="A simplified view of how the mobile app connects to the backend, AI models and database." />
      <div className={styles.architecture}>
        <div className={styles.architectureNode}><span>01</span><strong>{project.architecture.client.title}</strong><small>{project.architecture.client.detail}</small></div>
        <ArrowRight className={styles.architectureArrow} size={20} />
        <div className={styles.architectureNode}><span>02</span><strong>{project.architecture.backend.title}</strong><small>{project.architecture.backend.detail}</small></div>
        <ArrowRight className={styles.architectureArrow} size={20} />
        <div className={styles.architectureStack}>{project.architecture.services.map((service, index) => <div className={styles.architectureNode} key={service.title}><span>0{index + 3}</span><strong>{service.title}</strong><small>{service.detail}</small></div>)}</div>
      </div>
    </section>
    <section className={styles.projectSection}>
      <SectionTitle number="03" title="AI model accuracy" description="Test accuracy achieved by the two models used in KeretaCare." />
      <MetricCards metrics={project.metrics} />
    </section>
  </>;
}

function TridentSections({ project }) {
  return <>
    <section className={styles.projectSection}>
      <SectionTitle number="01" title="Project overview" description={project.overview} />
      <FeatureCards features={project.features} />
    </section>
    <section className={styles.projectSection}>
      <SectionTitle number="02" title="The detection workflow" description="A simplified explanation of the visual recognition process." />
      <div className={styles.workflowList}>{project.workflow.map((item, index) => <article className={styles.workflowItem} key={item.title}><span>0{index + 1}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div></article>)}</div>
    </section>
    <section className={styles.projectSection}>
      <SectionTitle number="03" title="Model performance" description="Reported mAP@50 results on held-out evaluation data." />
      <MetricCards metrics={project.metrics} />
    </section>
    <section className={styles.projectSection}>
      <SectionTitle number="04" title="Competition & exhibitions" description="TRIDENT is the project associated with the SEDIC 2026 competition entry." />
      <div className={styles.recognitionList}>{project.recognition.map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><strong>{item.title}</strong><small>{item.event}</small></div></article>)}</div>
    </section>
  </>;
}

function WindowsSections({ project }) {
  return <>
    <section className={styles.projectSection}>
      <SectionTitle number="01" title="What was the project about?" description={project.overview} />
      <div className={styles.workContext}><span>WORK ENVIRONMENT</span><strong>Great Eastern Malaysia & Brunei</strong><span>MY ROLE</span><strong>Enterprise IT migration support</strong></div>
    </section>
    <section className={styles.projectSection}>
      <SectionTitle number="02" title="My involvement" description="The activities below describe the support work I contributed to as part of a wider enterprise migration." />
      <div className={styles.workflowList}>{project.workflow.map((item, index) => <article className={styles.workflowItem} key={item.title}><span>0{index + 1}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div></article>)}</div>
      <ul className={styles.bulletList}>{project.scope.map((item) => <li key={item}><Wrench size={15} />{item}</li>)}</ul>
    </section>
    <section className={styles.projectSection}>
      <SectionTitle number="03" title="A little context" description="My internship involved several types of enterprise IT service requests, alongside the migration support work." />
      <MetricCards metrics={project.context} />
    </section>
  </>;
}

export default function ProjectDetailPage({ project }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${project.name} — Megat Ameer Izzuddin`;
    return () => { document.title = previousTitle; };
  }, [project.name]);

  const projectSequence = Object.values(projects);
  const currentIndex = projectSequence.findIndex((item) => item.slug === project.slug);
  const nextProject = projectSequence[(currentIndex + 1) % projectSequence.length];
  const projectNumber = Number(project.number) || currentIndex + 1;

  return (
    <div className={styles.page}>
      <Container>
        <div className={styles.backRow}><Link to="/#projects"><ArrowLeft size={15} /> Back to my projects</Link><span>PROJECT 0{projectNumber} / 03</span></div>
        <header className={styles.projectHero}>
          <div className={styles.projectHeroText}>
            <span className={styles.projectKicker}>{project.type} · {project.year}</span>
            <h1>{project.name}</h1>
            <p className={styles.projectSubtitle}>{project.subtitle}</p>
            <p className={styles.projectSummary}>{project.summary}</p>
            <div className={styles.technologyTags}>{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
          </div>
          <div className={styles.projectHeroVisual}>
            <PhotoFrame
              src={project.heroImage || project.gallery?.[0]?.src}
              alt={`${project.name} project visual`}
              title={`Add a ${project.name} project image`}
              note={(project.heroImage || project.gallery?.[0]?.src) ? `Image: public${project.heroImage || project.gallery[0].src}` : 'Add a project image'}
              aspect={project.heroImageAspect || project.gallery?.[0]?.aspect || 'landscape'}
              fit={project.heroImageFit || project.gallery?.[0]?.fit || 'cover'}
              tone={project.layout === 'atlas' ? 'blue' : project.layout === 'operations' ? 'yellow' : 'coral'}
              eager
            />
            <span className={styles.imageCaption}>{project.heroImageCaption || 'A glimpse of my project work'}</span>
          </div>
        </header>

        <section className={styles.contributionCard}>
          <div><span>MY CONTRIBUTION</span><p>{project.contribution}</p></div>
          <div className={styles.contributionIcon}><Lightbulb size={25} /></div>
        </section>

        {project.layout === 'product' && <KeretaCareSections project={project} />}
        {project.layout === 'atlas' && <TridentSections project={project} />}
        {project.layout === 'operations' && <WindowsSections project={project} />}

        {project.layout === 'product' ? (
          <section className={styles.projectSection}>
            <SectionTitle number="04" title="Project photos & screenshots" description="Additional KeretaCare screens and project photographs will be added here." />
            <div className={styles.emptyGalleryState}>More project visuals coming soon.</div>
          </section>
        ) : project.layout === 'atlas' && project.gallery?.length > 0 ? (
          <section className={styles.projectSection}>
            <SectionTitle number="05" title="Project photos & screenshots" description="TRIDENT project photographs and supporting visuals." />
            <ProjectGallery items={project.gallery} />
          </section>
        ) : null}

        <section className={styles.technologySection}>
          <span>TOOLS & TECHNOLOGIES I USED</span>
          <div className={styles.technologyTags}>{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
        </section>

        <div className={styles.projectNavigation}>
          <Link to="/#projects" className={styles.archiveLink}><ArrowLeft size={15} /> All projects</Link>
          {nextProject && <Link to={`/projects/${nextProject.slug}`} className={styles.nextLink}><span>NEXT PROJECT</span><strong>{nextProject.name}</strong><ArrowUpRight size={18} /></Link>}
        </div>
      </Container>
    </div>
  );
}

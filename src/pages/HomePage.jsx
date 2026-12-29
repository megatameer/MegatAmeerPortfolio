import { ArrowDown, ArrowUpRight, ScanEye } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { experience } from '../data/experience.js';
import { skillGroups } from '../data/skills.js';
import { education } from '../data/education.js';
import { achievements } from '../data/achievements.js';
import styles from './HomePage.module.css';

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function HomePage() {
  const featuredProjects = Object.values(projects);

  return (
    <>
      <section className={styles.cover} id="cover">
        <Container className={styles.coverInner}>
          <div className={styles.coverMeta}>
            <span>INDEPENDENT PORTFOLIO / 001</span>
            <span>{profile.location} · 2027</span>
          </div>
          <div className={styles.heroGrid}>
            <motion.div className={styles.heroCopy} initial="hidden" animate="visible" variants={reveal}>
              <p className={styles.eyebrow}>COMPUTER SCIENCE / SOFT COMPUTING</p>
              <h1>Building software.<br /><em>Testing models.</em><br />Working with real systems.</h1>
              <p className={styles.heroName}>{profile.fullName}</p>
              <p className={styles.heroDescription}>{profile.introduction}</p>
              <div className={styles.heroActions}>
                <a className={styles.primaryAction} href="#work">Explore selected work <ArrowUpRight size={15} /></a>
                {profile.resumePath ? (
                  <a className={styles.secondaryAction} href={profile.resumePath} download>Download resume <ArrowDown size={14} /></a>
                ) : (
                  <span className={`${styles.secondaryAction} ${styles.actionPending}`} aria-disabled="true">Resume PDF pending</span>
                )}
              </div>
            </motion.div>

            <motion.div className={styles.visualColumn} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }}>
              <div className={styles.visualFrame}>
                <div className={styles.visualTopline}><span>FIG. 001 / FEATURED SPECIMEN</span><span>ASSET PENDING</span></div>
                <div className={styles.visualPlaceholder}>
                  <div className={styles.visualCrosshair}><span /><span /></div>
                  <ScanEye size={38} strokeWidth={1} />
                  <p>PROJECT VISUAL</p>
                  <small>Replace with approved KeretaCare or TRIDENT imagery</small>
                </div>
                <div className={styles.visualFootline}><span>TECHNICAL FIELD JOURNAL</span><span>01 — 03</span></div>
              </div>
              <div className={styles.visualCaption}>A curated record of software, intelligence and technical operations.</div>
            </motion.div>
          </div>
          <div className={styles.coverIndex}>
            {featuredProjects.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`}>
                <span>{project.number}</span><strong>{project.name}</strong><small>{project.type.split('/')[0].trim()}</small>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section id="profile" className={styles.section}>
        <Container>
          <SectionHeading number="01" label="Profile" title="A practice shaped by software, intelligence and systems." description="A concise introduction to the person behind the projects." />
          <div className={styles.profileGrid}>
            <p className={styles.profileStatement}>I work across <em>software development</em>, applied AI and enterprise IT — connecting technical ideas with practical implementation.</p>
            <div className={styles.profileFacts}>
              <div><span>DISCIPLINE</span><strong>Computer Science</strong></div>
              <div><span>SPECIALISATION</span><strong>Soft Computing</strong></div>
              <div><span>UNIVERSITY</span><strong>Universiti Teknologi MARA</strong></div>
              <div><span>CGPA</span><strong>3.76 / 4.00</strong></div>
            </div>
          </div>
        </Container>
      </section>

      <section id="experience" className={`${styles.section} ${styles.sectionAlt}`}>
        <Container>
          <SectionHeading number="02" label="Experience" title="Professional environments. Practical responsibility." description="Enterprise IT support experience and academic teaching experience." />
          <div className={styles.timeline}>
            {experience.map((item, index) => (
              <article className={styles.timelineItem} key={`${item.role}-${item.period}`}>
                <span className={styles.timelineNumber}>0{index + 1}</span>
                <div><p className={styles.meta}>{item.period}</p><h3>{item.role}</h3><p className={styles.organisation}>{item.organisation}</p><p className={styles.itemDescription}>{item.summary}</p></div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="work" className={styles.section}>
        <Container>
          <SectionHeading number="03" label="Selected work" title="Three different problems. Three different forms of work." description="Explore the project records, technical decisions and outcomes." />
          <div className={styles.projectList}>
            {featuredProjects.map((project) => (
              <article className={styles.projectRow} key={project.slug}>
                <span className={styles.projectNumber}>{project.number}</span>
                <div className={styles.projectInfo}><p className={styles.meta}>{project.type} · {project.year}</p><h3>{project.name}</h3><p>{project.summary}</p></div>
                <Link className={styles.projectLink} to={`/projects/${project.slug}`} aria-label={`View ${project.name} case study`}><ArrowUpRight size={22} /></Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="capabilities" className={`${styles.section} ${styles.sectionAlt}`}>
        <Container>
          <SectionHeading number="04" label="Capabilities" title="A working index of technical capabilities." description="Technologies and tools drawn from the resume and project work. No proficiency percentages are assigned." />
          <div className={styles.skillGrid}>
            {skillGroups.map((group, index) => (
              <article className={styles.skillGroup} key={group.title}>
                <span className={styles.meta}>CAPABILITY / 0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.items.join(' · ')}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="education" className={styles.section}>
        <Container>
          <SectionHeading number="05" label="Education" title="Academic foundation." />
          <div className={styles.educationList}>
            {education.map((item) => (
              <article className={styles.educationItem} key={item.institution}>
                <div><p className={styles.meta}>{item.period}</p><h3>{item.qualification}</h3><p>{item.institution}</p>{item.specialisation && <span className={styles.specialisation}>{item.specialisation}</span>}</div>
                <strong>{item.cgpa}</strong>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="distinctions" className={`${styles.section} ${styles.sectionAlt}`}>
        <Container>
          <SectionHeading number="06" label="Distinctions" title="Recognition and participation." />
          <div className={styles.awardList}>
            {achievements.map((award) => (
              <div className={styles.awardItem} key={`${award.title}-${award.year}`}><strong>{award.title}</strong><span>{award.event}</span><time>{award.year}</time></div>
            ))}
          </div>
        </Container>
      </section>

      <section id="contact" className={styles.contactSection}>
        <Container>
          <p className={styles.eyebrow}>07 / CONTACT</p>
          <h2>Let's start a<br /><em>conversation.</em></h2>
          <a href={`mailto:${profile.email}`} className={styles.contactEmail}>{profile.email} <ArrowUpRight size={18} /></a>
          <p className={styles.contactNote}>For professional opportunities, project discussions and collaboration.</p>
        </Container>
      </section>
    </>
  );
}

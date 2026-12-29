import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness,
  Code2, Database, GraduationCap, Mail, MapPin, MonitorCog, BrainCircuit,
  Smartphone, Sparkles, Users, Trophy, Laptop,
} from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import PhotoFrame from '../components/ui/PhotoFrame.jsx';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { experience } from '../data/experience.js';
import { skillGroups } from '../data/skills.js';
import { education, relevantCoursework } from '../data/education.js';
import { achievements, activities, certifications, languages } from '../data/achievements.js';
import { studentGallery } from '../data/gallery.js';
import styles from './HomePage.module.css';

const skillIcons = [Code2, Laptop, Smartphone, Database, BrainCircuit, MonitorCog];

const projectCards = [
  {
    project: projects.keretacare,
    label: 'AI & MOBILE APP',
    image: '/images/keretacare/app-dashboard.webp',
    aspect: 'landscape',
    fit: 'contain',
    alt: 'KeretaCare mobile application dashboard screenshot',
    tone: 'coral',
    photoNote: 'Your supplied KeretaCare app screenshot',
  },
  {
    project: projects.trident,
    label: 'COMPUTER VISION',
    image: '/images/trident/detection-dashboard.webp',
    aspect: 'wide',
    fit: 'contain',
    alt: 'TRIDENT vessel detection dashboard screenshot',
    tone: 'blue',
    photoNote: 'TRIDENT detection dashboard screenshot supplied for the project',
  },
  {
    project: projects.windows,
    label: 'ENTERPRISE IT',
    image: '/images/windows-migration/windows-11-banner.webp',
    aspect: 'landscape',
    fit: 'contain',
    alt: 'Windows 11 Planning Your Migration banner',
    tone: 'blue',
    photoNote: 'The supplied Windows 11 migration banner',
  },
];

const quickFacts = [
  { value: '3.76', label: 'Bachelor CGPA', detail: 'out of 4.00' },
  { value: '216', label: 'IT requests', detail: 'handled during internship' },
  { value: '03', label: 'Featured projects', detail: 'software, AI and IT' },
  { value: '43', label: 'Students tutored', detail: 'across three subjects' },
];

function ProjectCard({ item, index }) {
  const { project } = item;
  return (
    <article className={styles.projectCard}>
      <Link to={`/projects/${project.slug}`} className={styles.projectPhotoLink} aria-label={`View ${project.name} project`}>
        <PhotoFrame
          src={item.image}
          alt={item.alt}
          title={`Add ${project.name} photo`}
          note={item.photoNote}
          aspect={item.aspect || (index === 0 ? 'wide' : 'landscape')}
          fit={item.fit || 'cover'}
          tone={item.tone}
        />
        <span className={styles.photoArrow}><ArrowUpRight size={18} /></span>
      </Link>
      <div className={styles.projectCardBody}>
        <div className={styles.projectMeta}><span>PROJECT 0{index + 1}</span><span>{project.year}</span></div>
        <span className={styles.projectCategory}>{item.label}</span>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className={styles.projectTags}>{project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}</div>
        <Link className={styles.textLink} to={`/projects/${project.slug}`}>See project details <ArrowRight size={15} /></Link>
      </div>
    </article>
  );
}

export default function HomePage() {
  return (
    <>
      <section className={styles.hero} id="home">
        <Container className={styles.heroInner}>
          <motion.div className={styles.heroCopy} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className={styles.helloTag}><Sparkles size={14} /> HELLO, I'M MEGAT</span>
            <h1>Computer Science student <em>who loves building things.</em></h1>
            <p className={styles.heroIntro}>I'm Megat Ameer Izzuddin, a Soft Computing student at UiTM. I'm interested in AI, software development and creating useful things with technology.</p>
            <div className={styles.heroMeta}><span><MapPin size={14} /> Malaysia</span><span><GraduationCap size={15} /> UiTM Shah Alam</span></div>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#projects">Explore my projects <ArrowUpRight size={16} /></a>
              <a className={styles.secondaryButton} href={`mailto:${profile.email}`}>Say hello <Mail size={15} /></a>
            </div>
          </motion.div>

          <motion.div className={styles.heroVisual} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.08 }}>
            <div className={styles.heroPortrait}>
              <PhotoFrame
                src="/images/profile/megat-graduation.webp"
                alt="Megat Ameer Izzuddin at his UiTM graduation ceremony"
                aspect="portrait"
                tone="blue"
                eager
              />
              <div className={styles.heroPortraitCaption}>
                <strong>Megat Ameer Izzuddin</strong>
                <span>Computer Science · UiTM Shah Alam</span>
              </div>
            </div>
          </motion.div>
        </Container>
        <Container className={styles.heroBottom}>
          <span className={styles.heroBottomLabel}>A LITTLE ABOUT MY JOURNEY</span>
          <a href="#about" className={styles.scrollLink}>Scroll to know me <ArrowDown size={15} /></a>
        </Container>
      </section>

      <section className={styles.quickFacts} aria-label="Quick highlights">
        <Container className={styles.quickFactsGrid}>
          {quickFacts.map((fact) => (
            <div className={styles.quickFact} key={fact.label}>
              <strong>{fact.value}</strong>
              <div><span>{fact.label}</span><small>{fact.detail}</small></div>
            </div>
          ))}
        </Container>
      </section>

      <section id="about" className={styles.section}>
        <Container>
          <SectionHeading number="01" label="A little about me" title="Student, builder and lifelong learner." description="A bit of context about what I study, what I've tried and what I enjoy working on." />
          <div className={styles.aboutGrid}>
            <div className={styles.aboutPhotoWrap}>
              <PhotoFrame
                src="/images/profile/megat-graduation.webp"
                alt="Megat at his UiTM graduation ceremony"
                fit="contain"
                title="Graduation photograph"
                note="Your supplied graduation photograph"
                aspect="portrait"
                tone="yellow"
              />
              <span className={styles.photoCaption}>A student journey, one project at a time.</span>
            </div>
            <div className={styles.aboutText}>
              <span className={styles.smallEyebrow}>NICE TO MEET YOU!</span>
              <h3>I'm curious about how technology can solve everyday problems.</h3>
              <p>I'm currently pursuing a Bachelor of Computer Science (Honours), specialising in Soft Computing at Universiti Teknologi MARA (UiTM), Shah Alam.</p>
              <p>Through university projects, I've explored mobile application development, artificial intelligence and computer vision. I have also gained experience in enterprise IT support, where I learned how technology is managed in a real working environment.</p>
              <p>Outside project work, I enjoy learning new things, sharing what I know and taking part in university activities.</p>
              <div className={styles.aboutMiniFacts}>
                <div><span>DEGREE</span><strong>Computer Science (Hons.)</strong></div>
                <div><span>SPECIALISATION</span><strong>Soft Computing</strong></div>
                <div><span>UNIVERSITY</span><strong>UiTM Shah Alam</strong></div>
                <div><span>GRADUATION</span><strong>2027 (expected)</strong></div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="projects" className={`${styles.section} ${styles.sectionTint}`}>
        <Container>
          <SectionHeading number="02" label="Things I've worked on" title="A few projects I'm proud of." description="A mix of mobile development, AI experiments and hands-on IT experience. Open a project to see the process, tools and results." />
          <div className={styles.projectsGrid}>
            {projectCards.map((item, index) => <ProjectCard item={item} index={index} key={item.project.slug} />)}
          </div>
        </Container>
      </section>

      <section id="experience" className={styles.section}>
        <Container>
          <SectionHeading number="03" label="Experience" title="Learning by doing, both at work and at university." description="My professional and academic experiences have helped me develop technical, communication and problem-solving skills." />
          <div className={styles.experienceList}>
            {experience.map((item, index) => (
              <article className={styles.experienceCard} key={`${item.role}-${item.period}`}>
                <div className={styles.experienceNumber}>0{index + 1}</div>
                <div className={styles.experienceBody}>
                  <div className={styles.experienceMeta}><span>{item.period}</span><span>{item.type}</span></div>
                  <h3>{item.role}</h3>
                  <p className={styles.experienceOrg}>{item.organisation}</p>
                  <p className={styles.experienceLocation}>{item.location}</p>
                  <p className={styles.experienceSummary}>{item.summary}</p>
                  {item.stat && <div className={styles.experienceHighlight}><strong>{item.stat.value}</strong><span>{item.stat.label}</span></div>}
                  <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="gallery" className={`${styles.section} ${styles.sectionTint}`}>
        <Container>
          <SectionHeading number="04" label="Snapshots & memories" title="Some moments beyond the screen." description="A few moments from project exhibitions, university activities and experiences beyond the classroom." />
          <div className={styles.galleryGrid}>
            {studentGallery.map((item, index) => (
              <article className={`${styles.galleryCard} ${item.span === 'wide' ? styles.galleryCardWide : ''}`} key={item.number}>
                <PhotoFrame src={item.placeholder ? undefined : item.src} alt={`${item.title} — ${item.detail}`} title={item.title} note={`Add: public${item.src}`} aspect={item.aspect} fit={item.fit || 'cover'} tone={item.tone} />
                <div className={styles.galleryCaption}><div><strong>{item.title}</strong><span>{item.detail}</span></div><time>{item.year}</time></div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="skills" className={styles.section}>
        <Container>
          <SectionHeading number="05" label="What I work with" title="Tools and technologies I've explored." description="A snapshot of my current technical toolkit. These are areas I've studied or used in coursework, projects and professional work." />
          <div className={styles.skillsGrid}>
            {skillGroups.map((group, index) => {
              const Icon = skillIcons[index] || Code2;
              return (
                <article className={styles.skillCard} key={group.title}>
                  <div className={styles.skillTop}><span>0{index + 1}</span><Icon size={20} strokeWidth={1.8} /></div>
                  <h3>{group.title}</h3>
                  <p>{group.descriptor}</p>
                  <div className={styles.skillTags}>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="education" className={`${styles.section} ${styles.sectionTint}`}>
        <Container>
          <SectionHeading number="06" label="My education" title="The academic side of my journey." description="Computer Science studies at UiTM, from diploma to bachelor's degree." />
          <div className={styles.educationGrid}>
            {education.map((item, index) => (
              <article className={styles.educationCard} key={item.institution}>
                <div className={styles.educationIcon}><GraduationCap size={23} /></div>
                <span className={styles.educationLevel}>{item.level} · {item.period}</span>
                <h3>{item.qualification}</h3>
                {item.specialisation && <span className={styles.educationSpecialisation}>{item.specialisation}</span>}
                <p>{item.institution}</p>
                <div className={styles.educationResult}><strong>{item.cgpa}</strong><span>CGPA</span></div>
              </article>
            ))}
          </div>
          <div className={styles.courseworkBox}>
            <div><BookOpen size={18} /><strong>Relevant coursework</strong></div>
            <div className={styles.courseworkTags}>{relevantCoursework.map((course) => <span key={course}>{course}</span>)}</div>
          </div>
        </Container>
      </section>

      <section id="achievements" className={styles.section}>
        <Container>
          <SectionHeading number="07" label="Little wins & activities" title="Experiences worth remembering." description="Achievements, university events and certifications gathered along the way." />
          <div className={styles.achievementLayout}>
            <div className={styles.awardsPanel}>
              <div className={styles.panelHeading}><Trophy size={19} /><h3>Awards & achievements</h3></div>
              {achievements.map((award) => (
                <article className={`${styles.awardRow} ${award.featured ? styles.awardFeatured : ''}`} key={`${award.title}-${award.year}`}>
                  <span>{award.number}</span><div><strong>{award.title}</strong><small>{award.event}</small></div><time>{award.year}</time>
                </article>
              ))}
            </div>
            <div className={styles.activityPanel}>
              <div className={styles.panelHeading}><Users size={19} /><h3>Activities & involvement</h3></div>
              {activities.map((activity) => <article className={styles.activityRow} key={activity.title}><div><strong>{activity.title}</strong><small>{activity.detail}</small></div><time>{activity.year}</time></article>)}
              <div className={styles.panelHeading}><Award size={18} /><h3>Certifications</h3></div>
              {certifications.map((cert) => <article className={styles.activityRow} key={cert.title}><div><strong>{cert.title}</strong><small>{cert.detail}</small></div><time>{cert.year}</time></article>)}
            </div>
          </div>
          <div className={styles.languagesRow}><span>LANGUAGES</span>{languages.map((language) => <div key={language.name}><strong>{language.name}</strong><small>{language.level}</small></div>)}</div>
        </Container>
      </section>

      <section id="contact" className={styles.contactSection}>
        <Container className={styles.contactInner}>
          <div className={styles.contactDecoration}><Sparkles size={22} /><span>THANKS FOR VISITING!</span></div>
          <h2>Have a project<br />or idea in mind?</h2>
          <p>I'd love to connect, learn from others and explore opportunities in software development, AI and technology.</p>
          <a className={styles.contactButton} href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={17} /></a>
          <div className={styles.contactSocials}>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={`mailto:${profile.email}`}>Email ↗</a>
          </div>
        </Container>
      </section>
    </>
  );
}

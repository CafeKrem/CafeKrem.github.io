import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HeroSection() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <Heading as="h1" className={styles.heroTitle}>
              Clément Dutriez
            </Heading>
            <p className={styles.heroSubtitle}>
              PhD Candidate in Computer Science
            </p>
            <p className={styles.heroAffiliation}>
              LRT Team — LIGM — Université Gustave Eiffel
            </p>
            <p className={styles.heroDescription}>
              Researching energy efficiency in B5G/6G networks applied to IoT.
              Passionate about AI-driven network optimization, reinforcement learning,
              and D2D communication. Currently serving as ATER (Teaching &amp; Research Assistant).
            </p>
            <div className={styles.heroButtons}>
              <Link className="button button--primary button--lg" to="/about">
                About Me
              </Link>
              <Link className="button button--outline button--lg" to="/research">
                My Research
              </Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            <img
              src="/img/photo.jpeg"
              alt="Clément Dutriez"
              className={styles.avatar}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function HighlightCard({title, emoji, description, link, linkLabel}) {
  return (
    <div className={clsx('col col--4', styles.highlightCol)}>
      <div className={styles.highlightCard}>
        <span className={styles.highlightEmoji} role="img" aria-label={title}>{emoji}</span>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
        <Link className="button button--primary button--md" to={link}>
          {linkLabel}
        </Link>
      </div>
    </div>
  );
}

function Highlights() {
  return (
    <section className={styles.highlights}>
      <div className="container">
        <div className="row">
          <HighlightCard
            title="Research"
            emoji="🔬"
            description="Energy efficiency in B5G/6G IoT networks using deep reinforcement learning, metaheuristics, and D2D communication strategies."
            link="/research"
            linkLabel="Learn more"
          />
          <HighlightCard
            title="Teaching"
            emoji="🎓"
            description="253+ hours of teaching across system programming, networking, system administration, and Python — from L1 to M2 level."
            link="/teaching"
            linkLabel="View courses"
          />
          <HighlightCard
            title="Publications"
            emoji="📄"
            description="Published at IEEE GLOBECOM and IEEE WCNC, focusing on improving energy lifetime in 5G mMTC networks."
            link="/publications"
            linkLabel="See publications"
          />
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const skills = [
    {category: 'Languages', items: ['Pharo (Smalltalk)', 'C/C++', 'Python', 'Bash']},
    {category: 'Tools & Methods', items: ['Git', 'OMNeT++', 'Docker', "Kubernetes"]},
    {category: 'Libraries', items: ['Pagmo', 'PyTorch', 'NumPy', 'scikit-learn']},
    {category: 'Networks', items: ['5G/6G', 'OpenAirInterface', 'srsRAN', 'open5GS', 'NB-IoT','LTE-M', 'D2D']},
    {category: 'AI/ML', items: ['Q-Learning', 'DQN', 'Supervised/Unsupervised Learning', 'Metaheuristics']},
  ];

  return (
    <section className={styles.skills}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>Technical Skills</Heading>
        <div className={styles.skillsGrid}>
          {skills.map(({category, items}) => (
            <div key={category} className={styles.skillCategory}>
              <h4>{category}</h4>
              <div className={styles.skillTags}>
                {items.map((item) => (
                  <span key={item} className={styles.skillTag}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Home"
      description="Clément Dutriez — PhD Candidate in Computer Science at Université Gustave Eiffel, researching energy efficiency in B5G/6G IoT networks.">
      <HeroSection />
      <main>
        <Highlights />
        <SkillsSection />
      </main>
    </Layout>
  );
}

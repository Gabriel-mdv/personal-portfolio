import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Menu,
  X,
} from 'lucide-react';
import {
  awards,
  education,
  experience,
  languages,
  leadership,
  profile,
  projects,
  research,
  skills,
} from './content/profile';

const navigation = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Research', '#research'],
  ['About', '#about'],
];

const categories = ['All', 'Education', 'Agriculture', 'Healthcare', 'Research & engineering'];

function matches(category: string, projectCategory: string) {
  if (category === 'All') return true;
  if (category === 'Research & engineering') {
    return ['Efficient AI', 'Robotics', 'Energy access', 'Software engineering'].includes(projectCategory);
  }
  return projectCategory.startsWith(category);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [hasAvatar, setHasAvatar] = useState(true);
  const visibleProjects = projects.filter((project) => matches(filter, project.category));

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="nav-inner">
          <a className="wordmark" href="#home" aria-label="Jean Gabriel Mpuhwezimana homepage">JGM<span>.</span></a>
          <nav id="primary-navigation" aria-label="Main navigation" className={menuOpen ? 'nav-links open' : 'nav-links'}>
            {navigation.map(([label, href]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="button small" href={profile.cv} download>
              <Download size={16} aria-hidden="true" /> CV
            </a>
            <button
              className="menu-button"
              type="button"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="container" tabIndex={-1}>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow"><span className="dot" /> Applied AI · software engineering · social impact</p>
            <p className="name">{profile.name}</p>
            <h1>Building AI systems that <em>expand opportunity.</em></h1>
            <p className="lead">{profile.bio}</p>
            <p className="affiliation">MSEAI candidate · Carnegie Mellon University Africa</p>
            <div className="actions">
              <a className="button primary" href="#work">Explore my work <ArrowDown size={18} aria-hidden="true" /></a>
              <a className="button" href={profile.cv} target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
          </div>

          <aside className="hero-aside" aria-label="Professional profile">
            <div className="portrait">
              {hasAvatar ? (
                <img src={profile.avatar} alt="Jean Gabriel Mpuhwezimana" onError={() => setHasAvatar(false)} />
              ) : (
                <div className="initials" aria-hidden="true">JG<span>.</span></div>
              )}
            </div>
            <div className="portrait-caption">
              <span>{profile.title}</span>
              <div className="social">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Jean Gabriel Mpuhwezimana on GitHub"><Github size={20} aria-hidden="true" /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Jean Gabriel Mpuhwezimana on LinkedIn"><Linkedin size={20} aria-hidden="true" /></a>
              </div>
            </div>
          </aside>

          <div className="stats" aria-label="Selected highlights">
            <div className="stat"><strong>Since 2021</strong><span>Professional software experience</span></div>
            <div className="stat"><strong>Best Paper</strong><span>Deep Learning Indaba 2026</span></div>
            <div className="stat"><strong>60,000+</strong><span>TEK Scholars community reach</span></div>
          </div>
        </section>

        <section id="work" className="section">
          <p className="eyebrow">01 / Selected work</p>
          <h2>Engineering for real-world needs.</h2>
          <p className="section-intro">A portfolio of research, software products and prototypes. Each project identifies my contribution and its current stage.</p>
          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={filter === category ? 'filter active' : 'filter'}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="count" aria-live="polite">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className="card project" key={project.title}>
                <div className="card-top">
                  <span className="kicker">{project.category}</span>
                  <span className="stage">{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.problem}</p>
                <h4>My contribution</h4>
                <p>{project.contribution}</p>
                {project.evidence && (
                  <div className="evidence">
                    <h4>Evidence &amp; status</h4>
                    <p>{project.evidence}</p>
                  </div>
                )}
                <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                {project.link && (
                  <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                    {project.linkLabel} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <p className="eyebrow">02 / Professional experience</p>
          <h2>From software to applied AI.</h2>
          <div className="experience-grid">
            <div className="timeline">
              {experience.map((role) => (
                <article className="job" key={`${role.org}-${role.role}`}>
                  <p className="period">{role.period}</p>
                  <h3>{role.role}</h3>
                  <p className="organization">{role.org}</p>
                  <ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </article>
              ))}
            </div>
            <aside>
              <h3 className="toolkit-title">Engineering toolkit</h3>
              {skills.map((skill) => (
                <div className="card skill-card" key={skill.name}>
                  <h4>{skill.name}</h4>
                  <div className="tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section id="research" className="section">
          <p className="eyebrow">03 / Research &amp; publications</p>
          <h2>Research with deployment in mind.</h2>
          <div className="research-list">
            {research.map((item, index) => (
              <article className="card research" key={item.title}>
                <span className="research-index">0{index + 1}</span>
                <div>
                  <p className="kicker">{item.venue}</p>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="distinction">{item.note}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="recognition">
            <h3>Recognition</h3>
            <div className="award-grid">
              {awards.map((award) => (
                <article className="card award" key={award.title}>
                  <p className="period">{award.period}</p>
                  <h4>{award.title}</h4>
                  <p>{award.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <p className="eyebrow">04 / About</p>
          <h2>Accessible technology, meaningful outcomes.</h2>
          <p className="lead about-lead">My engineering work is motivated by the challenges faced by communities with limited access to technology. I am interested in building useful, reliable systems, evaluating their limitations and learning from the people they serve.</p>
          <div className="about-grid">
            <div>
              <h3>Education</h3>
              {education.map((item) => (
                <article className="card brief" key={item.degree}>
                  <p className="period">{item.period}</p>
                  <h4>{item.degree}</h4>
                  <p>{item.org}</p>
                </article>
              ))}
            </div>
            <div>
              <h3>Leadership &amp; community</h3>
              {leadership.map((item) => (
                <article className="card brief" key={item.title}>
                  <p className="period">{item.period}</p>
                  <h4>{item.title}</h4>
                  <p>{item.org}</p>
                </article>
              ))}
            </div>
            <div className="languages">
              <h3>Languages</h3>
              <div className="card language-card">
                <div className="tags">{languages.map((language) => <span key={language}>{language}</span>)}</div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <p className="eyebrow">05 / Connect</p>
          <h2>Build something useful.</h2>
          <p>Open to mission-driven engineering, AI research and technical collaborations.</p>
          <div className="actions">
            <a className="button primary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> GitHub</a>
            <a className="button" href={profile.cv} download><Download size={18} aria-hidden="true" /> Download résumé</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>{profile.name} · {profile.title}</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;

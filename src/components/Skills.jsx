import { useState } from 'react';
import {
  Globe,
  Layers,
  FileCode,
  Terminal,
  Atom,
  Gauge,
  Server,
  Cpu,
  Cloud,
  GitBranch,
} from 'lucide-react';
import './Skills.css';

const CATEGORIES = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'frontend', label: 'Frontend & Mobile' },
  { id: 'cloud', label: 'Data & Cloud' },
  { id: 'architecture', label: 'Architecture' },
];

const SKILLS_DATA = [
  {
    name: 'Python & Django',
    icon: Terminal,
    group: 'backend',
    wide: true,
    category: 'Backend Core',
    description:
      'Building scalable backend logic, complex architectures, custom models, and robust server-side systems.',
    tags: ['Python', 'Django', 'ORM'],
  },
  {
    name: 'React & React Native',
    icon: Atom,
    group: 'frontend',
    category: 'Frontend & Mobile',
    description:
      'Designing modular frontend components, hooks, state management, and cross-platform native mobile apps.',
    tags: ['React', 'React Native', 'Redux'],
  },
  {
    name: 'JavaScript & TypeScript',
    icon: FileCode,
    group: 'frontend',
    category: 'Languages',
    description:
      'Developing type-safe client-side logic, responsive interactions, and clean maintainable codebases.',
    tags: ['ES6+', 'TypeScript', 'DOM'],
  },
  {
    name: 'REST APIs & DRF',
    icon: Layers,
    group: 'backend',
    category: 'API Engineering',
    description:
      'Engineering secure, fast RESTful APIs using Django REST Framework for seamless client-server data flow.',
    tags: ['DRF', 'REST', 'Auth'],
  },
  {
    name: 'Node.js & NestJS / Express',
    icon: Globe,
    group: 'backend',
    category: 'Backend Core',
    description:
      'Structuring event-driven asynchronous microservices and API gateways for scalable web systems.',
    tags: ['Node.js', 'NestJS', 'Express'],
  },
  {
    name: 'Databases',
    icon: Server,
    group: 'cloud',
    category: 'Data Core',
    description:
      'Designing relational database schemas, query optimization, indexing, and handling secure transactions.',
    tags: ['PostgreSQL', 'MySQL', 'SQL'],
  },
  {
    name: 'Software Architecture & ERP',
    icon: Cpu,
    group: 'architecture',
    wide: true,
    category: 'System Design',
    description:
      'Designing complex, high-concurrency SaaS platforms like School Thinker with modular services and data structures.',
    tags: ['SaaS', 'School ERP', 'Modular'],
  },
  {
    name: 'Docker & DevOps',
    icon: Gauge,
    group: 'cloud',
    category: 'DevOps',
    description:
      'Containerizing web applications, configuring Nginx reverse proxies, PM2 managers, and Docker Compose.',
    tags: ['Docker', 'Nginx', 'PM2'],
  },
  {
    name: 'Cloud Infrastructure',
    icon: Cloud,
    group: 'cloud',
    category: 'Cloud Core',
    description:
      'Configuring and managing secure deployments, S3 buckets, and databases across modern cloud providers.',
    tags: ['AWS', 'DigitalOcean', 'Firebase'],
  },
  {
    name: 'Git & Version Control',
    icon: GitBranch,
    group: 'architecture',
    category: 'Collaboration',
    description:
      'Managing branching workflows, pull requests, collaborative CI/CD pipelines, and reliable code backups.',
    tags: ['Git', 'CI/CD', 'Workflows'],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleSkills =
    activeCategory === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.group === activeCategory);

  return (
    <section
      id="skills"
      className="skills-section section-padding section-divider reveal"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="skills-top-bar">
          <div className="section-header skills-header">
            <span className="section-eyebrow">03 / Capabilities</span>
            <h2 id="skills-heading">Stack &amp; engineering toolkit.</h2>
            <p>Core technologies I rely on to ship fast, reliable, maintainable products.</p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter skills by category">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? SKILLS_DATA.length
                  : SKILLS_DATA.filter((s) => s.group === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`filter-tab ${isActive ? 'is-active' : ''}`}
                >
                  <span>{cat.label}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`skills-grid ${activeCategory === 'all' ? 'is-bento' : ''}`} role="tabpanel">
          {visibleSkills.map((skill) => {
            const IconComponent = skill.icon;
            const isWide = activeCategory === 'all' && skill.wide;
            return (
              <article
                key={skill.name}
                className={`skill-tile studio-card spotlight-card ${isWide ? 'is-wide' : ''}`}
              >
                <div className="skill-tile-top">
                  <div className="skill-icon-box" aria-hidden="true">
                    <IconComponent size={20} strokeWidth={1.75} />
                  </div>
                  <span className="skill-cat">{skill.category}</span>
                </div>

                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-desc">{skill.description}</p>

                <div className="skill-tags">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

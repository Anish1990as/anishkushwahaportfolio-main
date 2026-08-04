import React from 'react';
import { Globe, Layers, FileCode, Palette, Terminal, Atom, Eye, Gauge } from 'lucide-react';
import './Skills.css';

export default function Skills() {
  const skillsData = [
    {
      name: 'WordPress',
      icon: Globe,
      description: 'Building custom responsive websites, handling multisites, themes, custom themes, and full API integrations.',
      category: 'CMS & Backend'
    },
    {
      name: 'Elementor Pro',
      icon: Layers,
      description: 'Designing high-converting landing pages, custom theme builders, and dynamic template workflows.',
      category: 'Page Builders'
    },
    {
      name: 'HTML5 & Semantics',
      icon: FileCode,
      description: 'Creating structured, search-engine-optimized, and fully accessible markup structures.',
      category: 'Frontend Core'
    },
    {
      name: 'CSS3 & Layouts',
      icon: Palette,
      description: 'Advanced modern layouts (Grid/Flexbox), custom variables, transitions, and keyframe animations.',
      category: 'Frontend Core'
    },
    {
      name: 'JavaScript (ES6+)',
      icon: Terminal,
      description: 'Developing interactive elements, handling DOM manipulations, event listeners, and asynchronous API calls.',
      category: 'Frontend Core'
    },
    {
      name: 'React.js',
      icon: Atom,
      description: 'Structuring component-driven modular SPAs using React Hooks, props, state, and client routing.',
      category: 'Frontend Framework'
    },
    {
      name: 'UI/UX Optimization',
      icon: Eye,
      description: 'Troubleshooting responsiveness, fixing alignment discrepancies, and enhancing user interaction paths.',
      category: 'Design & Experience'
    },
    {
      name: 'Web Performance',
      icon: Gauge,
      description: 'Optimizing page load speed, asset caching, image compression, minification, and Core Web Vitals.',
      category: 'Optimization'
    }
  ];

  return (
    <section id="skills" className="skills-section section-padding reveal">
      <div className="container">
        <div className="section-header">
          <h2>Skills & Expertise</h2>
          <p>Proficiencies and modern tools I leverage to build premium web solutions</p>
        </div>

        <div className="skills-grid">
          {skillsData.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <div key={skill.name} className="skill-card metallic-card">
                <div className="skill-header">
                  <div className="skill-icon-wrapper">
                    <IconComponent className="skill-icon" size={24} />
                  </div>
                  <span className="skill-category">{skill.category}</span>
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-desc">{skill.description}</p>
                <div className="card-shine"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

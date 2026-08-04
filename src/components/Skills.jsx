import React from 'react';
import { Globe, Layers, FileCode, Palette, Terminal, Atom, Eye, Gauge, Server, Cpu, Cloud, GitBranch } from 'lucide-react';
import './Skills.css';

export default function Skills() {
  const skillsData = [
    {
      name: 'Python & Django',
      icon: Terminal,
      description: 'Building scalable backend logic, complex architectures, custom models, and robust server-side scripting.',
      category: 'Backend Core'
    },
    {
      name: 'React & React Native',
      icon: Atom,
      description: 'Designing modular frontend components, hooks, state managers (Redux/Context), and cross-platform native mobile apps.',
      category: 'Frontend & Mobile'
    },
    {
      name: 'JavaScript & TypeScript',
      icon: FileCode,
      description: 'Developing type-safe client-side logic, complex DOM manipulations, and clean scalable script architectures.',
      category: 'Languages'
    },
    {
      name: 'REST APIs & DRF',
      icon: Layers,
      description: 'Engineering secure, fast RESTful APIs using Django REST Framework for seamless client-server data flow.',
      category: 'API Engineering'
    },
    {
      name: 'Node.js & NestJS/Express',
      icon: Globe,
      description: 'Structuring event-driven asynchronous microservices and API gateways for scalable web systems.',
      category: 'Backend Core'
    },
    {
      name: 'Databases (PostgreSQL/MySQL)',
      icon: Server,
      description: 'Designing relational database schemas, query optimization, indexing, and handling secure transactions.',
      category: 'Database Core'
    },
    {
      name: 'Software Architecture & ERP Design',
      icon: Cpu,
      description: 'Designing complex, high-concurrency SaaS platforms like School Thinker with modular services and data structures.',
      category: 'System Design'
    },
    {
      name: 'Docker & DevOps',
      icon: Gauge,
      description: 'Containerizing web applications, configuring Nginx reverse proxies, PM2 managers, and Docker Compose.',
      category: 'DevOps'
    },
    {
      name: 'Cloud Infrastructure',
      icon: Cloud,
      description: 'Configuring and managing secure hostings, S3 buckets, and databases on AWS, DigitalOcean, and Firebase.',
      category: 'Cloud Core'
    },
    {
      name: 'Git & Version Control',
      icon: GitBranch,
      description: 'Managing code version controls, branching workflows, pull requests, collaborative CI/CD pipelines, and backups.',
      category: 'Collaboration'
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

'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IconType } from 'react-icons';
import { FaArrowRight, FaLinkedin } from 'react-icons/fa6';
import {
  SiDocker,
  SiFirebase,
  SiAmazonwebservices,
  SiExpress,
  SiGit,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import './portfolio.css';

type Skill = {
  name: string;
  context: string;
  icon: IconType;
};

const skills: Skill[] = [
  { name: 'Next.js', context: '2+ years / App architecture', icon: SiNextdotjs },
  { name: 'React', context: 'Component systems / Performance-first UI', icon: SiReact },
  { name: 'TypeScript', context: 'Strict typing / Scalable codebases', icon: SiTypescript },
  { name: 'Tailwind CSS', context: 'Design systems / Responsive theming', icon: SiTailwindcss },
  { name: 'Node.js', context: 'Backend services / APIs', icon: SiNodedotjs },
  { name: 'Express.js', context: 'REST APIs / Middleware pipelines', icon: SiExpress },
  { name: 'Python', context: 'Automation / Data workflows', icon: SiPython },
  { name: 'MySQL', context: 'Relational modeling / Query tuning', icon: SiMysql },
  { name: 'MongoDB', context: 'Document modeling / Atlas deployments', icon: SiMongodb },
  { name: 'Firebase (Google)', context: 'Realtime DB / Firestore / Auth / Hosting', icon: SiFirebase },
  { name: 'AWS', context: 'Lambda / S3 / DynamoDB / Serverless infra', icon: SiAmazonwebservices },
  { name: 'Git', context: 'Trunk-based flow / PR discipline', icon: SiGit },
  { name: 'Docker', context: 'Containerized local + CI environments', icon: SiDocker },
];

const hobbies = [
  {
    title: 'Travel & Outdoors',
    description: 'Exploring new cities, hiking trails, and visual storytelling through photography.',
    image: '/weatherapp.jpg',
  },
  {
    title: 'Bodybuilding & Fitness',
    description: 'Strength training, discipline, and progressive routines that sharpen focus and consistency.',
    image: '/profilepic.JPG',
  },
  {
    title: 'Gaming',
    description: 'Tactical games and systems-driven worlds that fuel strategic and product thinking.',
    image: '/javaSnake.png',
  },
];

const projects = [
  {
    title: 'Netflix CRUD-like App',
    description:
      'A full-stack Movie CRUD platform built with React, Node.js, Django and SQLLite. Features include movie edits, API calls, and upload flows.',
    image: '/netflixapp.png',
    tags: ['React', 'Node.js', 'SQLite', 'Django'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ruvier14/netflix-movie-app' }],
  },
  {
    title: 'Stock Website - Stockphony',
    description:
      'Collaborative stock platform integrating Yahoo APIs, user auth, MongoDB storage, and real-time data updates.',
    image: '/stockphony.png',
    tags: ['React', 'Axios', 'Bootstrap', 'MongoDB'],
    links: [{ label: 'Live Demo', href: 'https://nugrezo.github.io/stockphony/#/' }],
  },
  {
    title: 'Gemini AI Clone - API Integration',
    description:
      'A Gemini-inspired UI experiment focused on LLM integration, prompt interactions, and front-end architecture.',
    image: '/quickstart.png',
    tags: ['React', 'Gemini API', 'CSS3'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ruvier14/API-Gemini-AI-Integration-Clone' }],
  },
  {
    title: 'Note Taking MERN Stack App',
    description:
      'MERN notes app with editing, deletion, and creation flows built around clean fundamentals and practical UX.',
    image: '/notesimg.png',
    tags: ['React', 'Express', 'Next.js', 'MongoDB'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Ruvier14/mern-notes-app' },
      { label: 'Live Demo', href: 'https://mern-notes-app-fe.onrender.com/' },
    ],
  },
  {
    title: 'Middleware Engineering - Book Auth',
    description:
      'Book exchange app where users list, borrow, and trade books securely with JWT and API-first backend architecture.',
    image: '/middleWareImg.png',
    tags: ['Node.js', 'Express', 'MongoDB Atlas', 'JWT'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ruvier14/MiddlewareProject_Book_Authentication' }],
  },
  {
    title: 'Weather App - OpenWeather API',
    description:
      'Weather dashboard built with Next.js and TypeScript featuring city search and condition rendering.',
    image: '/weatherapp.jpg',
    tags: ['Next.js', 'TypeScript', 'React 19', 'Tailwind CSS'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ruvier14/React-WeatherProject' }],
  },
];

const experiences = [
  {
    title: 'Software Engineer — Backend (API)',
    company: 'EcoMetricx — Irvine, CA',
    date: 'Nov 2025 — Apr 2026',
    description:
      'Built and maintained AWS-based serverless AI infrastructure and API services using Lambda, Bedrock, DynamoDB, CloudWatch, and Amplify to support AI orchestration and model serving. Collaborated with AI Team Lead, AI Architect, and Product Manager to improve QA/QC and refine end-to-end AI behavior. Implemented sliding-window tokenization strategies and tokenization result caching to reduce token consumption and improve inference latency. Integrated Lambda-based webhooks and server integrations to enable reliable, event-driven AI workflows and improved observability across CloudWatch.',
    tags: ['AWS', 'Lambda', 'Bedrock', 'DynamoDB', 'Serverless', 'AI Orchestration', 'API', 'Observability'],
  },
  {
    title: 'Product Engineer',
    company: 'Relentless Returns - FinTech Company',
    description:
      'Streamlined collaboration between executives, engineers, and designers, accelerating delivery speed and resolving critical defects. Delivered key features ahead of schedule using Agile methods.',
    tags: ['React', 'Node.js', 'Figma', 'TypeScript', 'Agile'],
  },
  {
    title: 'Freelance Software Developer',
    company: 'Self-Employed',
    description:
      'Built full-stack web applications for startups and small teams with a focus on scalability, usability, and long-term maintainability.',
    tags: ['React', 'Node.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Business Analyst / Automation',
    company: 'Rose Industries',
    description:
      'Automated manual workflows, improved data accuracy, and supported technical operations through process optimization initiatives.',
    tags: ['Bash', 'Python', 'MSSQL', 'Excel'],
  },
];

export default function Home() {
  const [showContactPopup, setShowContactPopup] = useState(false);
  const contactRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (contactRef.current && !contactRef.current.contains(event.target as Node)) {
        setShowContactPopup(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="page-shell">
      <header className="header">
        <div className="portfolio-container header-inner">
          <div className="logo-container">
            <div className="logo-placeholder">
              <span className="logo-text">RT</span>
            </div>
            <h1 className="brand-name">Rowe T.A. Tampus</h1>
          </div>

          <nav className="nav">
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#skills" className="nav-link">
              Skills
            </a>
            <a href="#experience" className="nav-link">
              Experience
            </a>
            <a href="#hobbies" className="nav-link">
              Hobbies
            </a>
            <span className="popover" ref={contactRef}>
              <button
                type="button"
                className="nav-link as-button"
                aria-haspopup="dialog"
                aria-expanded={showContactPopup}
                onClick={() => setShowContactPopup((value) => !value)}
              >
                Contact
              </button>
              {showContactPopup && (
                <div role="dialog" aria-label="Contact Email" className="popover-box">
                  <div className="popover-title">Get in touch</div>
                  <a href="mailto:ruvier20144@gmail.com" className="popover-email">
                    ruvier20144@gmail.com
                  </a>
                </div>
              )}
            </span>
          </nav>
        </div>
      </header>

      <section className="hero section">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />

        <div className="portfolio-container hero-content">
          <p className="section-kicker">{'// 00. INTRO'}</p>
          <h2 className="hero-title">Hi, I&apos;m Rowe T.A. Tampus</h2>
          <p className="hero-subtitle">
            Software Engineer building polished, scalable products with a strong bias for clarity,
            performance, and intentional user experience.
          </p>
          <div className="hero-buttons">
            <Link href="https://github.com/Ruvier14" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              View My Work <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="about-texture" aria-hidden="true">
          <span>const engineer = &quot;Rowe Tampus&quot;;</span>
          <span>const focus = [&quot;Product Quality&quot;, &quot;Scalability&quot;, &quot;DX&quot;];</span>
          <span>export const portfolio = () =&gt; &quot;minimal, premium, precise&quot;;</span>
        </div>

        <div className="portfolio-container">
          <p className="section-kicker">{'// 01. PROFILE'}</p>
          <div className="about-grid">
            <div className="about-text">
              <h2 className="section-title left">About Me</h2>
              <p>
                I&apos;m a software engineer with 2+ years of experience shipping full-stack applications,
                refining design systems, and solving product-level engineering problems.
              </p>
              <p>
                My approach balances technical rigor with visual precision. I care deeply about clean architecture,
                maintainable code, and interfaces that feel effortless for users.
              </p>

              <div className="about-buttons">
                <a href="/RT_Resume_Updated.pdf" download="Rowe_Tampus_Resume.pdf" className="btn btn-ghost">
                  Download Resume
                </a>
                <Link
                  href="https://www.linkedin.com/in/rowe-terre-antoine-a-tampus-664963223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-linkedin"
                >
                  LinkedIn <FaLinkedin aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="profile-photo">
              <Image
                src="/profilepic.JPG"
                alt="Rowe Tampus portrait"
                width={380}
                height={460}
                className="profile-image"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="portfolio-container">
          <p className="section-kicker">{'// 02. STACK'}</p>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">Core technologies I use to design and ship production-grade systems.</p>

          <div className="skills-tool-grid">
            {skills.map((skill) => {
              const SkillIcon = skill.icon;
              return (
                <article key={skill.name} className="tool-card">
                  <div className="tool-card-header">
                    <SkillIcon className="tool-icon" aria-hidden="true" />
                    <h3>{skill.name}</h3>
                  </div>
                  <p>{skill.context}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="hobbies" className="section hobbies-section">
        <div className="portfolio-container">
          <p className="section-kicker">{'// 03. OFFLINE'}</p>
          <h2 className="section-title">Hobbies & Interests</h2>
          <p className="section-subtitle">How I recharge and stay creatively sharp outside engineering work.</p>

          <div className="hobby-bento-grid">
            {hobbies.map((hobby) => (
              <article key={hobby.title} className="hobby-bento-card">
                <Image
                  src={hobby.image}
                  alt={hobby.title}
                  fill
                  className="hobby-bento-image"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="hobby-bento-overlay" />
                <div className="hobby-bento-content">
                  <h3>{hobby.title}</h3>
                  <p>{hobby.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section section">
        <div className="portfolio-container">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Recent builds focused on product quality and execution speed.</p>

          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-image">
                  <Image src={project.image} alt={project.title} className="project-img" width={640} height={360} />
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tech">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="project-link">
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="portfolio-container">
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">Professional milestones across engineering, product, and operations.</p>

          <div className="experience-list">
            {experiences.map((experience) => (
              <article key={experience.title} className="experience-item">
                <div className="experience-header">
                  <h3 className="experience-title">{experience.title}</h3>
                  <p className="experience-company">{experience.company}</p>
                </div>
                <div className="experience-content">
                  <p className="experience-description">{experience.description}</p>
                  <div className="experience-tags">
                    {experience.tags.map((tag) => (
                      <span key={tag} className="experience-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="portfolio-container">
          <p className="footer-text">&copy; {new Date().getFullYear()} Rowe Tampus. All rights reserved.</p>
          <div className="footer-links">
            <a href="https://github.com/Ruvier14" target="_blank" rel="noopener noreferrer" className="footer-link">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/rowe-terre-antoine-a-tampus-664963223"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <a href="mailto:ruvier20144@gmail.com" className="footer-link">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
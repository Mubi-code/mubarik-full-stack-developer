import { useEffect } from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Code2, CircleCheck, CircleDashed, CircleDot, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import Header from './components/Header.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import { journey, profile, projects, services, skills } from './data/portfolio.js';

function SocialLinks() {
  return <div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a><a href={`mailto:${profile.email}`} aria-label="Email Mubarik"><Mail size={17} /></a></div>;
}

function Hero() {
  return <section className="hero wrap" id="home">
    <div className="hero-copy reveal">
      <p className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIPS & COLLABORATION</p>
      <h1>Building digital<br /><span>experiences</span><br />through code<span className="period">.</span></h1>
      <p className="hero-intro">I’m <strong>{profile.name}</strong>, {profile.positioning}</p>
      <div className="hero-actions"><a className="button button-dark" href="#projects">Explore my work <ArrowRight size={16} /></a><a className="button button-plain" href="#contact">Get in touch <ArrowUpRight size={16} /></a></div>
      <div className="hero-bottom"><SocialLinks /><a href="#about" className="scroll-cue">SCROLL TO EXPLORE <ArrowDown size={14} /></a></div>
    </div>
    <div className="hero-art reveal" style={{ '--delay': '130ms' }} aria-hidden="true">
      <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-dot" />
      <div className="code-window"><div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>mubarik / portfolio.jsx</span><Braces size={15} /></div>
        <div className="code-body"><div className="code-line"><span>01</span><code><b>const</b> developer = {'{'}</code></div><div className="code-line"><span>02</span><code>&nbsp; name: <em>'Mubarik'</em>,</code></div><div className="code-line"><span>03</span><code>&nbsp; focus: <em>'Full-stack'</em>,</code></div><div className="code-line"><span>04</span><code>&nbsp; mindset: <em>'Always learning'</em>,</code></div><div className="code-line"><span>05</span><code>&nbsp; building: <i>true</i></code></div><div className="code-line"><span>06</span><code>{'}'};</code></div><div className="code-line code-comment"><span>07</span><code>// good ideas, made real</code></div>
          <div className="terminal-line"><span>➜</span> npm run build <b>✓ ready</b></div>
        </div>
      </div>
      <div className="float-chip chip-top"><Code2 size={15} /> CURIOUS BY DEFAULT</div><div className="float-chip chip-bottom"><Sparkles size={15} /> MAKING IT WORK, THEN BETTER</div><div className="art-caption">A little curiosity<br />goes a long way.</div>
    </div>
  </section>;
}

function About() {
  return <section className="section wrap" id="about"><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Learning by<br /><span>building things.</span></>} note="Software Engineering student · Aspiring Full-Stack Developer" />
    <div className="about-grid"><div className="about-visual reveal"><div className="portrait"><img src={profile.photo} alt={profile.photoAlt} width="900" height="900" /></div><div className="about-stamp">IDEAS<br />INTO<br /><b>INTERFACES</b></div></div>
      <div className="about-copy reveal" style={{ '--delay': '100ms' }}><p className="lead">I’m interested in the craft of making software useful: understanding a problem, shaping a clear experience, and building it one thoughtful step at a time.</p><p>{profile.intro}</p><p>I’m working toward real-world projects, internship opportunities, and collaboration with people who enjoy turning good ideas into practical products. I value steady learning, honest communication, and code that the next person can understand.</p>
        <div className="about-facts"><div><span>01</span><strong>Learn with intent</strong><small>Understand the why, then practice the how.</small></div><div><span>02</span><strong>Build for people</strong><small>Make useful things easy to use.</small></div><div><span>03</span><strong>Keep improving</strong><small>Small, consistent steps add up.</small></div></div>
        <a className="text-link" href="#journey">Explore my learning journey <ArrowUpRight size={15} /></a>
      </div></div></section>;
}

const tierIcons = { practical: CircleCheck, familiar: CircleDot, learning: CircleDashed };

function Skills() {
  return <section className="section section-tint" id="skills"><div className="wrap"><SectionHeading eyebrow="TOOLS & TECHNOLOGY" title={<>A toolkit that’s<br /><span>always evolving.</span></>} note="Grouped by how I honestly use each technology today. Where I am still learning, I say so." />
    <div className="skills-grid skills-tiers">{skills.map((tier, i) => { const TierIcon = tierIcons[tier.id]; return <article className={`skill-card skill-tier tier-${tier.id} reveal`} style={{ '--delay': `${i * 65}ms` }} key={tier.id}><div className="skill-card-head"><span>0{i + 1}</span><TierIcon size={18} aria-hidden="true" /></div><h3>{tier.label}</h3><p>{tier.description}</p><ul className="skill-list">{tier.items.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.note}</span></li>)}</ul></article>; })}</div>
    <p className="honesty-note"><span className="status-dot" /> These groups reflect where I am today and will change as I grow. I do not use percentage bars.</p>
  </div></section>;
}

function Projects() {
  return <section className="section wrap" id="projects"><SectionHeading eyebrow="SELECTED WORK" title={<>Ideas, meet<br /><span>implementation.</span></>} note="Projects I have built while learning web development." />
    <div className={`projects-grid${projects.length < 3 ? ' projects-grid-compact' : ''}`}>{projects.map((project, i) => <ProjectCard key={project.number} project={project} index={i} total={projects.length} />)}</div>
    <div className="project-foot reveal"><p>Have an idea worth building?</p><a className="text-link" href="#contact">Let’s talk about it <ArrowUpRight size={15} /></a></div>
  </section>;
}

function Journey() {
  return <section className="section section-dark" id="journey"><div className="wrap"><SectionHeading eyebrow="THE LEARNING JOURNEY" title={<>Progress over<br /><span>perfect.</span></>} note="An honest snapshot of where I’m learning and what I’m working toward." />
    <div className="journey-layout"><div className="journey-intro reveal"><p>Every project is a chance to get a little better at the work and a little clearer about the problems I want to solve.</p><a href="#contact" className="button button-light">Connect with me <ArrowUpRight size={16} /></a></div>
      <div className="timeline">{journey.map((item, i) => <article className="timeline-item reveal" key={item.title} style={{ '--delay': `${i * 100}ms` }}><div className="timeline-marker">0{i + 1}</div><div className="timeline-content"><span className="timeline-date">{item.date}</span><h3>{item.title}</h3><strong>{item.place}</strong><p>{item.text}</p></div></article>)}</div>
    </div>
  </div></section>;
}

function Services() {
  return <section className="section wrap" id="services"><SectionHeading eyebrow="WAYS I CAN HELP" title={<>Thoughtful work,<br /><span>built together.</span></>} note="What I can help with today, and the areas I am still developing." />
    <p className="services-label reveal">AVAILABLE NOW</p>
    <div className="services-grid">{services.available.map(([num, title, text]) => <article className="service-item reveal" key={num}><span className="service-number">{num}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={18} /></article>)}</div>
    <p className="services-label reveal">STILL DEVELOPING <small>Not offered as services yet</small></p>
    <ul className="developing-list reveal">{services.developing.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ul>
  </section>;
}

function Contact() {
  return <section className="contact-section" id="contact"><div className="wrap contact-wrap"><div className="contact-main reveal"><p className="eyebrow"><span className="eyebrow-mark" /> HAVE A PROJECT OR OPPORTUNITY?</p><h2>Let’s make<br />something <span>useful.</span></h2><p>I’m open to conversations about internships, collaborative projects, and thoughtful freelance opportunities.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={19} /></a></div>
      <div className="contact-side reveal" style={{ '--delay': '140ms' }}><div className="contact-orbit"><span>M.</span><i /><i /><i /></div><p>Good things start<br />with a conversation.</p><SocialLinks /><div className="contact-location"><span>BASED IN</span><a href={profile.locationUrl} target="_blank" rel="noreferrer"><strong>{profile.location}</strong></a></div></div>
    </div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="wrap footer-inner"><a className="wordmark footer-brand" href="#home"><span className="wordmark-icon">M.</span><span>{profile.shortName}<small>Building, learning, repeating.</small></span></a><nav aria-label="Footer navigation">{[['About','#about'],['Skills','#skills'],['Projects','#projects'],['Contact','#contact']].map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav><span className="copyright">© {new Date().getFullYear()} {profile.name}</span></div></footer>;
}

export default function App() {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><About /><Skills /><Projects /><Journey /><Services /><Contact /></main><Footer /></>;
}

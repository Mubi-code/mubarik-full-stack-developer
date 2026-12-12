import { ArrowDownRight, ArrowUpRight, Github, Image } from 'lucide-react';

export default function ProjectCard({ project, index, total }) {
  const links = [project.repo && { href: project.repo, label: 'Source code', icon: <Github size={15} /> }, project.demo && { href: project.demo, label: 'Live demo', icon: <ArrowUpRight size={15} /> }, project.fullImage && { href: project.fullImage, label: 'Full-page screenshot', icon: <Image size={15} /> }].filter(Boolean);
  return (
    <article className="project-card reveal" style={{ '--delay': `${index * 100}ms` }}>
      <div className="project-image"><img src={project.image} alt={project.imageAlt || `Preview of ${project.name}`} loading="lazy" /><span className="project-number">{project.number}</span><ArrowDownRight className="project-arrow" size={21} /></div>
      <div className="project-content">
        <div className="project-meta"><span>{project.type}</span><span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></div>
        <h3>{project.name}</h3><p>{project.description}</p>
        {project.stack.length > 0 && <ul className="tag-list">{project.stack.map((tag, i) => <li key={`${tag}-${i}`}>{tag}</li>)}</ul>}
        <div className="project-links">{links.length ? links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.icon}{link.label}</a>) : <span className="placeholder-link">Links will be added when available</span>}</div>
      </div>
    </article>
  );
}

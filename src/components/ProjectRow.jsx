import { TechText } from './UI';
import { tracks } from '../data/profile';

export default function ProjectRow({ project }) {
  return <article className="project-row">
    <div className="project-heading">
      <div className="project-eyebrow">
        <p className="mono project-meta">{project.label || tracks.find(track => track.id === project.track).title}</p>
        {project.status === 'Live' && <span className="project-live-badge"><span aria-hidden="true">●</span> Live</span>}
      </div>
      <h3>{project.title}</h3>
    </div>
    <div className="project-copy">
      <p>{project.summary || project.description}</p>
      <TechText items={project.stack} />
      {project.liveUrl
        ? <div className="project-actions">
            <a className="button secondary" href={project.liveUrl} target="_blank" rel="noreferrer"
              aria-label={'Live demo for ' + project.title + ' (opens in a new tab)'}>
              Live Demo <span aria-hidden="true">↗</span>
            </a>
            {project.githubUrl && <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer"
              aria-label={'GitHub repository for ' + project.title + ' (opens in a new tab)'}>
              GitHub <span aria-hidden="true">↗</span>
            </a>}
          </div>
        : <details className="project-details">
            <summary className="text-link" aria-label={'Project details: ' + project.title}>Project details <span aria-hidden="true">→</span></summary>
            <p>{project.description}</p>
          </details>}
    </div>
  </article>;
}

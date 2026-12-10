import { TechText } from './UI';
import { tracks } from '../data/profile';

export default function ProjectRow({ project }) {
  return <article className="project-row">
    <div className="project-heading">
      <p className="mono project-meta">{project.label || tracks.find(track => track.id === project.track).title}</p>
      <h3>{project.title}</h3>
    </div>
    <div className="project-copy">
      <p>{project.summary}</p>
      <TechText items={project.stack} />
      {project.url
        ? <a className="text-link" href={project.url} target="_blank" rel="noreferrer"
            aria-label={'View project: ' + project.title + ' (opens in a new tab)'}>
            View project <span aria-hidden="true">→</span>
          </a>
        : <details className="project-details">
            <summary className="text-link" aria-label={'View project: ' + project.title}>View project <span aria-hidden="true">→</span></summary>
            <p>{project.description}</p>
          </details>}
    </div>
  </article>;
}
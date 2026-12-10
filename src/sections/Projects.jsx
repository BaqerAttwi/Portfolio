import { useState } from 'react';
import { projects } from '../data/projects';
import ProjectRow from '../components/ProjectRow';
import TrackFilter from '../components/TrackFilter';
import { Reveal } from '../components/UI';

export default function Projects() {
  const [track, setTrack] = useState('all');
  const visible = projects.filter(project => track === 'all' || project.track === track);

  return <>
    <TrackFilter value={track} onChange={setTrack} label="Filter featured projects" />
    <div className="project-list">{visible.map((project, index) => <Reveal key={track + project.id}
      className="project-entry" delay={(index % 3) * 0.07}>
      <ProjectRow project={project} />
    </Reveal>)}</div>
  </>;
}
import { experience } from '../data/career';
import { Reveal } from '../components/UI';

export default function Experience() {
  return <ol className="timeline">{experience.map((job, index) => <li key={job.role + job.company}>
    <Reveal delay={Math.min(index, 3) * 0.07}>
      <article className="timeline-card">
        <p className="mono job-period">{job.period}</p>
        <div>
          <h3>{job.role}</h3>
          <p className="company">{job.company}</p>
          {job.details?.map(detail => <p className="job-detail" key={detail}>{detail}</p>)}
        </div>
      </article>
    </Reveal>
  </li>)}</ol>;
}
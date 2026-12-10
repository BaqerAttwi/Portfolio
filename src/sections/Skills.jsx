import { skills } from '../data/career';
import { Reveal, TechText } from '../components/UI';

export default function Skills() {
  return <div className="skills-list">{skills.map((group, index) => <Reveal key={group.title} delay={(index % 3) * 0.07}>
    <article className="skill-group">
      <h3>{group.title}</h3>
      <TechText items={group.items} />
    </article>
  </Reveal>)}</div>;
}
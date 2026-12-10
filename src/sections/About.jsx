import { profile } from '../data/profile';
import { Reveal } from '../components/UI';

export default function About() {
  return <div className="about-grid">
    <Reveal><p className="about-copy">{profile.summary}</p></Reveal>
    <Reveal delay={0.08}><div className="credentials">
      <p><strong>{profile.education}</strong><span>{profile.university}</span></p>
      <p><strong>{profile.certification}</strong></p>
    </div></Reveal>
  </div>;
}
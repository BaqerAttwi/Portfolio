import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiCode, FiGitBranch, FiLayers, FiServer } from 'react-icons/fi';
import { profile, specialties } from '../data/profile';

const specialtyIcons = { web: FiCode, infrastructure: FiServer, automation: FiGitBranch };

export default function Hero() {
  const reduce = useReducedMotion();
  const intro = reduce ? false : { opacity: 0, y: 12 };

  return <section id="home" className="hero" aria-labelledby="home-heading" tabIndex={-1}>
    <div className="container hero-inner">
      <motion.div className="hero-copy" initial={intro} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .45 }}>
        <p className="hero-location"><span />{profile.location}</p>
        <h1 id="home-heading">{profile.nameLines[0]} <span>{profile.nameLines[1]}</span></h1>
        <p className="hero-role">{profile.title}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="button primary">View projects <FiArrowUpRight aria-hidden="true" /></a>
          <a href="#contact" className="button secondary">Contact me</a>
        </div>
      </motion.div>
      <motion.div className="hero-visual" initial={intro} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : .5, delay: reduce ? 0 : .1 }}>
        <div className="expertise-panel">
          <div className="expertise-header"><FiLayers aria-hidden="true" /><p>Areas of expertise</p></div>
          <ul className="expertise-list">
            {specialties.map(({ id, title, detail }) => {
              const Icon = specialtyIcons[id];
              return <li key={id}><Icon aria-hidden="true" /><div><strong>{title}</strong><p>{detail}</p></div></li>;
            })}
          </ul>
          <a className="text-link" href="#capabilities">Explore services <FiArrowRight aria-hidden="true" /></a>
        </div>
      </motion.div>
    </div>
    <div className="container hero-bottom"><a href="#about" className="scroll-cue"><FiArrowDown aria-hidden="true" /> About me</a></div>
  </section>;
}

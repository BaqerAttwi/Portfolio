import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { profile } from '../data/profile';
import { SafeImage } from '../components/UI';
import useTyping from '../hooks/useTyping';
import infrastructure from '../assets/infrastructure.svg';

export default function Hero() {
  const typed = useTyping(profile.roles);
  const reduce = useReducedMotion();

  return <section id="home" className="hero" aria-labelledby="home-heading" tabIndex={-1}>
    <div className="container hero-inner">
      <motion.div className="hero-copy" initial={reduce ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.55 }}>
        <div className="hero-location mono"><FiMapPin aria-hidden="true" />{profile.location}</div>
        <h1 id="home-heading">{profile.nameLines[0]} <span>{profile.nameLines[1]}</span></h1>
        <p className="hero-role">{profile.title}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        <p className="typed mono" aria-hidden="true"><span />{typed}<i /></p>
        <div className="hero-actions">
          <a href="#projects" className="button primary">View Work <FiArrowUpRight aria-hidden="true" /></a>
          <a href="#contact" className="button secondary">Contact Me</a>
        </div>
      </motion.div>
      <motion.div className="hero-visual" initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduce ? 0 : 0.7 }}>
        <SafeImage className="infrastructure" src={infrastructure} alt="" />
      </motion.div>
    </div>
    <div className="container hero-bottom"><a href="#about" className="scroll-cue mono"><FiArrowDown aria-hidden="true" />Scroll down</a></div>
  </section>;
}
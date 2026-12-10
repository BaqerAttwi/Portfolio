import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUp, FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { navigation, profile } from '../data/profile';
import useSectionNavigation from '../hooks/useSectionNavigation';

export function SocialLinks() {
  return <div className="socials">
    <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /></a>
    <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><FiLinkedin aria-hidden="true" /></a>
    <a href={'mailto:' + profile.email} aria-label="Email"><FiMail aria-hidden="true" /></a>
  </div>;
}

export default function Layout({ children, isHome = true }) {
  const [menu, setMenu] = useState(false);
  const toggle = useRef(null);
  const nav = useRef(null);
  const { active, showTop, scrollYProgress } = useSectionNavigation(isHome);
  const hrefFor = id => (isHome ? '' : import.meta.env.BASE_URL) + '#' + id;

  return <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <header className="site-header" onKeyDown={event => {
      if (event.key === 'Escape' && menu) {
        setMenu(false);
        toggle.current.focus();
      }
    }}>
      {isHome && <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />}
      <div className="container nav-inner">
        <a className="brand" href={hrefFor('home')} aria-label={profile.shortName + ', home'} onClick={() => setMenu(false)}>
          <span className="monogram" aria-hidden="true">BA</span>{profile.shortName}
        </a>
        <nav ref={nav} id="site-nav" className={menu ? 'nav open' : 'nav'} aria-label="Primary navigation">
          {navigation.map(({ id, label }) => <a key={id} href={hrefFor(id)}
            aria-current={isHome && id === active ? 'location' : undefined}
            onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <button ref={toggle} type="button" className="icon-button menu-toggle" onClick={() => {
          setMenu(!menu);
          if (!menu) requestAnimationFrame(() => nav.current?.querySelector('a')?.focus());
        }} aria-expanded={menu} aria-controls="site-nav" aria-label={menu ? 'Close menu' : 'Open menu'}>
          {menu ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>
    </header>
    {isHome && <nav className="section-dots" aria-label="Section navigation">
      {navigation.map(({ id, label }) => <a key={id} href={hrefFor(id)} aria-label={label}
        aria-current={active === id ? 'location' : undefined}><span>{label}</span></a>)}
    </nav>}
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {profile.name}</p>
        <SocialLinks />
      </div>
    </footer>
    {showTop && <a href="#home" className="icon-button scroll-top" aria-label="Back to top"><FiArrowUp aria-hidden="true" /></a>}
  </>;
}

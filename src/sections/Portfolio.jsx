import { lazy, useEffect } from 'react';
import Layout from '../components/Layout';
import Section from '../components/Section';
import { navigation } from '../data/profile';
import About from './About';
import Capabilities from './Capabilities';
import Hero from './Hero';

const Projects = lazy(() => import('./Projects'));
const Experience = lazy(() => import('./Experience'));
const Skills = lazy(() => import('./Skills'));
const Contact = lazy(() => import('./Contact'));
const deferredIds = ['projects', 'experience', 'skills', 'contact'];

export default function Portfolio() {
  useEffect(() => {
    const main = document.getElementById('main-content');
    let frame = 0;
    const observer = new MutationObserver(() => alignAnchor(true));
    const cancelAlignment = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };

    function alignAnchor(correctPosition = false) {
      const id = window.location.hash.slice(1);
      const targetIndex = navigation.findIndex(item => item.id === id);
      if (targetIndex === -1) return;

      const earlierSections = navigation.slice(0, targetIndex + 1).filter(item => deferredIds.includes(item.id));
      if (earlierSections.some(item => !main.querySelector('[data-section-ready="' + item.id + '"]'))) {
        observer.observe(main, { childList: true, subtree: true });
        return;
      }

      observer.disconnect();
      // Earlier deferred sections can change the target's position after the native jump.
      if (correctPosition) {
        frame = requestAnimationFrame(() => {
          const target = document.getElementById(id);
          const headerHeight = document.querySelector('.site-header').offsetHeight;
          if (Math.abs(target.getBoundingClientRect().top - headerHeight) > 24) {
            target.scrollIntoView({ behavior: 'instant' });
          }
        });
      }
    }

    const onHashChange = () => {
      cancelAlignment();
      alignAnchor();
    };
    alignAnchor(true);
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('wheel', cancelAlignment, { passive: true });
    window.addEventListener('touchstart', cancelAlignment, { passive: true });
    return () => {
      cancelAlignment();
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('wheel', cancelAlignment);
      window.removeEventListener('touchstart', cancelAlignment);
    };
  }, []);

  return <Layout>
    <Hero />
    <Section id="about" title="About"><About /></Section>
    <Section id="capabilities" title="What I Do" label="Services" className="services-section"><Capabilities /></Section>
    <Section id="projects" title="Featured Projects" deferred><Projects /></Section>
    <Section id="experience" title="Experience" deferred><Experience /></Section>
    <Section id="skills" title="Skills" deferred><Skills /></Section>
    <Section id="contact" title="Contact" deferred><Contact /></Section>
  </Layout>;
}

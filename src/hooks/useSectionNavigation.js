import { useEffect, useState } from 'react';
import { useScroll } from 'framer-motion';
import { navigation } from '../data/profile';

export default function useSectionNavigation(enabled) {
  const [active, setActive] = useState('home');
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = Math.min(148, window.innerHeight * 0.3);
      let current = 'home';
      for (const { id } of navigation) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= readingLine) current = id;
      }
      if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
        current = 'contact';
      }
      setActive(current);
      setShowTop(window.scrollY > 500);
    };
    const queueUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(queueUpdate);
    observer.observe(document.getElementById('main-content'));
    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate);
    queueUpdate();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', queueUpdate);
      window.removeEventListener('resize', queueUpdate);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return { active, showTop, scrollYProgress };
}
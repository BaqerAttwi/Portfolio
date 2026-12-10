import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiImage } from 'react-icons/fi';

export function Reveal({ children, className, delay = 0 }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: reduce ? 0 : 0.38, delay: reduce ? 0 : delay }}>
    {children}
  </motion.div>;
}

export function TechText({ items }) {
  return <p className="tech-text mono">{items.map((item, index) => <span key={item}>
    {index > 0 && <span className="tech-divider"> / </span>}{item}
  </span>)}</p>;
}

export function SafeImage({ src, alt, className }) {
  const [failedSource, setFailedSource] = useState(null);
  return failedSource === src
    ? <span className={className} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt}><FiImage aria-hidden="true" /></span>
    : <img className={className} src={src} alt={alt} onError={() => setFailedSource(src)} />;
}

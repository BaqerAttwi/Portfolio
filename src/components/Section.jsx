import { Suspense, useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Reveal } from './UI';
import { navigation } from '../data/profile';

export function Loading() {
  return <div className="loading" role="status"><span />Loading section…</div>;
}

export default function Section({ id, title, label, children, deferred = false, className = '' }) {
  const ref = useRef(null);
  const nearby = useInView(ref, { margin: '520px 0px', once: true });
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    if (!deferred) return undefined;
    const requestFromHash = () => {
      const targetIndex = navigation.findIndex(item => '#' + item.id === window.location.hash);
      const sectionIndex = navigation.findIndex(item => item.id === id);
      if (targetIndex >= sectionIndex) setRequested(true);
    };
    requestFromHash();
    window.addEventListener('hashchange', requestFromHash);
    return () => window.removeEventListener('hashchange', requestFromHash);
  }, [deferred, id]);

  const ready = !deferred || nearby || requested;
  return <section id={id} ref={ref} className={'section ' + className} aria-labelledby={id + '-heading'} tabIndex={-1}>
    <div className="container">
      <Reveal className="section-heading">
        {label && <p className="section-label mono">{label}</p>}
        <h2 id={id + '-heading'}>{title}</h2>
      </Reveal>
      {ready ? <Suspense fallback={<Loading />}><div data-section-ready={id}>{children}</div></Suspense> : <div className="section-reserve" aria-hidden="true" />}
    </div>
  </section>;
}

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function useTyping(words) {
  const reduce = useReducedMotion();
  const [position, setPosition] = useState({ index: 0, length: words[0].length, deleting: false });
  const { index, length, deleting } = position;
  const word = words[index];

  useEffect(() => {
    if (reduce) return undefined;
    const complete = length === word.length;
    const empty = length === 0;
    const delay = deleting ? (empty ? 230 : 36) : (complete ? 2700 : 72);
    const timeout = window.setTimeout(() => {
      if (deleting && empty) {
        setPosition({ index: (index + 1) % words.length, length: 0, deleting: false });
      } else if (!deleting && complete) {
        setPosition({ index, length, deleting: true });
      } else {
        setPosition({ index, length: length + (deleting ? -1 : 1), deleting });
      }
    }, delay);
    return () => window.clearTimeout(timeout);
  }, [deleting, index, length, reduce, word.length, words.length]);

  return reduce ? words[0] : word.slice(0, length);
}
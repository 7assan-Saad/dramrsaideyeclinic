import { useState, useEffect, useRef } from 'react';

export function useOnScreen(options) {
  const ref = useRef(null);
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    // Ensure this only runs on the client
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIntersecting(true); // Fallback for SSR or old browsers
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      // Update our state when observer callback fires
      if (entry.isIntersecting) {
        setIntersecting(true);
        if (ref.current && options?.triggerOnce) {
          observer.unobserve(ref.current);
        }
      }
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, options]);

  return [ref, isIntersecting];
}

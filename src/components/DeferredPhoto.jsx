'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { replaceMissingPhoto } from './photos';

// Native lazy loading may fetch the whole page on a fast connection. Keep
// space for the photo but wait until its section is close to the viewport.
export function useNearViewport() {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '420px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, near];
}

export default function DeferredPhoto({ src, alt = '' }) {
  const [ref, near] = useNearViewport();
  return (
    <span ref={ref} className="deferred-photo">
      {near && <Image src={src} alt={alt} draggable={false} fill unoptimized loading="eager" onError={replaceMissingPhoto} />}
      <noscript><Image src={src} alt={alt} fill unoptimized loading="lazy" /></noscript>
    </span>
  );
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import DeferredPhoto from '@/components/DeferredPhoto';
import { gsap } from 'gsap';

import './LocationAccordion.css';

const DEFAULT_LOCATIONS = [
  { image: 'https://picsum.photos/id/1015/900/1200', label: 'Canyon', link: '#', alt: 'A canyon landscape' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'Ridgeline', link: '#', alt: 'A mountain ridgeline' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '#', alt: 'A waterfall' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '#', alt: 'A harbour view' },
  { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline', link: '#', alt: 'A city skyline' }
];

const LocationAccordion = ({
  items = DEFAULT_LOCATIONS,
  defaultIndex = 2,
  accentColor = '#ffffff',
  overlayColor = '#060010',
  textColor = '#ffffff',
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = 'horizontal',
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  label = 'Production services',
  className = ''
}) => {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const mediaRefs = useRef([]);
  const buttons = useRef([]);
  const timelineRef = useRef(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);

  const vertical = orientation === 'vertical';
  const count = items.length;
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0)));

  const applyLayout = useCallback(
    animate => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9);
      const grow = count > 1 ? (ratio * (count - 1)) / (1 - ratio) : 1;
      const mediaSize = mediaSizeRef.current;

      timelineRef.current?.kill();
      const paused = rootRef.current?.closest('[data-paused=true]') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const durationValue = animate && !paused ? duration : 0;
      const timeline = gsap.timeline();

      panels.forEach((panel, index) => {
        if (!panel) return;
        const isActive = index === active;
        const media = mediaRefs.current[index];
        const rotation = isActive ? 0 : index < active ? tilt : -tilt;
        const rotationProps = vertical ? { rotateX: -rotation } : { rotateY: rotation };

        timeline.to(panel, { flexGrow: isActive ? grow : 1, ...rotationProps, duration: durationValue, ease }, 0);

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - index));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 1) : 0;
          timeline.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              '--la-gray': gray,
              duration: durationValue,
              ease
            },
            0
          );
        }
      });

      timelineRef.current = timeline;
    },
    [
      active,
      count,
      duration,
      ease,
      expandRatio,
      grayscale,
      parallax,
      tilt,
      vertical
    ]
  );

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return undefined;

    const measure = () => {
      const rect = element.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      const usable = Math.max(total - gap * (count - 1), 120);
      const size = Math.max(140, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22);
      mediaSizeRef.current = size;
      element.style.setProperty('--la-media-size', `${size}px`);
      applyLayout(!firstRunRef.current);
    };

    measure();
    firstRunRef.current = false;
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(element);
    return () => {
      resizeObserver.disconnect();
      timelineRef.current?.kill();
    };
  }, [applyLayout, count, expandRatio, gap, vertical]);

  const handleKeyDown = (index, event) => {
    const positions = {
      ArrowRight: (index + 1) % count,
      ArrowDown: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      ArrowUp: (index + count - 1) % count,
      Home: 0,
      End: count - 1
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus({ preventScroll: true });
  };

  return (
    <ul
      ref={rootRef}
      className={`location-accordion${vertical ? ' location-accordion--vertical' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--la-accent': accentColor,
        '--la-overlay': overlayColor,
        '--la-text': textColor,
        '--la-gap': `${gap}px`,
        '--la-radius': `${radius}px`,
        '--la-height': `${vertical ? height * 1.6 : height}px`,
        '--la-delay': `${stagger}s`
      }}
      aria-label={label}
    >
      {items.map((item, index) => {
        const isActive = index === active;
        return (
          <li
            key={item.label}
            ref={element => { panelRefs.current[index] = element; }}
            className={`location-accordion__panel${isActive ? ' location-accordion__panel--active' : ''}`}
            onPointerEnter={event => {
              if (trigger === 'hover' && event.pointerType === 'mouse' && !rootRef.current.matches(':focus-within')) setActive(index);
            }}
            onKeyDown={event => handleKeyDown(index, event)}
          >
            <button
              ref={element => { buttons.current[index] = element; }}
              className="location-accordion__select"
              type="button"
              aria-label={item.label}
              aria-pressed={isActive}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="location-accordion__frame">
                <span className="location-accordion__media" ref={element => { mediaRefs.current[index] = element; }}>
                  <DeferredPhoto src={item.image} alt={item.alt || ''} />
                </span>
                <span className="location-accordion__overlay" />
              </span>
              {showLabels && <span className="location-accordion__label">{item.label}</span>}
            </button>
            {isActive && (
              <div className="location-accordion__detail">
                {item.description && <p>{item.description}</p>}
                {item.link && (
                  <a href={item.link} aria-label={item.action ? item.action + ' · ' + item.label : item.label}>
                    {item.action || item.label} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default LocationAccordion;

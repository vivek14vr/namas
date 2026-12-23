'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import PillNav from '@/components/pill-nav/PillNav';

const items = [
  { label: 'Home', href: '#top' },
  { label: 'Sound', href: '#sound' },
  { label: 'Artists', href: '/artists' },
  { label: 'Concerts', href: '/concerts' },
  { label: 'Archive', href: '#work' },
  { label: 'Production', href: '#capabilities' },
  { label: 'Story', href: '#story' },
  { label: 'Contact', href: '#contact' }
];

const innerItems = items.map(item => ({
  ...item,
  href: item.href === '#top' ? '/' : item.href.startsWith('#') ? '/' + item.href : item.href
}));

export default function ExperienceNav() {
  const path = usePathname();
  const home = path === '/';
  const [activeHref, setActiveHref] = useState('#top');

  useEffect(() => {
    if (!home) return;
    const sections = items
      .filter(item => item.href.startsWith('#'))
      .map(item => document.querySelector(item.href))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: '-20% 0px -58% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [home]);

  return (
    <PillNav
      items={home ? items : innerItems}
      activeHref={home ? activeHref : path}
      theme="dark"
      layout="split"
      size="sm"
      surface="none"
      itemStyle="plain"
      hoverEffect="fill"
      indicator="dot"
      highlightColor="var(--button)"
      highlightTextColor="#101010"
      textColor="#f0f0f0"
      collapse="auto"
      style={{
        '--pn-font': '0.875rem',
        '--pn-gap': '4px',
        '--pn-h': '44px',
        '--pn-inner': '44px',
        '--pn-pad': '0px',
        '--pn-x': 'clamp(10px, 1.2vw, 22px)',
        '--pn-dot': 'var(--accent)'
      }}
      ariaLabel="Primary navigation"
    />
  );
}

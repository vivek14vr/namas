'use client';

import { useEffect, useState } from 'react';
import PillNav from '@/components/pill-nav/PillNav';

const items = [
  { label: 'Home', href: '#top' },
  { label: 'Artists', href: '/artists' },
  { label: 'Concerts', href: '/concerts' },
  { label: 'Experiences', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Story', href: '#story' },
  { label: 'Contact', href: '#contact' }
];

export default function ExperienceNav() {
  const [activeHref, setActiveHref] = useState('#top');

  useEffect(() => {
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
  }, []);

  return (
    <PillNav
      items={items}
      activeHref={activeHref}
      theme="dark"
      layout="split"
      size="sm"
      surface="none"
      itemStyle="plain"
      hoverEffect="fill"
      indicator="dot"
      highlightColor="#f0f0f0"
      highlightTextColor="#101010"
      textColor="#f0f0f0"
      collapse="auto"
      style={{
        '--pn-font': '0.58rem',
        '--pn-gap': '0.24rem',
        '--pn-h': '2rem',
        '--pn-inner': '2rem',
        '--pn-x': '0.58rem',
        '--pn-mark': '0.85rem'
      }}
      ariaLabel="Primary navigation"
    />
  );
}

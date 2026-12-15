'use client';

import { usePathname } from 'next/navigation';
import PillNav from '@/components/pill-nav/PillNav';

const items = [
  { label: 'Home', href: '/' },
  { label: 'Artists', href: '/artists' },
  { label: 'Concerts', href: '/concerts' },
  { label: 'Experiences', href: '/#work' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Story', href: '/#story' },
  { label: 'Contact', href: '/#contact' }
];

export default function GlobalNav() {
  const pathname = usePathname();

  return (
    <PillNav
      items={items}
      activeHref={pathname}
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

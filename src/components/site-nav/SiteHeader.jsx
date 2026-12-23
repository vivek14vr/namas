import NamascrayLogo from '@/components/brand/NamascrayLogo';
import ExperienceNav from './ExperienceNav';
import { MotionToggle } from '@/app/HomeMotion';

export default function SiteHeader({ home = false }) {
  return (
    <header className="hero__header">
      <a className="hero__brand" href={home ? '#top' : '/'} aria-label="Namascray home">
        <NamascrayLogo compact priority />
      </a>
      <div className="hero__nav">
        <ExperienceNav />
      </div>
      <MotionToggle />
    </header>
  );
}

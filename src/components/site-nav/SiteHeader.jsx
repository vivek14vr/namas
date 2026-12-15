import Link from 'next/link';
import NamascrayLogo from '@/components/brand/NamascrayLogo';
import GlobalNav from '@/components/site-nav/GlobalNav';

export default function SiteHeader({ edition = 'Experience archive / 001' }) {
  return (
    <header className="subpage__header">
      <Link className="subpage__brand" href="/" aria-label="Namascray home">
        <NamascrayLogo compact priority />
      </Link>
      <div className="subpage__nav">
        <GlobalNav />
      </div>
      <span className="subpage__edition">{edition}</span>
    </header>
  );
}

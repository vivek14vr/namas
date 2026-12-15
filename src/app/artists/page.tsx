import Link from 'next/link';
import LightTunnel from '@/components/light-tunnel/LightTunnel';
import InfiniteMenu from '@/components/artist-showcase/InfiniteMenu';
import BorderGlow from '@/components/border-glow/BorderGlow';
import SpecularButton from '@/components/specular-button/SpecularButton';
import SiteHeader from '@/components/site-nav/SiteHeader';
import NamascrayLogo from '@/components/brand/NamascrayLogo';

type ComponentProps = Record<string, unknown>;
const InfiniteMenuView = InfiniteMenu as unknown as import('react').ComponentType<ComponentProps>;
const BorderGlowView = BorderGlow as unknown as import('react').ComponentType<ComponentProps>;
const SpecularButtonView = SpecularButton as unknown as import('react').ComponentType<ComponentProps>;

const artistItems = [
  {
    title: 'Live / Signal',
    description: 'Artists who turn a room into a pulse.',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1400&auto=format&fit=crop',
    link: '#contact'
  },
  {
    title: 'Electronic / Pulse',
    description: 'Selectors and soundsystems built for the long night.',
    image: 'https://images.unsplash.com/photo-1571266028243-d220c9c3b9f3?q=80&w=1400&auto=format&fit=crop',
    link: '#contact'
  },
  {
    title: 'Visual / Atmosphere',
    description: 'Visual voices that give each space its own language.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1400&auto=format&fit=crop',
    link: '#contact'
  },
  {
    title: 'Afterglow / Memory',
    description: 'The energy that keeps the room moving after last call.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1400&auto=format&fit=crop',
    link: '#contact'
  }
];

export default function ArtistsPage() {
  return (
    <main className="site-page subpage subpage--artists">
      <section className="subpage__hero" id="top">
        <LightTunnel
          className="subpage__tunnel"
          cableColor="#8c8c8c"
          pulseColor="#ffffff"
          tunnelColor="#0b0b0b"
          brightness={0.9}
          glow={1.1}
          speed={0.04}
          cableCount={52}
          mouseInteraction={false}
          clickSurge={false}
        />
        <div className="subpage__wash" aria-hidden="true" />
        <SiteHeader edition="Archive / artists" />

        <div className="subpage__hero-content">
          <div className="subpage__hero-copy">
            <p className="subpage__label">Artist archive / 01</p>
            <h1>The people who make the room move.</h1>
            <p>
              A living roster of artists, selectors, and visual voices shaping the Namascray frequency.
            </p>
            <a className="hero__action" href="#roster">
              <span>Enter the artist archive</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="subpage__hero-note">
            <span>Sound / selection / stage</span>
            <span>01 — 04</span>
          </div>
        </div>
      </section>

      <section className="subpage__section artist-archive" id="roster" aria-labelledby="artist-roster-title">
        <div className="subpage__section-heading">
          <div>
            <p className="section-label">01 / Roster</p>
            <h2 id="artist-roster-title">Artist archive</h2>
          </div>
          <p>Move through the archive. Follow the signal.</p>
        </div>
        <div className="subpage__menu-frame">
          <InfiniteMenuView
            items={artistItems}
            count={32}
            tileSize={0.58}
            zoom={1.45}
            pullBack={1.1}
            stretch={0.7}
            inertia={0.62}
            autoplay={4.2}
            grayscale
            dim={0.34}
            theme="dark"
            accentColor="#f0f0f0"
            backgroundColor="#0d0d0d"
          />
        </div>
      </section>

      <section className="subpage__section artist-statement" aria-labelledby="artist-statement-title">
        <div className="artist-statement__mark" aria-hidden="true">N</div>
        <div>
          <p className="section-label">02 / The frequency</p>
          <h2 id="artist-statement-title">Right artist. Right room. Right now.</h2>
          <p>
            We build lineups around a feeling, not a formula—matching the artist, the audience, and the architecture of the night until everything locks into place.
          </p>
        </div>
      </section>

      <section className="subpage__section subpage__cta" id="contact" aria-labelledby="artist-cta-title">
        <BorderGlowView
          className="subpage__cta-frame"
          backgroundColor="#101010"
          borderRadius={0}
          glowRadius={12}
          glowIntensity={0.4}
          animated
          colors={['#f0f0f0', '#9d9d9d', '#4d4d4d']}
        >
          <div className="subpage__cta-inner">
            <div>
              <p className="section-label">03 / Work with us</p>
              <h2 id="artist-cta-title">Bring the right energy.</h2>
            </div>
            <form action="https://www.instagram.com/namascrayexperience/" method="get" target="_blank">
              <SpecularButtonView
                type="submit"
                size="lg"
                radius={0}
                tint="#ffffff"
                tintOpacity={0.04}
                textColor="#f0f0f0"
                lineColor="#f0f0f0"
                baseColor="#090909"
                autoAnimate
              >
                <span>Start a conversation</span>
                <span aria-hidden="true">↗</span>
              </SpecularButtonView>
            </form>
          </div>
        </BorderGlowView>
      </section>

      <footer className="site-footer">
        <Link className="hero__brand" href="/" aria-label="Back to Namascray home"><NamascrayLogo /></Link>
        <span>Artists / concerts / experiences</span>
        <div className="site-footer__links">
          <a href="#top">Back to top ↑</a>
          <a href="/concerts">Concerts ↗</a>
        </div>
      </footer>
    </main>
  );
}

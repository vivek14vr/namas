import Link from 'next/link';
import CardSwap from '@/components/moments/CardSwap';
import LocationAccordion from '@/components/location-accordion/LocationAccordion';
import BorderGlow from '@/components/border-glow/BorderGlow';
import SpecularButton from '@/components/specular-button/SpecularButton';
import SiteHeader from '@/components/site-nav/SiteHeader';
import NamascrayLogo from '@/components/brand/NamascrayLogo';

type ComponentProps = Record<string, unknown>;
const CardSwapView = CardSwap as unknown as import('react').ComponentType<ComponentProps>;
const LocationAccordionView = LocationAccordion as unknown as import('react').ComponentType<ComponentProps>;
const BorderGlowView = BorderGlow as unknown as import('react').ComponentType<ComponentProps>;
const SpecularButtonView = SpecularButton as unknown as import('react').ComponentType<ComponentProps>;

const concertCards = [
  { title: 'The night begins', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000&auto=format&fit=crop', alt: 'Crowd under stage lights' },
  { title: 'A place becomes a world', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop', alt: 'People at an outdoor concert' },
  { title: 'The feeling stays', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1000&auto=format&fit=crop', alt: 'Audience moving through colored light' }
];

const concertFormats = [
  { label: 'Open air', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop', link: '#contact', alt: 'Crowd at an outdoor concert' },
  { label: 'Warehouse', image: 'https://images.unsplash.com/photo-1571266028243-d220c9c3b9f3?q=80&w=1200&auto=format&fit=crop', link: '#contact', alt: 'Lights inside a live music venue' },
  { label: 'Destination', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop', link: '#contact', alt: 'People gathered at a destination event' },
  { label: 'Late night', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop', link: '#contact', alt: 'Audience in a late night concert' }
];

export default function ConcertsPage() {
  return (
    <main className="site-page subpage subpage--concerts">
      <section className="subpage__hero subpage__hero--concerts" id="top">
        <SiteHeader edition="Archive / concerts" />
        <div className="subpage__hero-content">
          <div className="subpage__hero-copy">
            <p className="subpage__label">Concert archive / 02</p>
            <h1>Nights built for a full room.</h1>
            <p>
              From first note to last light, we make concerts that feel less like a listing and more like a place you have been waiting to find.
            </p>
            <a className="hero__action" href="#concerts">
              <span>Explore the concerts</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="subpage__hero-note">
            <span>Live / place / memory</span>
            <span>02 — 04</span>
          </div>
        </div>
      </section>

      <section className="subpage__section concerts-feature" id="concerts" aria-labelledby="concerts-feature-title">
        <div className="subpage__section-heading">
          <div>
            <p className="section-label">01 / Moments</p>
            <h2 id="concerts-feature-title">Concerts in motion</h2>
          </div>
          <p>Every room has a tempo.</p>
        </div>
        <BorderGlowView
          className="concerts-feature__frame"
          backgroundColor="#101010"
          borderRadius={0}
          glowRadius={14}
          glowIntensity={0.42}
          animated
          colors={['#f0f0f0', '#8b8b8b', '#3b3b3b']}
        >
          <div className="concerts-feature__swap">
            <CardSwapView
              items={concertCards}
              width={440}
              height={520}
              cardDistance={58}
              verticalDistance={60}
              depth={90}
              skewAmount={5}
              visibleCards={3}
              delay={4200}
              autoplay
              pauseOnHover
              draggable
              cardRadius={0}
              theme="dark"
            />
          </div>
          <div className="concerts-feature__copy">
            <p className="section-label">The live archive</p>
            <h3>Make the room remember.</h3>
            <p>Curated sound, light, and place come together as one continuous experience.</p>
          </div>
        </BorderGlowView>
      </section>

      <section className="subpage__section concert-formats" aria-labelledby="concert-formats-title">
        <div className="concert-formats__heading">
          <p className="section-label">02 / Formats</p>
          <h2 id="concert-formats-title">Different rooms.<br />Same feeling.</h2>
        </div>
        <LocationAccordionView
          items={concertFormats}
          defaultIndex={0}
          accentColor="#f0f0f0"
          overlayColor="#090909"
          textColor="#f0f0f0"
          height={430}
          gap={8}
          radius={0}
          expandRatio={0.5}
          trigger="hover"
          grayscale
          className="concert-formats__accordion"
        />
      </section>

      <section className="subpage__section subpage__cta" id="contact" aria-labelledby="concert-cta-title">
        <div className="subpage__cta-inner subpage__cta-inner--plain">
          <div>
            <p className="section-label">03 / Bring us the room</p>
            <h2 id="concert-cta-title">Let’s make a night.</h2>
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
      </section>

      <footer className="site-footer">
        <Link className="hero__brand" href="/" aria-label="Back to Namascray home"><NamascrayLogo /></Link>
        <span>Artists / concerts / experiences</span>
        <div className="site-footer__links">
          <a href="#top">Back to top ↑</a>
          <a href="/artists">Artists ↗</a>
        </div>
      </footer>
    </main>
  );
}

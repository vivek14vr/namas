import LightTunnel from "@/components/light-tunnel/LightTunnel";
import DitherVeil from "@/components/dither-veil/DitherVeil";
import ExperienceNav from "@/components/site-nav/ExperienceNav";
import InfiniteMenu from "@/components/artist-showcase/InfiniteMenu";
import CardSwap from "@/components/moments/CardSwap";
import LocationAccordion from "@/components/location-accordion/LocationAccordion";
import BorderGlow from "@/components/border-glow/BorderGlow";
import SpecularButton from "@/components/specular-button/SpecularButton";
import NamascrayLogo from "@/components/brand/NamascrayLogo";

type ComponentProps = Record<string, unknown>;
const InfiniteMenuView = InfiniteMenu as unknown as import('react').ComponentType<ComponentProps>;
const CardSwapView = CardSwap as unknown as import('react').ComponentType<ComponentProps>;
const LocationAccordionView = LocationAccordion as unknown as import('react').ComponentType<ComponentProps>;
const BorderGlowView = BorderGlow as unknown as import('react').ComponentType<ComponentProps>;
const SpecularButtonView = SpecularButton as unknown as import('react').ComponentType<ComponentProps>;

const experienceItems = [
  {
    title: 'Night / Sound',
    description: 'Music, movement, and collective energy.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1400&auto=format&fit=crop',
    link: '#contact'
  },
  {
    title: 'Place / Installation',
    description: 'Light, texture, and atmosphere in motion.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1400&auto=format&fit=crop',
    link: '#contact'
  },
  {
    title: 'People / Afterglow',
    description: 'Connection, rhythm, and memory.',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1400&auto=format&fit=crop',
    link: '#contact'
  },
  {
    title: 'Art / Atmosphere',
    description: 'A visual language you can step inside.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1400&auto=format&fit=crop',
    link: '#contact'
  }
];

const capabilityItems = [
  {
    label: 'Experience design',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop',
    link: '#contact',
    alt: 'A crowd inside a live music experience'
  },
  {
    label: 'Programming',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop',
    link: '#contact',
    alt: 'People gathered at an outdoor cultural event'
  },
  {
    label: 'Art direction',
    image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1200&auto=format&fit=crop',
    link: '#contact',
    alt: 'An atmospheric art installation'
  },
  {
    label: 'Placemaking',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
    link: '#contact',
    alt: 'A venue lit for an evening experience'
  }
];

const storyCards = [
  { title: 'The night begins', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop', alt: 'Crowd under stage lights' },
  { title: 'A place becomes a world', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop', alt: 'People in a colorful venue' },
  { title: 'The feeling stays', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1000&auto=format&fit=crop', alt: 'Audience moving through colored light' }
];

export default function Home() {
  return (
    <main className="site-page">
      <section className="hero" id="top">
        <LightTunnel
          className="hero__tunnel"
          cableColor="#a9a9a9"
          pulseColor="#ffffff"
          tunnelColor="#111111"
          brightness={1.15}
          glow={1.35}
          speed={0.055}
          cableCount={64}
          mouseInteraction={false}
          clickSurge={false}
        />
        <div className="hero__wash" aria-hidden="true" />

        <header className="hero__header hero__nav-header">
          <a className="hero__brand" href="#top" aria-label="Namascray home">
            <NamascrayLogo compact priority />
          </a>
          <div className="hero__nav">
            <ExperienceNav />
          </div>
          <span className="hero__edition">Experience archive / 001</span>
        </header>

        <div className="hero__content">
          <section className="hero__copy" aria-labelledby="hero-title">
            <h1 id="hero-title">Experiences made to be felt.</h1>
            <p className="hero__description">
              Namascray Experience brings together sound, art, place, and people to create experiences that stay with you.
            </p>
            <a className="hero__action" href="#work">
              <span>Explore our experiences</span>
              <span aria-hidden="true">↗</span>
            </a>
          </section>

          <figure className="hero__visual">
            <div className="hero__visual-frame">
              <DitherVeil
                className="hero__dither"
                src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop"
                fit="contain"
                pattern="floyd"
                pixelSize={2.2}
                levels={3}
                palette="duotone"
                inkColor="#101010"
                paperColor="#e6e6e6"
                contrast={1.2}
                brightness={0.02}
                revealRadius={170}
                softness={0.72}
                linger={1.3}
                rimColor="#ffffff"
                rim={0.12}
                interactive
                wander={false}
                clickBurst={false}
                transparentBackground
              />
            </div>
            <figcaption className="hero__caption">
              <span>Sound / art / atmosphere</span>
              <span>Experience / 001</span>
            </figcaption>
          </figure>
        </div>

        <div className="hero__footer">
          <span>Scroll to enter</span>
          <span className="hero__line" aria-hidden="true" />
          <span>01 — 05</span>
        </div>
      </section>

      <section className="site-section manifesto" id="manifesto" aria-labelledby="manifesto-title">
        <div className="section-label">01 / Manifesto</div>
        <div className="manifesto__grid">
          <h2 id="manifesto-title">A living archive of sound, art, place, and people.</h2>
          <div className="manifesto__copy">
            <span className="section-kicker">The feeling comes first.</span>
            <p>
              We create cultural experiences that move through music, art, and place—spaces where strangers become part of the story, and nights stay with you longer than the morning.
            </p>
          </div>
          <div className="manifesto__signal" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      <section className="site-section archive" id="work" aria-labelledby="archive-title">
        <div className="section-heading">
          <div>
            <div className="section-label">02 / Archive</div>
            <h2 id="archive-title">Namascray Experience</h2>
          </div>
          <span className="section-index">Archive / 001</span>
        </div>

        <div className="archive__menu">
          <InfiniteMenuView
            items={experienceItems}
            count={36}
            tileSize={0.58}
            zoom={1.5}
            pullBack={1.1}
            stretch={0.72}
            inertia={0.62}
            autoplay={3.8}
            grayscale
            dim={0.42}
            theme="dark"
            accentColor="#f0f0f0"
            backgroundColor="#0d0d0d"
          />
        </div>
      </section>

      <section className="site-section capabilities" id="capabilities" aria-labelledby="capabilities-title">
        <div className="section-label">03 / What we make</div>
        <div className="capabilities__grid">
          <h2 id="capabilities-title">What<br />we make</h2>
          <LocationAccordionView
            items={capabilityItems}
            defaultIndex={1}
            accentColor="#f0f0f0"
            overlayColor="#090909"
            textColor="#f0f0f0"
            height={430}
            gap={8}
            radius={0}
            expandRatio={0.5}
            trigger="hover"
            grayscale
            className="capabilities__accordion"
          />
        </div>
      </section>

      <section className="site-section story" id="story" aria-labelledby="story-title">
        <BorderGlowView
          className="story__glow"
          backgroundColor="#101010"
          borderRadius={0}
          glowRadius={14}
          glowIntensity={0.45}
          animated
          colors={['#f0f0f0', '#bdbdbd', '#6d6d6d']}
        >
          <div className="story__deck">
            <CardSwapView
              items={storyCards}
              width={430}
              height={510}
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
        </BorderGlowView>
        <div className="story__copy">
          <div className="section-label">04 / Story</div>
          <h2 id="story-title">Namascray</h2>
          <p>
            An experiential nightlife and culture company bringing together sound, art, place, and people. Part party, part platform, part cultural laboratory—we build experiences that live in the moment and continue in memory.
          </p>
        </div>
      </section>

      <section className="site-section contact" id="contact" aria-labelledby="contact-title">
        <div className="section-label">05 / Contact</div>
        <div className="contact__row">
          <h2 id="contact-title">Bring us a feeling.</h2>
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
        <a className="hero__brand" href="#top" aria-label="Back to Namascray home">
          <NamascrayLogo />
        </a>
        <span>Experiential nightlife / culture / archive 001</span>
        <div className="site-footer__links">
          <a href="#top">Back to top ↑</a>
          <a href="https://www.instagram.com/namascrayexperience/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </footer>
    </main>
  );
}

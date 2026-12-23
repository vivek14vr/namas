import "@fontsource-variable/dm-sans";
import "@fontsource/instrument-serif/latin-400-italic.css";
import { preload } from "react-dom";
import ExperienceNav from "@/components/site-nav/ExperienceNav";
import LocationAccordion from "@/components/location-accordion/LocationAccordion";
import NamascrayLogo from "@/components/brand/NamascrayLogo";
import { Archive, HomeMotion, MotionToggle, Portrait, StageLights, StoryDeck } from "./HomeMotion";
import { SoundExplorer, ArtistLoop, Collaborate } from "./HomeSections";
import "./home.css";

const portrait = 'https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop';

const experienceItems = [
  {
    title: 'Sound',
    description: 'Electronic sets and live performances.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1400&auto=format&fit=crop',
    link: '/concerts'
  },
  {
    title: 'Place',
    description: 'From intimate rooms to open shores.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1400&auto=format&fit=crop',
    link: '#story'
  },
  {
    title: 'People',
    description: 'Indian and international artists.',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1400&auto=format&fit=crop',
    link: '/artists'
  },
  {
    title: 'Light',
    description: 'Stage lighting and installations.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1400&auto=format&fit=crop',
    link: '#capabilities'
  }
];

const capabilityItems = [
  {
    label: 'Live programming',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop',
    link: '/concerts',
    alt: 'A crowd inside a live music experience'
  },
  {
    label: 'Artist curation',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop',
    link: '/artists',
    alt: 'People gathered at an outdoor cultural event'
  },
  {
    label: 'Spatial production',
    image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1200&auto=format&fit=crop',
    link: '#contact',
    alt: 'An atmospheric art installation'
  },
  {
    label: 'Destination events',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
    link: '#contact',
    alt: 'A venue lit for an evening experience'
  }
];

const storyCards = [
  { image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop', alt: 'Crowd under stage lights' },
  { image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop', alt: 'People in a colorful venue' },
  { image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1000&auto=format&fit=crop', alt: 'Audience moving through colored light' }
];

export default function Home() {
  preload(portrait, { as: 'image', crossOrigin: 'anonymous', fetchPriority: 'high' });

  return (
    <HomeMotion>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <StageLights />
        <header className="hero__header">
          <a className="hero__brand" href="#top" aria-label="Namascray home">
            <NamascrayLogo compact priority />
          </a>
          <div className="hero__nav">
            <ExperienceNav />
          </div>
          <MotionToggle />
        </header>

        <div className="hero__content">
          <div className="hero__copy">
            <p className="kicker">Namas’Cray Experience</p>
            <h1 id="hero-title">
              <span><span>Made to</span></span>{' '}
              <span><span>be <em>felt.</em></span></span>
            </h1>
            <p className="hero__description">
              Electronic music, live art and open-air nights on the shores of Goa.
            </p>
            <div className="hero__links">
              <a className="home-button" href="#sound">Discover our sound <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="#work">Archive <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <Portrait src={portrait} />
        </div>
        <a className="hero__scroll" href="#sound">
          <span aria-hidden="true" />Scroll to discover
        </a>
      </section>

      <SoundExplorer />

      <section className="manifesto" id="manifesto" aria-labelledby="manifesto-title">
        <div className="manifesto__scene" aria-hidden="true" />
        <h2 id="manifesto-title" className="reveal">
          The crazy in me<br /> honours the <em>crazy in you.</em>
        </h2>
      </section>

      <section className="site-section archive" id="work" aria-labelledby="archive-title">
        <div className="section-heading reveal">
          <h2 id="archive-title">The <em>archive.</em></h2>
          <p>Drag to explore <span aria-hidden="true">↔</span></p>
        </div>
        <div className="archive__menu">
          <Archive items={experienceItems} />
        </div>
      </section>

      <ArtistLoop />

      <section className="site-section capabilities" id="capabilities" aria-labelledby="capabilities-title">
        <div className="capabilities__lead reveal">
          <h2 id="capabilities-title">Behind the <em>night.</em></h2>
          <p>
            We pair Indian and international artists, then build the stage, lighting and sound around each venue.
          </p>
        </div>
        <LocationAccordion
          items={capabilityItems}
          defaultIndex={1}
          accentColor="var(--accent)"
          overlayColor="#111318"
          textColor="var(--paper)"
          height={430}
          gap={10}
          radius={12}
          expandRatio={0.5}
          trigger="hover"
          grayscale
          className="capabilities__accordion"
        />
      </section>

      <section className="site-section story" id="story" aria-labelledby="story-title">
        <StoryDeck items={storyCards} />
        <div className="story__copy reveal">
          <p className="kicker">Our story</p>
          <h2 id="story-title">Born in <em>Goa.</em></h2>
          <p>
            Namas’Cray began on the coast of North Goa. From the cliffs of Vagator to the sand in Morjim, we’ve made space for Indian artists to share the stage with artists from around the world.
          </p>
          <p>
            Our name is a greeting. It’s an invitation to bring the part of yourself that only comes out on a dance floor.
          </p>
          <a className="text-link" href="/concerts">Explore concerts <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <Collaborate />

      <section className="site-section contact reveal" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Let’s <em>talk.</em></h2>
        <p>For bookings, venue ideas and collaborations.</p>
        <a className="home-button" href="https://www.instagram.com/namascrayexperience/" target="_blank" rel="noreferrer">
          Message on Instagram <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <a className="hero__brand" href="#top" aria-label="Back to Namascray home">
          <NamascrayLogo />
        </a>
        <span>Namas’Cray Experience</span>
        <div className="site-footer__links">
          <a href="#top">Back to top ↑</a>
          <a href="https://www.instagram.com/namascrayexperience/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </footer>
    </HomeMotion>
  );
}

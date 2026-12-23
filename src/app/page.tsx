import { Contact } from "./Contact";
import SiteHeader from "@/components/site-nav/SiteHeader";
import DeferredPhoto from "@/components/DeferredPhoto";
import LocationAccordion from "@/components/location-accordion/LocationAccordion";
import { Archive, Portrait, StageLights, StoryDeck } from "./HomeMotion";
import { SoundExplorer, ArtistLoop, Collaborate } from "./HomeSections";

const experienceItems = [
  {
    title: 'Sound',
    description: 'Electronic sets and live performances.',
    image: '/media/floor.webp',
    link: '/concerts'
  },
  {
    title: 'Place',
    description: 'From intimate rooms to open shores.',
    image: '/media/confetti.webp',
    link: '#story'
  },
  {
    title: 'People',
    description: 'Indian and international artists.',
    image: '/media/crowd.webp',
    link: '/artists'
  },
  {
    title: 'Light',
    description: 'Stage lighting and installations.',
    image: '/media/stage.webp',
    link: '#capabilities'
  }
];

const capabilityItems = [
  {
    label: 'Live programming', action: 'Explore concerts',
    image: '/media/floor.webp',
    link: '/concerts',
    alt: 'A crowd inside a live music experience'
  },
  {
    label: 'Artist curation', action: 'Meet the artists',
    image: '/media/outdoors.webp',
    link: '/artists',
    alt: 'People gathered at an outdoor cultural event'
  },
  {
    label: 'Spatial production', action: 'Plan a production',
    image: '/media/installation.webp',
    link: '#contact',
    alt: 'Overhead lighting rig in an indoor venue'
  },
  {
    label: 'Destination events', action: 'Discuss a venue',
    image: '/media/confetti.webp',
    link: '#contact',
    alt: 'Confetti above an audience'
  }
];

const storyCards = [
  { image: '/media/stage.webp', alt: 'Crowd under stage lights' },
  { image: '/media/confetti.webp', alt: 'People in a colorful venue' },
  { image: '/media/crowd.webp', alt: 'Audience moving through colored light' }
];

export default function Home() {
  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <StageLights />
        <SiteHeader home />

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
              <a className="home-button" href="#sound">Explore our sound <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="#work">Archive <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <Portrait />
        </div>
        <a className="hero__scroll" href="#sound">
          <span aria-hidden="true" />Scroll to discover
        </a>
      </section>

      <SoundExplorer />

      <section className="manifesto" id="manifesto" aria-labelledby="manifesto-title">
        <div className="manifesto__scene" aria-hidden="true">
          <DeferredPhoto src="/media/confetti.webp" />
        </div>
        <h2 id="manifesto-title" className="reveal">
          The crazy in me<br /> honours the <em>crazy in you.</em>
        </h2>
      </section>

      <section className="site-section archive" id="work" aria-labelledby="archive-title">
        <div className="section-heading reveal">
          <h2 id="archive-title">The <em>archive.</em></h2>
          <p>Drag to explore <span aria-hidden="true">↔</span></p>
        </div>
        <Archive items={experienceItems} />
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

      <Contact />
    </>
  );
}

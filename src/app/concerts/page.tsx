import type { Metadata } from "next";
import SiteHeader from "@/components/site-nav/SiteHeader";
import LocationAccordion from "@/components/location-accordion/LocationAccordion";
import { StoryDeck } from "../HomeMotion";
import { Contact } from "../Contact";

export const metadata: Metadata = {
  title: "Concerts | Namas’Cray Experience",
  description: "Explore how Namas’Cray brings sound, stage design and lighting to open-air venues, warehouses and late-night rooms.",
};

const concertCards = [
  { image: '/media/floor.webp', alt: 'Performers under blue and pink lights' },
  { image: '/media/installation.webp', alt: 'An audience beneath a skylight and suspended stage lights' },
  { image: '/media/confetti.webp', alt: 'Confetti falling over the audience' }
];

const concertFormats = [
  { label: 'Open air', image: '/media/outdoors.webp', description: 'We shape the stage around the view and time the first lighting cues to sunset.' },
  { label: 'Warehouse', image: '/media/installation.webp', description: 'We tune the bass for hard walls and use narrow beams to bring the ceiling into the show.' },
  { label: 'Destination', image: '/media/confetti.webp', description: 'We plan the route from arrival to the dance floor around the terrain and the crowd.' },
  { label: 'Late night', image: '/media/stage.webp', description: 'In closer rooms, low light and longer sets keep the focus on the DJ.' }
].map(item => ({ ...item, alt: '', action: 'Discuss a show', link: '#contact' }));

export default function ConcertsPage() {
  return (
    <div id="top" className="inner-page">
      <SiteHeader />
      <section className="site-section story concerts-feature" id="concerts" aria-labelledby="concerts-title">
        <StoryDeck items={concertCards} />
        <div className="story__copy">
          <p className="kicker">Concerts</p>
          <h1 id="concerts-title">From dusk<br /><em>to dawn.</em></h1>
          <p>From open-air stages to packed clubs, we shape the sound and lighting around the space.</p>
          <a className="text-link" href="#formats">Explore formats <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <section className="site-section capabilities" id="formats" aria-labelledby="concert-formats-title">
        <div className="capabilities__lead reveal">
          <h2 id="concert-formats-title">The <em>spaces.</em></h2>
          <p>On the beach, sunset sets the pace. Indoors, the shape of the room guides where we put the speakers.</p>
        </div>
        <LocationAccordion items={concertFormats} defaultIndex={0} radius={12} expandRatio={0.56}
          height={430} className="capabilities__accordion" label="Concert formats" />
      </section>
      <Contact />
    </div>
  );
}

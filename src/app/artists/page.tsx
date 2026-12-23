import type { Metadata } from "next";
import SiteHeader from "@/components/site-nav/SiteHeader";
import { Archive } from "../HomeMotion";
import { Contact } from "../Contact";
import { artists } from "./roster";
import { cover } from "./cover";

export const metadata: Metadata = {
  title: "Artist archive | Namas’Cray Experience",
  description: "Meet the artists who have played Namas’Cray stages and explore their music on Apple Music, SoundCloud and Bandcamp.",
};

const sleeves = artists.map(({ name, id, platform }, index) => ({
  title: name,
  image: cover(index),
  description: 'Artist profile and music on ' + platform,
  link: '#' + id
}));

export default function ArtistsPage() {
  return (
    <div id="top" className="inner-page">
      <SiteHeader />
      <section className="site-section archive artist-archive" aria-labelledby="artists-title">
        <div className="section-heading">
          <h1 id="artists-title">Artist <em>archive.</em></h1>
          <a href="#roster" className="text-link">All artists <span aria-hidden="true">↓</span></a>
        </div>
        <Archive items={sleeves} />
      </section>
      <section className="site-section roster" id="roster" aria-labelledby="roster-title">
        <h2 className="kicker" id="roster-title">On our stages</h2>
        <div className="roster__grid">
          {artists.map(({ id, name, bio, url, platform }) => (
            <article key={id} id={id} aria-labelledby={id + '-title'}>
              <h3 id={id + '-title'}>{name}</h3>
              <p>{bio}</p>
              <a href={url} className="text-link" target="_blank" rel="noreferrer"
                aria-label={`Listen to ${name} on ${platform}`}>
                Listen on {platform} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>
      <Contact />
    </div>
  );
}

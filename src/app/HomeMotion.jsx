'use client';

import { createContext, useContext, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import LightTunnel from '@/components/light-tunnel/LightTunnel';
import DitherVeil from '@/components/dither-veil/DitherVeil';
import InfiniteMenu from '@/components/artist-showcase/InfiniteMenu';
import CardSwap from '@/components/moments/CardSwap';

const Playback = createContext(null);
const preference = '(prefers-reduced-motion: reduce)';

function subscribe(listener) {
  const query = window.matchMedia(preference);
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

export function HomeMotion({ children }) {
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(preference).matches, () => false);
  const playing = !reduced && !paused;
  return (
    <Playback.Provider value={{ playing, setPaused }}>
      <main className="site-page home" data-paused={!playing}>{children}</main>
    </Playback.Provider>
  );
}

export function useMotionPlaying() {
  return useContext(Playback).playing;
}

export function MotionToggle() {
  const { playing, setPaused } = useContext(Playback);
  return (
    <button type="button" className="motion-toggle" onClick={() => setPaused(playing)}
      aria-label={playing ? 'Pause motion' : 'Play motion'}>
      <span className="motion-toggle__wave" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i />
      </span>
      {playing ? 'Motion on' : 'Motion off'}
    </button>
  );
}

export function StageLights() {
  const { playing } = useContext(Playback);
  return (
    <LightTunnel className="hero__tunnel" aria-hidden="true"
      cableColor="#979797" pulseColor="#efefef" tunnelColor="#111318"
      speed={0.075} pulseSpeed={1.4} brightness={0.88} glow={1.2} cableCount={72}
      mouseInteraction={false} clickSurge={false} intro={false} paused={!playing} dpr={1}
    />
  );
}

// The two arcs meet at the sides of the portrait. Only the lower arc crosses its face.
function Orbit({ front = false }) {
  const arc = front ? 'M 1 80 A 349 78 0 0 0 699 80' : 'M 699 80 A 349 78 0 0 0 1 80';
  return (
    <svg className="hero__orbit" viewBox="0 0 700 160" fill="none" stroke="currentColor">
      <path d={arc} strokeOpacity=".75" />
      <path className="hero__trail" d={arc} pathLength="100" strokeDasharray="11 189" />
      <path className="hero__spark" d={arc} pathLength="100" strokeDasharray=".1 199.9" />
    </svg>
  );
}

export function Portrait({ src }) {
  const { playing } = useContext(Playback);
  return (
    <div className="hero__visual" aria-hidden="true">
      <Orbit />
      <DitherVeil className="hero__dither" src={src} fit="contain" pattern="floyd"
        pixelSize={1.8} levels={3} palette="duotone" inkColor="#101010" paperColor="#f6f6f4"
        contrast={1.15} brightness={0.02} revealRadius={150} softness={0.75} linger={1.1}
        rimColor="#bdbdbd" rim={0.24} tintReveal interactive={playing} wander={false} clickBurst
        transparentBackground
      />
      <Image className="hero__still" src={src} alt="" fill unoptimized loading="eager" crossOrigin="anonymous" />
      <Orbit front />
    </div>
  );
}

export function Archive({ items }) {
  const { playing } = useContext(Playback);
  return (
    <>
      <InfiniteMenu items={items} count={36} tileSize={0.58} zoom={1.5} pullBack={1.1}
        stretch={0.72} inertia={0.62} autoplay={playing ? 5 : 0} intro={false}
        grayscale dim={0.42} theme="dark" accentColor="#f1f1ef" backgroundColor="transparent"
      />
      <div className="archive__stills">
        {items.map(item => (
          <a key={item.title} href={item.link}>
            <Image src={item.image} alt="" fill unoptimized crossOrigin="anonymous" />
            <span>{item.title} ↗</span>
          </a>
        ))}
      </div>
    </>
  );
}

export function StoryDeck({ items }) {
  const { playing } = useContext(Playback);
  const deck = useRef(null);
  return (
    <div className="story__deck">
      <CardSwap ref={deck} items={items} width={450} height={480} cardDistance={48}
        verticalDistance={52} depth={90} skewAmount={5} visibleCards={3} delay={5200}
        intro={false} autoplay={playing} pauseOnHover draggable cardRadius={12} theme="dark"
      />
      <div className="story__controls">
        <button type="button" onClick={() => deck.current?.prev()} aria-label="Previous photograph">←</button>
        <button type="button" onClick={() => deck.current?.next()} aria-label="Next photograph">→</button>
      </div>
    </div>
  );
}

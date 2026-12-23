'use client';

import { useState } from 'react';
import RecordWave from './RecordWave';
import { artists } from './artists/roster';
import NamascrayLogo from '@/components/brand/NamascrayLogo';
import AnimatedContent from '@/components/react-bits/AnimatedContent';
import GlareHover from '@/components/react-bits/GlareHover';
import LogoLoop from '@/components/react-bits/LogoLoop';
import { useMotionPlaying } from './HomeMotion';

const sounds = [
  {
    name: 'House',
    description: 'A steady kick, a loose bassline and a vocal you catch halfway through. House gives the first people on the floor a rhythm to settle into.',
    lobes: 6, bpm: 124, decay: 5,
    shade: '#d8d8d6'
  },
  {
    name: 'Techno',
    description: 'A drum pattern repeats. A hi-hat opens just a little wider. On a big sound system, those tiny shifts can move the whole room.',
    lobes: 12, bpm: 138, decay: 7,
    shade: '#a6a7a8'
  },
  {
    name: 'Melodic',
    description: 'Long synth lines rise over a low pulse. The melody falls away, the crowd fills the silence, and the same phrase lands differently when it returns.',
    lobes: 3, bpm: 112, decay: 3,
    shade: '#f4f4f2'
  }
];

// Decorative radial print. Each selection has its own rhythm and silhouette.
function Record({ sound, playing }) {
  return (
    <GlareHover className="record" width="100%" borderRadius="50%" glareColor="#ffffff"
      glareSize={42} glareOpacity={0.26} transitionDuration={1100} rimGlint={false}
      mode={playing ? 'hover' : 'off'}>
      <div className="record__surface" aria-hidden="true" style={{ '--label': sound.shade }}>
        <svg viewBox="-200 -200 400 400" className="record__print" fill="none">
          <defs>
            <path id="record-label" d="M 0,-173 a173,173 0 1,1 0,346 a173,173 0 1,1 0,-346" />
          </defs>
          <text>
            {[0, 50].map(offset => (
              <textPath key={offset} href="#record-label" startOffset={offset + '%'}>
                NAMAS’CRAY EXPERIENCE　 ✦　 {sound.name.toUpperCase()}　 ✦　 GOA　 ✦
              </textPath>
            ))}
          </text>
          <RecordWave sound={sound} playing={playing} />
        </svg>
        <div className="record__label"><NamascrayLogo tone="black" compact /></div>
      </div>
    </GlareHover>
  );
}

export function SoundExplorer() {
  const playing = useMotionPlaying();
  const [active, setActive] = useState(0);
  return (
    <section id="sound" className="site-section sound" aria-labelledby="sound-title">
      <AnimatedContent enabled={playing} distance={32} duration={1} scale={0.94} className="sound__art">
        <Record sound={sounds[active]} playing={playing} />
      </AnimatedContent>
      <AnimatedContent enabled={playing} distance={22} stagger={0.09} className="sound__copy">
        <p className="kicker">On the dance floor</p>
        <h2 id="sound-title">Our <em>sound.</em></h2>
        <div className="sound__options" role="group" aria-label="Musical styles">
          {sounds.map(({ name }, i) => (
            <button key={name} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="sound__note">
          {sounds.map(({ name, description }, i) => (
            <p key={name} aria-hidden={i !== active}>{description}</p>
          ))}
        </div>
        <a className="text-link" href="#artists">Meet the artists <span aria-hidden="true">↓</span></a>
      </AnimatedContent>
    </section>
  );
}

const loops = [artists.slice(0, 7), artists.slice(7)].map(row => row.map(({ id, name }) => ({
  node: name, ariaLabel: name, href: '/artists#' + id
})));

export function ArtistLoop() {
  const playing = useMotionPlaying();
  const [expanded, setExpanded] = useState(false);
  const showList = expanded || !playing;
  return (
    <section id="artists" className="artists" aria-labelledby="artists-title">
      <div className="artists__heading">
        <h2 className="kicker" id="artists-title">On our stages</h2>
        {playing && (
          <button type="button" className="text-link" aria-expanded={expanded} aria-controls="artist-names"
            onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show loop' : 'View as list'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>
        )}
      </div>
      <div id="artist-names">
        {showList ? (
          <ul className="artists__list">
            {artists.map(({ id, name }) => <li key={id}><a href={'/artists#' + id}>{name}</a></li>)}
          </ul>
        ) : loops.map((logos, i) => (
          <LogoLoop key={i} logos={logos} speed={i ? 31 : 40} direction={i ? 'right' : 'left'}
            logoHeight={62} gap={0} fadeOutWidth={0.1} intro={false} pauseOnHover draggable
            ariaLabel={i ? 'More artists' : 'Selected artists'} />
        ))}
      </div>
      <a className="text-link" href="/artists">Artist archive <span aria-hidden="true">↗</span></a>
    </section>
  );
}

const collaborations = [
  ['Artists & agents', 'Send a recent live set or mix, your home base and the dates you’re touring India. Include a booking contact so we can follow up.', 'Artist or agency\nName: \nHome base: \nIndia dates: \nLive set or mix: \nBooking contact: '],
  ['Venues & hosts', 'Tell us where the space is, how many people it holds and when it’s available. Photos of the stage and dance floor help us picture the setup.', 'Venue or host\nLocation: \nCapacity: \nAvailable dates: \nStage and floor photos: \nContact: '],
  ['Visual artists & designers', 'Share a reel or a few images from a lighting, projection or installation project. We’d love to see how the work changes with a crowd in the room.', 'Visuals and design\nName: \nDiscipline: \nProject: \nReel or photos: \nContact: '],
  ['Brand partners', 'Tell us who you’d like to reach and what you’d like them to experience. A location, a timeline and a rough idea are enough to start.', 'Brand partnership\nBrand: \nAudience: \nIdea: \nLocation and timing: \nContact: ']
];

function BriefActions({ template }) {
  const [status, setStatus] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(template);
      setStatus('Copied');
    } catch {
      setStatus('Select and copy the brief below.');
    }
  }

  return (
    <>
      <div className="brief-actions">
        <a className="text-link" href="https://www.instagram.com/namascrayexperience/" target="_blank" rel="noreferrer">
          Instagram <span aria-hidden="true">↗</span>
        </a>
        <button type="button" className="text-link" onClick={copy} aria-live="polite">
          {status === 'Copied' ? 'Copied ✓' : 'Copy brief'}
        </button>
      </div>
      {status && status !== 'Copied' && (
        <label className="brief-template">{status}
          <textarea readOnly value={template} rows={6} onFocus={event => event.target.select()} />
        </label>
      )}
    </>
  );
}

export function Collaborate() {
  const playing = useMotionPlaying();
  return (
    <section id="collaborate" className="site-section collaborate" aria-labelledby="collaborate-title">
      <div>
        <h2 id="collaborate-title">Work <em>with us.</em></h2>
        <p>What to include in your first message.</p>
      </div>
      <AnimatedContent enabled={playing} distance={20} stagger={0.08} className="collaborate__options">
        {collaborations.map(([name, note, template]) => (
          <details key={name} name="collaboration" open={name === collaborations[0][0]}>
            <summary>{name}<span aria-hidden="true" /></summary>
            <p>{note}</p>
            <BriefActions template={template} />
          </details>
        ))}
      </AnimatedContent>
    </section>
  );
}

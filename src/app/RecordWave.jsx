'use client';

import { useEffect, useRef, useState } from 'react';

const innerRadius = 84;
const bars = Array.from({ length: 180 }, (_, index) => {
  const angle = index * Math.PI / 90;
  const x = Math.sin(angle);
  const y = -Math.cos(angle);
  return { angle, x, y, start: `M${(x * innerRadius).toFixed(2)} ${(y * innerRadius).toFixed(2)}L` };
});

// Draw every bar in one SVG update. Only the outer tips move.
function waveform(heights) {
  let path = '';
  bars.forEach(({ x, y, start }, i) => {
    const radius = innerRadius + heights[i];
    path += start + (x * radius).toFixed(2) + ' ' + (y * radius).toFixed(2);
  });
  return path;
}

function restingHeights(lobes) {
  return bars.map(({ angle }) =>
    8 + 44 * (.5 + .5 * Math.cos(lobes * angle)) ** 2 + 16 * Math.sin(angle * 19) ** 2
  );
}

// A fast attack and a softer release, timed in fractions of a beat.
function pulse(beat, decay) {
  const phase = beat % 1;
  return (1 - Math.exp(-50 * phase)) * Math.exp(-decay * phase);
}

export default function RecordWave({ sound, playing }) {
  const pathRef = useRef(null);
  const [initial] = useState(() => restingHeights(sound.lobes));
  const levels = useRef(initial.slice());

  useEffect(() => {
    const path = pathRef.current;
    const heights = levels.current;
    if (!playing) {
      levels.current = restingHeights(sound.lobes);
      path.setAttribute('d', waveform(levels.current));
      return;
    }

    let frame;
    let last;
    let beat = 0;
    function draw(now) {
      const elapsed = last === undefined ? 0 : now - last;
      last = now;
      beat += elapsed * sound.bpm / 60000;
      const kick = pulse(beat, sound.decay);
      const hat = pulse(beat + .5, 9);
      const sway = .6 * Math.sin(beat * .8);
      const follow = 1 - Math.exp(-elapsed / 32);

      bars.forEach(({ angle }, i) => {
        const bass = (.5 + .5 * Math.cos(sound.lobes * angle + sway)) ** 2;
        const treble = Math.sin(angle * 19 + beat * 2) ** 2;
        const ripple = .5 + .5 * Math.cos(angle * 7 - beat * Math.PI);
        const target = 6 + bass * (18 + 36 * kick) + treble * (9 + 20 * hat) + ripple * 9 + kick * 12;
        heights[i] += (Math.min(74, target) - heights[i]) * follow;
      });
      path.setAttribute('d', waveform(heights));
      frame = requestAnimationFrame(draw);
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = undefined;
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    observer.observe(path.ownerSVGElement);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing, sound]);

  return <path ref={pathRef} className="record__wave" d={waveform(initial)} vectorEffect="non-scaling-stroke" />;
}

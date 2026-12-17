'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

// Each row scrolls independently (alternating direction) for a seamless loop.
const techRows = [
  [
    { src: '/icons/react.svg', name: 'React' },
    { src: '/icons/next.js.svg', name: 'Next.js' },
    { src: '/icons/ts.svg', name: 'TypeScript' },
    { src: '/icons/js.svg', name: 'JavaScript' },
    { src: '/icons/tailwind.svg', name: 'Tailwind CSS' },
  ],
  [
    { src: '/icons/node.svg', name: 'Node.js' },
    { src: '/icons/express.svg', name: 'Express' },
    { src: '/icons/mongodb.svg', name: 'MongoDB' },
    { src: '/icons/postgresql.svg', name: 'PostgreSQL' },
    { src: '/icons/mysql.svg', name: 'MySQL' },
    { src: '/icons/git.svg', name: 'Git' },
  ],
  [
    { src: '/icons/python.svg', name: 'Python' },
    { src: '/icons/claude.svg', name: 'Claude' },
    { src: '/icons/google-gemini.svg', name: 'Gemini' },
    { src: '/icons/html.svg', name: 'HTML' },
    { src: '/icons/css.svg', name: 'CSS' },
  ],
];

// Repeat each row's icons so one copy is always wider than the container.
const REPEAT = 2;

function Tile({ tech, decorative }) {
  return (
    <div
      title={tech.name}
      className="shrink-0 w-14 h-14 rounded-xl bg-white/90 shadow-md flex items-center justify-center transition-transform duration-300 hover:scale-110"
    >
      <Image
        src={tech.src}
        alt={decorative ? '' : `${tech.name} logo`}
        width={40}
        height={40}
        className="w-9 h-9 object-contain"
      />
    </div>
  );
}

export default function TechCloud() {
  const containerRef = useRef(null);
  const trackRefs = useRef([]);
  const tweensRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      tweensRef.current = trackRefs.current.map((el, i) => {
        if (!el) return null;
        const reverse = i % 2 === 1;
        gsap.set(el, { xPercent: reverse ? -50 : 0 });
        return gsap.to(el, {
          xPercent: reverse ? 0 : -50,
          duration: 22 + i * 4,
          repeat: -1,
          ease: 'none',
        });
      });

      gsap.from(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power2.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const setPaused = (paused) =>
    tweensRef.current.forEach((t) => t && (paused ? t.pause() : t.resume()));

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden py-6 flex flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        maskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
    >
      {techRows.map((row, rowIdx) => (
        <div
          key={rowIdx}
          ref={(el) => (trackRefs.current[rowIdx] = el)}
          className="flex w-max gap-4 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center"
          style={{ willChange: 'transform' }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? 'true' : undefined}
              className={`flex gap-4 pr-4 ${copy === 1 ? 'motion-reduce:hidden' : 'motion-reduce:flex-wrap motion-reduce:justify-center'}`}
            >
              {Array.from({ length: REPEAT }).flatMap((_, r) =>
                row.map((tech) => (
                  <Tile
                    key={`${r}-${tech.name}`}
                    tech={tech}
                    decorative={copy === 1 || r > 0}
                  />
                ))
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

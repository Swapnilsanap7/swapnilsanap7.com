'use client';

import { gsap } from 'gsap';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { trackResumeView } from '../../lib/config/analytics';

export default function ResumeButton() {
  const [hovered, setHovered] = useState(false);
  const containerRef = useRef(null);
  const previewRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!previewRef.current) return;

    const ctx = gsap.context(() => {
      if (hovered) {
        gsap.to(previewRef.current, {
          opacity: 1,
          height: 120,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        gsap.to(previewRef.current, {
          opacity: 0,
          height: 0,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    });

    return () => ctx.revert();
  }, [hovered]);

  return (
    <a
      href="/assets/documents/Swapnil_Sanap_Resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full"
      onClick={() => trackResumeView('hero')}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        ref={containerRef}
        className="w-full bg-white/10 border border-blue-600/60 dark:border-blue-400/60 text-blue-700 dark:text-blue-300 rounded-xl overflow-hidden transition-all duration-300 cursor-pointer backdrop-blur-md shadow-md"
      >
        <div className="px-6 py-2 rounded-xl transition text-center font-medium">
          Resume
        </div>

        {/* Image preview - kept in DOM with animated height/opacity */}
        <div
          ref={previewRef}
          className="bg-black/60 overflow-hidden h-0 opacity-0 pointer-events-none"
        >
          <Image
            src="/assets/images/resume-preview.webp"
            alt="Resume preview"
            width={320}
            height={160}
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </a>
  );
}

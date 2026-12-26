'use client';

import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FaArrowUp, FaLinkedinIn } from 'react-icons/fa';
import { SiGithub, SiGmail } from 'react-icons/si';
import {
  trackEmailClick,
  trackGithubClick,
  trackLinkedinClick,
} from '../../lib/config/analytics';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollY = ScrollTrigger.getScrollFunc(window)() || window.scrollY;
      setShowScroll(scrollY > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    ScrollTrigger.addEventListener('scrollUpdate', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
      ScrollTrigger.removeEventListener('scrollUpdate', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: 0 },
        ease: 'power2.out',
      });
    }
  };

  return (
    <>
      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          data-track-event="navigation_click" data-track-location="footer" data-track-destination="top" onClick={scrollToTop}
          className="fixed bottom-20 right-6 bg-black/10 dark:bg-white/10 text-black dark:text-white p-2.5 rounded-full backdrop-blur-lg hover:bg-black/20 dark:hover:bg-white/20 transition-all duration-300 z-50 shadow-md hover:scale-110 active:scale-95"
          aria-label="Scroll to top"
        >
          <FaArrowUp size={18} />
        </button>
      )}

      {/* Footer - sticks to bottom of content */}
      <footer className="w-full bg-transparent backdrop-blur-none shadow-none border-none text-gray-600 dark:text-gray-300 py-4 px-4 mt-auto">
        <section className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
          {/* Center Text */}
          <div className="w-full text-sm text-center md:text-base order-2 md:order-1">
            © {new Date().getFullYear()} Swapnil Sanap. All rights reserved. Built with Next.js & TailwindCSS.
            <nav aria-label="Footer" className="mt-2 flex justify-center gap-4 text-sm">
              <Link href="/about" data-track-event="navigation_click" data-track-location="footer" data-track-destination="/about" className="hover:underline">About</Link>
              <Link href="/projects" data-track-event="navigation_click" data-track-location="footer" data-track-destination="/projects" className="hover:underline">Projects</Link>
              <Link href="/resume" data-track-event="navigation_click" data-track-location="footer" data-track-destination="/resume" className="hover:underline">Resume</Link>
            </nav>
          </div>

          {/* Right: Socials */}
          <div className="flex space-x-5 text-xl order-1 md:order-2">
            <Link
              href="https://github.com/Swapnilsanap7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              onClick={() => trackGithubClick('footer')}
            >
              <SiGithub className="hover:text-black dark:hover:text-white transition" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/swapnilsanap7/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              onClick={() => trackLinkedinClick('footer')}
            >
              <FaLinkedinIn className="hover:text-black dark:hover:text-white transition" />
            </Link>
            <Link
              href="mailto:hello@swapnilsanap7.com"
              aria-label="Email"
              onClick={() => trackEmailClick('footer')}
            >
              <SiGmail className="hover:text-black dark:hover:text-white transition" />
            </Link>
          </div>
        </section>
      </footer>
    </>
  );
}

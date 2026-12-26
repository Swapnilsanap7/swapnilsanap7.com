'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionWrapper from '../../layout/SectionWrapper';
import Magnetic from '../../ui/Magnetic';
import ResumeButton from '../../ui/ResumeButton';
import ResumeDownloadLink from '../../ui/ResumeDownloadLink';
import { trackHeroCtaClick } from '../../../lib/config/analytics';

export default function Hero() {
  return (
    <SectionWrapper
      id="hero"
      className="min-h-[calc(100vh-6rem)] pt-3 flex items-center justify-center relative"
    >
      <div className="flex items-center justify-center w-full mx-auto gap-6 flex-wrap md:flex-nowrap">
        {/* Profile Image */}
        <div className="shrink-0 p-1 rounded-full bg-white/10 backdrop-blur-md shadow-xl overflow-hidden animate-subtle-float">
          <Image
            src="/assets/images/swapnil.png"
            alt="Swapnil Sanap"
            width={300}
            height={300}
            className="rounded-full"
            priority
          />
        </div>

        {/* Decorative Line */}
        <div className="h-88 w-0.5 bg-blue-400/30 shadow-[0_0_20px_#3b82f6] rounded-sm hidden md:block" />

        {/* Text Block */}
        <div className="text-center md:text-left overflow-hidden">
          <h1 className="text-4xl md:text-6xl font-extrabold text-(--dark) dark:text-white">
            Hi, I’m <span className="text-blue-600 dark:text-blue-400">Swapnil Sanap</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-(--dark) dark:text-(--light) max-w-md">
            Full-stack software engineer building AI workflows, Python backend services, and web products with Next.js and Node.js.
          </p>
        </div>

        {/* Decorative Line 2 */}
        <div className="h-88 w-0.5 bg-blue-400/30 shadow-[0_0_20px_#3b82f6] rounded-sm hidden md:block" />

        {/* Buttons */}
        <div className="flex flex-col gap-4 items-center md:items-start mt-6 w-full max-w-50">
          <Magnetic>
            <Link
              href="#contact"
              onClick={() => trackHeroCtaClick('Contact Me', '#contact')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-xl transition-all duration-300 shadow-md w-full text-center hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] block"
            >
              Contact Me
            </Link>
          </Magnetic>
          <Magnetic>
            <div className="w-full">
              <ResumeButton />
            </div>
          </Magnetic>
          <Magnetic>
            <div className="w-full">
              <ResumeDownloadLink />
            </div>
          </Magnetic>
        </div>
      </div>
    </SectionWrapper>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TiktokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14 3v10.5a4.5 4.5 0 1 1-4.5-4.5" />
    <path d="M14 3c.7 3.2 2.6 5.1 6 5.4" />
  </svg>
);

const ArrowUpIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </svg>
);

const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com', icon: FacebookIcon },
  { label: 'X', href: 'https://twitter.com', icon: XIcon },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: LinkedinIcon },
  { label: 'YouTube', href: 'https://youtube.com', icon: YoutubeIcon },
  { label: 'Instagram', href: 'https://instagram.com', icon: InstagramIcon },
  { label: 'TikTok', href: 'https://tiktok.com', icon: TiktokIcon },
];

const exploreLinks = [
  { label: 'About UKGraduate', href: '/' },
  { label: 'Take a virtual tour', href: '/universities' },
  { label: 'Calendars', href: '/resources' },
  { label: 'Accreditations', href: '/universities' },
  { label: 'Governance management', href: '/resources' },
  { label: 'Services and departments', href: '/resources' },
  { label: 'Find us', href: '/universities' },
  { label: 'Contact us', href: 'mailto:info@ukgraduate.org.uk' },
];

const universityLinks = [
  { label: 'Undergraduate', href: '/universities' },
  { label: 'Postgraduate', href: '/universities' },
  { label: 'News', href: '/resources' },
  { label: 'Events', href: '/resources' },
  { label: 'Blog', href: '/resources' },
  { label: 'Jobs', href: '/jobs' },
];

const legalLinks = [
  'Accessibility',
  'Data protection',
  'Sitemap',
  'AccessAble',
  'Modern slavery',
  'Legal and compliance',
  'Cookie settings',
  'Privacy',
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/5 bg-gradient-to-b from-zinc-950 via-zinc-950 to-[#0e0c1a] text-zinc-300">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00dfc8] via-indigo-400 to-transparent opacity-80" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_1fr_1fr] lg:gap-20">
          <section>
            <h2 className="mb-4 text-2xl font-black uppercase tracking-tight text-[#00dfc8] sm:text-3xl">
              Social Media
            </h2>
            <p className="mb-5 text-sm font-medium text-zinc-400">
              Follow us on social media:
            </p>

            <div className="mb-8 flex flex-wrap gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/10 bg-white text-zinc-950 shadow-lg shadow-black/20 hover:-translate-y-0.5 hover:border-[#00dfc8] hover:bg-[#00dfc8] focus:outline-none focus:ring-2 focus:ring-[#00dfc8]/60"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mb-7 h-px max-w-md bg-white/30" />

            <address className="not-italic">
              <p className="text-sm font-medium leading-6 text-zinc-300">
                UK Graduate College<br />
                London, EC1V 2NX
                <br />
                United Kingdom
              </p>
              <p className="mt-5 text-sm font-medium text-zinc-300">
                Contact us:{' '}
                <a
                  href="tel:+4402036090260"
                  className="border-b border-[#00dfc8]/60 text-zinc-100 hover:border-[#00dfc8] hover:text-[#00dfc8]"
                >
                  (+44) 0203 609 0260
                </a>
              </p>
            </address>
          </section>

          <nav aria-label="Explore UKGraduate">
            <h2 className="mb-5 text-2xl font-black uppercase tracking-tight text-[#00dfc8] sm:text-3xl">
              Explore UKGraduate
            </h2>
            <ul className="space-y-4 text-sm font-semibold text-zinc-100 sm:text-[15px]">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-[#00dfc8]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="The university">
            <h2 className="mb-5 text-2xl font-black uppercase tracking-tight text-[#00dfc8] sm:text-3xl">
              The University
            </h2>
            <ul className="space-y-4 text-sm font-semibold text-zinc-100 sm:text-[15px]">
              {universityLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-[#00dfc8]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 grid gap-8 text-sm font-medium text-zinc-300 lg:grid-cols-[240px_1fr] lg:items-start">
          <p>
            Copyright ©{new Date().getFullYear()} UK Graduate College
          </p>

          <nav aria-label="Legal links">
            <ul className="flex flex-wrap gap-x-8 gap-y-4">
              {legalLinks.map((label) => (
                <li key={label}>
                  <a href="#" className="hover:text-[#00dfc8]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="hidden md:flex absolute right-0 top-1/3 z-20 items-center">
        <a
          href="#"
          className="flex items-center gap-2 rounded-l-md bg-[#ffcc00] px-2.5 py-4 text-[11px] font-black uppercase tracking-wider text-zinc-950 shadow-2xl hover:-translate-x-1 hover:bg-[#ffd633]"
          style={{
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
          }}
        >
          <ArrowUpIcon className="h-4 w-4 rotate-90" />
          <span>Help us improve</span>
        </a>
      </div>

      <button
        onClick={scrollToTop}
        className="absolute bottom-6 right-5 z-20 flex h-16 w-12 flex-col items-center justify-center rounded border border-white/10 bg-white text-zinc-950 shadow-2xl hover:border-[#00dfc8] hover:bg-[#00dfc8] active:scale-95 sm:right-8"
        aria-label="Back to top"
      >
        <ArrowUpIcon className="h-5 w-5" />
        <span className="mt-1 text-center text-[11px] font-medium leading-tight">
          Back<br />to top
        </span>
      </button>
    </footer>
  );
}

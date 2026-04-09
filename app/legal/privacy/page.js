"use client";

import { motion } from "framer-motion";

import { missingLegalPage } from "../../site-data";
import { ActionLink, PageHero, SiteShell } from "../../site-ui";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function PrivacyPage() {
  return (
    <SiteShell currentPath="/legal/privacy">
       <div className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" type="fractalNoise" />
          </filter>
          <rect filter="url(#noiseFilter)" height="100%" width="100%" />
        </svg>
      </div>

      <PageHero {...missingLegalPage.hero} />

      <section className="page-shell relative pb-32 pt-10">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <motion.article 
          className="relative z-10 mx-auto w-full max-w-4xl overflow-hidden rounded-[40px] border border-white/8 bg-surface-container/40 p-10 text-center shadow-2xl backdrop-blur-md sm:p-16"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
        >
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-secondary/10 blur-[80px] pointer-events-none" />
          
          <span className="mb-8 block font-label text-[10px] uppercase tracking-[0.4em] text-secondary font-bold">
            Popular Links
          </span>
          
          <div className="flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
            {missingLegalPage.links.map((link) => (
              <ActionLink
                className="group relative inline-flex w-full max-w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-center font-headline text-sm font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all hover:-translate-y-1 hover:border-secondary/30 hover:bg-white/10 hover:shadow-[0_10px_30px_rgba(0,194,255,0.15)] sm:w-auto sm:tracking-widest"
                href={link.href}
                key={link.href}
              >
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-secondary/0 via-secondary/10 to-secondary/0 opacity-0 transition-opacity group-hover:opacity-100" />
                {link.label}
              </ActionLink>
            ))}
          </div>
          
          <div className="mt-16 border-t border-white/5 pt-12">
            <p className="font-headline text-2xl font-black italic tracking-tighter text-white/50">
              "{missingLegalPage.quote}"
            </p>
          </div>
        </motion.article>
      </section>
    </SiteShell>
  );
}

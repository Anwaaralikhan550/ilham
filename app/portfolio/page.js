"use client";

import { motion } from "framer-motion";

import { clientLogos, portfolioPage } from "../site-data";
import {
  CallToActionSection,
  LogoMarquee,
  PageHero,
  SectionHeading,
  SiteShell,
  SymbolIcon,
} from "../site-ui";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    }
  }
};

export default function PortfolioPage() {
  return (
    <SiteShell currentPath="/portfolio">
      <div className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" type="fractalNoise" />
          </filter>
          <rect filter="url(#noiseFilter)" height="100%" width="100%" />
        </svg>
      </div>

      <PageHero {...portfolioPage.hero} />

      {/* Marquee Ticker */}
      <div className="relative z-10 -mt-16 overflow-hidden border-y border-black/10 bg-[#ececec] py-4 backdrop-blur-md">
        <div className="page-shell">
          <div className="relative overflow-hidden rounded-[32px] border border-black/10 bg-[#e7e7e7] px-4 py-5 shadow-[0_16px_40px_rgba(0,0,0,0.12)] sm:px-6 sm:py-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_60%)]" />
            <LogoMarquee logos={clientLogos} />
          </div>
        </div>
      </div>

      <section className="page-shell page-section relative">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
        <div className="absolute -left-40 top-40 h-[600px] w-[600px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 text-center mb-16">
          <SectionHeading
            align="center"
            description={portfolioPage.section.description}
            eyebrow={portfolioPage.section.eyebrow}
            title={portfolioPage.section.title}
          />
        </div>

        <motion.div 
          animate="visible"
          className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          initial="hidden"
          variants={staggerContainer}
          whileInView="visible"
        >
          {clientLogos.map((logo, index) => (
            <motion.div 
              className="group relative flex h-32 items-center justify-center overflow-hidden rounded-[24px] border border-black/10 bg-[#ebebeb] p-3 shadow-[0_18px_44px_rgba(0,0,0,0.16)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-black/25 hover:shadow-[0_20px_54px_rgba(0,0,0,0.2)] sm:h-36 sm:p-5"
              key={logo.alt + index}
              variants={fadeInUp}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.28),transparent_58%)] opacity-90" />
              <div className="absolute inset-[1px] rounded-[23px] border border-black/5 bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_100%)]" />
              <img
                alt={logo.alt}
                className="relative z-10 h-full w-full object-cover opacity-100 transition-all duration-500"
                src={logo.src}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-surface-container-low/30 py-32">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="page-shell relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <motion.article 
            className="relative min-w-0 overflow-hidden rounded-[32px] border border-white/8 bg-surface-container/60 p-8 shadow-2xl backdrop-blur-sm sm:p-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
             <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-secondary/10 blur-[80px] pointer-events-none" />
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] border border-white/10 bg-surface-container-highest shadow-inner">
                <SymbolIcon className="text-4xl sm:text-5xl text-secondary" name="verified" />
              </div>
              <div>
                <span className="font-label text-[10px] uppercase tracking-[0.35em] text-secondary">
                  Portfolio Note
                </span>
                <h2 className="mt-2 font-headline text-3xl font-black tracking-tighter sm:text-5xl">
                  REAL SUCCESS STORIES
                </h2>
              </div>
            </div>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-on-surface-variant">
              Real success stories from brands we have helped grow through strong
              strategy, production, and execution.
            </p>
          </motion.article>

          <motion.article 
            className="logo-mesh relative min-w-0 overflow-hidden rounded-[32px] border border-white/10 p-8 sm:p-10"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="font-label text-[10px] uppercase tracking-[0.35em] text-primary">
              Ready To Create Yours?
            </span>
            <div className="mt-8 space-y-6">
              <p className="border-l-[3px] border-primary/40 pl-5 text-sm leading-relaxed text-on-surface">
                Join the growing list of brands that have achieved measurable
                growth through sharper creative systems and focused execution.
              </p>
              <p className="border-l-[3px] border-secondary/40 pl-5 text-sm leading-relaxed text-on-surface">
                Partner with Ilham Creatives.
              </p>
            </div>
          </motion.article>
        </div>
      </section>

      <CallToActionSection cta={portfolioPage.cta} />
    </SiteShell>
  );
}


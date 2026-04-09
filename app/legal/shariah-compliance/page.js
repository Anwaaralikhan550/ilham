"use client";

import { motion } from "framer-motion";

import { shariahPage } from "../../site-data";
import {
  ActionLink,
  CallToActionSection,
  PageHero,
  SectionHeading,
  SiteShell,
  SymbolIcon,
} from "../../site-ui";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function ShariahCompliancePage() {
  return (
    <SiteShell currentPath="/legal/shariah-compliance">
       <div className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" type="fractalNoise" />
          </filter>
          <rect filter="url(#noiseFilter)" height="100%" width="100%" />
        </svg>
      </div>

      <PageHero {...shariahPage.hero} />

      <section className="page-shell page-section relative">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <motion.article 
            className="relative min-w-0 overflow-hidden rounded-[40px] border border-white/8 bg-surface-container/40 p-8 shadow-2xl backdrop-blur-md sm:p-12"
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
          >
             <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-[80px] pointer-events-none" />
             <div className="relative z-10">
                <span className="mb-6 block font-label text-[10px] uppercase tracking-[0.4em] text-primary font-bold">
                  Foundation
                </span>
                <h2 className="mb-8 font-headline text-4xl font-black tracking-tighter text-white sm:text-5xl lg:text-6xl">
                  COMPLIANCE IS THE BUSINESS MODEL
                </h2>
                <p className="text-lg leading-relaxed text-on-surface-variant sm:text-xl">
                  {shariahPage.introduction}
                </p>
             </div>
          </motion.article>

          <motion.article 
            className="logo-mesh relative min-w-0 overflow-hidden rounded-[40px] border border-white/10 p-8 sm:p-12"
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
          >
            <span className="mb-8 block font-label text-[10px] uppercase tracking-[0.4em] text-secondary font-bold">
              Commitment
            </span>
            <div className="space-y-6 relative z-10">
              {shariahPage.commitments.map((item) => (
                <div className="flex items-start gap-4 group" key={item}>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-secondary/30 bg-secondary/5 text-secondary transition-colors group-hover:bg-secondary group-hover:text-on-primary-fixed mt-1">
                    <SymbolIcon className="text-[14px]" name="check" />
                  </div>
                  <p className="text-base leading-relaxed text-white/90 group-hover:text-white transition-colors">{item}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </section>

      <section className="relative overflow-hidden bg-surface-container-low/30 py-32">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,194,255,0.05)_0%,transparent_50%)]" />
        </div>
        
        <div className="page-shell relative z-10 text-center mb-16">
          <SectionHeading
            align="center"
            eyebrow="Core Principles"
            title="NON-NEGOTIABLE STANDARDS"
          />
        </div>

        <motion.div 
          className="page-shell relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
        >
          {shariahPage.principles.map((principle) => (
            <motion.article
              className="group relative overflow-hidden rounded-[32px] border border-white/8 bg-surface-container-highest/30 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:bg-surface-container/60 hover:shadow-[0_24px_60px_rgba(81,171,234,0.15)] sm:p-10 text-center"
              key={principle.title}
              variants={fadeInUp}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[24px] border border-white/10 bg-background/50 shadow-inner transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                <SymbolIcon
                  className="text-4xl text-primary transition-all duration-500 group-hover:drop-shadow-[0_0_15px_rgba(81,171,234,0.5)]"
                  name={principle.icon}
                />
              </div>
              <h3 className="mb-4 font-headline text-2xl font-bold text-white group-hover:text-primary transition-colors">
                {principle.title}
              </h3>
              <p className="text-sm leading-relaxed text-on-surface-variant">
                {principle.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="page-shell page-section relative">
        <div className="absolute -right-40 top-40 h-[600px] w-[600px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 text-center mb-16">
          <SectionHeading
            align="center"
            eyebrow="Compliance Process"
            title="HOW APPROVAL HAPPENS"
          />
        </div>

        <motion.div 
          className="relative z-10 grid gap-6 md:grid-cols-3 lg:grid-cols-5"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
        >
          {shariahPage.process.map((step, index) => (
            <motion.article
              className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-surface-container/40 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-secondary/20 hover:shadow-2xl"
              key={step.title}
              variants={fadeInUp}
            >
              <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 font-headline text-sm font-black text-secondary transition-colors group-hover:bg-secondary group-hover:text-on-primary-fixed">
                0{index + 1}
              </div>
              <h3 className="mb-4 font-headline text-xl font-bold text-white group-hover:text-secondary transition-colors">
                {step.title}
              </h3>
              <p className="text-xs leading-relaxed text-on-surface-variant">
                {step.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-surface-container-low/50 py-32">
         <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 bg-tertiary/5 blur-[160px] pointer-events-none" />
        
        <div className="page-shell relative z-10 text-center mb-16">
          <SectionHeading
            align="center"
            eyebrow="Oversight"
            title="CERTIFICATIONS & REVIEW"
          />
        </div>

        <motion.div 
          className="page-shell relative z-10 grid gap-8 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
        >
          {shariahPage.certifications.map((item) => (
            <motion.article
              className="rounded-[32px] border border-white/8 bg-surface-container-highest/30 p-8 backdrop-blur-md transition-all hover:border-white/20 hover:bg-surface-container-highest/50 sm:p-10 text-center"
              key={item.title}
              variants={fadeInUp}
            >
              <h3 className="mb-4 font-headline text-2xl font-bold text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-on-surface-variant">
                {item.description}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div 
          className="page-shell relative z-10 mt-12"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
        >
          <article className="electric-gradient relative overflow-hidden rounded-[32px] p-1 sm:p-[2px] mx-auto max-w-4xl text-center shadow-[0_0_40px_rgba(0,194,255,0.15)] transition-all hover:shadow-[0_0_60px_rgba(0,194,255,0.3)]">
            <div className="rounded-[30px] bg-surface-container p-10 backdrop-blur-xl sm:p-14">
              <span className="mb-4 block font-label text-[10px] uppercase tracking-[0.4em] text-secondary font-bold animate-pulse">
                Compliance Contact
              </span>
              <ActionLink
                className="inline-block break-all font-headline text-3xl font-black tracking-tighter text-white transition-all hover:text-secondary hover:scale-105 sm:text-5xl"
                href={`mailto:${shariahPage.contact}`}
              >
                {shariahPage.contact}
              </ActionLink>
            </div>
          </article>
        </motion.div>
      </section>

      <CallToActionSection cta={shariahPage.cta} />
    </SiteShell>
  );
}


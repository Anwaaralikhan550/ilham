"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { clientLogos, homePage } from "./site-data";
import {
  ActionLink,
  LogoMarquee,
  SiteShell,
  SymbolIcon,
} from "./site-ui";
import {
  useHeroBackgroundVideoSource,
  useHeroBackgroundVideo,
} from "./site-hooks";

// --- Framer Motion Variants ---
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
      delayChildren: 0.2,
    }
  }
};

const heroTextSequence = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.28,
      delayChildren: 0.35,
    },
  },
};

const heroHeadingGroup = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const heroLineReveal = {
  hidden: { opacity: 0, x: -42, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
};

const heroBodyReveal = {
  hidden: { opacity: 0, x: -34, y: 10, filter: "blur(7px)" },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
  },
};

// --- Components ---

function NoiseOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[100] h-full w-full opacity-[0.03] mix-blend-overlay">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <filter id="noiseFilter">
          <feTurbulence 
            baseFrequency="0.65" 
            numOctaves="3" 
            stitchTiles="stitch" 
            type="fractalNoise" 
          />
        </filter>
        <rect filter="url(#noiseFilter)" height="100%" width="100%" />
      </svg>
    </div>
  );
}

function SectionGrid() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
    </div>
  );
}

function SaaSHero() {
  const hasBackgroundVideo = Boolean(
    homePage.hero.backgroundVideo?.src ||
      homePage.hero.backgroundVideo?.embedUrl ||
      homePage.hero.backgroundVideo?.sources?.[0],
  );
  const shouldLoadBackgroundVideo = useHeroBackgroundVideo(homePage.hero.backgroundVideo);
  const showBackgroundVideo = hasBackgroundVideo;
  const backgroundVideoSource = useHeroBackgroundVideoSource(
    homePage.hero.backgroundVideo,
    showBackgroundVideo,
  );
  const contentClassName = "page-shell relative z-20";
  const textClassName = "max-w-[980px] text-left";

  return (
    <section className="relative -mt-20 flex min-h-[88vh] items-center overflow-hidden px-4 pb-16 pt-28 sm:min-h-screen sm:px-6 sm:pt-36">
      <div className="absolute inset-0 z-0">
        {showBackgroundVideo ? (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[175%] w-[175%] -translate-x-1/2 -translate-y-1/2 opacity-80 saturate-105 sm:h-[145%] sm:w-[145%]">
              {backgroundVideoSource?.endsWith(".mp4") ? (
                <video
                  aria-hidden="true"
                  autoPlay
                  className="h-full w-full scale-[1.08] object-cover"
                  loop
                  muted
                  playsInline
                  preload={shouldLoadBackgroundVideo ? "auto" : "metadata"}
                >
                  <source src={backgroundVideoSource} type="video/mp4" />
                </video>
              ) : (
                <iframe
                  allow="autoplay; fullscreen; picture-in-picture"
                  aria-hidden="true"
                  className="h-full w-full scale-[1.08]"
                  src={backgroundVideoSource || homePage.hero.backgroundVideo.embedUrl}
                  tabIndex={-1}
                  title={homePage.hero.backgroundVideo.title || "Home hero background video"}
                />
              )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/52 via-black/34 to-black/48" />
          </div>
        ) : null}
        <img
          alt="Hero background"
          className={`absolute inset-0 h-full w-full object-cover ${showBackgroundVideo ? "opacity-[0.06]" : "opacity-100"}`}
          src={homePage.hero.backgroundImage}
        />
        <div className={`absolute inset-0 ${showBackgroundVideo ? "bg-gradient-to-b from-black/30 via-black/54 to-black/72" : "bg-gradient-to-b from-black/32 via-black/56 to-black/70"}`} />
        <div className="absolute inset-x-0 top-[31%] h-[180px] bg-black/48 sm:top-[30%] sm:h-[245px]" />
      </div>

      <motion.div 
        animate="visible"
        className={contentClassName}
        initial="hidden"
        variants={staggerContainer}
      >
        <motion.div className={textClassName} initial="hidden" variants={heroTextSequence} animate="visible">
          <motion.h1
            className="max-w-[11.5ch] font-headline text-[clamp(2.6rem,8vw,8.2rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-gray-800"
            variants={heroHeadingGroup}
          >
            <motion.span className="block whitespace-nowrap" variants={heroLineReveal}>
              {homePage.hero.titleTop}
            </motion.span>
            <motion.span
              className="block whitespace-nowrap pr-[0.08em] pb-[0.05em]"
              variants={heroLineReveal}
            >
              {homePage.hero.titleBottom}
            </motion.span>
          </motion.h1>

          <motion.p 
            className="mt-7 max-w-2xl text-[clamp(0.95rem,1.45vw,1.25rem)] font-medium leading-[1.55] tracking-[0.01em] text-gray-700"
            variants={heroBodyReveal}
          >
            {homePage.hero.description}
          </motion.p>

          <motion.div 
            className="mt-8 flex w-full max-w-sm flex-col items-start gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-4"
            variants={heroBodyReveal}
          >
            <ActionLink
              className="inline-flex min-h-[62px] w-full items-center justify-center rounded-none bg-[#0b0b0b] px-10 py-4 font-label text-sm font-semibold uppercase tracking-[0.2em] text-[#ffffff] transition-colors duration-300 hover:bg-black/85 sm:w-auto"
              href={homePage.hero.primaryCta.href}
            >
              {homePage.hero.primaryCta.label}
              <SymbolIcon className="text-xl" name="arrow_forward" />
            </ActionLink>
            
            <ActionLink
              className="inline-flex min-h-[62px] w-full items-center justify-center rounded-none bg-white px-10 py-4 font-label text-sm font-semibold uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-black hover:text-white sm:w-auto"
              href={homePage.hero.secondaryCta.href}
            >
              {homePage.hero.secondaryCta.label}
            </ActionLink>
          </motion.div>
        </motion.div>
      </motion.div>
      
    </section>
  );
}

function WhatWeAreVisual({ items = [] }) {
  const visualItems = items.slice(0, 3);
  const [activeIndex, setActiveIndex] = useState(0);
  const faceSafePositions = ["50% 16%", "50% 14%", "50% 18%"];

  useEffect(() => {
    if (visualItems.length <= 1) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visualItems.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [visualItems.length]);

  return (
    <>
      {visualItems.map((item, index) => (
        <motion.img
          animate={{
            opacity: index === activeIndex ? 1 : 0,
            scale: index === activeIndex ? 1 : 1,
            y: index === activeIndex ? [0, -8, 0] : 0,
          }}
          alt={item.alt}
          className="what-we-are-bg"
          key={item.src}
          src={item.src}
          style={{ objectPosition: faceSafePositions[index] || "50% 16%" }}
          transition={{
            opacity: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
            y: { duration: 5.2, ease: "easeInOut", repeat: Infinity },
          }}
        />
      ))}
    </>
  );
}

function SaasServiceCard({ service }) {
  return (
    <motion.div
      className="h-full"
      whileHover={{ y: -10, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      <ActionLink
        className="group relative flex h-full min-h-[280px] flex-col items-center justify-center overflow-hidden border border-white/10 bg-[rgba(20,20,22,0.9)] px-6 py-7 text-center shadow-[0_20px_48px_rgba(0,0,0,0.28)] transition-all duration-500 hover:border-white/20 hover:bg-[rgba(25,25,27,0.95)] sm:min-h-[312px]"
        href={service.href}
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(165deg,rgba(255,255,255,0.06)_0%,transparent_46%)]" />
        <div className="relative flex h-24 w-24 items-center justify-center text-white transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110">
          <SymbolIcon className="text-[82px] leading-none text-white" name={service.icon} />
        </div>
        <h3 className="relative mt-8 max-w-[13ch] font-headline text-[clamp(2rem,2.3vw,2.8rem)] font-bold leading-[1.1] text-white transition-all duration-500 group-hover:tracking-[-0.01em]">
          {service.title}
        </h3>
        <span className="relative mt-6 font-label text-[10px] uppercase tracking-[0.28em] text-white/85">
          {service.label}
        </span>
      </ActionLink>
    </motion.div>
  );
}

export default function Page() {
  return (
    <SiteShell currentPath="/">
      <NoiseOverlay />
      
      <SaaSHero />

      {/* Trust Section */}
      <div className="relative z-10 mt-[60px] overflow-hidden pb-8 pt-6 sm:pb-10">
        <div className="w-full border-y border-white/8 bg-white/[0.03] px-5 py-2 sm:px-7 sm:py-2.5">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03)_0%,rgba(255,255,255,0.01)_100%)]" />
            <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:56px_56px]" />
            <div className="relative flex flex-col gap-2">
              <div className="max-w-2xl">
                <p className="font-label text-[10px] uppercase tracking-[0.34em] text-black">
                  {homePage.clientsStrip.subtitle}
                </p>
                <h2 className="mt-1.5 font-headline text-3xl font-black tracking-[-0.04em] text-black sm:text-4xl">
                  {homePage.clientsStrip.title}
                </h2>
              </div>
            </div>

            <div className="relative mt-3 overflow-hidden border border-white/8 bg-white/[0.03] px-3 sm:px-4">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.01)_30%,rgba(255,255,255,0.01)_70%,rgba(255,255,255,0.04)_100%)]" />
              <LogoMarquee imageClassName="!scale-100 !object-cover group-hover:!scale-[1.03]" logos={clientLogos} />
            </div>
        </div>
      </div>

      {/* Services Grid */}
      <section className="page-section relative overflow-hidden" id="services">
        <div className="absolute inset-0">
          <video
            aria-hidden="true"
            autoPlay
            className="h-full w-full object-cover opacity-50"
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src="/videos/sections/services-built-to-convert.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="page-shell relative z-10">
          <motion.h2
            className="text-center font-headline text-[clamp(2.25rem,5vw,4.7rem)] font-black uppercase leading-[0.95] tracking-[-0.02em] text-black"
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.4 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {homePage.servicesSection.title}
          </motion.h2>

          <motion.p
            className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-white/78 sm:text-base"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.4 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {homePage.servicesSection.description}
          </motion.p>

          <motion.div
            className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-4"
            initial="hidden"
            variants={staggerContainer}
            viewport={{ once: true, amount: 0.2 }}
            whileInView="visible"
          >
            {homePage.services.map((service) => (
              <motion.div className="h-full" key={service.title} variants={fadeInUp}>
                <SaasServiceCard service={service} />
              </motion.div>
            ))}

            <motion.div
              className="h-full"
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <ActionLink
                className="group relative flex h-full min-h-[280px] flex-col items-center justify-center overflow-hidden border border-white/10 bg-[rgba(20,20,22,0.9)] px-6 py-7 text-center shadow-[0_20px_48px_rgba(0,0,0,0.28)] transition-all duration-500 hover:border-white/20 hover:bg-[rgba(25,25,27,0.95)] sm:min-h-[312px]"
                href="/contact"
              >
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(165deg,rgba(255,255,255,0.06)_0%,transparent_46%)]" />
                <div className="relative flex h-24 w-24 items-center justify-center text-white transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110">
                  <SymbolIcon className="text-[82px] leading-none text-white" name="rocket_launch" />
                </div>
                <h3 className="relative mt-8 max-w-[13ch] font-headline text-[clamp(2rem,2.3vw,2.8rem)] font-bold leading-[1.1] text-white transition-all duration-500 group-hover:tracking-[-0.01em]">
                  {homePage.hero.primaryCta.label}
                </h3>
                <span className="relative mt-6 font-label text-[10px] uppercase tracking-[0.28em] text-white/85">
                  Conversion Focused
                </span>
              </ActionLink>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Commitment / About */}
      <section className="what-we-are-shell" id="about">
        <div className="what-we-are-grid">
          <motion.div
            className="what-we-are-visual"
            initial={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.25 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <WhatWeAreVisual items={homePage.aboutSection.featureGallery} />
            <div className="what-we-are-dark-layer" />
            <div className="what-we-are-line-pattern" />
            <div className="what-we-are-geom-stack" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </motion.div>

          <motion.article
            className="what-we-are-content"
            initial={{ opacity: 0, x: 36 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div className="what-we-are-content-pattern" />
            <div className="what-we-are-inner">
              <p className="what-we-are-eyebrow">Studio Overview</p>
              <h2 className="what-we-are-title">{homePage.aboutSection.featureTitle}</h2>
              <p className="what-we-are-description">{homePage.aboutSection.featureDescription}</p>
              <ActionLink className="what-we-are-button" href="/contact">
                Contact Us
              </ActionLink>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Vision */}
      <section className="page-section relative overflow-hidden bg-[#f2f2f2]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(20,20,20,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,20,20,0.05)_1px,transparent_1px)] bg-[size:52px_52px] opacity-45" />
        <div className="page-shell relative z-10">
          <motion.div
            className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]"
            initial="hidden"
            variants={staggerContainer}
            whileInView="visible"
          >
            <motion.article
              className="relative overflow-hidden border border-black/10 bg-white p-8 shadow-[0_24px_70px_rgba(0,0,0,0.08)] sm:p-10 lg:p-12"
              variants={fadeInUp}
            >
              <div className="absolute right-0 top-0 h-32 w-32 bg-black/5 blur-[50px]" />
              <div className="inline-flex items-center gap-3 border border-black/15 bg-black/[0.03] px-4 py-2">
                <span className="font-headline text-2xl font-black text-black">
                  {homePage.visionSection.badgeTitle}
                </span>
                <span className="font-label text-[10px] uppercase tracking-[0.28em] text-black/70">
                  {homePage.visionSection.badgeSubtitle}
                </span>
              </div>
              <h2 className="mt-6 font-headline text-[clamp(2.1rem,4.4vw,4.2rem)] font-black leading-[0.92] tracking-[-0.03em] text-black">
                {homePage.visionSection.title}
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-black/70 sm:text-lg">
                {homePage.visionSection.description}
              </p>
            </motion.article>

            <motion.div className="grid gap-6" variants={staggerContainer}>
              {homePage.visionCards.map((card) => (
                <motion.article
                  className="group relative overflow-hidden border border-black/10 bg-white p-7 shadow-[0_16px_46px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_62px_rgba(0,0,0,0.12)] sm:p-8"
                  key={card.title}
                  variants={fadeInUp}
                >
                  <div className="flex h-16 w-16 items-center justify-center border border-black/15 bg-black/[0.03] text-black transition-all duration-300 group-hover:bg-black group-hover:text-white">
                    <SymbolIcon className="text-[32px]" name={card.icon} />
                  </div>
                  <h4 className="mt-6 font-headline text-3xl font-black leading-tight text-black">
                    {card.title}
                  </h4>
                  <p className="mt-4 text-base leading-relaxed text-black/65">
                    {card.description}
                  </p>
                  <div className="mt-7 h-px w-full bg-black/15" />
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Home CTA */}
      <section className="page-section relative overflow-hidden bg-[#e8e8e8]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,0,0,0.08),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.06),transparent_40%)]" />
        <div className="page-shell relative z-10">
          <motion.div
            className="mx-auto max-w-6xl border border-black/10 bg-white p-8 text-center shadow-[0_28px_80px_rgba(0,0,0,0.1)] sm:p-12 lg:p-16"
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="mx-auto max-w-4xl font-headline text-[clamp(2.2rem,6vw,5rem)] font-black leading-[0.9] tracking-[-0.03em] text-black">
              {homePage.cta.titleTop}
              <br />
              <span className="text-black/90">{homePage.cta.titleBottom}</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-black/70 sm:text-lg">
              Bring strategy, production, and growth execution into one focused system built to convert.
            </p>

            <div className="mx-auto mt-10 flex max-w-xl flex-col items-center justify-center gap-4 sm:flex-row">
              <ActionLink
                className="inline-flex min-h-[62px] w-full items-center justify-center rounded-none bg-[#0b0b0b] px-10 py-4 font-label text-sm font-semibold uppercase tracking-[0.2em] text-[#ffffff] transition-colors duration-300 hover:bg-black/85 sm:w-auto"
                href={homePage.cta.primary.href}
              >
                {homePage.cta.primary.label}
              </ActionLink>
              <ActionLink
                className="inline-flex min-h-[62px] w-full items-center justify-center rounded-none border border-black/20 bg-white px-10 py-4 font-label text-sm font-semibold uppercase tracking-[0.2em] text-black transition-all duration-300 hover:bg-black hover:text-white sm:w-auto"
                href={homePage.cta.secondary.href}
              >
                {homePage.cta.secondary.label}
              </ActionLink>
            </div>
          </motion.div>
        </div>
      </section>
    </SiteShell>
  );
}


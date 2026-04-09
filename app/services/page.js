"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { servicesPage } from "../site-data";
import {
  ActionLink,
  CallToActionSection,
  PageHero,
  SectionHeading,
  SiteShell,
  SymbolIcon,
} from "../site-ui";

function VideoModal({ isOpen, onClose, videoUrl, videoTitle }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl p-4 sm:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-6xl aspect-video overflow-hidden rounded-[32px] border border-white/10 bg-black shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-110"
          >
            <SymbolIcon name="close" className="text-2xl" />
          </button>
          
          <iframe
            src={videoUrl}
            className="h-full w-full"
            allow="autoplay; fullscreen"
            allowFullScreen
            title={videoTitle}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function VideoGridItem({ video, onPlay }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-surface-container shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-secondary/30"
    >
      <div 
        className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-background"
        onClick={() => onPlay(video.embedUrl, video.title)}
      >
        <img
          alt={video.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          loading="lazy"
          src={video.thumbnailUrl}
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
        <div className="absolute inset-0 bg-secondary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-[0_0_40px_rgba(0,194,255,0.3)]">
            <SymbolIcon className="text-4xl text-white ml-1" name="play_arrow" />
          </div>
        </div>

        {/* Video Info Bottom */}
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-secondary/20 px-3 py-1 backdrop-blur-md border border-secondary/30 font-label text-[9px] uppercase tracking-widest text-secondary mb-3">
              {video.format}
            </span>
            <h4 className="font-headline text-xl font-bold text-white truncate drop-shadow-lg sm:text-2xl">
              {video.title}
            </h4>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex gap-3">
          <ActionLink
            className="flex-1 flex items-center justify-center rounded-[16px] bg-white/5 border border-white/10 py-3.5 font-headline text-xs font-bold text-white transition-all hover:bg-white/10"
            href={video.href}
          >
            Open On Site
          </ActionLink>
          <button
            className="flex-1 flex items-center justify-center rounded-[16px] electric-gradient py-3.5 font-headline text-xs font-bold text-on-primary-fixed shadow-lg shadow-primary/20 transition-all hover:brightness-110"
            onClick={() => onPlay(video.embedUrl, video.title)}
          >
            Play On Site
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function ServiceCard({ service }) {
  return (
    <ActionLink
      className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/8 bg-surface-container/40 p-1 transition-all duration-500 hover:-translate-y-2 hover:border-secondary/30 hover:bg-surface-container/60 hover:shadow-[0_26px_64px_rgba(24,88,145,0.16)]"
      href={`/services/${service.id}`}
    >
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-secondary/5 blur-[60px] transition-all duration-500 group-hover:bg-secondary/15 group-hover:blur-[80px]" />
      
      <div className="relative flex h-full flex-col items-center p-6 text-center sm:p-8">
        <div className="mb-8 flex flex-col items-center gap-4">
          <div className={`flex h-16 w-16 items-center justify-center rounded-[20px] border border-white/6 bg-surface-container-highest shadow-inner transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
            <SymbolIcon
              className={`text-4xl ${service.accent} transition-all duration-500 group-hover:drop-shadow-[0_0_12px_rgba(0,194,255,0.4)]`}
              name={service.icon}
            />
          </div>
          <span className="font-label text-[10px] uppercase tracking-[0.25em] text-on-surface/30">
            {service.id.replace("-", " ")}
          </span>
        </div>

        <h3 className="font-headline text-2xl font-bold leading-tight text-white transition-colors duration-300 group-hover:text-secondary sm:text-3xl">
          {service.title}
        </h3>
        <p className="mt-4 max-w-md text-center text-sm leading-relaxed text-on-surface-variant line-clamp-3">
          {service.description}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {service.features.slice(0, 4).map((feature) => (
            <span
              className="rounded-full border border-white/6 bg-white/5 px-3 py-1.5 font-label text-[10px] uppercase tracking-wider text-on-surface/60 transition-colors duration-300 group-hover:border-secondary/20 group-hover:text-on-surface"
              key={feature}
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-10">
          <span className="flex w-full items-center justify-center gap-3 rounded-[18px] border border-white/8 bg-surface-container-highest/50 px-5 py-4 font-headline text-sm font-bold text-white transition-all duration-300 group-hover:border-transparent group-hover:bg-secondary group-hover:text-on-primary-fixed">
            Explore Solutions
            <SymbolIcon className="text-xl" name="arrow_forward" />
          </span>
        </div>
      </div>
    </ActionLink>
  );
}

function ServiceVideoShowcase({ showcase }) {
  const [activeVideo, setActiveVideo] = useState(null);

  const openVideo = (url, title) => {
    setActiveVideo({ url, title });
  };

  const closeVideo = () => {
    setActiveVideo(null);
  };

  return (
    <section className="page-section relative overflow-hidden">
       <div className="absolute left-1/2 top-0 h-[500px] w-full -translate-x-1/2 bg-[radial-gradient(circle_at_center,rgba(81,171,234,0.08),transparent_70%)]" />
       
      <div className="page-shell relative z-10">
        <SectionHeading
          align="center"
          description={showcase.description}
          eyebrow={showcase.eyebrow}
          title={showcase.title}
        />

        <div className="mt-20 space-y-24">
          {showcase.groups.map((group, groupIndex) => (
            <div key={group.title}>
              <div className="flex flex-col items-start justify-between gap-6 mb-12 md:flex-row md:items-end">
                <div className="max-w-2xl">
                   <div className="flex items-center gap-4 mb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/30 bg-secondary/10 font-label text-xs font-bold text-secondary">
                      0{groupIndex + 1}
                    </span>
                    <span className="font-label text-xs uppercase tracking-[0.3em] text-secondary">
                      {group.videos.length} Works
                    </span>
                   </div>
                  <h3 className="font-headline text-3xl font-bold text-white sm:text-4xl">
                    {group.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-on-surface-variant">
                    {group.description}
                  </p>
                </div>
                
                <div className="h-px flex-grow bg-gradient-to-r from-white/10 to-transparent hidden md:block mx-8 mb-4" />
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {group.videos.map((video) => (
                  <VideoGridItem 
                    key={video.driveId} 
                    video={video} 
                    onPlay={openVideo} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <VideoModal
        isOpen={!!activeVideo}
        onClose={closeVideo}
        videoUrl={activeVideo?.url}
        videoTitle={activeVideo?.title}
      />
    </section>
  );
}

function ProcessStep({ step, index, total }) {
  return (
    <div className="relative group">
      {index < total - 1 && (
        <div className="absolute left-[27px] top-14 h-full w-px bg-gradient-to-b from-secondary/50 via-secondary/20 to-transparent md:left-auto md:right-0 md:top-[27px] md:h-px md:w-full md:from-secondary/50 md:via-secondary/20 md:to-transparent" />
      )}
      
      <div className="relative z-10 flex flex-col items-start gap-6 md:items-center md:text-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] border border-secondary/30 bg-surface-container shadow-[0_0_20px_rgba(0,194,255,0.15)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,194,255,0.3)]">
          <span className="font-headline text-xl font-black text-secondary">
            {index + 1}
          </span>
        </div>
        
        <div className="min-w-0">
           <h3 className="font-headline text-xl font-bold text-white mb-3 group-hover:text-secondary transition-colors duration-300">
            {step}
          </h3>
          <p className="text-xs uppercase tracking-[0.2em] text-on-surface/40 font-label">
            Phase {index + 1}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <SiteShell currentPath="/services">
      <PageHero {...servicesPage.hero} />

      <section className="page-shell page-section relative">
        <div className="absolute -left-40 top-40 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
        
        <SectionHeading
          align="center"
          eyebrow="Service Stack"
          title="IMMERSIVE, AI, PRODUCTION & GROWTH"
        />

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {servicesPage.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <ServiceVideoShowcase showcase={servicesPage.videoShowcase} />

      <section className="relative overflow-hidden bg-surface-container-low/50 py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(81,171,234,0.05),transparent_50%)]" />
        
        <div className="page-shell relative z-10">
          <SectionHeading
            align="center"
            eyebrow="The Workflow"
            title="HOW ILHAM WORKS"
          />

          <div className="mt-24 grid gap-12 md:grid-cols-5">
            {servicesPage.process.map((step, index) => (
              <ProcessStep
                index={index}
                key={step}
                step={step}
                total={servicesPage.process.length}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell page-section">
        <SectionHeading
          align="center"
          eyebrow="Pricing"
          title="CLEAR COMMERCIAL STRUCTURE"
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {servicesPage.pricing.map((item, index) => (
            <article
              className={`relative overflow-hidden rounded-[32px] border border-white/8 bg-surface-container p-8 transition-all duration-500 hover:-translate-y-2 hover:border-secondary/20 sm:p-10 ${
                  index === 1 ? 'ring-2 ring-secondary/30 bg-surface-container-highest/50 lg:scale-105 lg:z-10 shadow-[0_30px_80px_rgba(24,88,145,0.2)]' : ''
              }`}
              key={item.title}
            >
              {index === 1 && (
                <div className="absolute -right-12 -top-12 h-32 w-32 rotate-45 bg-secondary/10 flex items-end justify-center pb-2">
                   <SymbolIcon className="text-secondary text-2xl -rotate-45" name="star" />
                </div>
              )}
              
              <h3 className="font-headline text-2xl font-bold text-white mb-6">
                {item.title}
              </h3>
              <div className="h-px w-12 bg-secondary mb-8" />
              <p className="text-base leading-relaxed text-on-surface-variant italic">
                "{item.description}"
              </p>
              
              <div className="mt-12">
                <ActionLink
                  className={`flex w-full items-center justify-center rounded-[18px] px-6 py-4 font-headline text-sm font-black transition-all duration-300 ${
                    index === 1 
                      ? 'electric-gradient text-on-primary-fixed shadow-lg shadow-primary/20 hover:scale-[1.02]' 
                      : 'border border-white/10 bg-white/5 text-white hover:bg-white/10'
                  }`}
                  href="/contact"
                >
                  Learn More
                </ActionLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CallToActionSection cta={servicesPage.cta} />
    </SiteShell>
  );
}


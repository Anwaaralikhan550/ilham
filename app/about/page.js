"use client";

import { motion } from "framer-motion";

import { aboutPage } from "../site-data";
import {
  CallToActionSection,
  PageHero,
  SectionHeading,
  SiteShell,
  SymbolIcon,
} from "../site-ui";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function AboutPage() {
  return (
    <SiteShell currentPath="/about">
      <div className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" type="fractalNoise" />
          </filter>
          <rect filter="url(#noiseFilter)" height="100%" width="100%" />
        </svg>
      </div>

      <PageHero {...aboutPage.hero} />

      <section className="page-shell page-section relative">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
        
        <div className="relative z-10 text-center mb-16">
          <SectionHeading
            align="center"
            eyebrow="Who We Are"
            title="VALUES THAT SHAPE EVERY DELIVERABLE"
          />
        </div>

        <motion.div 
          className="relative z-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
        >
          {aboutPage.values.map((value) => (
            <motion.article
              className="group border border-black/10 bg-white p-8 shadow-[0_16px_36px_rgba(0,0,0,0.08)] sm:p-9"
              key={value.title}
              variants={fadeInUp}
            >
               <div className="mb-8 flex h-16 w-16 items-center justify-center border border-black/15 bg-[#f2f2f2] transition-transform duration-500 group-hover:scale-105">
                <SymbolIcon
                  className="text-4xl text-black transition-all duration-500"
                  name={value.icon}
                />
              </div>
              <h3 className="mb-4 font-headline text-2xl font-bold leading-tight text-black transition-colors duration-300">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#555]">
                {value.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-[#ece7de] py-32">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,194,255,0.05)_0%,transparent_50%)]" />
        </div>
        
        <div className="page-shell relative z-10 grid gap-8 lg:grid-cols-2">
          <motion.article 
            className="logo-mesh border border-black/10 bg-white p-10 shadow-[0_16px_36px_rgba(0,0,0,0.08)] sm:p-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-label text-[10px] uppercase tracking-[0.4em] text-black font-bold">
              Vision
            </span>
            <h2 className="mt-6 font-headline text-4xl font-black tracking-tighter text-black sm:text-5xl">
              {aboutPage.vision.title}
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-[#555]">
              {aboutPage.vision.description}
            </p>
            <p className="mt-8 border-l-[3px] border-black/25 pl-6 text-base leading-relaxed text-black/85">
              {aboutPage.vision.supporting}
            </p>
          </motion.article>

          <motion.article 
            className="border border-black/10 bg-white p-10 shadow-[0_16px_36px_rgba(0,0,0,0.08)] sm:p-12"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="font-label text-[10px] uppercase tracking-[0.4em] text-black font-bold">
              Mission
            </span>
            <h2 className="mt-6 font-headline text-4xl font-black tracking-tighter text-black sm:text-5xl">
              {aboutPage.mission.title}
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-[#555]">
              {aboutPage.mission.description}
            </p>
            <div className="mt-10 space-y-4">
              {aboutPage.mission.bullets.map((bullet) => (
                <div className="flex items-center gap-4 group" key={bullet}>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-black/20 bg-[#efefef] text-black transition-colors">
                    <SymbolIcon className="text-sm" name="check" />
                  </div>
                  <span className="text-base font-medium text-black transition-colors">{bullet}</span>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </section>

      <section className="page-shell page-section relative">
        <div className="absolute -right-40 top-40 h-[600px] w-[600px] rounded-full bg-tertiary/5 blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 text-center mb-16">
          <SectionHeading
            align="center"
            eyebrow="Current Focus"
            title="WHAT WE'RE DOING NOW"
          />
        </div>

        <motion.div 
          className="relative z-10 grid gap-6 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
        >
          {aboutPage.currentFocus.map((item) => (
            <motion.article
              className="group border border-black/10 bg-white p-8 shadow-[0_16px_36px_rgba(0,0,0,0.08)] sm:p-10"
              key={item.title}
              variants={fadeInUp}
            >
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <h3 className="font-headline text-2xl font-bold text-black sm:text-3xl">
                  {item.title}
                </h3>
                <span className="inline-flex border border-black/20 bg-[#efefef] px-4 py-2 font-label text-[10px] uppercase tracking-[0.25em] text-black">
                  {item.status}
                </span>
              </div>
              <p className="mt-6 text-base leading-relaxed text-[#555]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-[#ece7de] py-32">
        <div className="page-shell relative z-10">
          <div className="text-center mb-16">
            <SectionHeading
              align="center"
              eyebrow="Future Vision"
              title="WHERE ILHAM IS HEADING"
            />
          </div>

          <motion.div 
            className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
          >
            {aboutPage.futureVision.map((item, index) => (
              <motion.article
                className="group flex flex-col border border-black/10 bg-white p-8 shadow-[0_16px_36px_rgba(0,0,0,0.08)] sm:p-10"
                key={item.title}
                variants={fadeInUp}
              >
                <div className="mb-8 flex h-12 w-12 items-center justify-center border border-black/20 bg-[#efefef] text-black font-headline text-lg font-black transition-all group-hover:scale-105">
                  {index + 1}
                </div>
                <h3 className="mb-4 font-headline text-2xl font-bold text-black transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#555]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="page-shell page-section relative">
        <div className="relative z-10 text-center mb-16">
          <p className="mb-4 font-label text-[10px] font-semibold uppercase tracking-[0.32em] !text-black">
            Team
          </p>
          <h2 className="font-headline text-[clamp(2.15rem,6vw,4.5rem)] font-semibold tracking-[-0.015em] leading-[0.92] [text-wrap:balance] !text-black">
            THE PEOPLE BEHIND ILHAM
          </h2>
        </div>

        <motion.div 
          className="relative z-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
        >
          {aboutPage.team.map((member) => (
            <motion.article
              className="about-team-card group overflow-hidden border border-black/10 bg-white shadow-[0_16px_36px_rgba(0,0,0,0.08)]"
              key={member.name}
              variants={fadeInUp}
            >
              <div className="relative aspect-[4/5] min-h-[420px] overflow-hidden">
                <img
                  alt={member.name}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  src={member.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent opacity-85" />
                <div className="absolute inset-x-5 top-5 flex justify-start">
                  <span className="team-chip border border-white/20 bg-black/45 px-3 py-1.5 font-label text-[10px] uppercase tracking-[0.24em] !text-white">
                    Team
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-5 border border-white/15 bg-black/55 p-5 backdrop-blur-xl">
                  <p className="font-label text-[10px] uppercase tracking-[0.3em] !text-white font-bold">
                    {member.role}
                  </p>
                  <h3 className="mt-3 font-headline text-[1.8rem] font-black !text-white drop-shadow-lg">
                    {member.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed !text-white/85 line-clamp-3">
                    {member.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <CallToActionSection cta={aboutPage.cta} />
    </SiteShell>
  );
}


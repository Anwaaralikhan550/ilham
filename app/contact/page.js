"use client";

import { motion } from "framer-motion";

import { contactPage } from "../site-data";
import {
  ActionLink,
  PageHero,
  SectionHeading,
  SiteShell,
  SymbolIcon,
} from "../site-ui";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function ContactPage() {
  return (
    <SiteShell currentPath="/contact">
       <div className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" type="fractalNoise" />
          </filter>
          <rect filter="url(#noiseFilter)" height="100%" width="100%" />
        </svg>
      </div>

      <PageHero {...contactPage.hero} />

      <section className="page-shell page-section relative">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
        
        <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <motion.article 
            className="relative min-w-0 overflow-hidden rounded-[40px] border border-white/8 bg-surface-container/40 p-8 shadow-2xl backdrop-blur-md sm:p-12"
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
          >
             <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-[80px] pointer-events-none" />
            <h2 className="font-headline text-4xl font-black tracking-tighter text-white sm:text-5xl">
              {contactPage.formIntro.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-on-surface-variant">
              {contactPage.formIntro.description}
            </p>

            <form className="mt-12 space-y-6 relative z-10">
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block">
                  <span className="mb-3 block font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/60 font-bold">
                    Name
                  </span>
                  <input
                    className="field-shell w-full rounded-2xl px-5 py-4 text-sm transition-all focus:ring-2 focus:ring-primary/50"
                    name="name"
                    placeholder="Your full name"
                    type="text"
                  />
                </label>

                <label className="block">
                  <span className="mb-3 block font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/60 font-bold">
                    Email
                  </span>
                  <input
                    className="field-shell w-full rounded-2xl px-5 py-4 text-sm transition-all focus:ring-2 focus:ring-primary/50"
                    name="email"
                    placeholder="you@example.com"
                    type="email"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-3 block font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/60 font-bold">
                  Company
                </span>
                <input
                  className="field-shell w-full rounded-2xl px-5 py-4 text-sm transition-all focus:ring-2 focus:ring-primary/50"
                  name="company"
                  placeholder="Company or organization"
                  type="text"
                />
              </label>

              <div className="grid gap-6 md:grid-cols-3">
                <label className="block">
                  <span className="mb-3 block font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/60 font-bold">
                    Service
                  </span>
                  <select className="field-shell w-full rounded-2xl px-5 py-4 text-sm appearance-none cursor-pointer" name="service">
                    {contactPage.serviceOptions.map((option) => (
                      <option key={option.value + option.label} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-3 block font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/60 font-bold">
                    Budget
                  </span>
                  <select className="field-shell w-full rounded-2xl px-5 py-4 text-sm appearance-none cursor-pointer" name="budget">
                    {contactPage.budgetOptions.map((option) => (
                      <option key={option.value + option.label} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-3 block font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/60 font-bold">
                    Timeline
                  </span>
                  <select className="field-shell w-full rounded-2xl px-5 py-4 text-sm appearance-none cursor-pointer" name="urgency">
                    {contactPage.urgencyOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-3 block font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/60 font-bold">
                  Message
                </span>
                <textarea
                  className="field-shell min-h-[180px] w-full rounded-2xl px-5 py-4 text-sm transition-all focus:ring-2 focus:ring-primary/50 resize-y"
                  name="message"
                  placeholder="Tell Ilham about your project..."
                />
              </label>

              <button
                className="electric-gradient group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl px-8 py-5 font-headline text-base font-black uppercase tracking-widest text-on-primary-fixed shadow-[0_0_30px_rgba(0,194,255,0.2)] transition-all hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(0,194,255,0.4)] sm:w-auto"
                type="button"
              >
                <div className="absolute inset-0 h-full w-full bg-white opacity-0 transition-opacity group-hover:opacity-10" />
                Send Message
                <SymbolIcon className="text-xl" name="send" />
              </button>
            </form>
          </motion.article>

          <motion.div 
            className="min-w-0 space-y-6"
            initial="hidden"
            whileInView="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
          >
            <motion.article className="rounded-[32px] border border-white/8 bg-surface-container/60 p-8 backdrop-blur-md sm:p-10" variants={fadeInUp}>
              <h2 className="font-headline text-2xl font-black tracking-tighter text-white sm:text-3xl mb-8">
                Direct Contact
              </h2>
              <div className="space-y-4">
                {contactPage.contactMethods.map((item) => (
                  <ActionLink
                    className="group flex min-w-0 items-center gap-5 rounded-[20px] border border-white/5 bg-background/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:bg-surface-container hover:shadow-[0_10px_30px_rgba(0,194,255,0.1)]"
                    href={item.href}
                    key={item.title}
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-surface-container-highest transition-colors group-hover:bg-secondary/10 group-hover:border-secondary/30">
                      <SymbolIcon className="text-2xl text-secondary" name={item.icon} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/50">
                        {item.title}
                      </p>
                      <p className="break-safe mt-1 text-sm font-medium text-white transition-colors group-hover:text-secondary">
                        {item.value}
                      </p>
                    </div>
                  </ActionLink>
                ))}
              </div>
            </motion.article>

            <motion.article className="rounded-[32px] border border-white/8 bg-surface-container/60 p-8 backdrop-blur-md sm:p-10" variants={fadeInUp}>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-primary/10 text-primary">
                  <SymbolIcon className="text-2xl" name="schedule" />
                </div>
                <h2 className="font-headline text-2xl font-black tracking-tighter text-white sm:text-3xl">
                  Office Hours
                </h2>
              </div>
              <div className="space-y-5">
                {contactPage.officeHours.map((item) => (
                  <div
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-5 last:border-0 last:pb-0"
                    key={item.day}
                  >
                    <span className="text-sm font-medium text-white">{item.day}</span>
                    <span className="text-sm text-on-surface-variant font-mono">
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article className="logo-mesh relative overflow-hidden rounded-[32px] border border-white/10 p-8 sm:p-10" variants={fadeInUp}>
              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-tertiary/10 text-tertiary">
                  <SymbolIcon className="text-2xl" name="location_on" />
                </div>
                <h2 className="font-headline text-2xl font-black tracking-tighter text-white sm:text-3xl">
                  HQ
                </h2>
              </div>
              <div className="relative z-10">
                <p className="font-label text-[10px] uppercase tracking-[0.4em] text-primary font-bold">
                  {contactPage.office.country}
                </p>
                <p className="break-safe mt-4 text-lg leading-relaxed text-white/90">
                  {contactPage.office.address}
                </p>
              </div>
            </motion.article>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-surface-container-low/30 py-32">
         <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-secondary/5 blur-[120px] pointer-events-none" />
        <div className="page-shell relative z-10">
          <SectionHeading
            align="center"
            eyebrow="FAQs"
            title="COMMON QUESTIONS"
          />

          <motion.div 
            className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
          >
            {contactPage.faqs.map((faq) => (
              <motion.article
                className="group rounded-[32px] border border-white/8 bg-surface-container/40 p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-secondary/20 hover:bg-surface-container/60 hover:shadow-xl sm:p-10"
                key={faq.question}
                variants={fadeInUp}
              >
                <h3 className="font-headline text-lg font-bold leading-tight text-white sm:text-xl mb-4 group-hover:text-secondary transition-colors">
                  {faq.question}
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {faq.answer}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </SiteShell>
  );
}

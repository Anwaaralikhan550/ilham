"use client";

import { motion } from "framer-motion";

import { blogPage } from "../site-data";
import { PageHero, SectionHeading, SiteShell } from "../site-ui";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

function Tag({ children }) {
  return (
    <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 font-label text-[10px] uppercase tracking-[0.25em] text-on-surface/80 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white">
      {children}
    </span>
  );
}

export default function BlogPage() {
  return (
    <SiteShell currentPath="/blog">
       <div className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" type="fractalNoise" />
          </filter>
          <rect filter="url(#noiseFilter)" height="100%" width="100%" />
        </svg>
      </div>

      <PageHero {...blogPage.hero} />

      <section className="page-shell page-section relative">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
        
        <div className="relative z-10 text-center mb-16">
          <SectionHeading
            align="center"
            eyebrow="Featured Articles"
            title="CREATIVE GROWTH INSIGHTS"
          />
        </div>

        <motion.div 
          className="relative z-10 grid gap-6 xl:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
        >
          {blogPage.featuredPosts.map((post) => (
            <motion.article
              className="group relative flex flex-col overflow-hidden rounded-[40px] border border-white/8 bg-surface-container/40 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-secondary/30 hover:bg-surface-container/60 hover:shadow-[0_24px_60px_rgba(0,194,255,0.15)] sm:p-12"
              key={post.title}
              variants={fadeInUp}
            >
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-secondary/10 blur-[60px] transition-all duration-500 group-hover:bg-secondary/20 group-hover:blur-[80px]" />
              
              <div className="relative z-10 flex flex-wrap gap-3 mb-8">
                {post.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
              <h2 className="mb-6 font-headline text-3xl font-black tracking-tighter text-white transition-colors group-hover:text-secondary sm:text-4xl">
                {post.title}
              </h2>
              <p className="mb-10 text-base leading-relaxed text-on-surface-variant">
                {post.description}
              </p>
              
              <div className="mt-auto flex flex-wrap items-center gap-6 border-t border-white/5 pt-6 font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/50">
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-secondary" />{post.author}</span>
                <span>{post.date}</span>
                <span className="text-secondary">{post.readTime}</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-surface-container-low/30 py-32">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(81,171,234,0.05),transparent_50%)]" />
        </div>
        
        <div className="page-shell relative z-10">
          <div className="flex flex-col items-center justify-between gap-8 mb-16 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Categories"
              title="BROWSE BY TOPIC"
            />
            <div className="flex flex-wrap justify-center gap-3 md:justify-end">
              {blogPage.categories.map((category) => (
                <Tag key={category}>{category}</Tag>
              ))}
            </div>
          </div>

          <motion.div 
            className="grid gap-6 xl:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
          >
            {blogPage.latestPosts.map((post) => (
              <motion.article
                className="group flex flex-col rounded-[32px] border border-white/8 bg-surface-container-highest/30 p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-surface-container-highest/50 sm:p-10"
                key={post.title}
                variants={fadeInUp}
              >
                <div className="flex flex-wrap gap-3 mb-6">
                  {post.tags.map((tag) => (
                    <span className="font-label text-[10px] uppercase tracking-[0.25em] text-primary" key={tag}>{tag}</span>
                  ))}
                </div>
                <h3 className="mb-8 font-headline text-2xl font-bold text-white transition-colors group-hover:text-primary sm:text-3xl">
                  {post.title}
                </h3>
                <div className="mt-auto flex flex-wrap items-center gap-5 font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/50">
                  <span className="text-white/80">{post.author}</span>
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="page-shell page-section relative">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-secondary/5 blur-[120px] pointer-events-none" />
        
        <motion.article 
          className="logo-mesh relative overflow-hidden rounded-[40px] border border-white/10 p-10 shadow-2xl sm:p-16 lg:p-20 text-center"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
        >
          <div className="mx-auto max-w-3xl">
            <span className="mb-6 block font-label text-[10px] uppercase tracking-[0.4em] text-secondary font-bold">
              Newsletter
            </span>
            <h2 className="mb-6 font-headline text-4xl font-black tracking-tighter text-white sm:text-5xl md:text-7xl">
              {blogPage.newsletter.title}
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-on-surface-variant sm:text-xl">
              {blogPage.newsletter.description}
            </p>

            <form className="mx-auto flex max-w-2xl flex-col gap-4 sm:flex-row">
              <input
                className="field-shell w-full flex-1 rounded-2xl px-6 py-5 text-sm transition-all focus:ring-2 focus:ring-secondary/50 text-center sm:text-left"
                placeholder="Enter your email address..."
                type="email"
              />
              <button
                className="electric-gradient group relative flex items-center justify-center gap-3 overflow-hidden rounded-2xl px-10 py-5 font-headline text-sm font-black uppercase tracking-widest text-on-primary-fixed shadow-[0_0_30px_rgba(0,194,255,0.2)] transition-all hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(0,194,255,0.4)]"
                type="button"
              >
                <div className="absolute inset-0 h-full w-full bg-white opacity-0 transition-opacity group-hover:opacity-10" />
                Subscribe
              </button>
            </form>
            <p className="mt-8 font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/40">
              {blogPage.newsletter.note}
            </p>
          </div>
        </motion.article>
      </section>
    </SiteShell>
  );
}


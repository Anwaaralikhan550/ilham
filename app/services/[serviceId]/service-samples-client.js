"use client";

import { motion } from "framer-motion";

import { ActionLink, SectionHeading, SymbolIcon } from "../../site-ui";

export default function ServiceSamplesClient({ groups, title }) {
  return (
    <section className="page-shell page-section relative overflow-hidden" id="service-videos">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-full -translate-x-1/2 bg-[radial-gradient(circle_at_center,rgba(81,171,234,0.06),transparent_70%)]" />

      <SectionHeading eyebrow="Portfolio Samples" title={title} />

      <div className="mt-16 space-y-24">
        {groups.map((group, groupIndex) => (
          <div key={group.title}>
            <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="mb-3 flex items-center gap-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-secondary/30 bg-secondary/10 font-label text-[10px] font-bold text-secondary">
                    {groupIndex + 1}
                  </span>
                  <h3 className="font-headline text-2xl font-bold text-black sm:text-3xl">
                    {group.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {group.description}
                </p>
              </div>
              <div className="mx-8 mb-4 hidden h-px flex-grow bg-gradient-to-r from-white/10 to-transparent md:block" />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {group.videos.map((video, videoIndex) => (
                <motion.article
                  className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-surface-container shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-secondary/20"
                  initial={{
                    opacity: 0,
                    y: 28,
                  }}
                  key={video.driveId}
                  style={{ willChange: "transform, opacity" }}
                  transition={{
                    duration: 0.32,
                    delay: videoIndex * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{ amount: 0.2, once: false }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <ActionLink className="block" href={video.href}>
                    <div className="relative aspect-video overflow-hidden bg-background">
                      <img
                        alt={video.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        loading="lazy"
                        src={video.thumbnailUrl}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90" />
                      <div className="absolute inset-0 bg-secondary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="absolute inset-0 flex scale-90 items-center justify-center opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-[0_0_30px_rgba(0,194,255,0.3)] backdrop-blur-md">
                          <SymbolIcon className="ml-1 text-3xl text-white" name="play_arrow" />
                        </div>
                      </div>

                      <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                        <div className="min-w-0">
                          <span className="mb-2 inline-block rounded-full border border-secondary/30 bg-secondary/20 px-3 py-1 font-label text-[9px] uppercase tracking-widest text-secondary backdrop-blur-md">
                            {video.format}
                          </span>
                          <h4 className="truncate font-headline text-lg font-bold text-white sm:text-xl">
                            {video.title}
                          </h4>
                        </div>
                      </div>
                    </div>
                  </ActionLink>

                  <div className="p-6">
                    <ActionLink
                      className="flex w-full items-center justify-center rounded-[14px] electric-gradient py-3 font-headline text-[10px] font-bold uppercase tracking-widest text-on-primary-fixed shadow-lg shadow-primary/10 transition-all hover:brightness-110"
                      href={video.href}
                    >
                      Watch On Site
                    </ActionLink>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

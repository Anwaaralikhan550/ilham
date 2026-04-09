import { notFound } from "next/navigation";

import { getAllShowcaseVideos, getVideoById } from "../../site-data";
import { ActionLink, SiteShell, SymbolIcon } from "../../site-ui";

export const dynamicParams = false;

export const metadata = {
  robots: {
    follow: false,
    index: false,
  },
};

export function generateStaticParams() {
  return getAllShowcaseVideos().map((video) => ({
    videoId: video.driveId,
  }));
}

export default async function VideoViewerPage({ params }) {
  const { videoId } = await params;
  const video = getVideoById(videoId);

  if (!video) {
    notFound();
  }

  return (
    <SiteShell currentPath="/services">
      <section className="relative overflow-hidden pb-20 pt-28 sm:pt-32">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-secondary/12 blur-[120px]" />
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />

        <div className="page-shell relative z-10">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <ActionLink
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-headline text-xs font-bold uppercase tracking-[0.2em] text-white transition-all hover:border-secondary/30 hover:bg-secondary/10"
              href="/services"
            >
              <SymbolIcon className="text-base" name="arrow_back" />
              Back To Services
            </ActionLink>
            <span className="rounded-full border border-secondary/20 bg-secondary/10 px-4 py-2 font-label text-[10px] font-bold uppercase tracking-[0.28em] text-secondary">
              {video.groupTitle}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-label text-[10px] font-bold uppercase tracking-[0.28em] text-white/70">
              {video.format}
            </span>
          </div>

          <div className="mb-8 max-w-3xl">
            <h1 className="font-headline text-4xl font-black tracking-tighter text-white sm:text-6xl">
              {video.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-on-surface-variant sm:text-lg">
              This video opens inside the website in an embedded viewer.
            </p>
          </div>

          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-black shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
            <div className="aspect-video">
              <iframe
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
                src={video.embedUrl}
                title={video.title}
              />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

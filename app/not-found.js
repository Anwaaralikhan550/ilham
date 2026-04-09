import { missingLegalPage } from "./site-data";
import { ActionLink, PageHero, SiteShell } from "./site-ui";

export default function NotFound() {
  return (
    <SiteShell currentPath="">
      <PageHero {...missingLegalPage.hero} />

      <section className="page-shell pb-16 sm:pb-20 lg:pb-24">
        <article className="rounded-[16px] border border-white/6 bg-surface-container p-6 text-center sm:p-8 lg:p-10">
          <p className="font-label text-xs uppercase tracking-[0.35em] text-secondary">
            Popular Links
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {missingLegalPage.links.map((link) => (
              <ActionLink
                className="chip-ring rounded-full px-5 py-3 font-label text-xs uppercase tracking-[0.28em] text-on-surface"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </ActionLink>
            ))}
          </div>
          <p className="mt-10 text-sm leading-7 text-on-surface-variant">
            {missingLegalPage.quote}
          </p>
        </article>
      </section>
    </SiteShell>
  );
}

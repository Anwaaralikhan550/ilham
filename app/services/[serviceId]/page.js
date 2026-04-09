import { notFound } from "next/navigation";

import {
  getServiceById,
  getServicePath,
  serviceNavigation,
  servicesPage,
} from "../../site-data";
import {
  ActionLink,
  PageHero,
  SectionHeading,
  SiteShell,
  SymbolIcon,
} from "../../site-ui";
import ServiceSamplesClient from "./service-samples-client";

function ServiceSamples({ groups, title }) {
  if (!groups.length) {
    return null;
  }

  return <ServiceSamplesClient groups={groups} title={title} />;
}

export function generateStaticParams() {
  return servicesPage.services.map((service) => ({
    serviceId: service.id,
  }));
}

export default async function ServiceDetailPage({ params }) {
  const { serviceId } = await params;
  const service = getServiceById(serviceId);

  if (!service) {
    notFound();
  }

  const relatedServices = serviceNavigation.filter(
    (item) => item.href !== getServicePath(service.id),
  );
  const sampleGroups = servicesPage.videoShowcase.groups.filter((group) =>
    service.sampleGroupTitles?.includes(group.title),
  );

  return (
    <SiteShell currentPath="/services">
      <PageHero
        backgroundImage={servicesPage.hero.backgroundImage}
        darkText={servicesPage.hero.darkText}
        description={service.description}
        eyebrow="Service Solutions"
        floatingImages={servicesPage.hero.floatingImages}
        hideBackground={servicesPage.hero.hideBackground}
        primaryCta={{
          href: "/contact",
          label: `Book ${service.title}`,
        }}
        titleBottom={service.title.toUpperCase()}
        titleTop="ILHAM"
      />

      <section className="page-shell page-section relative">
        <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
        
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <article className="relative min-w-0 overflow-hidden rounded-[32px] border border-white/8 bg-surface-container/60 p-8 shadow-2xl backdrop-blur-sm sm:p-12">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] border border-white/10 bg-surface-container-highest shadow-inner">
                <SymbolIcon
                  className={`text-4xl sm:text-5xl ${service.accent}`}
                  name={service.icon}
                />
              </div>
              <div className="min-w-0">
                <span className="font-label text-[10px] uppercase tracking-[0.35em] text-secondary">
                  Scope Of Work
                </span>
                <h2 className="break-safe mt-2 font-headline text-3xl font-black tracking-tighter sm:text-5xl">
                  {service.title}
                </h2>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {service.features.map((feature) => {
                const directAction = service.featureActions?.[feature];
                const fallbackHref = sampleGroups.length ? "#service-videos" : "/services";
                const href = directAction || fallbackHref;
                const actionLabel = directAction
                  ? "Watch"
                  : sampleGroups.length
                    ? "Samples"
                    : "Open";

                return (
                  <ActionLink
                    className="group flex items-center justify-between gap-4 rounded-[20px] border border-white/6 bg-background/40 px-5 py-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:bg-surface-container-highest hover:shadow-[0_20px_40px_rgba(24,88,145,0.14)]"
                    href={href}
                    key={feature}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(0,194,255,0.6)]" />
                      <span className="break-safe text-sm font-medium text-white/90 transition-colors group-hover:text-white">{feature}</span>
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-on-surface-variant transition-all group-hover:bg-secondary group-hover:text-on-primary-fixed">
                      <SymbolIcon className="text-[18px]" name="arrow_outward" />
                    </span>
                  </ActionLink>
                );
              })}
            </div>
          </article>

          <article className="logo-mesh relative min-w-0 overflow-hidden rounded-[32px] border border-white/10 p-8 sm:p-10">
            <span className="font-label text-[10px] uppercase tracking-[0.35em] text-primary">
              Delivery Flow
            </span>
            <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-white">
              The Process
            </h2>
            
            <div className="mt-10 space-y-6">
              {servicesPage.process.map((step, index) => (
                <div
                  className="group relative flex items-start gap-5"
                  key={step}
                >
                   {index < servicesPage.process.length - 1 && (
                    <div className="absolute left-[13px] top-10 h-full w-px bg-white/10 group-hover:bg-primary/30 transition-colors" />
                   )}
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background text-[10px] font-bold text-primary group-hover:bg-primary group-hover:text-on-primary-fixed transition-all duration-300">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white group-hover:text-primary transition-colors">{step}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-widest text-on-surface/40">Phase {index + 1}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <ServiceSamples
        groups={sampleGroups}
        title={`WATCH ${service.title.toUpperCase()} EXAMPLES`}
      />

      <section className="bg-surface-container-low/30 relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(0,194,255,0.04),transparent_60%)]" />
        
        <div className="page-shell relative z-10">
          <SectionHeading
            align="center"
            eyebrow="Continue Exploring"
            title="RELATED SERVICES"
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((item) => (
              <ActionLink
                className="group relative overflow-hidden border border-black/60 bg-[#0b0b0b] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-black hover:bg-[#121212] hover:shadow-2xl"
                href={item.href}
                key={item.href}
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 bg-white/5 blur-2xl transition-all group-hover:bg-white/10" />
                
                <div className="flex h-14 w-14 items-center justify-center border border-white/20 bg-white/10 text-white transition-transform duration-500 group-hover:scale-110">
                  <SymbolIcon
                    className="text-3xl"
                    name={item.icon}
                  />
                </div>
                <h3 className="mt-10 font-headline text-xl font-bold text-white transition-colors">
                  {item.label}
                </h3>
                <div className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/70 transition-colors group-hover:text-white">
                  <span>View Details</span>
                  <SymbolIcon className="text-sm" name="arrow_forward" />
                </div>
              </ActionLink>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}


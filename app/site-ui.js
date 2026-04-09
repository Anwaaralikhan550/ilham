"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useHeroBackgroundVideo, useHeroBackgroundVideoSource } from "./site-hooks";

import {
  brandAssets,
  footer,
  footerLinkGroups,
  mainNavigation,
  serviceNavigation,
  socialLinks,
} from "./site-data";

const isActiveLink = (currentPath, href) =>
  href === "/" ? currentPath === "/" : currentPath.startsWith(href);

export function SymbolIcon({ className = "", name }) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined ${className}`}
    >
      {name}
    </span>
  );
}

export function ActionLink({ children, className, href }) {
  if (typeof href === "string" && href.startsWith("/")) {
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }

  const target = href.startsWith("http") ? "_blank" : undefined;
  const rel = href.startsWith("http") ? "noreferrer" : undefined;

  return (
    <a className={className} href={href} rel={rel} target={target}>
      {children}
    </a>
  );
}

export function HeroVideoStack({ items = [], shouldLoadMainVideo }) {
  const [primary, secondaryOne, secondaryTwo] = items;

  if (!primary) {
    return null;
  }

  const secondaryItems = [secondaryOne, secondaryTwo].filter(Boolean);

  return (
    <motion.div
      className="mx-auto w-full max-w-[360px] sm:max-w-[520px] xl:mx-0"
      variants={{
        hidden: { opacity: 0, scale: 0.96, y: 24 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      <div className="relative min-h-[340px] sm:min-h-[500px]">
        {secondaryItems[0] ? (
          <motion.div
            animate={{ y: [0, -10, 0] }}
            className="absolute left-0 top-0 z-10 w-[48%] sm:w-[46%]"
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <ActionLink
              className="group block overflow-hidden rounded-[22px] border border-white/10 bg-surface-container/70 p-2.5 shadow-[0_20px_44px_rgba(24,88,145,0.14)] backdrop-blur-xl sm:rounded-[26px] sm:p-3"
              href={secondaryItems[0].href}
            >
              <div className="relative overflow-hidden rounded-[18px] sm:rounded-[20px]">
                <img
                  alt={secondaryItems[0].title}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  src={secondaryItems[0].thumbnailUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
              </div>
              <div className="px-2 pb-1 pt-4">
                <p className="font-label text-[9px] font-bold uppercase tracking-[0.28em] text-secondary">
                  {secondaryItems[0].eyebrow}
                </p>
                <p className="mt-2 font-headline text-xs font-bold text-white sm:text-base">
                  {secondaryItems[0].title}
                </p>
              </div>
            </ActionLink>
          </motion.div>
        ) : null}

        <motion.div
          animate={{ y: [0, 12, 0] }}
          className="absolute right-0 top-6 z-20 w-[80%] sm:top-10 sm:w-[78%]"
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="overflow-hidden rounded-[24px] border border-white/10 bg-surface-container/75 p-3 shadow-[0_26px_64px_rgba(24,88,145,0.16)] backdrop-blur-xl sm:rounded-[30px] sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3 px-1 sm:mb-4 sm:gap-4 sm:px-2">
              <div>
                <p className="font-label text-[10px] font-bold uppercase tracking-[0.3em] text-secondary">
                  {primary.eyebrow}
                </p>
                <p className="mt-1.5 font-headline text-base font-bold text-white sm:mt-2 sm:text-xl">
                  {primary.title}
                </p>
              </div>
              <ActionLink
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all hover:border-secondary/30 hover:bg-secondary/10 sm:h-10 sm:w-10"
                href={primary.href}
              >
                <SymbolIcon className="text-lg" name="arrow_outward" />
              </ActionLink>
            </div>

            <div className="relative overflow-hidden rounded-[20px] bg-black sm:rounded-[24px]">
              {shouldLoadMainVideo ? (
                <iframe
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="aspect-[4/5] w-full"
                  loading="lazy"
                  src={primary.embedUrl}
                  title={primary.title}
                />
              ) : (
                <img
                  alt={primary.title}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                  src={primary.thumbnailUrl}
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>

        {secondaryItems[1] ? (
          <motion.div
            animate={{ y: [0, -8, 0] }}
            className="absolute bottom-0 left-4 z-30 w-[54%] sm:left-8 sm:w-[50%]"
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ActionLink
              className="group block overflow-hidden rounded-[22px] border border-white/10 bg-surface-container/72 p-2.5 shadow-[0_20px_44px_rgba(24,88,145,0.14)] backdrop-blur-xl sm:rounded-[26px] sm:p-3"
              href={secondaryItems[1].href}
            >
              <div className="relative overflow-hidden rounded-[18px] sm:rounded-[20px]">
                <img
                  alt={secondaryItems[1].title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  src={secondaryItems[1].thumbnailUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4">
                  <p className="font-label text-[8px] font-bold uppercase tracking-[0.24em] text-secondary">
                    {secondaryItems[1].eyebrow}
                  </p>
                  <p className="mt-2 font-headline text-xs font-bold text-white sm:text-sm">
                    {secondaryItems[1].title}
                  </p>
                </div>
              </div>
            </ActionLink>
          </motion.div>
        ) : null}
      </div>
    </motion.div>
  );
}

function SiteNavigation({ currentPath }) {
  const isHome = currentPath === "/";

  return (
    <nav className="fixed top-0 z-50 w-full transition-all duration-500">
      <div
        className={`flex w-full items-center justify-between gap-3 px-3 py-1.5 sm:gap-4 sm:px-4 sm:py-2 ${
          isHome ? "bg-black/22 backdrop-blur-md" : "glass-nav"
        }`}
      >
          <Link className="shrink-0 transition-transform duration-300 hover:scale-105" href="/">
            <img
              alt="Ilham Creatives logo"
              className={`h-auto w-24 object-contain sm:w-32 lg:w-40 ${
                isHome
                  ? "brightness-0 saturate-100 drop-shadow-[0_0_14px_rgba(15,62,104,0.2)]"
                  : "brightness-0 saturate-100 drop-shadow-[0_0_14px_rgba(15,62,104,0.2)]"
              }`}
              src={brandAssets.logo}
            />
          </Link>

          <div className="hidden items-center gap-6 font-headline text-[17px] font-medium tracking-tight md:flex lg:gap-8">
            {mainNavigation.map((link) => {
              const active = isActiveLink(currentPath, link.href);

              if (link.href === "/services") {
                return (
                  <div className="group relative" key={link.href}>
                    <div className="flex items-center gap-1 cursor-pointer py-2">
                      <Link
                        className={
                          active
                            ? isHome
                              ? "text-black"
                              : "text-on-surface"
                            : isHome
                              ? "text-black/80 transition-colors group-hover:text-black"
                              : "text-on-surface-variant transition-colors group-hover:text-on-surface"
                        }
                        href={link.href}
                      >
                        {link.label}
                      </Link>
                      <SymbolIcon
                        className={`text-[18px] transition-transform duration-300 group-hover:-rotate-180 ${
                          active
                            ? isHome
                              ? "text-black"
                              : "text-on-surface"
                            : isHome
                              ? "text-black/80 group-hover:text-black"
                              : "text-on-surface-variant group-hover:text-on-surface"
                        }`}
                        name="expand_more"
                      />
                    </div>

                    <div
                      aria-hidden="true"
                      className="absolute left-1/2 top-full z-10 h-5 w-80 -translate-x-1/2"
                    />
                    <div className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-80 -translate-x-1/2 translate-y-2 border border-black/12 bg-white p-3 opacity-0 shadow-[0_16px_30px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <p className="px-4 pb-2 pt-2 font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/40 font-bold">
                        Explore Services
                      </p>
                      <div className="grid gap-1">
                        {serviceNavigation.map((item) => (
                          <Link
                            className="group/link flex items-center gap-4 px-4 py-3 transition-all duration-200 hover:bg-black/[0.04]"
                            href={item.href}
                            key={item.href}
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-black/12 bg-[#f2f2f2] transition-colors group-hover/link:bg-black group-hover/link:text-white text-black">
                              <SymbolIcon className="text-[20px]" name={item.icon} />
                            </div>
                            <span className="text-sm font-medium text-on-surface-variant transition-colors group-hover/link:text-black">{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div className="relative py-2" key={link.href}>
                  <Link
                    className={
                      active
                        ? isHome
                          ? "text-black"
                          : "text-on-surface"
                        : isHome
                          ? "text-black/80 transition-colors hover:text-black"
                          : "text-on-surface-variant transition-colors hover:text-on-surface"
                    }
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                  {active && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 h-0.5 w-full bg-secondary"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {!isHome ? (
            <ActionLink className="cta-primary hidden shrink-0 md:inline-flex" href="/contact">
              Start Project
            </ActionLink>
          ) : null}

          <details className="nav-disclosure relative md:hidden">
            <summary
              className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-[14px] transition-colors ${
                isHome
                  ? "border border-black/20 bg-white/75 text-black hover:bg-white"
                  : "border border-black/10 bg-surface-container text-on-surface hover:bg-surface-container-highest"
              }`}
            >
              <SymbolIcon className="text-[20px]" name="menu" />
            </summary>

            <div className="absolute right-0 top-full mt-3 w-[min(18rem,calc(100vw-2rem))] rounded-[24px] border border-black/10 bg-surface-container/95 p-3 shadow-[0_22px_46px_rgba(43,31,19,0.16)] backdrop-blur-2xl">
              <div className="flex flex-col gap-1">
                {mainNavigation.map((link) => {
                  const active = isActiveLink(currentPath, link.href);

                  if (link.href === "/services") {
                    return (
                      <details
                        className="mobile-services-disclosure rounded-[16px] border border-white/6 bg-white/[0.02]"
                        key={link.href}
                      >
                        <summary
                          className={
                            active
                              ? "flex cursor-pointer items-center justify-between rounded-[16px] bg-primary/15 px-4 py-4 font-label text-xs uppercase tracking-[0.25em] text-on-surface"
                              : "flex cursor-pointer items-center justify-between rounded-[16px] px-4 py-4 font-label text-xs uppercase tracking-[0.25em] text-on-surface-variant transition-colors hover:bg-white/5 hover:text-on-surface"
                          }
                        >
                          <span>{link.label}</span>
                          <SymbolIcon
                            className="mobile-services-chevron text-[18px]"
                            name="expand_more"
                          />
                        </summary>

                        <div className="mt-1 flex flex-col gap-1 px-2 pb-2">
                          <Link
                            className="rounded-[12px] px-3 py-3 text-[11px] uppercase tracking-[0.2em] text-on-surface-variant transition-colors hover:bg-white/5 hover:text-on-surface"
                            href="/services"
                          >
                            All Services
                          </Link>
                          {serviceNavigation.map((item) => (
                            <Link
                              className="flex items-center gap-3 rounded-[12px] px-3 py-3 text-[11px] uppercase tracking-[0.15em] text-on-surface-variant transition-colors hover:bg-white/5 hover:text-on-surface"
                              href={item.href}
                              key={item.href}
                            >
                              <SymbolIcon
                                className="text-[18px] text-secondary"
                                name={item.icon}
                              />
                              <span>{item.label}</span>
                            </Link>
                          ))}
                        </div>
                      </details>
                    );
                  }

                  return (
                    <Link
                      className={
                        active
                          ? "rounded-[16px] bg-primary/15 px-4 py-4 font-label text-xs uppercase tracking-[0.25em] text-on-surface"
                          : "rounded-[16px] px-4 py-4 font-label text-xs uppercase tracking-[0.25em] text-on-surface-variant transition-colors hover:bg-white/5 hover:text-on-surface"
                      }
                      href={link.href}
                      key={link.href}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <ActionLink className="cta-primary mt-3 flex w-full text-center" href="/contact">
                Start Project
              </ActionLink>
            </div>
          </details>
      </div>
    </nav>
  );
}

const footerSocialBrandStyles = {
  facebook: {
    hoverClasses:
      "hover:border-[#1877F2]/35 hover:bg-[#1877F2]/10 hover:text-white",
    iconClasses:
      "text-[#1877F2] group-hover:border-[#1877F2]/35 group-hover:bg-[#1877F2]/12",
  },
  instagram: {
    hoverClasses:
      "hover:border-[#E1306C]/35 hover:bg-[#E1306C]/10 hover:text-white",
    iconClasses:
      "text-[#E1306C] group-hover:border-[#E1306C]/35 group-hover:bg-[#E1306C]/12",
  },
  linkedin: {
    hoverClasses:
      "hover:border-[#0A66C2]/35 hover:bg-[#0A66C2]/10 hover:text-white",
    iconClasses:
      "text-[#0A66C2] group-hover:border-[#0A66C2]/35 group-hover:bg-[#0A66C2]/12",
  },
  tiktok: {
    hoverClasses:
      "hover:border-[#FE2C55]/35 hover:bg-[#FE2C55]/10 hover:text-white",
    iconClasses:
      "text-[#FE2C55] group-hover:border-[#FE2C55]/35 group-hover:bg-[#FE2C55]/12",
  },
  x: {
    hoverClasses:
      "hover:border-[#111111]/35 hover:bg-[#111111]/10 hover:text-white",
    iconClasses:
      "text-[#111111] group-hover:border-[#111111]/35 group-hover:bg-[#111111]/12",
  },
  youtube: {
    hoverClasses:
      "hover:border-[#FF0000]/35 hover:bg-[#FF0000]/10 hover:text-white",
    iconClasses:
      "text-[#FF0000] group-hover:border-[#FF0000]/35 group-hover:bg-[#FF0000]/12",
  },
};

function FooterSocialIcon({ label }) {
  const normalized = label.toLowerCase();
  const commonProps = {
    "aria-hidden": "true",
    className: "h-[18px] w-[18px]",
    fill: "currentColor",
    viewBox: "0 0 24 24",
  };

  switch (normalized) {
    case "instagram":
      return (
        <svg {...commonProps}>
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95Zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 6.85A5.15 5.15 0 1 1 6.85 12 5.15 5.15 0 0 1 12 6.85Zm0 1.8A3.35 3.35 0 1 0 15.35 12 3.35 3.35 0 0 0 12 8.65Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...commonProps}>
          <path d="M13.39 21v-7.72h2.58l.39-3h-2.97V8.38c0-.87.24-1.46 1.49-1.46h1.59V4.24a21.5 21.5 0 0 0-2.32-.12c-2.29 0-3.86 1.4-3.86 3.96v2.2H7.71v3h2.58V21Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...commonProps}>
          <path d="M21.56 7.2a2.94 2.94 0 0 0-2.07-2.08C17.66 4.63 12 4.63 12 4.63s-5.66 0-7.49.49A2.94 2.94 0 0 0 2.44 7.2 30.8 30.8 0 0 0 2 12a30.8 30.8 0 0 0 .44 4.8 2.94 2.94 0 0 0 2.07 2.08c1.83.49 7.49.49 7.49.49s5.66 0 7.49-.49a2.94 2.94 0 0 0 2.07-2.08A30.8 30.8 0 0 0 22 12a30.8 30.8 0 0 0-.44-4.8ZM10.2 15.47V8.53L16 12Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...commonProps}>
          <path d="M6.94 8.57H4.2V19.8h2.74Zm.18-3.47A1.59 1.59 0 0 0 5.5 3.5 1.6 1.6 0 1 0 5.46 6.7 1.6 1.6 0 0 0 7.12 5.1ZM19.8 19.8v-6.26c0-3.36-1.79-4.92-4.18-4.92a3.62 3.62 0 0 0-3.27 1.8V8.57H9.61c.04 1.23 0 11.23 0 11.23h2.74v-6.27a1.86 1.86 0 0 1 .09-.67 1.8 1.8 0 0 1 1.69-1.2c1.19 0 1.67.9 1.67 2.22v5.92Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...commonProps}>
          <path d="M14.76 3h2.63A4.87 4.87 0 0 0 21 6.36v2.69a7.39 7.39 0 0 1-3.61-.94v6.11a5.22 5.22 0 1 1-5.22-5.22c.28 0 .55.02.81.07v2.74a2.93 2.93 0 1 0 1.78 2.69Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...commonProps}>
          <path d="M18.244 2.25h3.308l-7.227 8.26L23 21.75h-6.73l-5.27-6.89-6.026 6.89H1.665l7.73-8.835L1 2.25h6.9l4.77 6.303 5.574-6.303Zm-1.16 17.52h1.833L6.084 4.126H4.117Z" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

function SiteFooter() {
  const flyInContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };
  const flyInItem = {
    hidden: { opacity: 0, x: -26, y: 14, scale: 0.98 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };
  const flyInTextItem = {
    hidden: { opacity: 0, x: 26, y: 10 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const footerHighlights = footer.badge
    .split("•")
    .map((item) => item.trim())
    .filter(Boolean);

  const footerContactItems = [
    {
      description: "Send your project brief",
      href: `mailto:${footer.email}`,
      icon: "mail",
      label: "Email",
      value: footer.email,
    },
    {
      description: "Talk scope and timelines",
      href: `tel:${footer.phone.replace(/\s+/g, "")}`,
      icon: "call",
      label: "Phone",
      value: footer.phone,
    },
    {
      description: "Remote and on-site collaboration",
      icon: "location_on",
      label: "Presence",
      value: footer.address,
    },
  ];

  const featuredServices = serviceNavigation.slice(0, 4);

  return (
    <footer className="relative w-full overflow-hidden border-t border-black/10 bg-[#e6e6e6] pt-8 sm:pt-10 lg:pt-14">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.22]" />
      </div>

      <div className="page-shell relative z-10 pb-10 sm:pb-12 lg:pb-14">
        <motion.div
          className="border border-black/10 bg-white p-6 shadow-[0_24px_70px_rgba(0,0,0,0.1)] sm:p-8 lg:p-10"
          initial={{ opacity: 0, x: 54, y: 18 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: false, amount: 0.25 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 border border-black/20 bg-black/[0.04] px-4 py-2 font-label text-[10px] font-bold uppercase tracking-[0.32em] text-black">
                <span className="h-2 w-2 bg-black" />
                Build With Integrity
              </span>

              <h2 className="mt-5 max-w-3xl font-headline text-3xl font-black tracking-tight text-black sm:text-4xl lg:text-[52px] lg:leading-[0.95]">
                Launch a sharper digital presence without compromising your values.
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
                {footer.description}
              </p>

              <motion.div
                className="mt-6 flex flex-wrap gap-3"
                initial="hidden"
                variants={flyInContainer}
                viewport={{ once: false, amount: 0.3 }}
                whileInView="visible"
              >
                {footerHighlights.map((item) => (
                  <motion.span
                    className="border border-black/15 bg-black/[0.03] px-4 py-2 text-xs font-medium text-black/80"
                    key={item}
                    variants={flyInTextItem}
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            <motion.div
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-1"
              initial="hidden"
              variants={flyInContainer}
              viewport={{ once: false, amount: 0.3 }}
              whileInView="visible"
            >
              <motion.div variants={flyInItem}>
                <ActionLink className="inline-flex h-[62px] w-full items-center justify-center whitespace-nowrap rounded-none bg-[#0b0b0b] px-12 text-center font-label text-sm font-semibold uppercase tracking-[0.16em] text-[#ffffff] transition-colors duration-300 hover:bg-black/85" href="/contact">
                  Start Project
                </ActionLink>
              </motion.div>

              <motion.div variants={flyInItem}>
                <ActionLink
                  className="inline-flex h-[62px] w-full items-center justify-center whitespace-nowrap rounded-none border border-black/20 bg-white px-10 text-center font-label text-sm font-semibold uppercase tracking-[0.14em] text-black transition-all duration-300 hover:bg-black hover:text-white"
                  href="/services"
                >
                  Explore Services
                </ActionLink>
              </motion.div>

              <motion.div className="border border-black/10 bg-white p-5 sm:col-span-2" variants={flyInTextItem}>
                <p className="font-label text-[10px] uppercase tracking-[0.32em] text-black/50">
                  Discovery Flow
                </p>
                <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                  Share your brief, timeline, and growth goals. We will point you to
                  the right creative stack.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
          <motion.div
            className="border border-black/10 bg-white p-6 sm:p-8"
            initial={{ opacity: 0, x: 42, y: 18 }}
            transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: false, amount: 0.2 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
          >
            <div>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <Link
                    className="inline-block transition-transform duration-300 hover:scale-105"
                    href="/"
                  >
                    <img
                      alt="Ilham Creatives logo"
                      className="h-auto w-32 object-contain brightness-0 saturate-100 drop-shadow-[0_0_14px_rgba(0,0,0,0.15)] sm:w-44"
                      src={brandAssets.logo}
                    />
                  </Link>
                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-on-surface-variant">
                    {footer.description}
                  </p>
                </div>

                <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-3 self-start border border-black/20 bg-black/[0.04] px-5 py-2.5 text-center font-label text-[10px] font-bold uppercase tracking-[0.3em] text-black">
                  <span className="h-1.5 w-1.5 animate-pulse bg-black" />
                  {footer.badge}
                </div>
              </div>

              <motion.div
                className="mt-8 grid gap-4 md:grid-cols-3"
                initial="hidden"
                variants={flyInContainer}
                viewport={{ once: false, amount: 0.2 }}
                whileInView="visible"
              >
                {footerContactItems.map((item) => {
                  const sharedClasses =
                    "group border border-black/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-black/25 hover:bg-black/[0.03]";

                  const content = (
                    <>
                      <div className="flex h-12 w-12 items-center justify-center border border-black/15 bg-black/[0.04] text-black transition-colors duration-300 group-hover:bg-black group-hover:text-white">
                        <SymbolIcon className="text-[22px]" name={item.icon} />
                      </div>
                      <div className="mt-5">
                        <p className="font-label text-[10px] uppercase tracking-[0.28em] text-on-surface/35">
                          {item.label}
                        </p>
                        <p className="mt-3 text-sm font-semibold leading-relaxed text-black">
                          {item.value}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                          {item.description}
                        </p>
                      </div>
                    </>
                  );

                  if (item.href) {
                    return (
                      <motion.a className={sharedClasses} href={item.href} key={item.label} variants={flyInItem}>
                        {content}
                      </motion.a>
                    );
                  }

                  return (
                    <motion.div className={sharedClasses} key={item.label} variants={flyInItem}>
                      {content}
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="grid gap-6 md:grid-cols-2"
            initial={{ opacity: 0, x: -42, y: 14 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: false, amount: 0.2 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
          >
            {footerLinkGroups.map((group) => (
              <motion.div
                className="border border-black/10 bg-white p-6 sm:p-7"
                key={group.title}
                initial={{ opacity: 0, x: group.title === "Navigate" ? -56 : 56, y: 12 }}
                transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: false, amount: 0.3 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
              >
                <p className="font-label text-[10px] uppercase tracking-[0.32em] text-on-surface/35">
                  {group.title}
                </p>

                <motion.div
                  className="mt-5 flex flex-col gap-2"
                  initial="hidden"
                  variants={flyInContainer}
                  viewport={{ once: false, amount: 0.2 }}
                  whileInView="visible"
                >
                  {group.links.map((link) => (
                    <div key={link.href}>
                      <Link
                      className="group flex items-center justify-between border border-transparent bg-black/[0.02] px-4 py-3 text-sm font-medium text-on-surface-variant transition-all duration-300 hover:border-black/10 hover:bg-black/[0.04] hover:text-black"
                      href={link.href}
                    >
                      <span>{link.label}</span>
                      <SymbolIcon
                        className="text-[18px] text-on-surface/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-black"
                        name="north_east"
                      />
                    </Link>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            ))}

            <div className="border border-black/10 bg-white p-6 sm:p-7 md:col-span-2">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="font-label text-[10px] uppercase tracking-[0.32em] text-on-surface/35">
                    Popular Services
                  </p>
                  <h3 className="mt-3 font-headline text-2xl font-bold tracking-tight text-black">
                    Pick the right service stack
                  </h3>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-on-surface-variant">
                  Built for modern brands that need creative direction, solid systems, and
                  execution that feels premium.
                </p>
              </div>

              <motion.div
                className="mt-6 grid gap-3 sm:grid-cols-2"
                initial="hidden"
                variants={flyInContainer}
                viewport={{ once: false, amount: 0.2 }}
                whileInView="visible"
              >
                {featuredServices.map((service) => (
                  <div key={service.href}>
                    <Link
                    className="group flex items-center gap-4 border border-black/10 bg-white px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-black/20 hover:bg-black/[0.03]"
                    href={service.href}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-black/15 bg-black/[0.04] text-black transition-colors duration-300 group-hover:bg-black group-hover:text-white">
                      <SymbolIcon className="text-[22px]" name={service.icon} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-black">{service.label}</p>
                      <p className="mt-1 font-label text-[10px] uppercase tracking-[0.26em] text-on-surface/35">
                        Explore Service
                      </p>
                    </div>

                    <SymbolIcon
                      className="text-[18px] text-on-surface/35 transition-all duration-300 group-hover:text-black"
                      name="arrow_outward"
                    />
                    </Link>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-8 flex flex-col gap-5 border-t border-black/10 pt-6 lg:flex-row lg:items-center lg:justify-between"
          initial={{ opacity: 0, x: 34, y: 12 }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: false, amount: 0.3 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
        >
          <div className="flex flex-col gap-2">
            <p className="flex items-center gap-2 text-sm text-on-surface-variant">
              <SymbolIcon className="text-[18px] text-primary" name="location_on" />
              {footer.address}
            </p>
            <p className="font-label text-[10px] uppercase tracking-[0.38em] text-black/70">
              {footer.copyright}
            </p>
          </div>

          <motion.div
            className="flex flex-wrap gap-3"
            initial="hidden"
            variants={flyInContainer}
            viewport={{ once: false, amount: 0.3 }}
            whileInView="visible"
          >
            {socialLinks.map((link) => {
              const normalized = link.label.toLowerCase();
              const brandStyles = footerSocialBrandStyles[normalized] ?? {
                hoverClasses:
                  "hover:border-secondary/30 hover:bg-secondary/10 hover:text-white",
                iconClasses:
                  "text-secondary group-hover:border-secondary/30 group-hover:bg-secondary/10",
              };
              const classes = `group inline-flex items-center gap-3 border border-black/15 bg-white px-4 py-3 text-sm font-medium text-on-surface-variant transition-all duration-300 hover:-translate-y-1 ${brandStyles.hoverClasses}`;

              const content = (
                <>
                  <span
                    className={`flex h-9 w-9 items-center justify-center border border-black/12 bg-surface-container-highest transition-all duration-300 ${brandStyles.iconClasses}`}
                  >
                    <FooterSocialIcon label={link.label} />
                  </span>
                  <span>{link.label}</span>
                </>
              );

              return (
                <a
                  className={classes}
                  href={link.href}
                  key={link.label}
                  rel="noreferrer"
                  target="_blank"
                  title={link.label}
                >
                  {content}
                </a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}

export function SiteShell({ children, currentPath }) {
  const isHome = currentPath === "/";

  return (
    <div className={`flex min-h-screen min-w-0 flex-col overflow-x-hidden text-on-surface ${isHome ? "" : "non-home-shell"}`}>
      <SiteNavigation currentPath={currentPath} />
      <main className="flex-1 min-w-0 overflow-x-hidden pt-20">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function SectionHeading({
  align = "left",
  description,
  eyebrow,
  title,
}) {
  const alignment = align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-4xl";
  const descriptionClassName = align === "center"
    ? "mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-on-surface-variant/90 sm:text-base md:text-lg [text-wrap:balance]"
    : "mt-4 max-w-2xl text-[15px] leading-relaxed text-on-surface-variant/90 sm:text-base md:text-lg [text-wrap:balance]";

  return (
    <motion.div 
      className={alignment}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow ? (
        <p className="mb-4 font-label text-[10px] font-semibold uppercase tracking-[0.32em] text-on-surface/50">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-headline text-[clamp(2.15rem,6vw,4.5rem)] font-semibold tracking-[-0.015em] text-on-surface leading-[0.92] [text-wrap:balance]">
        {title}
      </h2>
      {description ? (
        <p className={descriptionClassName}>
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

export function ClientLogoGrid({
  className = "",
  itemClassName = "",
  logos,
}) {
  return (
    <div
      className={`grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5 ${className}`}
    >
      {logos.map((logo, index) => (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          viewport={{ once: true }}
          className={`group relative flex h-28 items-center justify-center overflow-hidden rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(236,246,255,0.95)_100%)] p-3 shadow-[0_16px_38px_rgba(24,88,145,0.14)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-secondary/25 hover:shadow-[0_24px_48px_rgba(0,194,255,0.1)] sm:h-36 sm:p-5 ${itemClassName}`}
          key={logo.alt + index}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,194,255,0.14),transparent_58%)] opacity-80" />
          <div className="absolute inset-[1px] rounded-[23px] border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.03)_0%,rgba(255,255,255,0)_100%)]" />
          <img
            alt={logo.alt}
            className="relative z-10 h-full w-full scale-[1.12] object-contain opacity-80 grayscale transition-all duration-500 group-hover:scale-[1.18] group-hover:opacity-100 group-hover:grayscale-0"
            src={logo.src}
          />
        </motion.div>
      ))}
    </div>
  );
}

export function LogoMarquee({ logos, imageClassName = "" }) {
  const repeatedLogos = [...logos, ...logos, ...logos];

  return (
    <div className="relative overflow-hidden py-6 sm:py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
      
      <div className="animate-marquee flex gap-12 sm:gap-16 lg:gap-24">
        {repeatedLogos.map((logo, index) => (
          <div
            className="group relative flex h-16 w-36 shrink-0 items-center justify-center overflow-hidden rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(235,245,255,0.95)_100%)] px-3 py-3 shadow-[0_14px_32px_rgba(24,88,145,0.13)] transition-transform duration-300 hover:scale-[1.03] hover:border-secondary/20 sm:h-20 sm:w-44 sm:px-4 lg:h-24 lg:w-52"
            key={`${logo.alt}-${index}`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,194,255,0.12),transparent_55%)] opacity-75" />
            <div className="absolute inset-[1px] rounded-[23px] border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.03)_0%,rgba(255,255,255,0)_100%)]" />
            <img
              alt={logo.alt}
              className={`client-logo relative z-10 h-full w-full scale-[1.02] object-cover transition-all duration-500 group-hover:scale-[1.06] group-hover:opacity-100 group-hover:grayscale-0 ${imageClassName}`}
              src={logo.src}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PageHero({
  backgroundImage,
  backgroundVideo,
  description,
  darkText = false,
  eyebrow,
  featuredVideo,
  floatingImages,
  hideBackground = false,
  videoStack,
  primaryCta,
  secondaryCta,
  titleBottom,
  titleTop,
}) {
  const hasBackgroundVideo = Boolean(
    backgroundVideo?.src || backgroundVideo?.embedUrl || backgroundVideo?.sources?.[0],
  );
  const hasVideoStack = Array.isArray(videoStack) && videoStack.length > 0;
  const shouldLoadBackgroundVideo = useHeroBackgroundVideo(backgroundVideo);
  const shouldLoadStackVideo = useHeroBackgroundVideo(videoStack?.[0]);
  const showBackgroundVideo = hasBackgroundVideo;
  const backgroundVideoSource = useHeroBackgroundVideoSource(
    backgroundVideo,
    showBackgroundVideo,
  );
  const hasFeaturedVideo = Boolean(featuredVideo?.embedUrl);
  const hasFloatingImages = Array.isArray(floatingImages) && floatingImages.length > 0;
  const hasFloatingBackground = hideBackground && hasFloatingImages;
  const hasMediaPanel = hasFeaturedVideo || hasVideoStack;
  const hasVisualPanel = hasMediaPanel;
  const contentClassName = hasVisualPanel
    ? "grid gap-8 md:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(380px,500px)] xl:items-center [&>*]:min-w-0"
    : "mx-auto max-w-5xl text-center";
  const textClassName = hasVisualPanel
    ? "mx-auto max-w-3xl text-center xl:mx-0 xl:max-w-none xl:text-left"
    : "mx-auto max-w-5xl text-center";
  const headingClassName = darkText
    ? "text-black"
    : hideBackground
      ? "text-on-surface"
      : "text-white";
  const descriptionClassName = darkText
    ? "text-black/85"
    : hideBackground
      ? "text-on-surface-variant"
      : "text-white/90";
  const eyebrowClassName = darkText
    ? "text-black/70"
    : hideBackground
      ? "text-on-surface/55"
      : "text-white/80";

  return (
    <section className="relative -mt-20 flex min-h-[78svh] flex-col justify-center overflow-hidden px-4 pb-12 pt-28 sm:min-h-[84vh] sm:px-6 sm:pt-32 lg:px-8">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        {hideBackground ? (
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#f6f1e8_0%,#eee6da_100%)]">
            {hasFloatingBackground ? (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {floatingImages.slice(0, 3).map((item, index) => (
                  <motion.img
                    alt={item.alt}
                    animate={{
                      opacity: [index === 0 ? 0.58 : 0, index === 0 ? 0.58 : 0, 0.72, 0.72, 0],
                      scale: [1.08, 1.06, 1.08],
                      y: [10, 0, -10, 0],
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: index === 0 ? 0.58 : 0 }}
                    key={`${item.alt}-${index}`}
                    loading="lazy"
                    src={item.src}
                    transition={{
                      delay: index * 5.5,
                      duration: 15,
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatDelay: 0,
                    }}
                  />
                ))}
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(246,241,232,0.36)_0%,rgba(238,230,218,0.44)_100%)]" />
              </div>
            ) : null}
          </div>
        ) : (
          <div className="absolute inset-0">
            {showBackgroundVideo ? (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute left-1/2 top-1/2 h-[168%] w-[168%] -translate-x-1/2 -translate-y-1/2 opacity-74 saturate-105 sm:h-[145%] sm:w-[145%]">
                  {backgroundVideoSource?.endsWith(".mp4") ? (
                    <video
                      aria-hidden="true"
                      autoPlay
                      className="h-full w-full scale-[1.06] object-cover"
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
                      className="h-full w-full scale-[1.06]"
                      src={backgroundVideoSource || backgroundVideo.embedUrl}
                      tabIndex={-1}
                      title={backgroundVideo.title || "Hero background video"}
                    />
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-black/54 via-black/35 to-black/52" />
              </div>
            ) : null}
            {backgroundImage ? (
              <img
                alt="Hero background"
                className={`absolute inset-0 h-full w-full object-cover ${showBackgroundVideo ? "opacity-[0.05]" : "opacity-[0.22]"}`}
                src={backgroundImage}
              />
            ) : null}
            <div className={`absolute inset-0 ${showBackgroundVideo ? "bg-gradient-to-b from-black/30 via-black/52 to-black/72" : "bg-gradient-to-b from-black/35 via-black/56 to-black/74"}`} />
            <div className="absolute inset-x-0 top-0 h-[116px] bg-white/10" />
            <div className="absolute inset-x-0 top-[34%] h-[190px] bg-black/42 sm:top-[33%] sm:h-[220px]" />
          </div>
        )}
      </div>

      <div className="page-shell relative z-10">
        <motion.div 
          className={contentClassName}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
          }}
        >
          <div className={textClassName}>
            {eyebrow ? (
              <motion.p
                className={`mb-4 font-label text-[10px] font-semibold uppercase tracking-[0.32em] ${eyebrowClassName}`}
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
              >
                {eyebrow}
              </motion.p>
            ) : null}
            <motion.h1 
              className={`mb-5 font-headline text-[clamp(2.8rem,10vw,6.6rem)] font-black leading-[0.9] tracking-[-0.03em] sm:mb-7 ${headingClassName}`}
              variants={{ hidden: { opacity: 0, x: -90 }, visible: { opacity: 1, x: 0, transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] } } }}
            >
              {titleTop}
              <br />
              <span className={`inline-block pr-[0.08em] pb-[0.08em] ${headingClassName}`}>
                {titleBottom}
              </span>
            </motion.h1>
            
            <motion.p 
              className={`mx-auto mb-7 max-w-xl text-base leading-relaxed sm:mb-9 sm:max-w-2xl sm:text-lg lg:text-[1.12rem] xl:mx-0 ${descriptionClassName}`}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            >
              {description}
            </motion.p>
            
            <motion.div 
              className={`mx-auto flex w-full max-w-sm flex-col items-center gap-3 sm:max-w-none sm:flex-row sm:gap-3 ${hasVisualPanel ? "xl:justify-start" : "justify-center"}`}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            >
              {primaryCta && (
                <ActionLink
                  className={`cta-primary flex h-12 w-fit max-w-full sm:h-auto ${hasVisualPanel && secondaryCta ? "xl:mx-0" : "mx-auto"}`}
                  href={primaryCta.href}
                >
                  {primaryCta.label}
                  <SymbolIcon className="text-xl" name="arrow_forward" />
                </ActionLink>
              )}
              {secondaryCta && (
                <ActionLink
                  className="cta-secondary flex h-12 w-full sm:h-auto sm:w-auto"
                  href={secondaryCta.href}
                >
                  {secondaryCta.label}
                </ActionLink>
              )}
            </motion.div>
          </div>

          {hasVideoStack ? (
            <HeroVideoStack
              items={videoStack}
              shouldLoadMainVideo={shouldLoadStackVideo && !showBackgroundVideo && !hideBackground}
            />
          ) : null}

          {hasFeaturedVideo && !hasVideoStack ? (
            <motion.div 
              className="mx-auto w-full max-w-xl xl:mx-0"
              variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } } }}
            >
              <div className="group relative overflow-hidden rounded-[24px] border border-black/10 bg-surface-container/65 p-3 shadow-[0_20px_56px_rgba(47,34,22,0.16)] backdrop-blur-md sm:rounded-[32px] sm:p-4">
                <div className="absolute -inset-1 rounded-[34px] bg-gradient-to-r from-secondary/16 to-tertiary/16 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-3 flex items-center justify-between px-1 sm:mb-4 sm:px-2">
                    <div>
                      <span className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary font-bold">
                        {featuredVideo.eyebrow}
                      </span>
                      <p className="mt-1 font-headline text-base font-bold text-on-surface sm:text-lg">
                        {featuredVideo.title}
                      </p>
                    </div>
                  </div>

                  <div className="relative aspect-video overflow-hidden rounded-[20px] bg-black sm:rounded-[24px]">
                    <iframe
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                      src={featuredVideo.embedUrl}
                      title={featuredVideo.title}
                    />
                    <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-white/10" />
                  </div>

                  <div className="mt-4 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-2">
                    <p className="max-w-[240px] text-xs leading-relaxed text-on-surface-variant">
                      {featuredVideo.description}
                    </p>
                    {featuredVideo.href && (
                      <ActionLink
                        className="inline-flex items-center justify-center rounded-[14px] border border-white/10 bg-white/5 px-4 py-2 text-center font-headline text-[10px] uppercase tracking-[0.2em] font-bold text-white transition-all hover:bg-white/10 sm:tracking-widest"
                        href={featuredVideo.href}
                      >
                        Watch Full
                      </ActionLink>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}

        </motion.div>
      </div>
    </section>
  );
}

export function CallToActionSection({ cta }) {
  return (
    <section className="page-section relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(160,124,82,0.22)_0%,rgba(128,95,58,0.12)_42%,transparent_72%)] blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2a211505_1px,transparent_1px),linear-gradient(to_bottom,#2a211505_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <div className="page-shell relative z-10 mx-auto max-w-5xl">
        <motion.div 
          className="premium-panel rounded-[40px] p-8 text-center sm:p-14 lg:p-16"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(160,124,82,0.18),transparent_42%),radial-gradient(circle_at_bottom_left,rgba(123,97,67,0.18),transparent_38%)]" />
          <div className="absolute inset-[1px] rounded-[39px] border border-white/6" />
          
          <h2 className="relative z-10 mx-auto max-w-4xl font-headline text-[clamp(2.8rem,7vw,5.5rem)] font-semibold tracking-[-0.03em] text-on-surface leading-[0.9]">
            {cta.titleTop}
            <br />
            <span className="italic text-on-surface/90">
              {cta.titleBottom}
            </span>
          </h2>

          <p className="relative z-10 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-on-surface-variant/90 sm:text-lg">
            Bring strategy, production, and growth execution into one focused system built to convert.
          </p>
          
          <div className="relative z-10 mx-auto mt-12 flex max-w-xl flex-col items-center justify-center gap-4 sm:flex-row">
            <ActionLink className="cta-primary flex h-14 w-full sm:h-auto sm:w-auto" href={cta.primary.href}>
              {cta.primary.label}
            </ActionLink>
            <ActionLink className="cta-secondary flex h-14 w-full sm:h-auto sm:w-auto" href={cta.secondary.href}>
              {cta.secondary.label}
            </ActionLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



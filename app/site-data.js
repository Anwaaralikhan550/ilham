export const siteUrl = "https://www.ilhamcreatives.com";

export const asset = (file, width = 1600, quality = 75) =>
  `${siteUrl}/_next/image?url=${encodeURIComponent(`/${file}`)}&w=${width}&q=${quality}`;

export const localAsset = (file) => `/${file}`;
export const driveFilePreview = (id) => `https://drive.google.com/file/d/${id}/preview`;
export const driveFileAutoplayPreview = (id) =>
  `${driveFilePreview(id)}?autoplay=1&mute=1&loop=1&controls=0`;
export const driveFolderView = (id) => `https://drive.google.com/drive/folders/${id}`;
export const driveThumbnail = (id, size = "w1600") =>
  `https://drive.google.com/thumbnail?id=${id}&sz=${size}`;
export const getVideoPath = (id) => `/videos/${id}`;

const bakamalHeroVideos = [
  localAsset("videos/hero/hero-main.mp4"),
];

const createDriveVideo = ({ id, format, title }) => ({
  driveId: id,
  embedUrl: driveFilePreview(id),
  format,
  href: getVideoPath(id),
  thumbnailUrl: driveThumbnail(id),
  title,
});

export const brandAssets = {
  logo: localAsset("logo2.png"),
  favicon: localAsset("favicon.ico"),
};

export const mainNavigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const serviceNavigation = [
  { href: "/services/tech-services", icon: "view_in_ar", label: "Tech Services" },
  { href: "/services/ai-prompt-engineering", icon: "psychology", label: "AI Prompt Engineering" },
  { href: "/services/development-services", icon: "code", label: "Development Services" },
  { href: "/services/production-services", icon: "videocam", label: "Production Services" },
  { href: "/services/social-media-marketing", icon: "campaign", label: "Social Media Marketing" },
];

export const clientLogos = [
  { alt: "Client Logo 1", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.04 PM (1).jpeg") },
  { alt: "Client Logo 2", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.04 PM.jpeg") },
  { alt: "Client Logo 3", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.05 PM (1).jpeg") },
  { alt: "Client Logo 4", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.05 PM (2).jpeg") },
  { alt: "Client Logo 5", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.05 PM.jpeg") },
  { alt: "Client Logo 6", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.06 PM (1).jpeg") },
  { alt: "Client Logo 7", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.06 PM.jpeg") },
  { alt: "Client Logo 8", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.07 PM (1).jpeg") },
  { alt: "Client Logo 9", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.07 PM (2).jpeg") },
  { alt: "Client Logo 10", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.07 PM.jpeg") },
  { alt: "Client Logo 11", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.08 PM (1).jpeg") },
  { alt: "Client Logo 12", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.08 PM.jpeg") },
  { alt: "Client Logo 13", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.09 PM (1).jpeg") },
  { alt: "Client Logo 14", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.09 PM.jpeg") },
  { alt: "Client Logo 15", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.10 PM (1).jpeg") },
  { alt: "Client Logo 16", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.10 PM.jpeg") },
  { alt: "Client Logo 17", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.11 PM.jpeg") },
  { alt: "Client Logo 18", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.12 PM (1).jpeg") },
  { alt: "Client Logo 19", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.12 PM (2).jpeg") },
  { alt: "Client Logo 20", src: localAsset("logos/WhatsApp Image 2026-04-03 at 4.57.12 PM.jpeg") },
];

export const homePage = {
  hero: {
    backgroundImage: localAsset("hero-bg.jpeg"),
    backgroundVideo: {
      sources: bakamalHeroVideos,
      title: "Bakamal-style hero reel",
    },
    description:
      "A premium digital agency blending strategy, production, immersive visuals, and performance systems to help ambitious brands scale with clarity.",
    eyebrow: "NOT JUST BUSINESS BUT A RESPONSIBILITY",
    primaryCta: { href: "/contact", label: "Start Project" },
    secondaryCta: { href: "/services", label: "View Services" },
    titleBottom: "FOR MODERN BRANDS",
    titleTop: "CREATIVE GROWTH",
  },
  servicesSection: {
    description:
      "A clear service stack covering digital strategy, content production, immersive tech, and growth execution.",
    title: "SERVICES BUILT TO CONVERT",
  },
  services: [
    {
      accent: "text-primary",
      description: "Immersive experiences through VR, MR, and high-end 3D character animations and architectural rendering.",
      href: "/services/tech-services",
      icon: "view_in_ar",
      label: "Immersive Tech",
      title: "Tech Services",
    },
    {
      accent: "text-secondary",
      description: "Next-gen AI content creation including AI Reels, Videos, and intelligent advertising solutions.",
      href: "/services/ai-prompt-engineering",
      icon: "psychology",
      label: "AI Innovation",
      title: "AI Prompt Engineering",
    },
    {
      accent: "text-tertiary",
      description: "Professional media production from cinematic drone shoots to full podcast support in KHI & ISB.",
      href: "/services/production-services",
      icon: "videocam",
      label: "Media Production",
      title: "Production Services",
    },
  ],
  aboutSection: {
    featureDescription:
      "We are a world-class creative agency that combines modern digital expertise with strong strategic thinking.",
    featureGallery: [
      {
        alt: "Professional business strategist portrait",
        label: "Strategy",
        src: localAsset("hero-person-1.jpg"),
      },
      {
        alt: "Creative execution lead portrait",
        label: "Direction",
        src: localAsset("hero-person-2.jpg"),
      },
      {
        alt: "Professional growth consultant portrait",
        label: "Execution",
        src: localAsset("hero-person-3.jpg"),
      },
    ],
    featureTitle: "Who We Are",
    sideDescription:
      "Trust us with your next launch and see how focused creative systems can give your business a sharper identity, trust, and wider recognition.",
    sideTitle: "Your Trusted Partner",
  },
  commitments: [
    "Creative Excellence",
    "Complete Transparency",
    "Positive Global Impact",
    "Execution With Intent",
  ],
  clientsStrip: {
    subtitle: "Trusted Signals",
    title: "TRUSTED BY AMBITIOUS BRANDS",
  },
  visionSection: {
    badgeSubtitle: "Creative Standards",
    badgeTitle: "100%",
    description:
      "We build digital systems that make brands look sharper, communicate better, and scale with more confidence.",
    eyebrow: "The Future",
    image: localAsset("hero-bg.jpeg"),
    title: "WHY BRANDS CHOOSE ILHAM",
  },
  visionCards: [
    {
      accent: "text-primary",
      description:
        "Launching a comprehensive platform to share modern marketing guidelines and creative best practices.",
      icon: "public",
      title: "Global Platform",
    },
    {
      accent: "text-secondary",
      description:
        "Introducing practical digital marketing and creative training programs for the next generation.",
      icon: "school",
      title: "Digital Training",
    },
  ],
  cta: {
    primary: { href: "/contact", label: "Start a Project" },
    secondary: { href: "/services", label: "View Services" },
    titleBottom: "WITH INTENT?",
    titleTop: "READY TO BUILD",
  },
};

export const servicesPage = {
  hero: {
    darkText: true,
    description:
      "Comprehensive solutions across tech, AI, development, and high-end media production.",
    floatingImages: [
      {
        alt: "Immersive technology strategy portrait",
        src: localAsset("hero-person-1.jpg"),
      },
      {
        alt: "Creative production lead portrait",
        src: localAsset("hero-person-2.jpg"),
      },
      {
        alt: "Execution consultant professional portrait",
        src: localAsset("hero-person-3.jpg"),
      },
    ],
    hideBackground: true,
    eyebrow: "Our Stack",
    titleBottom: "SOLUTIONS",
    titleTop: "SERVICE",
  },
  services: [
    {
      accent: "text-primary",
      description: "Cutting-edge immersive technologies and 3D visualization for modern brands.",
      features: [
        "Virtual Reality (VR)",
        "Mixed Reality (MR)",
        "Augmented Reality (AR)",
        "3D Rendering & Animation",
        "3D Character Animation",
        "Virtual Walk-through",
      ],
      id: "tech-services",
      icon: "view_in_ar",
      sampleGroupTitles: [
        "Featured Walkthroughs",
        "Exterior Visual Animations",
        "Interior Visual Animations",
      ],
      title: "Tech Services",
    },
    {
      accent: "text-secondary",
      description: "Harnessing generative AI to create high-impact reels, videos, and intelligent ads.",
      features: [
        "AI Reel Creation",
        "AI Video Production",
        "AI Real & 3D Animation",
        "AI based Advertisements",
      ],
      id: "ai-prompt-engineering",
      icon: "psychology",
      sampleGroupTitles: ["Agency Showreel"],
      title: "AI Prompt Engineering",
    },
    {
      accent: "text-tertiary",
      description: "End-to-end software and mobile application development with ethical standards.",
      features: [
        "Website Development",
        "Mobile Application Dev",
        "Custom Software Solutions",
        "E-commerce Platforms",
      ],
      id: "development-services",
      icon: "code",
      title: "Development Services",
    },
    {
      accent: "text-primary",
      description: "Cinematic media production services with regional support in Karachi and Islamabad.",
      features: [
        "Full Podcast Support (KHI & ISB)",
        "DSLR Cinematic Shoot",
        "Drone/Aerial Cinematography",
        "Insta 360 Immersive Shoot",
      ],
      id: "production-services",
      icon: "videocam",
      sampleGroupTitles: ["Agency Showreel", "Featured Walkthroughs"],
      title: "Production Services",
    },
    {
      accent: "text-secondary",
      description:
        "Holistic social media management and growth strategies built around consistency, clarity, and performance.",
      features: [
        "Overall Social Strategy",
        "Content Planning",
        "Community Management",
        "Performance Growth Systems",
      ],
      id: "social-media-marketing",
      icon: "campaign",
      sampleGroupTitles: ["Agency Showreel"],
      title: "Social Media Marketing",
    },
  ],
  process: [
    "Discovery & Consultation",
    "Creative Direction Review",
    "Strategy Development",
    "Implementation",
    "Optimization & Reporting",
  ],
  pricing: [
    {
      description: "All costs are clearly outlined upfront with no surprise charges.",
      title: "No Hidden Fees",
    },
    {
      description: "Customizable solutions that fit your budget and business needs.",
      title: "Flexible Packages",
    },
    {
      description: "Our pricing is structured to ensure you see measurable returns.",
      title: "ROI Focused",
    },
  ],
  videoShowcase: {
    description:
      "Explore the video library in a cleaner order across walkthroughs, exterior animations, interior visuals, and showreels.",
    eyebrow: "Portfolio",
    title: "VIDEO SHOWCASE",
    groups: [
      {
        description:
          "Direct project films and walkthrough-ready renders from the shared video library.",
        title: "Featured Walkthroughs",
        videos: [
          createDriveVideo({
            format: "VIRTUAL WALKTHROUGH",
            id: "1MZV2hZXE4sKarHKoqNxdFQNdW-tXGsij",
            title: "PW House Tour",
          }),
          createDriveVideo({
            format: "PROJECT SHOWCASE",
            id: "1wnRkHJ_AqlxAZdASg3yIEGiKX8cv4DLv",
            title: "Kanas",
          }),
        ],
      },
      {
        description:
          "Dedicated exterior motion pieces, gate sequences, and commercial-style visual animation cuts.",
        title: "Exterior Visual Animations",
        videos: [
          createDriveVideo({
            format: "EXTERIOR ANIMATION",
            id: "1k9YLu5VR1WM0zjUA5ZrZm4yd8PoRIsIx",
            title: "Exterior Animation 1",
          }),
          createDriveVideo({
            format: "AERIAL SEQUENCE",
            id: "1tTdphcPuTEOwkKY9CmkjhRgz24_ZT313",
            title: "Gate Aerial",
          }),
          createDriveVideo({
            format: "ENTRY ANIMATION",
            id: "1HoIc3svqGRCYOClOKvWx9OerFjdabyL9",
            title: "Gate Exterior Animation",
          }),
          createDriveVideo({
            format: "COMMERCIAL CUT",
            id: "1NI708BWYHoVSugawSUPl46-bjseNa5xd",
            title: "Commercial",
          }),
        ],
      },
      {
        description:
          "Interior-oriented video assets currently visible in the shared video library.",
        title: "Interior Visual Animations",
        videos: [
          createDriveVideo({
            format: "INTERIOR TEASER",
            id: "1ntoR1Fat4LFhPVvqwkVRQ95skuQ0w7k6",
            title: "Interior Teaser Updated",
          }),
        ],
      },
      {
        description:
          "Showreel videos and broader cinematic presentation pieces from the shared video library.",
        title: "Agency Showreel",
        videos: [
          createDriveVideo({
            format: "CINEMATIC SHOWREEL",
            id: "19vWVbicxUcxQMCzrHPpU3idCpeJx7D-j",
            title: "Greenpak Lagoon Gadani",
          }),
          createDriveVideo({
            format: "HOUSING ANIMATION",
            id: "1-flzSjoS2XZfU9cVpl41vnZsHx7N4S55",
            title: "Aimal Housing Animation",
          }),
          createDriveVideo({
            format: "PROMO ANIMATION",
            id: "10Vc2BCdtAj-okL80ckCEFkv1YoiXxYvf",
            title: "DY Animation",
          }),
        ],
      },
    ],
  },
  cta: homePage.cta,
};

export const getAllShowcaseVideos = () =>
  servicesPage.videoShowcase.groups.flatMap((group) =>
    group.videos.map((video) => ({
      ...video,
      groupTitle: group.title,
    })),
  );

export const getVideoById = (videoId) =>
  getAllShowcaseVideos().find((video) => video.driveId === videoId);

export const aboutPage = {
  hero: {
    backgroundImage: localAsset("about-hero-pro.jpg"),
    darkText: true,
    description:
      "Ilham Creatives is a creative and marketing agency focused on strategy, production, and digital execution.",
    eyebrow: "Our Story",
    titleBottom: "ILHAM CREATIVES",
    titleTop: "ABOUT",
  },
  values: [
    {
      accent: "text-primary",
      description: "Every step of our process is based on transparency, honesty, and responsibility.",
      icon: "favorite",
      title: "Values-Driven Strategy",
    },
    {
      accent: "text-secondary",
      description: "Marketing is not just about profit it is a responsibility to spread positive change.",
      icon: "target",
      title: "Purposeful Marketing",
    },
    {
      accent: "text-tertiary",
      description: "Aiming to introduce a new model of ethical marketing that inspires positive impact.",
      icon: "public",
      title: "Global Impact",
    },
    {
      accent: "text-primary",
      description:
        "We work with businesses that value quality, clarity, and long-term brand trust.",
      icon: "shield",
      title: "Creative Accountability",
    },
  ],
  vision: {
    description: "To become a globally recognized creative partner for modern brands.",
    supporting: "Ensuring every brand we touch reflects clarity, quality, and intent.",
    title: "Global Ethical Leadership",
  },
  mission: {
    bullets: [
      "Clear quality control for every project",
      "Empowering youth through digital training",
      "Building bridges between strategy and modern tech",
    ],
    description:
      "To provide world-class creative services that stay clear, effective, and responsibly executed.",
    title: "Responsibility First",
  },
  currentFocus: [
    {
      description:
        "Designing and running creative campaigns for local and international businesses.",
      status: "Active",
      title: "Global Campaigns",
    },
    {
      description: "Establishing regional representatives in Arabic, English, and Urdu.",
      status: "Expanding",
      title: "Regional Representation",
    },
  ],
  futureVision: [
    {
      description:
        "Launching a global content platform focused on modern marketing and creative direction.",
      title: "Marketing Knowledge Platform",
    },
    {
      description: "Opening regional offices in the Arab world, Europe, and the US.",
      title: "International Expansion",
    },
  ],
  team: [
    {
      description: "Visionary leader combining tech expertise with growth strategy.",
      image: localAsset("about-team-1.jpg"),
      name: "M. Abdullah (Aboodi)",
      role: "Creative Director / Head of Strategy",
    },
    {
      description: "Expert in media production and cinematic storytelling.",
      image: localAsset("about-team-2.jpg"),
      name: "Sajjad Ali",
      role: "Head of Production",
    },
    {
      description: "Crafting engaging content with clarity, creativity, and strong narrative structure.",
      image: localAsset("about-team-3.jpg"),
      name: "Ibrar Sharif",
      role: "Content Writer",
    },
    {
      description: "Ensuring smooth coordination across production workflows.",
      image: localAsset("about-team-4.jpg"),
      name: "Aijaz Ahmed",
      role: "Coordinator",
    },
    {
      description: "Developing strategic content plans with innovation.",
      image: localAsset("about-team-5.jpg"),
      name: "Ahtisham Ul Haq",
      role: "Content Strategist",
    },
    {
      description: "Learning advanced editing techniques with dedication.",
      image: localAsset("about-team-6.jpg"),
      name: "Gul Zada",
      role: "Junior Video Editor",
    },
  ],
  cta: homePage.cta,
};

export const portfolioPage = {
  hero: {
    description:
      "Real success stories from brands we have helped grow through strong strategy, production, and execution.",
    floatingImages: [
      {
        alt: "Creative strategy meeting with modern team",
        src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      },
      {
        alt: "Performance analytics planning on laptop dashboard",
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      },
      {
        alt: "Professional video production setup for branded content",
        src: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=80",
      },
    ],
    hideBackground: true,
    eyebrow: "Our Work",
    titleBottom: "STORIES",
    titleTop: "SUCCESS",
  },
  section: {
    description:
      "We've partnered with diverse businesses to deliver impactful creative work across digital platforms.",
    eyebrow: "Global Network",
    title: "OUR CLIENTS",
  },
  cta: homePage.cta,
};

export const blogPage = {
  hero: {
    darkText: true,
    description:
      "Insights and strategies at the intersection of modern marketing, production, and digital growth.",
    floatingImages: [
      {
        alt: "Editorial planning session with marketing team",
        src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80",
      },
      {
        alt: "Content strategist writing notes on digital campaign",
        src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
      },
      {
        alt: "Creative brainstorming board for blog and media growth",
        src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
      },
    ],
    hideBackground: true,
    eyebrow: "The Platform",
    titleBottom: "INSIGHTS",
    titleTop: "ETHICAL",
  },
  featuredPosts: [
    {
      author: "Aboodi",
      date: "April 2026",
      description: "How to build clear creative systems in the age of AI marketing.",
      readTime: "5 min read",
      tags: ["AI", "Ethical Marketing"],
      title: "The Future of Creative Branding",
    },
  ],
  categories: ["Marketing", "Brand Strategy", "Production", "Case Studies"],
  latestPosts: [
    {
      author: "Aboodi",
      date: "March 2026",
      readTime: "4 min read",
      tags: ["Strategy"],
      title: "Digital Market Dynamics in 2026",
    },
  ],
  newsletter: {
    description: "Join our community of ethical business leaders.",
    note: "100% Privacy. No spam, only value.",
    title: "STAY INSPIRED",
  },
};

export const contactPage = {
  hero: {
    darkText: true,
    description:
      "Ready to scale your brand with intent? Let's discuss your next creative project.",
    floatingImages: [
      {
        alt: "Professional team meeting with client for project kickoff",
        src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=80",
      },
      {
        alt: "Creative agency consultation and strategy discussion",
        src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
      },
      {
        alt: "Business communication and collaboration workspace",
        src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80",
      },
    ],
    hideBackground: true,
    eyebrow: "Connect",
    titleBottom: "WITH ILHAM",
    titleTop: "GET IN TOUCH",
  },
  formIntro: {
    description: "Fill out the form below and our team will get back to you within 24 hours.",
    title: "START YOUR JOURNEY",
  },
  serviceOptions: [
    { label: "Tech Services (VR/MR/AR)", value: "tech-services" },
    { label: "AI Prompt Engineering", value: "ai-prompt-engineering" },
    { label: "Development Services", value: "development-services" },
    { label: "Production Services", value: "production-services" },
    { label: "Social Media Marketing", value: "social-media-marketing" },
  ],
  budgetOptions: [
    { label: "Under $5k", value: "low" },
    { label: "$5k - $15k", value: "mid" },
    { label: "$15k+", value: "high" },
  ],
  urgencyOptions: [
    { label: "Immediately", value: "asap" },
    { label: "1-3 Months", value: "soon" },
    { label: "Planning Phase", value: "later" },
  ],
  contactMethods: [
    { href: "mailto:hello@ilhamcreatives.com", icon: "mail", title: "Email", value: "hello@ilhamcreatives.com" },
    { href: "tel:+923000000000", icon: "phone", title: "Phone", value: "+92 300 000 0000" },
  ],
  officeHours: [
    { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 2:00 PM" },
  ],
  office: {
    address: "Creative Hub, Digital District",
    country: "Global Operations",
  },
  faqs: [
    {
      answer:
        "We follow a structured review process to ensure every campaign and creative asset aligns with project goals, tone, and production standards.",
      question: "How do you maintain quality and alignment?",
    },
  ],
};

export const shariahPage = {
  hero: {
    backgroundImage: localAsset("hero-bg.jpeg"),
    description: "Every project is reviewed through a clear internal standards process.",
    eyebrow: "Standards",
    titleBottom: "STANDARDS",
    titleTop: "CREATIVE",
  },
  introduction:
    "Our commitment to clarity, accountability, and responsible execution is built into every project.",
  commitments: [
    "Clear client vetting and project scoping",
    "Respectful visual and sound design",
    "Honest and transparent reporting",
    "Internal review on all campaigns",
  ],
  principles: [
    {
      description:
        "Operating with clear scopes, realistic promises, and accountable delivery standards.",
      icon: "account_balance",
      title: "Responsible Operations",
    },
    {
      description:
        "Maintaining clarity, respect, and strong communication in all visual and written content.",
      icon: "verified_user",
      title: "Respectful Communication",
    },
  ],
  process: [
    { description: "Client and product review.", title: "Initial Audit" },
    { description: "Creative asset verification.", title: "Scholarly Review" },
    { description: "Final approval for launch.", title: "Certification" },
  ],
  certifications: [
    {
      description: "Working towards standardizing responsible creative delivery across the globe.",
      title: "Global Quality Standard",
    },
  ],
  contact: "hello@ilhamcreatives.com",
  cta: homePage.cta,
};

export const missingLegalPage = {
  hero: {
    backgroundImage: localAsset("hero-bg.jpeg"),
    description: "Standard legal policies for Ilham Creatives services.",
    eyebrow: "Legal",
    titleBottom: "POLICIES",
    titleTop: "OUR",
  },
  links: [
    { href: "/legal/shariah-compliance", label: "Creative Standards" },
    { href: "/legal/privacy", label: "Privacy Policy" },
    { href: "/legal/terms", label: "Terms of Service" },
  ],
  quote: "Clarity creates trust.",
};

export const footer = {
  address: "Chaman Zar Hills, 17 Hills, Islamabad, Pakistan",
  badge: "Creative • Strategic • Globally Trusted",
  copyright: "© 2025 Ilham Creatives. All rights reserved.",
  description:
    "An international creative and marketing agency focused on strategy, production, and scalable digital growth.",
  email: "info@ilhamcreatives.com",
  phone: "+92 311-1145426",
};

export const footerLinkGroups = [
  {
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/services", label: "Services" },
      { href: "/portfolio", label: "Portfolio" },
      { href: "/contact", label: "Contact" },
    ],
    title: "Navigate",
  },
  {
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/legal/shariah-compliance", label: "Creative Standards" },
      { href: "/legal/privacy", label: "Privacy" },
      { href: "/legal/terms", label: "Terms" },
    ],
    title: "Resources",
  },
];

export const socialLinks = [
  {
    href: "https://www.instagram.com/ilham_creatives?igsh=NHA5OGVvOTdsMXc5",
    label: "Instagram",
  },
  {
    href: "https://www.facebook.com/share/1BeQK7CKzD/",
    label: "Facebook",
  },
  {
    href: "https://youtube.com/@ilham-profile-456?si=uOR-4jclTVkxLMg4",
    label: "YouTube",
  },
  {
    href: "https://www.linkedin.com/in/ilham-creatives-771463382?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    label: "LinkedIn",
  },
  {
    href: "https://www.tiktok.com/@ilhamcreatives?_r=1&_t=ZS-95Kfm7vZNAr",
    label: "TikTok",
  },
  {
    href: "https://x.com/Ilhamcreatives",
    label: "X",
  },
];

export const getServiceById = (id) => servicesPage.services.find((s) => s.id === id);
export const getServicePath = (id) => `/services/${id}`;

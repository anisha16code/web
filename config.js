/**
 * ============================================================
 *  WEBSITE CONFIGURATION — edit this file to customise everything
 *  No coding knowledge required. Change values, save, refresh.
 * ============================================================
 */

const SITE_CONFIG = {

  /* ----------------------------------------------------------
   * 1. BRAND & COMPANY INFO
   * ---------------------------------------------------------- */
  brand: {
    name:        "Luminary Studio",
    tagline:     "Crafting experiences that matter",
    logoText:    "Luminary",        // text shown when no logo image is set
    logoImage:   "",                // path to logo image e.g. "assets/logo.png"
    favicon:     "",                // path to favicon e.g. "assets/favicon.ico"
    copyright:   "© 2026 Luminary Studio. All rights reserved.",
  },

  /* ----------------------------------------------------------
   * 2. COLORS  — use any valid CSS color (hex, rgb, hsl)
   * ---------------------------------------------------------- */
  colors: {
    primary:        "#6C63FF",   // main brand color (buttons, links, accents)
    primaryDark:    "#4B44CC",   // hover state of primary
    secondary:      "#FF6584",   // accent / highlight color
    background:     "#0D0D1A",   // page background
    surface:        "#1A1A2E",   // cards, nav, footer background
    surfaceLight:   "#252545",   // slightly lighter surface (hover states)
    textPrimary:    "#F0F0FF",   // main body text
    textSecondary:  "#9090B0",   // muted / caption text
    border:         "#2E2E50",   // dividers, card borders
    success:        "#4CAF50",
    warning:        "#FF9800",
    error:          "#F44336",
  },

  /* ----------------------------------------------------------
   * 3. TYPOGRAPHY
   * ---------------------------------------------------------- */
  typography: {
    // Google Fonts name — loaded automatically.  Leave blank to use system fonts.
    headingFont:  "Sora",
    bodyFont:     "Inter",

    // Base sizes (rem)
    sizeBase:   "1rem",
    sizeSmall:  "0.875rem",
    sizeLarge:  "1.125rem",

    // Heading scale
    h1: "clamp(2.5rem, 6vw, 4rem)",
    h2: "clamp(1.8rem, 4vw, 2.8rem)",
    h3: "clamp(1.25rem, 2.5vw, 1.75rem)",
    h4: "1.25rem",

    lineHeight: "1.7",
    letterSpacing: "-0.01em",
  },

  /* ----------------------------------------------------------
   * 4. LAYOUT & SPACING
   * ---------------------------------------------------------- */
  layout: {
    containerWidth: "1200px",   // max page width
    sectionPadding: "100px",    // top/bottom padding for sections
    borderRadius:   "12px",     // cards, buttons, inputs
    borderRadiusLg: "24px",     // large cards, modals
    navHeight:      "72px",
  },

  /* ----------------------------------------------------------
   * 5. NAVIGATION LINKS
   *    label  — text shown in nav
   *    href   — path to the page
   *    active — which page marks this link as active (filename)
   * ---------------------------------------------------------- */
  nav: {
    links: [
      { label: "Home",       href: "index.html"     },
      { label: "About",      href: "about.html"     },
      { label: "Services",   href: "services.html"  },
      { label: "Portfolio",  href: "portfolio.html" },
      { label: "Blog",       href: "blog.html"      },
      { label: "FAQ",        href: "faq.html"       },
      { label: "Contact",    href: "contact.html"   },
    ],
    ctaLabel: "Get in Touch",
    ctaHref:  "contact.html",
    sticky: true,          // nav stays at top while scrolling
  },

  /* ----------------------------------------------------------
   * 6. FOOTER
   * ---------------------------------------------------------- */
  footer: {
    description: "We design and build digital products that help ambitious teams move faster and look great doing it.",
    columns: [
      {
        heading: "Company",
        links: [
          { label: "About",     href: "about.html"     },
          { label: "Services",  href: "services.html"  },
          { label: "Portfolio", href: "portfolio.html" },
          { label: "Blog",      href: "blog.html"      },
        ],
      },
      {
        heading: "Support",
        links: [
          { label: "FAQ",       href: "faq.html"       },
          { label: "Contact",   href: "contact.html"   },
          { label: "Privacy Policy", href: "#"         },
          { label: "Terms",     href: "#"              },
        ],
      },
    ],
    socials: [
      { platform: "Twitter",   href: "#", icon: "𝕏"  },
      { platform: "LinkedIn",  href: "#", icon: "in" },
      { platform: "Dribbble",  href: "#", icon: "⬟"  },
      { platform: "GitHub",    href: "#", icon: "⌥"  },
    ],
  },

  /* ----------------------------------------------------------
   * 7. HOME PAGE
   * ---------------------------------------------------------- */
  home: {
    hero: {
      badge:       "Award-winning studio",
      heading:     "We build brands\nthat people love",
      subheading:  "From strategy to launch, we partner with forward-thinking teams to craft digital experiences with purpose and personality.",
      ctaPrimary:  { label: "See Our Work",  href: "portfolio.html" },
      ctaSecondary:{ label: "Learn More",    href: "about.html"     },
      // Set to "" to hide. Otherwise use an image path or external URL.
      heroImage:   "",
      // Background style: "gradient" | "image" | "particles" | "none"
      heroBg:      "gradient",
    },

    stats: [
      { value: "150+", label: "Projects Delivered" },
      { value: "98%",  label: "Client Satisfaction" },
      { value: "8+",   label: "Years of Experience" },
      { value: "30+",  label: "Team Members" },
    ],

    services: {
      badge:   "What We Do",
      heading: "Services built for\nmodern teams",
      items: [
        { icon: "◈", title: "Brand Identity",     description: "Logos, color systems, typography, and guidelines that make you unmistakable." },
        { icon: "◉", title: "UI/UX Design",       description: "Research-driven interfaces that delight users and drive conversions." },
        { icon: "⬡", title: "Web Development",    description: "Fast, accessible, pixel-perfect websites and web apps built to scale." },
        { icon: "◎", title: "Motion & Video",     description: "Animation and video production that brings your brand story to life." },
        { icon: "⬟", title: "Digital Strategy",   description: "Data-backed strategy that aligns design decisions with business goals." },
        { icon: "◈", title: "Content Creation",   description: "Copy, photography, and creative direction crafted for your audience." },
      ],
    },

    testimonials: {
      badge:   "Client Stories",
      heading: "Trusted by teams\nwho care about craft",
      items: [
        {
          quote:  "Luminary transformed our brand completely. The attention to detail and creative thinking blew us away.",
          name:   "Sarah Chen",
          role:   "CEO, Bloom Analytics",
          avatar: "",
        },
        {
          quote:  "They didn't just deliver a website — they delivered a business tool that actually converts visitors.",
          name:   "Marcus Williams",
          role:   "Founder, Vaultline",
          avatar: "",
        },
        {
          quote:  "Our new identity has opened doors we didn't think possible. Couldn't recommend them highly enough.",
          name:   "Priya Patel",
          role:   "Head of Marketing, Nexcore",
          avatar: "",
        },
      ],
    },

    cta: {
      heading: "Ready to start your project?",
      subheading: "Let's build something extraordinary together.",
      buttonLabel: "Start a Project",
      buttonHref:  "contact.html",
    },
  },

  /* ----------------------------------------------------------
   * 8. ABOUT PAGE
   * ---------------------------------------------------------- */
  about: {
    hero: {
      badge:      "Our Story",
      heading:    "Built by creators,\nfor creators",
      subheading: "We started as a small team of designers obsessed with the intersection of aesthetics and function. Today we're a full-service studio helping brands grow.",
    },
    story: {
      heading: "Why we exist",
      paragraphs: [
        "Too many great products fail because their design doesn't reflect the quality of what's inside. We fix that.",
        "Founded in 2018, Luminary Studio was born from a belief that good design shouldn't be a luxury — it should be the standard. We've since partnered with startups, scale-ups, and established brands across three continents.",
        "Our process is collaborative, transparent, and always rooted in the problem we're solving — not the trend of the week.",
      ],
      image: "",
    },
    values: {
      badge:   "Our Values",
      heading: "What drives us",
      items: [
        { icon: "◈", title: "Craft First",       description: "We obsess over the details because details compound into excellence." },
        { icon: "◉", title: "Radical Honesty",   description: "We'd rather give hard feedback early than celebrate the wrong direction." },
        { icon: "⬡", title: "Always Curious",    description: "We bring fresh eyes and a beginner's mindset to every brief." },
        { icon: "◎", title: "Own the Outcome",   description: "We treat your project like our own — from kickoff to launch and beyond." },
      ],
    },
    team: {
      badge:   "The Team",
      heading: "People behind the work",
      members: [
        { name: "Alex Rivera",   role: "Creative Director",  avatar: "", bio: "15 years crafting identities for global brands." },
        { name: "Jamie Lee",     role: "Lead Designer",      avatar: "", bio: "Specialises in design systems and accessibility." },
        { name: "Sam Torres",    role: "Head of Dev",        avatar: "", bio: "Full-stack engineer with a eye for pixel-perfect detail." },
        { name: "Morgan Quinn",  role: "Strategy Director",  avatar: "", bio: "Turns ambiguous goals into clear creative briefs." },
      ],
    },
  },

  /* ----------------------------------------------------------
   * 9. SERVICES PAGE
   * ---------------------------------------------------------- */
  services: {
    hero: {
      badge:      "What We Offer",
      heading:    "Capabilities that\ncover every angle",
      subheading: "From first sketch to final launch, we have everything your project needs under one roof.",
    },
    list: [
      {
        icon: "◈",
        title: "Brand Identity",
        description: "A brand is more than a logo. We build complete visual systems — from mark and palette to type and voice — that stay coherent at every touchpoint.",
        features: ["Logo & mark design", "Color systems", "Typography selection", "Brand guidelines", "Brand voice & tone"],
        price: "From $4,000",
      },
      {
        icon: "◉",
        title: "UI/UX Design",
        description: "User-centred design grounded in research. We map journeys, prototype interactions, and test assumptions before a single line of code is written.",
        features: ["User research", "Wireframing", "Prototyping", "Usability testing", "Design systems"],
        price: "From $6,000",
      },
      {
        icon: "⬡",
        title: "Web Development",
        description: "We build fast, accessible, responsive websites and apps. Clean code, great performance, and maintainability baked in from day one.",
        features: ["Custom websites", "Web applications", "CMS integration", "Performance optimisation", "Ongoing support"],
        price: "From $8,000",
      },
      {
        icon: "◎",
        title: "Motion & Video",
        description: "Animated logos, explainer videos, social content, and UI micro-interactions that add personality to every pixel.",
        features: ["Logo animation", "Explainer videos", "UI animations", "Social content", "Video editing"],
        price: "From $2,500",
      },
    ],
    process: {
      badge:   "How We Work",
      heading: "Our process",
      steps: [
        { number: "01", title: "Discovery",    description: "We learn your business, audience, and goals inside out before picking up a pen." },
        { number: "02", title: "Strategy",     description: "We define the creative direction, deliverables, and success metrics." },
        { number: "03", title: "Design",       description: "We iterate fast with your feedback baked in at every checkpoint." },
        { number: "04", title: "Delivery",     description: "Final files, handoff docs, and ongoing support to make launch smooth." },
      ],
    },
  },

  /* ----------------------------------------------------------
   * 10. PORTFOLIO PAGE
   * ---------------------------------------------------------- */
  portfolio: {
    hero: {
      badge:      "Our Work",
      heading:    "Projects we're\nproud of",
      subheading: "A curated selection of brand, design, and development work.",
    },
    filters: ["All", "Branding", "Web", "UI/UX", "Motion"],
    projects: [
      {
        title:    "Bloom Analytics",
        category: "Branding",
        tags:     ["Brand Identity", "Logo", "Guidelines"],
        image:    "",
        description: "Complete brand overhaul for a B2B analytics platform targeting enterprise clients.",
        link:     "#",
      },
      {
        title:    "Vaultline",
        category: "Web",
        tags:     ["Web Development", "UI/UX"],
        image:    "",
        description: "Marketing site and dashboard design for a fintech startup.",
        link:     "#",
      },
      {
        title:    "Nexcore App",
        category: "UI/UX",
        tags:     ["Product Design", "Prototyping"],
        image:    "",
        description: "End-to-end product design for a SaaS project management platform.",
        link:     "#",
      },
      {
        title:    "Solaris Brand",
        category: "Branding",
        tags:     ["Brand Identity", "Motion"],
        image:    "",
        description: "Visual identity and brand motion for a renewable energy company.",
        link:     "#",
      },
      {
        title:    "Pulse Health",
        category: "UI/UX",
        tags:     ["Mobile Design", "UI/UX"],
        image:    "",
        description: "Mobile app design for a consumer health tracking product.",
        link:     "#",
      },
      {
        title:    "Drift Commerce",
        category: "Web",
        tags:     ["E-commerce", "Web Development"],
        image:    "",
        description: "Custom e-commerce experience with headless CMS and performance focus.",
        link:     "#",
      },
    ],
  },

  /* ----------------------------------------------------------
   * 11. BLOG PAGE
   * ---------------------------------------------------------- */
  blog: {
    hero: {
      badge:      "Insights",
      heading:    "Ideas, process\nand perspective",
      subheading: "We write about design, development, and the business of building great products.",
    },
    posts: [
      {
        title:    "Why your brand needs a design system before you scale",
        category: "Branding",
        date:     "April 10, 2026",
        readTime: "5 min read",
        excerpt:  "Design systems aren't just for product teams. Discover how a centralised visual language saves time and money as your company grows.",
        image:    "",
        href:     "#",
      },
      {
        title:    "The 10 UX principles we never compromise on",
        category: "Design",
        date:     "March 28, 2026",
        readTime: "7 min read",
        excerpt:  "After hundreds of projects, these are the principles that show up in every interface we ship — regardless of industry or scope.",
        image:    "",
        href:     "#",
      },
      {
        title:    "How we cut page load time by 60% with no redesign",
        category: "Development",
        date:     "March 14, 2026",
        readTime: "6 min read",
        excerpt:  "A behind-the-scenes look at our web performance audit process and the quick wins that had the biggest impact.",
        image:    "",
        href:     "#",
      },
      {
        title:    "Motion design: the invisible glue of great interfaces",
        category: "Motion",
        date:     "February 22, 2026",
        readTime: "4 min read",
        excerpt:  "When animation is done right you don't notice it — you just feel like the product is alive. Here's how we approach motion.",
        image:    "",
        href:     "#",
      },
      {
        title:    "Writing a creative brief that designers actually love",
        category: "Strategy",
        date:     "February 8, 2026",
        readTime: "5 min read",
        excerpt:  "A great brief is the single biggest factor in project success. We share the exact template we send every new client.",
        image:    "",
        href:     "#",
      },
      {
        title:    "Colour psychology in brand design: beyond the basics",
        category: "Branding",
        date:     "January 20, 2026",
        readTime: "8 min read",
        excerpt:  "Everyone knows red means energy and blue means trust. Let's go deeper into how colour shapes perception and behaviour.",
        image:    "",
        href:     "#",
      },
    ],
  },

  /* ----------------------------------------------------------
   * 12. FAQ PAGE
   * ---------------------------------------------------------- */
  faq: {
    hero: {
      badge:      "FAQ",
      heading:    "Got questions?\nWe've got answers.",
      subheading: "Everything you need to know about working with us.",
    },
    categories: [
      {
        title: "Working With Us",
        items: [
          { q: "How do we get started?", a: "Simply fill in our contact form or drop us an email. We'll schedule a free 30-minute discovery call to understand your project before sending a proposal." },
          { q: "What information do you need from us?", a: "The more context the better — your goals, target audience, timeline, and budget range. A creative brief is ideal, but we can help you build one if you don't have one." },
          { q: "Do you work with startups or only established companies?", a: "Both. We love working with early-stage startups who need to establish their brand from scratch, as well as established businesses looking to evolve their identity." },
        ],
      },
      {
        title: "Process & Timeline",
        items: [
          { q: "How long does a typical project take?", a: "Brand identity projects typically take 4–8 weeks. Web projects range from 6–16 weeks depending on scope. We'll give you a precise timeline in your proposal." },
          { q: "How many revision rounds are included?", a: "All projects include two full revision rounds at each key milestone. Additional rounds can be added at an agreed rate." },
          { q: "Can we see work in progress?", a: "Absolutely. We run collaborative check-ins at every major milestone and share work-in-progress in shared Figma files so you always know where things stand." },
        ],
      },
      {
        title: "Pricing & Contracts",
        items: [
          { q: "How does pricing work?", a: "We price per project, not per hour. This gives you certainty up front. Every proposal includes a full breakdown of deliverables and what's included." },
          { q: "Do you require a deposit?", a: "Yes — we require a 50% deposit to begin work, with the remainder due upon completion. Larger projects may be split into milestone-based payments." },
          { q: "What if we need to pause the project?", a: "Life happens. We allow one project pause of up to 4 weeks at no extra cost. Extended pauses may incur a restart fee to re-brief the team." },
        ],
      },
    ],
  },

  /* ----------------------------------------------------------
   * 13. CONTACT PAGE
   * ---------------------------------------------------------- */
  contact: {
    hero: {
      badge:      "Get In Touch",
      heading:    "Let's build something\ngreat together",
      subheading: "Tell us about your project and we'll get back to you within one business day.",
    },
    details: [
      { icon: "✉", label: "Email",    value: "hello@luminarystudio.com", href: "mailto:hello@luminarystudio.com" },
      { icon: "☎", label: "Phone",    value: "+1 (555) 123-4567",        href: "tel:+15551234567"                },
      { icon: "◎", label: "Location", value: "San Francisco, CA",        href: "#"                               },
      { icon: "◷", label: "Hours",    value: "Mon–Fri, 9am–6pm PST",     href: null                              },
    ],
    // Services shown in the contact form dropdown
    serviceOptions: [
      "Brand Identity",
      "UI/UX Design",
      "Web Development",
      "Motion & Video",
      "Digital Strategy",
      "Something Else",
    ],
    // Budget ranges shown in the contact form dropdown
    budgetOptions: [
      "Under $5,000",
      "$5,000 – $15,000",
      "$15,000 – $50,000",
      "$50,000+",
      "Not sure yet",
    ],
    // Form submissions are logged to the console in this demo.
    // To connect a real backend, update the formAction URL below.
    formAction: "",
  },

};

// Make config globally available
window.SITE_CONFIG = SITE_CONFIG;

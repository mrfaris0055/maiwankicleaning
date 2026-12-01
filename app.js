(() => {
  'use strict';

  const VALID_PAGES = ['home', 'services', 'about', 'blogs'];

  const BUSINESS_INFO = {
    name: 'Maiwanki',
    phone: '0810555768',
    whatsappNumber: '234810555768',
    whatsappUrl:
      'https://wa.me/234810555768?text=Hello%20Maiwanki%2C%20I%20would%20like%20to%20request%20a%20plumbing%20service%20in%20Abuja.',
    location: 'Abuja, Nigeria',
    serviceAreas: [
      'Wuse & Wuse II',
      'Maitama',
      'Garki',
      'Asokoro',
      'Gwarinpa',
      'Utako & Jabi',
      'Katampe & Kubwa',
    ],
  };

  const HERO_STATS = [
    { value: '10,000+', label: 'Service Requests Submitted' },
    { value: '500+', label: 'Verified Plumbing Professionals' },
    { value: '24/7', label: 'Availability For Urgent Needs' },
    { value: '98%', label: 'Customer Satisfaction Rating' },
  ];

  const SERVICES = [
    {
      id: 'emergency-repair',
      number: '01',
      title: 'Urgent Leak & Burst Pipe Repair',
      category: 'Emergency',
      summary:
        'Rapid leak isolation, pressure testing, and durable PPR or copper pipe replacement to stop water damage fast across Abuja.',
      responseTime: 'Under 45 mins in Central Abuja',
    },
    {
      id: 'drain-clearing',
      number: '02',
      title: 'Drain Cleaning & Blockage Removal',
      category: 'Residential',
      summary:
        'High-pressure drain clearing, grease trap descaling, and inspection camera diagnostics for kitchen, bathroom, and main sewer lines.',
      responseTime: 'Same-day dispatch',
    },
    {
      id: 'complete-installations',
      number: '03',
      title: 'Complete Plumbing Installations',
      category: 'Residential',
      summary:
        'Full first-fix and second-fix piping for new builds and renovations, including concealed cisterns, mixers, and sanitary ware.',
      responseTime: 'Scheduled project timeline',
    },
    {
      id: 'borehole-tanks',
      number: '04',
      title: 'Borehole Pumps, Overhead Tanks & Filtration',
      category: 'Residential',
      summary:
        'Submersible pump servicing, float switch calibration, pressurized booster pumps, and whole-house sediment filtration setups.',
      responseTime: 'Same-day dispatch',
    },
    {
      id: 'water-heaters',
      number: '05',
      title: 'Water Heater & Boiler Servicing',
      category: 'Emergency',
      summary:
        'Thermostat diagnostics, heating element replacement, and pressure relief valve installation for electric and solar water heaters.',
      responseTime: 'Same-day dispatch',
    },
    {
      id: 'commercial-maintenance',
      number: '06',
      title: 'Commercial Facility Plumbing',
      category: 'Commercial',
      summary:
        'Preventive maintenance contracts for Abuja offices, hotels, clinics, and plazas with scheduled inspections and priority callouts.',
      responseTime: 'Priority SLA support',
    },
  ];

  const BLOG_POSTS = [
    {
      id: 'water-pressure-abuja',
      category: 'Maintenance',
      readTime: '4 min read',
      date: 'November 2026',
      title: 'How to Fix Low Water Pressure in Multi-Storey Abuja Homes',
      excerpt:
        'Undersized risers, sediment buildup, and failing check valves are the most common culprits behind weak upper-floor showers.',
      paragraphs: [
        'Many homes across Wuse, Gwarinpa, and Maitama rely on overhead storage tanks feeding two or three floors below. When upper-floor taps slow to a trickle while ground-floor taps run strong, the issue is almost always static head loss combined with partially blocked distribution lines.',
        'Before replacing fixtures, check the non-return valve near your booster pump and clean the mesh strainers built into angle valves and shower heads. Fine borehole silt gradually restricts flow inside 20mm risers.',
        'Installing a properly sized variable-speed booster pump with a pressure vessel stabilizes flow across all bathrooms simultaneously without putting excessive strain on pipe joints.',
      ],
    },
    {
      id: 'concealed-pipe-leaks',
      category: 'Diagnostics',
      readTime: '5 min read',
      date: 'October 2026',
      title: 'Early Signs of Concealed Wall & Slab Leaks Before Dampness Spreads',
      excerpt:
        'Catching hairline joint failures behind tiled walls early saves thousands in plaster, paint, and structural repairs.',
      paragraphs: [
        'Modern concealed plumbing keeps bathrooms sleek, but a loose threaded adapter or poorly fused PPR elbow behind tiles can drip quietly for weeks before blistering paint appears on the opposite wall.',
        'Watch for an unexplained drop in your overhead tank level overnight when no fixtures are in use, warm spots on tiled floors along hot-water runs, or a faint musty smell near skirting boards.',
        'Our Maiwanki technicians use acoustic and pressure-drop diagnostics to pinpoint the exact section of pipe so repairs require minimal wall opening.',
      ],
    },
    {
      id: 'overhead-tank-care',
      category: 'Water Quality',
      readTime: '3 min read',
      date: 'September 2026',
      title: 'When to Flush Overhead Storage Tanks and Borehole Sediment Filters',
      excerpt:
        'A six-month tank cleaning and cartridge schedule keeps residential water clear and protects bathroom mixers.',
      paragraphs: [
        'During the shift between rainy and dry seasons in Abuja, groundwater mineral and silt levels fluctuate. Without regular flushing, sediment settles at the base of overhead tanks and enters household lines.',
        'Draining and scrubbing storage tanks every six months—paired with inspecting float valves to prevent silent overflows—extends the lifespan of ceramic cartridge faucets and water heaters.',
        'If you notice reduced flow right after a tank refill, sediment may have entered the main outlet screen. Call or WhatsApp Maiwanki on 0810555768 for a complete tank wash and line purge.',
      ],
    },
  ];

  const FAQS = [
    {
      id: 'areas-covered',
      question: 'Which areas of Abuja does Maiwanki cover?',
      answer:
        'Our verified plumbing professionals operate across Abuja FCT, including Wuse, Wuse II, Maitama, Garki, Asokoro, Gwarinpa, Utako, Jabi, Jahi, Life Camp, Katampe, and Kubwa.',
    },
    {
      id: 'emergency-response',
      question: 'How fast can you respond to an urgent plumbing emergency?',
      answer:
        'We operate 24/7 for urgent burst pipes, major leaks, and blocked main drains. Call or WhatsApp 0810555768 anytime and our nearest Abuja dispatch technician is typically on site within 45 minutes.',
    },
    {
      id: 'upfront-pricing',
      question: 'Do you provide a quote before starting the plumbing work?',
      answer:
        'Yes. Whether you request a quote online or after an on-site inspection, you receive a clear breakdown of labor and materials before any work begins—no hidden charges.',
    },
    {
      id: 'warranty',
      question: 'Are Maiwanki repairs and installations guaranteed?',
      answer:
        'Every repair and new installation completed by Maiwanki carries a workmanship guarantee. We also use pressure-tested PPR, copper, and certified fittings built to last.',
    },
    {
      id: 'book-service',
      question: 'How do I book a plumber or request a quote?',
      answer:
        'Click "Request a Quote" or the WhatsApp button anywhere on this page, or call us directly at 0810555768 for immediate scheduling.',
    },
  ];

  const PAGE_LINKS = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'blogs', label: 'Blogs' },
  ];

  const SERVICE_CATEGORIES = ['All', 'Residential', 'Commercial', 'Emergency'];
  const BLOG_CATEGORIES = ['All', 'Maintenance', 'Diagnostics', 'Water Quality'];

  const ICONS = {
    phone: (cls = 'w-4 h-4') =>
      `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    phoneFilled: () =>
      `<svg style="width:14px;height:14px;fill:#0a0a0a;stroke:#0a0a0a" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    menu: `<svg style="width:20px;height:20px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    close: `<svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    closeLg: `<svg style="width:20px;height:20px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    shield: `<svg style="width:20px;height:20px;color:#D4960D" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
    clock: `<svg style="width:20px;height:20px;color:#D4960D" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    mapPin: (size = 16) =>
      `<svg style="width:${size}px;height:${size}px;color:#D4960D;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`,
    arrowUpRight: `<svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`,
    arrowRight: `<svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    chevronDown: (isOpen) =>
      `<svg class="faq-chevron${isOpen ? ' is-open' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
    checkCircle: `<svg style="width:40px;height:40px;color:#059669" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
    whatsapp: (size = 16) =>
      `<svg style="width:${size}px;height:${size}px;flex-shrink:0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.77 14.01c-.24.68-1.42 1.3-1.97 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.12.08.73-.17 1.41Z"/></svg>`,
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitialPage() {
    const hash = window.location.hash.replace('#', '');
    return VALID_PAGES.includes(hash) ? hash : 'home';
  }

  const state = {
    currentPage: getInitialPage(),
    mobileMenuOpen: false,
    serviceCategory: 'All',
    blogCategory: 'All',
    openFaqId: FAQS[0].id,
    selectedService: SERVICES[0].title,
    quoteSection: {
      fullName: '',
      phone: '',
      district: 'Wuse & Wuse II',
      service: SERVICES[0].title,
      details: '',
      submitted: false,
      error: '',
    },
    quoteModal: {
      open: false,
      fullName: '',
      phone: '',
      district: BUSINESS_INFO.serviceAreas[0],
      service: SERVICES[0].title,
      details: '',
      submitted: false,
      error: '',
    },
    selectedBlogPost: null,
  };

  function renderHeaderNav() {
    return `
      <div class="header-wrap container">
        <header class="header-row">
          <button type="button" class="brand-btn font-display" data-nav="home">
            ${BUSINESS_INFO.name}<span class="brand-dot">.</span>
          </button>

          <div class="desktop-capsule">
            <nav class="desktop-nav" aria-label="Primary Navigation">
              ${PAGE_LINKS.map((item) => {
                const isActive = state.currentPage === item.id;
                return `
                  <button
                    type="button"
                    data-nav="${item.id}"
                    ${isActive ? 'aria-current="page"' : ''}
                    class="nav-link-btn${isActive ? ' is-active' : ''}"
                  >
                    ${item.label}
                  </button>
                `;
              }).join('')}
            </nav>
            <button type="button" class="nav-quote-btn" data-open-quote="">
              Request a Quote
            </button>
          </div>

          <div class="mobile-controls">
            <button type="button" class="mobile-quote-btn" data-open-quote="">
              Request a Quote
            </button>
            <button
              type="button"
              class="mobile-menu-toggle"
              data-toggle-mobile-menu
              aria-expanded="${state.mobileMenuOpen}"
              aria-label="${state.mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}"
            >
              ${state.mobileMenuOpen ? ICONS.closeLg : ICONS.menu}
            </button>
          </div>
        </header>

        ${
          state.mobileMenuOpen
            ? `
          <div class="mobile-drawer">
            <nav class="mobile-drawer-nav" aria-label="Mobile Navigation">
              ${PAGE_LINKS.map((item) => {
                const isActive = state.currentPage === item.id;
                return `
                  <button
                    type="button"
                    data-nav="${item.id}"
                    ${isActive ? 'aria-current="page"' : ''}
                    class="mobile-nav-btn${isActive ? ' is-active' : ''}"
                  >
                    ${item.label}
                  </button>
                `;
              }).join('')}
            </nav>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  function renderHeroSection() {
    return `
      <section id="home" class="hero-section">
        ${renderHeaderNav()}

        <div class="hero-body container">
          <div class="hero-copy">
            <h1 class="hero-title font-display text-balance">
              Plumbing Done
              <br />
              Right, Every Time
            </h1>

            <p class="hero-subtitle">
              Fast, dependable plumbing solutions for homes and businesses in Abuja.
              From urgent repairs to complete system installations, Maiwanki
              delivers expert workmanship with lasting results.
            </p>

            <div class="hero-actions">
              <button type="button" class="btn-amber" data-open-quote="">
                Request a Quote
              </button>
              <a
                href="${BUSINESS_INFO.whatsappUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-whatsapp-dark"
              >
                ${ICONS.whatsapp(16)}
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        <div class="hero-stats-wrap container">
          <div class="hero-stats-grid">
            ${HERO_STATS.map(
              (stat) => `
              <div class="hero-stat-item">
                <div class="hero-stat-value font-display tabular-nums">${stat.value}</div>
                <div class="hero-stat-label">${stat.label}</div>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderPageBanner({ eyebrow, title, description }) {
    return `
      <section class="page-banner">
        ${renderHeaderNav()}
        <div class="page-banner-body container">
          <p class="page-banner-eyebrow">${eyebrow} · ${BUSINESS_INFO.location}</p>
          <h1 class="page-banner-title font-display text-balance">${title}</h1>
          <p class="page-banner-desc">${description}</p>
        </div>
      </section>
    `;
  }

  function renderAboutSection(showExtended = false) {
    return `
      <section id="about" class="section-white">
        <div class="container">
          <div class="about-grid">
            <div class="about-left">
              <p class="eyebrow">About Maiwanki</p>
              <h2 class="section-heading font-display text-balance">
                Trusted Abuja Plumbing Craftsmanship Since Day One
              </h2>
              <p class="about-copy">
                Based in Abuja, Maiwanki connects homeowners, facility managers, and commercial
                developers with vetted, experienced plumbers. Whether you are dealing with an urgent
                midnight burst pipe or planning a full multi-storey installation, our team arrives
                equipped to solve it right the first time.
              </p>

              ${
                showExtended
                  ? `
                <p class="about-copy-extended">
                  Every callout starts with clear communication and pressure-tested materials—PPR,
                  copper, and commercial-grade valves—backed by a workmanship guarantee across all
                  Federal Capital Territory districts.
                </p>
              `
                  : ''
              }

              <div class="about-actions">
                <button type="button" class="btn-amber btn-amber-sm" data-open-quote="">
                  Request a Quote
                </button>
                <a
                  href="${BUSINESS_INFO.whatsappUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-whatsapp-inline"
                >
                  ${ICONS.whatsapp(16)}
                  <span>WhatsApp 0810555768</span>
                </a>
                <a href="tel:${BUSINESS_INFO.phone}" class="inline-phone-link">
                  <span style="color:#D4960D;display:inline-flex">${ICONS.phone('w-4 h-4')}</span>
                  <span class="tabular-nums">${BUSINESS_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div class="about-right">
              <div class="about-cards">
                <div class="about-card">
                  ${ICONS.shield}
                  <h3 class="about-card-title font-display">Verified Local Technicians</h3>
                  <p class="about-card-desc">
                    Every Maiwanki specialist is background-checked, technically tested, and trained in
                    modern PPR, copper, and concealed sanitary systems.
                  </p>
                </div>

                <div class="about-card">
                  ${ICONS.clock}
                  <h3 class="about-card-title font-display">24/7 Abuja Emergency Dispatch</h3>
                  <p class="about-card-desc">
                    Rapid callout teams stationed across Wuse, Maitama, Garki, Asokoro, and Gwarinpa
                    mean help reaches you fast when water cannot wait.
                  </p>
                </div>

                <div class="about-card about-card-wide">
                  <div class="about-districts-head">
                    ${ICONS.mapPin(16)}
                    <h3 class="font-display">Active Service Districts Across FCT Abuja</h3>
                  </div>
                  <p class="about-card-desc">
                    ${BUSINESS_INFO.serviceAreas.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderServicesSection(showViewAll = false) {
    const filtered =
      state.serviceCategory === 'All'
        ? SERVICES
        : SERVICES.filter((s) => s.category === state.serviceCategory);

    return `
      <section id="services" class="section-muted">
        <div class="container">
          <div class="section-header-row">
            <div class="section-header-copy">
              <p class="eyebrow">Our Services</p>
              <h2 class="section-heading font-display text-balance">
                Complete Plumbing Solutions for Every Property
              </h2>
            </div>

            <div class="filter-tablist" role="tablist" aria-label="Filter plumbing services">
              ${SERVICE_CATEGORIES.map((cat) => {
                const active = state.serviceCategory === cat;
                return `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${active}"
                    data-service-cat="${cat}"
                    class="filter-tab${active ? ' is-active' : ''}"
                  >
                    ${cat}
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="services-grid">
            ${filtered
              .map(
                (service) => `
              <article class="service-card">
                <div>
                  <div class="service-meta">
                    <span class="service-num font-display tabular-nums">${service.number}.</span>
                    <span>${service.category} · ${service.responseTime}</span>
                  </div>
                  <h3 class="service-title font-display">${service.title}</h3>
                  <p class="service-summary">${service.summary}</p>
                </div>

                <div class="service-footer">
                  <button
                    type="button"
                    class="link-cta-btn"
                    data-open-quote="${escapeHtml(service.title)}"
                  >
                    <span>Request a Quote</span>
                    ${ICONS.arrowUpRight}
                  </button>
                </div>
              </article>
            `
              )
              .join('')}
          </div>

          ${
            showViewAll
              ? `
            <div class="section-center-cta">
              <button type="button" class="btn-outline-pill" data-nav="services">
                Explore Full Services Page
              </button>
            </div>
          `
              : ''
          }
        </div>
      </section>
    `;
  }

  function renderBlogsSection(showFilter = false, showViewAll = false) {
    const visible =
      state.blogCategory === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((p) => p.category === state.blogCategory);

    return `
      <section id="blogs" class="section-white">
        <div class="container">
          <div class="section-header-row">
            <div class="section-header-copy">
              <p class="eyebrow">Plumbing Journal</p>
              <h2 class="section-heading font-display text-balance">
                Practical Maintenance Guides for Abuja Homes
              </h2>
            </div>

            ${
              showFilter
                ? `
              <div class="filter-tablist filter-tablist-muted" role="tablist" aria-label="Filter plumbing articles">
                ${BLOG_CATEGORIES.map((cat) => {
                  const active = state.blogCategory === cat;
                  return `
                    <button
                      type="button"
                      role="tab"
                      aria-selected="${active}"
                      data-blog-cat="${cat}"
                      class="filter-tab${active ? ' is-active' : ''}"
                    >
                      ${cat}
                    </button>
                  `;
                }).join('')}
              </div>
            `
                : ''
            }
          </div>

          <div class="blogs-grid">
            ${visible
              .map(
                (post) => `
              <article class="blog-card">
                <div>
                  <div class="blog-meta">
                    <span class="blog-cat">${post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>${post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>${post.readTime}</span>
                  </div>
                  <h3 class="blog-title font-display">${post.title}</h3>
                  <p class="blog-excerpt">${post.excerpt}</p>
                </div>

                <div class="blog-footer">
                  <button type="button" class="link-cta-btn" data-open-blog="${post.id}">
                    <span>Read Article</span>
                    ${ICONS.arrowRight}
                  </button>
                </div>
              </article>
            `
              )
              .join('')}
          </div>

          ${
            showViewAll
              ? `
            <div class="section-center-cta section-center-cta-lg">
              <button type="button" class="btn-outline-pill" data-nav="blogs">
                Visit Plumbing Blog Page
              </button>
            </div>
          `
              : ''
          }
        </div>
      </section>
    `;
  }

  function renderFaqSection() {
    return `
      <section id="faqs" class="section-muted">
        <div class="container">
          <div class="faq-grid">
            <div class="faq-left">
              <p class="eyebrow">FAQ's</p>
              <h2 class="section-heading font-display text-balance">
                Frequently Asked Questions
              </h2>
              <p class="faq-intro">
                Answers on response times, Abuja districts covered, pricing transparency, and how to
                schedule a Maiwanki plumber.
              </p>
            </div>

            <div class="faq-right">
              <div class="faq-list">
                ${FAQS.map((item) => {
                  const isOpen = state.openFaqId === item.id;
                  return `
                    <div class="faq-item">
                      <button
                        type="button"
                        class="faq-trigger"
                        aria-expanded="${isOpen}"
                        data-faq-id="${item.id}"
                      >
                        <span class="faq-question font-display">${item.question}</span>
                        ${ICONS.chevronDown(isOpen)}
                      </button>
                      ${isOpen ? `<div class="faq-answer">${item.answer}</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderQuoteSection() {
    const q = state.quoteSection;
    return `
      <section id="quote" class="section-white-noborder">
        <div class="container">
          <div class="quote-box">
            <div class="quote-left">
              <div>
                <p class="eyebrow">Request a Quote</p>
                <h2 class="section-heading font-display text-balance">
                  Need a Plumber in Abuja Today?
                </h2>
                <p class="quote-desc">
                  Share your location and plumbing issue for an upfront estimate, or message us
                  instantly on WhatsApp for 24/7 dispatch.
                </p>
              </div>

              <div class="quote-contacts">
                <a href="tel:${BUSINESS_INFO.phone}" class="quote-phone-row">
                  <span class="quote-phone-badge">${ICONS.phone('w-4 h-4')}</span>
                  <span class="tabular-nums">${BUSINESS_INFO.phone}</span>
                </a>

                <div class="quote-loc-row">
                  <span class="quote-loc-badge">
                    <svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                  </span>
                  <span>${BUSINESS_INFO.location} · Serving all FCT Districts</span>
                </div>

                <div style="padding-top:0.5rem">
                  <a
                    href="${BUSINESS_INFO.whatsappUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-whatsapp-inline"
                  >
                    ${ICONS.whatsapp(16)}
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div class="quote-right">
              <div class="quote-form-card">
                ${
                  q.submitted
                    ? `
                  <div class="submitted-box">
                    ${ICONS.checkCircle}
                    <h3 class="submitted-title font-display">Quote Request Received</h3>
                    <p class="submitted-desc">
                      Thank you, <strong style="color:#171717">${escapeHtml(q.fullName)}</strong>.
                      Our Abuja dispatch coordinator will contact
                      <strong class="tabular-nums" style="color:#171717">${escapeHtml(q.phone)}</strong>
                      shortly regarding ${escapeHtml(q.service)} in ${escapeHtml(q.district)}.
                    </p>
                    <button type="button" class="btn-dark-pill" data-reset-quote-section>
                      Submit Another Request
                    </button>
                  </div>
                `
                    : `
                  <form id="inline-quote-form" novalidate class="form-stack">
                    <div class="form-row-2">
                      <div>
                        <label for="quote-name" class="form-label">Full Name</label>
                        <input
                          id="quote-name"
                          name="fullName"
                          type="text"
                          value="${escapeHtml(q.fullName)}"
                          placeholder="e.g. Ibrahim Musa"
                          class="form-input"
                        />
                      </div>
                      <div>
                        <label for="quote-phone" class="form-label">Phone Number</label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          value="${escapeHtml(q.phone)}"
                          placeholder="e.g. 0810555768"
                          class="form-input tabular-nums"
                        />
                      </div>
                    </div>

                    <div class="form-row-2">
                      <div>
                        <label for="quote-district" class="form-label">Abuja Location</label>
                        <select id="quote-district" name="district" class="form-input">
                          ${BUSINESS_INFO.serviceAreas
                            .map(
                              (area) =>
                                `<option value="${escapeHtml(area)}"${
                                  q.district === area ? ' selected' : ''
                                }>${escapeHtml(area)}</option>`
                            )
                            .join('')}
                        </select>
                      </div>
                      <div>
                        <label for="quote-service" class="form-label">Service Needed</label>
                        <select id="quote-service" name="service" class="form-input">
                          ${SERVICES.map(
                            (item) =>
                              `<option value="${escapeHtml(item.title)}"${
                                q.service === item.title ? ' selected' : ''
                              }>${escapeHtml(item.title)}</option>`
                          ).join('')}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label for="quote-details" class="form-label">Project or Issue Details</label>
                      <textarea
                        id="quote-details"
                        name="details"
                        rows="3"
                        placeholder="Briefly describe the leak, installation, or plumbing issue..."
                        class="form-input"
                      >${escapeHtml(q.details)}</textarea>
                    </div>

                    ${q.error ? `<p role="alert" class="form-error">${escapeHtml(q.error)}</p>` : ''}

                    <button type="submit" class="btn-submit-quote">
                      Request a Quote
                    </button>
                  </form>
                `
                }
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderMainContent() {
    if (state.currentPage === 'services') {
      return `
        ${renderPageBanner({
          eyebrow: 'Services',
          title: 'Plumbing Services Built for Abuja Homes & Businesses',
          description:
            'From urgent 45-minute emergency callouts to full multi-storey PPR installations and borehole pump maintenance.',
        })}
        ${renderServicesSection(false)}
        ${renderFaqSection()}
        ${renderQuoteSection()}
      `;
    }

    if (state.currentPage === 'about') {
      return `
        ${renderPageBanner({
          eyebrow: 'About Us',
          title: "Meet Maiwanki — Abuja's Dependable Plumbing Specialists",
          description:
            'Our verified technicians deliver clean, pressure-tested plumbing workmanship across every major FCT district.',
        })}
        ${renderAboutSection(true)}
        ${renderFaqSection()}
        ${renderQuoteSection()}
      `;
    }

    if (state.currentPage === 'blogs') {
      return `
        ${renderPageBanner({
          eyebrow: 'Blogs',
          title: 'Plumbing Guides, Diagnostics & Maintenance Tips',
          description:
            'Practical advice from our Abuja engineering team on water pressure, concealed leak detection, and borehole filtration.',
        })}
        ${renderBlogsSection(true, false)}
        ${renderQuoteSection()}
      `;
    }

    return `
      ${renderHeroSection()}
      ${renderAboutSection(false)}
      ${renderServicesSection(true)}
      ${renderBlogsSection(false, true)}
      ${renderFaqSection()}
      ${renderQuoteSection()}
    `;
  }

  function renderModals() {
    const blogModal = document.getElementById('blog-modal');
    if (state.selectedBlogPost) {
      const post = state.selectedBlogPost;
      blogModal.innerHTML = `
        <div class="modal-panel modal-panel-blog" data-stop-propagation>
          <div class="modal-header">
            <div class="blog-meta">
              <span style="font-weight:600;color:#262626">${post.category}</span>
              <span aria-hidden="true">·</span>
              <span>${post.date}</span>
              <span aria-hidden="true">·</span>
              <span>${post.readTime}</span>
            </div>
            <button type="button" class="modal-close-btn" data-close-blog aria-label="Close article">
              ${ICONS.close}
            </button>
          </div>
          <h3 id="blog-modal-title" class="modal-blog-title font-display">${post.title}</h3>
          <div class="modal-blog-body">
            ${post.paragraphs.map((p) => `<p>${p}</p>`).join('')}
          </div>
          <div class="modal-blog-footer">
            <span style="font-size:0.875rem;font-weight:500;color:#525252">
              Need help with this issue in Abuja?
            </span>
            <a
              href="${BUSINESS_INFO.whatsappUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-whatsapp-inline"
            >
              ${ICONS.whatsapp(16)}
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      `;
      blogModal.hidden = false;
    } else {
      blogModal.hidden = true;
      blogModal.innerHTML = '';
    }

    const quoteModal = document.getElementById('quote-modal');
    const qm = state.quoteModal;
    if (qm.open) {
      quoteModal.innerHTML = `
        <div class="modal-panel" data-stop-propagation>
          <div class="modal-header">
            <div>
              <p class="modal-eyebrow">${BUSINESS_INFO.name} · ${BUSINESS_INFO.location}</p>
              <h3 id="quote-modal-title" class="modal-title font-display">Request a Quote</h3>
            </div>
            <button type="button" class="modal-close-btn" data-close-quote-modal aria-label="Close quote modal">
              ${ICONS.close}
            </button>
          </div>

          ${
            qm.submitted
              ? `
            <div style="padding:2rem 0">
              ${ICONS.checkCircle}
              <h4 class="font-display" style="margin-top:1rem;font-size:1.25rem;font-weight:700;color:#0a0a0a">
                Request Submitted
              </h4>
              <p style="margin-top:0.5rem;font-size:0.875rem;line-height:1.625;color:#525252">
                Thank you, ${escapeHtml(qm.fullName)}. A Maiwanki specialist in Abuja will reach out to
                <strong class="tabular-nums" style="color:#171717">${escapeHtml(qm.phone)}</strong> shortly.
                For urgent issues, call
                <a href="tel:${BUSINESS_INFO.phone}" class="tabular-nums" style="font-weight:600;color:#0a0a0a;text-decoration:underline">${BUSINESS_INFO.phone}</a>.
              </p>
              <button type="button" class="btn-dark-pill" data-close-quote-modal>Done</button>
            </div>
          `
              : `
            <form id="modal-quote-form" novalidate class="form-stack form-stack-compact">
              <div>
                <label for="modal-name" class="form-label">Full Name</label>
                <input
                  id="modal-name"
                  name="fullName"
                  type="text"
                  value="${escapeHtml(qm.fullName)}"
                  placeholder="Your full name"
                  class="form-input"
                />
              </div>

              <div class="form-row-2 form-row-2-compact">
                <div>
                  <label for="modal-phone" class="form-label">Phone Number</label>
                  <input
                    id="modal-phone"
                    name="phone"
                    type="tel"
                    value="${escapeHtml(qm.phone)}"
                    placeholder="0810555768"
                    class="form-input tabular-nums"
                  />
                </div>
                <div>
                  <label for="modal-district" class="form-label">Abuja District</label>
                  <select id="modal-district" name="district" class="form-input">
                    ${BUSINESS_INFO.serviceAreas
                      .map(
                        (area) =>
                          `<option value="${escapeHtml(area)}"${
                            qm.district === area ? ' selected' : ''
                          }>${escapeHtml(area)}</option>`
                      )
                      .join('')}
                  </select>
                </div>
              </div>

              <div>
                <label for="modal-service" class="form-label">Service Required</label>
                <select id="modal-service" name="service" class="form-input">
                  ${SERVICES.map(
                    (item) =>
                      `<option value="${escapeHtml(item.title)}"${
                        qm.service === item.title ? ' selected' : ''
                      }>${escapeHtml(item.title)}</option>`
                  ).join('')}
                </select>
              </div>

              <div>
                <label for="modal-details" class="form-label">Details (Optional)</label>
                <textarea
                  id="modal-details"
                  name="details"
                  rows="2"
                  placeholder="Describe what needs fixing or installing..."
                  class="form-input"
                >${escapeHtml(qm.details)}</textarea>
              </div>

              ${qm.error ? `<p role="alert" class="form-error">${escapeHtml(qm.error)}</p>` : ''}

              <div class="modal-quote-actions">
                <a href="tel:${BUSINESS_INFO.phone}" class="modal-call-link">
                  <span style="color:#D4960D;display:inline-flex">${ICONS.phone('w-3.5 h-3.5')}</span>
                  <span class="tabular-nums">Call ${BUSINESS_INFO.phone}</span>
                </a>
                <button type="submit" class="btn-amber-modal">Submit Request</button>
              </div>
            </form>
          `
          }
        </div>
      `;
      quoteModal.hidden = false;
    } else {
      quoteModal.hidden = true;
      quoteModal.innerHTML = '';
    }
  }

  function renderApp() {
    const mainEl = document.getElementById('page-main');
    if (mainEl) {
      mainEl.innerHTML = renderMainContent();
    }
    renderModals();
  }

  function navigateTo(page) {
    if (!VALID_PAGES.includes(page)) return;
    state.currentPage = page;
    state.mobileMenuOpen = false;
    window.history.pushState(null, '', `#${page}`);
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openQuoteModal(serviceTitle) {
    if (serviceTitle) {
      state.selectedService = serviceTitle;
      state.quoteModal.service = serviceTitle;
      state.quoteSection.service = serviceTitle;
    }
    state.quoteModal.open = true;
    state.quoteModal.submitted = false;
    state.quoteModal.error = '';
    renderModals();
  }

  function closeQuoteModal() {
    state.quoteModal.open = false;
    state.quoteModal.submitted = false;
    state.quoteModal.error = '';
    renderModals();
  }

  function validateQuote(fullName, phone) {
    const cleanedPhone = phone.replace(/\s+/g, '');
    if (!fullName.trim()) return 'Please enter your full name.';
    if (!/^\+?\d{7,15}$/.test(cleanedPhone)) return 'Please enter a valid phone number.';
    return '';
  }

  function bindGlobalEvents() {
    document.addEventListener('click', (event) => {
      const target = event.target;

      const navBtn = target.closest('[data-nav]');
      if (navBtn) {
        navigateTo(navBtn.getAttribute('data-nav'));
        return;
      }

      if (target.closest('[data-toggle-mobile-menu]')) {
        state.mobileMenuOpen = !state.mobileMenuOpen;
        renderApp();
        return;
      }

      const quoteBtn = target.closest('[data-open-quote]');
      if (quoteBtn) {
        const svc = quoteBtn.getAttribute('data-open-quote') || undefined;
        openQuoteModal(svc);
        return;
      }

      const serviceCatBtn = target.closest('[data-service-cat]');
      if (serviceCatBtn) {
        state.serviceCategory = serviceCatBtn.getAttribute('data-service-cat');
        renderApp();
        return;
      }

      const blogCatBtn = target.closest('[data-blog-cat]');
      if (blogCatBtn) {
        state.blogCategory = blogCatBtn.getAttribute('data-blog-cat');
        renderApp();
        return;
      }

      const faqBtn = target.closest('[data-faq-id]');
      if (faqBtn) {
        const id = faqBtn.getAttribute('data-faq-id');
        state.openFaqId = state.openFaqId === id ? null : id;
        renderApp();
        return;
      }

      const blogBtn = target.closest('[data-open-blog]');
      if (blogBtn) {
        const postId = blogBtn.getAttribute('data-open-blog');
        state.selectedBlogPost = BLOG_POSTS.find((p) => p.id === postId) || null;
        renderModals();
        return;
      }

      if (target.closest('[data-close-blog]') || (target.id === 'blog-modal')) {
        state.selectedBlogPost = null;
        renderModals();
        return;
      }

      if (target.closest('[data-close-quote-modal]') || (target.id === 'quote-modal')) {
        closeQuoteModal();
        return;
      }

      if (target.closest('[data-reset-quote-section]')) {
        state.quoteSection.submitted = false;
        state.quoteSection.details = '';
        renderApp();
      }
    });

    document.addEventListener('input', (event) => {
      const el = event.target;
      const form = el.closest('form');
      if (!form) return;

      if (form.id === 'inline-quote-form' && el.name) {
        state.quoteSection[el.name] = el.value;
      } else if (form.id === 'modal-quote-form' && el.name) {
        state.quoteModal[el.name] = el.value;
      }
    });

    document.addEventListener('submit', (event) => {
      const form = event.target;
      if (form.id === 'inline-quote-form') {
        event.preventDefault();
        const err = validateQuote(state.quoteSection.fullName, state.quoteSection.phone);
        if (err) {
          state.quoteSection.error = err;
          renderApp();
          return;
        }
        state.quoteSection.error = '';
        state.quoteSection.submitted = true;
        renderApp();
      } else if (form.id === 'modal-quote-form') {
        event.preventDefault();
        const cleanedPhone = state.quoteModal.phone.replace(/\s+/g, '');
        if (!state.quoteModal.fullName.trim()) {
          state.quoteModal.error = 'Please enter your name.';
          renderModals();
          return;
        }
        if (!/^\+?\d{7,15}$/.test(cleanedPhone)) {
          state.quoteModal.error = 'Please enter a valid phone number.';
          renderModals();
          return;
        }
        state.quoteModal.error = '';
        state.quoteModal.submitted = true;
        renderModals();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (state.selectedBlogPost) {
          state.selectedBlogPost = null;
          renderModals();
        } else if (state.quoteModal.open) {
          closeQuoteModal();
        }
      }
    });

    window.addEventListener('hashchange', () => {
      const next = window.location.hash.replace('#', '');
      if (VALID_PAGES.includes(next)) {
        state.currentPage = next;
        state.mobileMenuOpen = false;
        renderApp();
      }
    });
  }

  function initScrollAnimation() {
    const FRAME_COUNT = 300;
    const CONCURRENCY = 10;
    const DAMPING_SPEED = 14;

    const canvas = document.getElementById('frame-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });

    const frames = new Array(FRAME_COUNT);
    const ready = new Uint8Array(FRAME_COUNT);

    let canvasWidth = 0;
    let canvasHeight = 0;
    let targetFrame = 0;
    let currentFrame = 0;
    let renderedIndex = -1;
    let rafId = 0;
    let lastTimestamp = 0;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    function frameUrl(index) {
      const num = String(index + 1).padStart(4, '0');
      return `frames/frame_${num}.jpg`;
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width * dpr));
      const nextHeight = Math.max(1, Math.round(rect.height * dpr));

      if (nextWidth !== canvasWidth || nextHeight !== canvasHeight) {
        canvasWidth = nextWidth;
        canvasHeight = nextHeight;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        renderFrame(Math.round(currentFrame), true);
      }
    }

    function findNearestReady(index) {
      if (ready[index]) return index;
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const left = index - offset;
        if (left >= 0 && ready[left]) return left;
        const right = index + offset;
        if (right < FRAME_COUNT && ready[right]) return right;
      }
      return -1;
    }

    function drawImageCover(img) {
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;

      const scale = Math.max(canvasWidth / iw, canvasHeight / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (canvasWidth - dw) * 0.5;
      const dy = (canvasHeight - dh) * 0.5;

      ctx.drawImage(img, dx, dy, dw, dh);
    }

    function renderFrame(desiredIndex, force = false) {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, desiredIndex));
      const bestIndex = findNearestReady(clamped);
      if (bestIndex === -1) return;
      if (!force && bestIndex === renderedIndex) return;

      drawImageCover(frames[bestIndex]);
      renderedIndex = bestIndex;
    }

    function getTargetFrame() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollTop = Math.max(0, Math.min(maxScroll, window.scrollY));
      return (scrollTop / maxScroll) * (FRAME_COUNT - 1);
    }

    function tick(timestamp) {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;

      if (reducedMotionQuery.matches) {
        currentFrame = targetFrame;
      } else {
        const blend = 1 - Math.exp(-DAMPING_SPEED * dt);
        currentFrame += (targetFrame - currentFrame) * blend;
        if (Math.abs(targetFrame - currentFrame) < 0.002) {
          currentFrame = targetFrame;
        }
      }

      renderFrame(Math.round(currentFrame));

      if (currentFrame !== targetFrame) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTimestamp = 0;
      }
    }

    function scheduleTick() {
      if (!rafId) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function onScrollOrLayoutChange() {
      targetFrame = getTargetFrame();
      scheduleTick();
    }

    function buildLoadOrder() {
      const order = [];
      const seen = new Uint8Array(FRAME_COUNT);
      const push = (idx) => {
        if (idx >= 0 && idx < FRAME_COUNT && !seen[idx]) {
          seen[idx] = 1;
          order.push(idx);
        }
      };
      push(0);
      push(FRAME_COUNT - 1);
      for (let i = 0; i < FRAME_COUNT; i += 16) push(i);
      for (let i = 0; i < FRAME_COUNT; i += 4) push(i);
      for (let i = 0; i < FRAME_COUNT; i++) push(i);
      return order;
    }

    function loadFrame(index) {
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = frameUrl(index);

        const finalize = () => {
          frames[index] = img;
          ready[index] = 1;
          const desired = Math.round(currentFrame);
          if (renderedIndex === -1 || Math.abs(index - desired) < Math.abs(renderedIndex - desired)) {
            renderFrame(desired, true);
          }
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(finalize, finalize);
          } else {
            finalize();
          }
        };

        img.onerror = () => resolve();
      });
    }

    function preloadFrames() {
      const queue = buildLoadOrder();
      let cursor = 0;
      async function worker() {
        while (cursor < queue.length) {
          const idx = queue[cursor++];
          await loadFrame(idx);
        }
      }
      for (let i = 0; i < CONCURRENCY; i++) {
        worker();
      }
    }

    targetFrame = getTargetFrame();
    currentFrame = targetFrame;
    resizeCanvas();
    preloadFrames();

    window.addEventListener('scroll', onScrollOrLayoutChange, { passive: true });
    window.addEventListener(
      'resize',
      () => {
        resizeCanvas();
        onScrollOrLayoutChange();
      },
      { passive: true }
    );

    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(onScrollOrLayoutChange);
      ro.observe(document.body);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
    bindGlobalEvents();
    renderApp();
    initScrollAnimation();
  });
})();

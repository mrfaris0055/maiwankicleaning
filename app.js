(() => {
  'use strict';

  const VALID_PAGES = ['home', 'services', 'about', 'blogs'];

  const BUSINESS_INFO = {
    legalName: 'Maiwanki Cleaning & Facility Management Services Ltd',
    name: 'Maiwanki Cleaning',
    phone: '+234 810 555 5768',
    phoneHref: '+2348105555768',
    altPhone: '+234 810 333 3143',
    altPhoneHref: '+2348103333143',
    whatsappNumber: '2348105555768',
    whatsappUrl:
      'https://wa.me/2348105555768?text=Hello%20Maiwanki%20Cleaning%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service.',
    email: 'maiwankicleaning@gmail.com',
    location: 'Off Lugbe Express Way, Abuja, Nigeria',
    shortLocation: 'Abuja & Kano',
    workingHours: 'Hours: TBD',
    instagramUrl: 'https://instagram.com/maiwankicleaning',
    facebookUrl: 'https://facebook.com/Maiwankicleaning',
    serviceAreas: [
      'Lugbe & Airport Road, Abuja',
      'Wuse, Maitama & Garki, Abuja',
      'Asokoro, Gwarinpa & Jabi, Abuja',
      'Kano (Scheduled Bookings)',
    ],
  };

  /* Client-confirmed highlights only — no invented statistics */
  const HERO_HIGHLIGHTS = [
    { value: 'Abuja & Kano', label: 'Off Lugbe Express Way & Kano Bookings' },
    { value: 'Home & Office', label: 'Residential & Commercial Cleaning' },
    { value: 'Carpet & Sofa', label: 'Deep Upholstery & Fabric Care' },
    { value: 'Fumigation', label: 'Targeted Pest Control Services' },
  ];

  const SERVICES = [
    {
      id: 'carpet-upholstery',
      number: '01',
      title: 'Carpet and Upholstery Cleaning',
      category: 'Carpet & Upholstery',
      summary:
        'Deep extraction and stain treatment for carpets, fabric sofas, dining chairs, and rugs to lift embedded dust and odors.',
      responseTime: 'Abuja & Kano',
      image: 'images/services/carpet-upholstery.jpg',
      imageWidth: 1376,
      imageHeight: 768,
      imageAlt: 'Cleaning specialist deep-extracting a beige fabric sofa and woven carpet in Abuja',
    },
    {
      id: 'home-cleaning',
      number: '02',
      title: 'Home and Commercial Cleaning',
      category: 'Home & Commercial',
      summary:
        'Thorough residential and commercial cleaning for apartments, houses, offices, and facility spaces with trained staff.',
      responseTime: 'Abuja & Kano',
      image: 'images/services/home-commercial.jpg',
      imageWidth: 1376,
      imageHeight: 768,
      imageAlt: 'Uniformed cleaner wiping a marble kitchen countertop in a bright home in Abuja',
    },
    {
      id: 'fumigation-pest',
      number: '03',
      title: 'Fumigation and Pest Control',
      category: 'Fumigation',
      summary:
        'Targeted indoor and perimeter fumigation and pest control treatments for homes, offices, warehouses, and compounds.',
      responseTime: 'Abuja & Kano',
    },
    {
      id: 'sofa-mattress-care',
      number: '04',
      title: 'Sofa, Rug & Mattress Extraction',
      category: 'Carpet & Upholstery',
      summary:
        'Fabric-safe upholstery refresh designed to remove surface spots, allergens, and buildup from lounges and bedrooms.',
      responseTime: 'Scheduled visit',
      image: 'images/services/sofa-extraction.jpg',
      imageWidth: 1280,
      imageHeight: 720,
      imageAlt: 'Freshly cleaned cream sectional sofa and sunlit hardwood living room floor',
    },
    {
      id: 'facility-management',
      number: '05',
      title: 'Facility & Office Cleaning Plans',
      category: 'Home & Commercial',
      summary:
        'Ongoing cleaning and facility upkeep for Abuja workplaces, plazas, clinics, and commercial buildings.',
      responseTime: 'Custom schedule',
      image: 'images/services/facility-office.jpg',
      imageWidth: 1376,
      imageHeight: 768,
      imageAlt: 'Commercial facility cleaner detailing a wooden conference table in a modern office',
    },
    {
      id: 'post-renovation-clean',
      number: '06',
      title: 'Deep Move-In & Post-Renovation Cleaning',
      category: 'Home & Commercial',
      summary:
        'Detailed dust removal, floor scrubbing, kitchen and bathroom wipe-downs, and fumigation prep before move-in.',
      responseTime: 'Abuja & Kano',
      image: 'images/services/post-renovation.jpg',
      imageWidth: 1376,
      imageHeight: 768,
      imageAlt: 'Cleaner polishing hardwood floors and window sills in a newly finished apartment',
    },
  ];

  const HOW_IT_WORKS_STEPS = [
    {
      number: '01',
      title: 'Request a Quote',
      description:
        'Select your service and area in our quick quote form or message us directly on WhatsApp at +234 810 555 5768.',
    },
    {
      number: '02',
      title: 'Confirm Your Booking',
      description:
        'We review your home, office, upholstery, or fumigation scope and confirm a convenient appointment time in Abuja or Kano.',
    },
    {
      number: '03',
      title: 'Spotless Delivery',
      description:
        'Our Maiwanki Cleaning team arrives equipped to clean, treat upholstery, or fumigate your space with care.',
    },
  ];

  /* Client-confirmed trust items only — unconfirmed claims flagged for client confirmation */
  const TRUST_ITEMS = [
    { label: 'Abuja & Kano Bookings', icon: 'mapPin' },
    { label: 'Home, Office & Facility Care', icon: 'shield' },
    { label: 'Carpet, Sofa & Fumigation', icon: 'sparkles' },
    { label: 'Direct Phone & WhatsApp', icon: 'phone' },
  ];

  const BLOG_POSTS = [
    {
      id: 'carpet-upholstery-care',
      category: 'Upholstery Care',
      readTime: '4 min read',
      date: 'November 2026',
      title: 'How to Keep Carpets and Sofas Fresh Between Deep Cleanings',
      excerpt:
        'Regular vacuuming, prompt spill blotting, and periodic professional extraction keep upholstery looking clean longer.',
      paragraphs: [
        'Daily foot traffic and fine dust along busy routes like Lugbe Express Way quickly settle deep into carpet fibers and sofa cushions.',
        'Blotting spills early instead of scrubbing protects fabric weave and prevents stains from setting deeper into foam padding.',
        'Scheduling Carpet and Upholstery Cleaning with Maiwanki Cleaning restores freshness across living rooms, offices, and waiting areas.',
      ],
    },
    {
      id: 'home-commercial-checklist',
      category: 'Cleaning Tips',
      readTime: '5 min read',
      date: 'October 2026',
      title: 'Preparing Your Home or Office for a Full Deep Cleaning Session',
      excerpt:
        'Clearing small items and flagging priority rooms helps our cleaning team work faster and reach every corner.',
      paragraphs: [
        'Whether booking a residence in Abuja or a commercial space in Kano, clearing desk surfaces and fragile items lets cleaners focus directly on deep surface care.',
        'Pointing out high-touch fixtures, kitchen grease zones, or guest restrooms ensures your priorities are handled first.',
        'Reach Maiwanki Cleaning on +234 810 555 5768 or maiwankicleaning@gmail.com to arrange a tailored checklist.',
      ],
    },
    {
      id: 'fumigation-preparation',
      category: 'Pest Control',
      readTime: '3 min read',
      date: 'September 2026',
      title: 'Simple Steps Before and After Fumigation & Pest Control',
      excerpt:
        'Covering food items, clearing perimeter corners, and airing rooms afterward keeps treatments safe and effective.',
      paragraphs: [
        'Before a fumigation appointment, seal dry food containers, clear under-sink cabinets, and ensure access to dark storage corners.',
        'Allowing recommended ventilation time after treatment ensures kitchens, bedrooms, and office spaces are comfortable before re-entry.',
        'Message Maiwanki Cleaning on WhatsApp (+234 810 555 5768) to coordinate fumigation alongside deep cleaning.',
      ],
    },
  ];

  /* Native <details>/<summary> FAQ items covering pricing, booking time, products, service areas, cancellation */
  const FAQS = [
    {
      id: 'pricing',
      question: 'How is pricing calculated for cleaning and fumigation?',
      answer:
        'Pricing depends on the service (Home & Commercial Cleaning, Carpet & Upholstery Cleaning, or Fumigation & Pest Control) and the size of your space. Share your details on the quote form or WhatsApp for a clear upfront estimate.',
    },
    {
      id: 'booking-time',
      question: 'When can I book and how much notice do you need?',
      answer:
        'You can request a booking anytime via WhatsApp (+234 810 555 5768) or email (maiwankicleaning@gmail.com). Advance scheduling is recommended for Kano visits and large commercial projects.',
    },
    {
      id: 'products-used',
      question: 'What cleaning equipment and products do you use?',
      answer:
        'Our team uses upholstery-safe cleaners, commercial extraction machines, and targeted pest-control treatments matched to each surface type. Let us know about any sensitivities when booking.',
    },
    {
      id: 'service-areas',
      question: 'Which areas do you cover?',
      answer:
        'We are based Off Lugbe Express Way in Abuja, Nigeria, serving residential and commercial clients across Abuja, and we also take bookings in Kano.',
    },
    {
      id: 'cancellation',
      question: 'What is your rescheduling or cancellation policy?',
      answer:
        'If your plans change, please call +234 810 555 5768 or message us on WhatsApp as early as possible before your scheduled visit so we can adjust your booking.',
    },
  ];

  const PAGE_LINKS = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'blogs', label: 'Blogs' },
  ];

  const SERVICE_CATEGORIES = ['All', 'Home & Commercial', 'Carpet & Upholstery', 'Fumigation'];
  const BLOG_CATEGORIES = ['All', 'Cleaning Tips', 'Upholstery Care', 'Pest Control'];

  const ICONS = {
    phone: (cls = 'w-4 h-4') =>
      `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    mail: `<svg style="width:16px;height:16px;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    menu: `<svg style="width:20px;height:20px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    close: `<svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    closeLg: `<svg style="width:20px;height:20px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    shield: `<svg style="width:20px;height:20px;color:#D4960D;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
    clock: `<svg style="width:20px;height:20px;color:#D4960D;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    sparkles: `<svg style="width:20px;height:20px;color:#D4960D;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
    clipboard: `<svg style="width:20px;height:20px;color:#D4960D;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>`,
    mapPin: (size = 16) =>
      `<svg style="width:${size}px;height:${size}px;color:#D4960D;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`,
    arrowUpRight: `<svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`,
    arrowRight: `<svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    chevronDown: `<svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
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

  function buildWhatsAppQuoteUrl({ fullName, service, area, phone }) {
    const message = [
      `Hello ${BUSINESS_INFO.name}, I would like to book a cleaning service.`,
      `Name: ${fullName.trim()}`,
      `Service: ${service}`,
      `Area: ${area}`,
      `Phone: ${phone.trim()}`,
    ].join('\n');
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  const PAGE_URLS = {
    home: 'index.html',
    services: 'services.html',
    about: 'about.html',
    blogs: 'blogs.html',
  };

  function getInitialPage() {
    const bodyPage = document.body && document.body.dataset ? document.body.dataset.page : '';
    if (VALID_PAGES.includes(bodyPage)) return bodyPage;
    const hash = window.location.hash.replace('#', '');
    return VALID_PAGES.includes(hash) ? hash : 'home';
  }

  const state = {
    currentPage: getInitialPage(),
    mobileMenuOpen: false,
    serviceCategory: 'All',
    blogCategory: 'All',
    selectedService: SERVICES[0].title,
    quoteSection: {
      fullName: '',
      phone: '',
      area: BUSINESS_INFO.serviceAreas[0],
      service: SERVICES[0].title,
      submitted: false,
      waHref: BUSINESS_INFO.whatsappUrl,
      error: '',
    },
    quoteModal: {
      open: false,
      fullName: '',
      phone: '',
      area: BUSINESS_INFO.serviceAreas[0],
      service: SERVICES[0].title,
      submitted: false,
      waHref: BUSINESS_INFO.whatsappUrl,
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
            <a href="#quote" class="nav-quote-btn">
              Request a Quote
            </a>
          </div>

          <div class="mobile-controls">
            <a href="#quote" class="mobile-quote-btn">
              Request a Quote
            </a>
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
              Spotless Spaces
              <br />
              Cleaned, Every Time
            </h1>

            <p class="hero-subtitle">
              Reliable carpet and upholstery cleaning, home and commercial cleaning,
              and fumigation across Abuja and Kano by Maiwanki Cleaning &amp; Facility
              Management Services Ltd.
            </p>

            <div class="hero-actions">
              <a href="#quote" class="btn-amber">
                Request a Quote
              </a>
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
            ${HERO_HIGHLIGHTS.map(
              (stat) => `
              <div class="hero-stat-item">
                <div class="hero-stat-value font-display">${stat.value}</div>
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
          <p class="page-banner-eyebrow">${eyebrow} · ${BUSINESS_INFO.shortLocation}</p>
          <h1 class="page-banner-title font-display text-balance">${title}</h1>
          <p class="page-banner-desc">${description}</p>
        </div>
      </section>
    `;
  }

  function renderAboutSection(showExtended = false) {
    return `
      <section id="about" class="section-white">
        <div class="container reveal-on-scroll">
          <div class="about-grid">
            <div class="about-left">
              <p class="eyebrow">About ${BUSINESS_INFO.name}</p>
              <h2 class="section-heading font-display text-balance">
                ${BUSINESS_INFO.legalName}
              </h2>
              <p class="about-copy">
                Located at ${BUSINESS_INFO.location}, ${BUSINESS_INFO.name} provides carpet and
                upholstery cleaning, home and commercial cleaning, and fumigation and pest control
                across Abuja—and also takes scheduled bookings in Kano.
              </p>

              ${
                showExtended
                  ? `
                <p class="about-copy-extended">
                  Contact our team directly by phone (+234 810 555 5768 or +234 810 333 3143),
                  WhatsApp, or email at ${BUSINESS_INFO.email} to arrange residential or commercial
                  cleaning tailored to your property.
                </p>
              `
                  : ''
              }

              <div class="about-actions">
                <a href="#quote" class="btn-amber btn-amber-sm">
                  Request a Quote
                </a>
                <a
                  href="${BUSINESS_INFO.whatsappUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-whatsapp-inline"
                >
                  ${ICONS.whatsapp(16)}
                  <span>WhatsApp ${BUSINESS_INFO.phone}</span>
                </a>
                <a href="tel:${BUSINESS_INFO.phoneHref}" class="inline-phone-link">
                  <span style="color:#D4960D;display:inline-flex">${ICONS.phone('w-4 h-4')}</span>
                  <span class="tabular-nums">${BUSINESS_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div class="about-right">
              <div class="about-cards">
                <div class="about-card">
                  ${ICONS.shield}
                  <h3 class="about-card-title font-display">Cleaning &amp; Facility Care</h3>
                  <p class="about-card-desc">
                    Dedicated residential and commercial cleaning, deep carpet and upholstery care,
                    and targeted fumigation and pest control services.
                  </p>
                </div>

                <div class="about-card">
                  ${ICONS.clock}
                  <h3 class="about-card-title font-display">Direct Phone &amp; Email</h3>
                  <p class="about-card-desc">
                    Call ${BUSINESS_INFO.phone} (alt: ${BUSINESS_INFO.altPhone}) or email
                    ${BUSINESS_INFO.email} to schedule your visit.
                  </p>
                </div>

                <div class="about-card about-card-wide">
                  <div class="about-districts-head">
                    ${ICONS.mapPin(16)}
                    <h3 class="font-display">Abuja Base &amp; Kano Bookings</h3>
                  </div>
                  <p class="about-card-desc">
                    ${BUSINESS_INFO.location} · Serving ${BUSINESS_INFO.serviceAreas.join(' · ')}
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
        <div class="container reveal-on-scroll">
          <div class="section-header-row">
            <div class="section-header-copy">
              <p class="eyebrow">Our Services</p>
              <h2 class="section-heading font-display text-balance">
                Cleaning, Upholstery &amp; Fumigation Solutions
              </h2>
            </div>

            <div class="filter-tablist" role="tablist" aria-label="Filter cleaning services">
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
                  <div class="service-card-media">
                    ${
                      service.image
                        ? `<img
                            src="${service.image}"
                            alt="${escapeHtml(service.imageAlt)}"
                            width="${service.imageWidth}"
                            height="${service.imageHeight}"
                            loading="lazy"
                            class="service-card-img"
                          />`
                        : `<div class="service-card-placeholder" role="img" aria-label="${escapeHtml(service.title)}">
                            ${ICONS.shield}
                            <span>${escapeHtml(service.title)}</span>
                          </div>`
                    }
                  </div>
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

  /* NEW (a): How It Works — 3 steps after Services */
  function renderHowItWorksSection() {
    const stepIcons = [ICONS.clipboard, ICONS.clock, ICONS.sparkles];
    return `
      <section id="how-it-works" class="section-white">
        <div class="container reveal-on-scroll">
          <div class="section-header-copy">
            <p class="eyebrow">How It Works</p>
            <h2 class="section-heading font-display text-balance">
              Simple 3-Step Booking Process
            </h2>
          </div>

          <div class="steps-grid">
            ${HOW_IT_WORKS_STEPS.map(
              (step, idx) => `
              <article class="about-card">
                <div class="service-meta">
                  <span class="service-num font-display tabular-nums">${step.number}.</span>
                  ${stepIcons[idx]}
                </div>
                <h3 class="about-card-title font-display">${step.title}</h3>
                <p class="about-card-desc">${step.description}</p>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* NEW (b): Trust Bar — client-confirmed items only, zero invented numbers */
  function renderTrustBarSection() {
    const iconMap = {
      mapPin: ICONS.mapPin(20),
      shield: ICONS.shield,
      sparkles: ICONS.sparkles,
      phone: `<span style="color:#D4960D;display:inline-flex">${ICONS.phone('w-5 h-5')}</span>`,
    };
    return `
      <!-- [CONFIRM WITH CLIENT: confirm if claims like Insured staff, Same-day booking, Satisfaction guarantee, Eco-friendly products should replace these items] -->
      <section id="trust-bar" class="trust-section" aria-label="Service Highlights">
        <div class="container reveal-on-scroll">
          <div class="trust-grid">
            ${TRUST_ITEMS.map(
              (item) => `
              <div class="trust-item">
                ${iconMap[item.icon]}
                <span class="trust-label">${item.label}</span>
              </div>
            `
            ).join('')}
          </div>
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
        <div class="container reveal-on-scroll">
          <div class="section-header-row">
            <div class="section-header-copy">
              <p class="eyebrow">Cleaning Journal</p>
              <h2 class="section-heading font-display text-balance">
                Practical Care Guides for Homes &amp; Offices
              </h2>
            </div>

            ${
              showFilter
                ? `
              <div class="filter-tablist filter-tablist-muted" role="tablist" aria-label="Filter cleaning articles">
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
                Visit Cleaning Blog Page
              </button>
            </div>
          `
              : ''
          }
        </div>
      </section>
    `;
  }

  /* NEW (c): Testimonials — hidden until real client reviews are supplied */
  function renderTestimonialsSection() {
    return `
      <section id="testimonials" class="section-muted" hidden>
        <div class="container">
          <div class="section-header-copy">
            <p class="eyebrow">Client Reviews</p>
            <h2 class="section-heading font-display text-balance">
              What Clients Say About ${BUSINESS_INFO.name}
            </h2>
          </div>

          <div class="steps-grid">
            <!-- TODO: replace with real review -->
            <article class="service-card">
              <p class="service-summary">Client review pending.</p>
            </article>
            <!-- TODO: replace with real review -->
            <article class="service-card">
              <p class="service-summary">Client review pending.</p>
            </article>
            <!-- TODO: replace with real review -->
            <article class="service-card">
              <p class="service-summary">Client review pending.</p>
            </article>
          </div>
        </div>
      </section>
    `;
  }

  /* NEW (d): FAQ Accordion using native <details>/<summary> */
  function renderFaqSection() {
    return `
      <section id="faqs" class="section-muted">
        <div class="container reveal-on-scroll">
          <div class="faq-grid">
            <div class="faq-left">
              <p class="eyebrow">FAQ's</p>
              <h2 class="section-heading font-display text-balance">
                Frequently Asked Questions
              </h2>
              <p class="faq-intro">
                Answers on pricing, booking time, cleaning products, Abuja &amp; Kano service
                areas, and rescheduling with ${BUSINESS_INFO.name}.
              </p>
            </div>

            <div class="faq-right">
              <div>
                ${FAQS.map(
                  (item, index) => `
                  <!-- [CONFIRM WITH CLIENT] -->
                  <details class="faq-details"${index === 0 ? ' open' : ''}>
                    <summary class="faq-summary">
                      <span class="faq-question font-display">${item.question}</span>
                      ${ICONS.chevronDown}
                    </summary>
                    <div class="faq-answer">${item.answer}</div>
                  </details>
                `
                ).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* NEW (e): Service Areas List */
  function renderServiceAreasSection() {
    return `
      <section id="service-areas" class="section-white">
        <div class="container reveal-on-scroll">
          <div class="section-header-copy">
            <p class="eyebrow">Service Areas</p>
            <h2 class="section-heading font-display text-balance">
              Serving Abuja &amp; Taking Bookings in Kano
            </h2>
          </div>

          <div class="areas-grid">
            <div class="about-card">
              <div class="about-districts-head">
                ${ICONS.mapPin(18)}
                <h3 class="font-display">Abuja, Nigeria</h3>
              </div>
              <p class="about-card-desc">
                Headquartered at ${BUSINESS_INFO.location}, serving residential estates, homes, and
                commercial properties across Lugbe, Airport Road, Wuse, Maitama, Garki, Asokoro,
                Gwarinpa, and surrounding Abuja districts.
              </p>
            </div>

            <div class="about-card">
              <div class="about-districts-head">
                ${ICONS.mapPin(18)}
                <h3 class="font-display">Kano Bookings</h3>
              </div>
              <p class="about-card-desc">
                Taking scheduled bookings in Kano for Carpet and Upholstery Cleaning, Home and
                Commercial Cleaning, and Fumigation and Pest Control. Call ${BUSINESS_INFO.phone}
                to arrange a date.
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* NEW (f): Quote Form — validates fields and opens wa.me with pre-filled details */
  function renderQuoteSection() {
    const q = state.quoteSection;
    return `
      <section id="quote" class="section-white-noborder">
        <div class="container reveal-on-scroll">
          <div class="quote-box">
            <div class="quote-left">
              <div>
                <p class="eyebrow">Request a Quote</p>
                <h2 class="section-heading font-display text-balance">
                  Book Cleaning or Fumigation Today
                </h2>
                <p class="quote-desc">
                  Fill in your name, service, area, and phone number to send your booking details
                  directly to ${BUSINESS_INFO.name} on WhatsApp.
                </p>
              </div>

              <div class="quote-contacts">
                <a href="tel:${BUSINESS_INFO.phoneHref}" class="quote-phone-row">
                  <span class="quote-phone-badge">${ICONS.phone('w-4 h-4')}</span>
                  <span class="tabular-nums">${BUSINESS_INFO.phone} (Alt: ${BUSINESS_INFO.altPhone})</span>
                </a>

                <a href="mailto:${BUSINESS_INFO.email}" class="quote-loc-row">
                  <span class="quote-loc-badge">${ICONS.mail}</span>
                  <span>${BUSINESS_INFO.email}</span>
                </a>

                <div class="quote-loc-row">
                  <span class="quote-loc-badge">
                    <svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                  </span>
                  <span>${BUSINESS_INFO.location} · Also taking bookings in Kano</span>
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
                    <h3 class="submitted-title font-display">Ready to Send on WhatsApp</h3>
                    <p class="submitted-desc">
                      Thank you, <strong style="color:#171717">${escapeHtml(q.fullName)}</strong>.
                      Your request for ${escapeHtml(q.service)} (${escapeHtml(q.area)}) is ready.
                      If WhatsApp did not open automatically, click below to send it directly:
                    </p>
                    <div class="hero-actions" style="margin-top:1.25rem">
                      <a
                        href="${q.waHref}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn-whatsapp-inline"
                      >
                        ${ICONS.whatsapp(16)}
                        <span>Open WhatsApp Message</span>
                      </a>
                      <button type="button" class="btn-dark-pill" style="margin-top:0" data-reset-quote-section>
                        Edit Details
                      </button>
                    </div>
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
                          required
                          value="${escapeHtml(q.fullName)}"
                          placeholder="e.g. Amina Yusuf"
                          class="form-input"
                        />
                      </div>
                      <div>
                        <label for="quote-phone" class="form-label">Phone Number</label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          required
                          value="${escapeHtml(q.phone)}"
                          placeholder="e.g. +234 810 555 5768"
                          class="form-input tabular-nums"
                        />
                      </div>
                    </div>

                    <div class="form-row-2">
                      <div>
                        <label for="quote-area" class="form-label">Area / Location</label>
                        <select id="quote-area" name="area" class="form-input">
                          ${BUSINESS_INFO.serviceAreas
                            .map(
                              (area) =>
                                `<option value="${escapeHtml(area)}"${
                                  q.area === area ? ' selected' : ''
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

                    ${q.error ? `<p role="alert" class="form-error">${escapeHtml(q.error)}</p>` : ''}

                    <button type="submit" class="btn-submit-quote">
                      Send Quote via WhatsApp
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

  /* NEW (g): Final CTA Banner above the footer */
  function renderFinalCtaBanner() {
    return `
      <section class="cta-banner-section">
        <div class="container cta-banner-inner reveal-on-scroll">
          <div>
            <p class="page-banner-eyebrow">Abuja &amp; Kano · ${BUSINESS_INFO.name}</p>
            <h2 class="cta-banner-title font-display text-balance">
              Ready for a Cleaner, Pest-Free Space?
            </h2>
            <p class="cta-banner-desc">
              Chat with ${BUSINESS_INFO.legalName} on WhatsApp or call ${BUSINESS_INFO.phone} to
              schedule carpet, home, commercial cleaning, or fumigation.
            </p>
          </div>
          <div class="cta-banner-actions">
            <a
              href="${BUSINESS_INFO.whatsappUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-amber"
            >
              ${ICONS.whatsapp(16)}
              <span style="margin-left:0.5rem">Book on WhatsApp</span>
            </a>
            <a href="tel:${BUSINESS_INFO.phoneHref}" class="btn-whatsapp-dark">
              ${ICONS.phone('w-4 h-4')}
              <span>Call ${BUSINESS_INFO.phone}</span>
            </a>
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
          title: 'Carpet, Home, Commercial Cleaning & Fumigation',
          description:
            'Serving Off Lugbe Express Way and across Abuja, Nigeria—plus scheduled bookings in Kano.',
        })}
        ${renderServicesSection(false)}
        ${renderHowItWorksSection()}
        ${renderTrustBarSection()}
        ${renderFaqSection()}
        ${renderServiceAreasSection()}
        ${renderQuoteSection()}
        ${renderFinalCtaBanner()}
      `;
    }

    if (state.currentPage === 'about') {
      return `
        ${renderPageBanner({
          eyebrow: 'About Us',
          title: 'Maiwanki Cleaning & Facility Management Services Ltd',
          description:
            'Based Off Lugbe Express Way, Abuja, delivering residential, commercial, upholstery, and pest control services in Abuja and Kano.',
        })}
        ${renderAboutSection(true)}
        ${renderTrustBarSection()}
        ${renderServiceAreasSection()}
        ${renderFaqSection()}
        ${renderQuoteSection()}
        ${renderFinalCtaBanner()}
      `;
    }

    if (state.currentPage === 'blogs') {
      return `
        ${renderPageBanner({
          eyebrow: 'Blogs',
          title: 'Cleaning, Upholstery & Fumigation Tips',
          description:
            'Practical advice from Maiwanki Cleaning on maintaining carpets, sofas, homes, offices, and pest-free spaces.',
        })}
        ${renderBlogsSection(true, false)}
        ${renderQuoteSection()}
        ${renderFinalCtaBanner()}
      `;
    }

    return `
      ${renderHeroSection()}
      ${renderAboutSection(false)}
      ${renderServicesSection(true)}
      ${renderHowItWorksSection()}
      ${renderTrustBarSection()}
      ${renderBlogsSection(false, true)}
      ${renderTestimonialsSection()}
      ${renderFaqSection()}
      ${renderServiceAreasSection()}
      ${renderQuoteSection()}
      ${renderFinalCtaBanner()}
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
              Ready to book cleaning or fumigation?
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
              <p class="modal-eyebrow">${BUSINESS_INFO.name} · ${BUSINESS_INFO.shortLocation}</p>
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
                Ready to Send on WhatsApp
              </h4>
              <p style="margin-top:0.5rem;font-size:0.875rem;line-height:1.625;color:#525252">
                Thank you, ${escapeHtml(qm.fullName)}. If WhatsApp did not open automatically, click
                below to send your ${escapeHtml(qm.service)} request (${escapeHtml(qm.area)}), or
                call
                <a href="tel:${BUSINESS_INFO.phoneHref}" class="tabular-nums" style="font-weight:600;color:#0a0a0a;text-decoration:underline">${BUSINESS_INFO.phone}</a>.
              </p>
              <div class="hero-actions" style="margin-top:1.25rem">
                <a
                  href="${qm.waHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-whatsapp-inline"
                >
                  ${ICONS.whatsapp(16)}
                  <span>Open WhatsApp</span>
                </a>
                <button type="button" class="btn-dark-pill" style="margin-top:0" data-close-quote-modal>Done</button>
              </div>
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
                  required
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
                    required
                    value="${escapeHtml(qm.phone)}"
                    placeholder="+234 810 555 5768"
                    class="form-input tabular-nums"
                  />
                </div>
                <div>
                  <label for="modal-area" class="form-label">Area / Location</label>
                  <select id="modal-area" name="area" class="form-input">
                    ${BUSINESS_INFO.serviceAreas
                      .map(
                        (area) =>
                          `<option value="${escapeHtml(area)}"${
                            qm.area === area ? ' selected' : ''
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

              ${qm.error ? `<p role="alert" class="form-error">${escapeHtml(qm.error)}</p>` : ''}

              <div class="modal-quote-actions">
                <a href="tel:${BUSINESS_INFO.phoneHref}" class="modal-call-link">
                  <span style="color:#D4960D;display:inline-flex">${ICONS.phone('w-3.5 h-3.5')}</span>
                  <span class="tabular-nums">Call ${BUSINESS_INFO.phone}</span>
                </a>
                <button type="submit" class="btn-amber-modal">Send via WhatsApp</button>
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

  let revealObserver = null;

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal-on-scroll');
    if (!els.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver !== 'function') {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (revealObserver) {
      revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    els.forEach((el) => revealObserver.observe(el));
  }

  function renderApp() {
    const mainEl = document.getElementById('page-main');
    if (mainEl) {
      mainEl.innerHTML = renderMainContent();
    }
    renderModals();
    initScrollReveal();
  }

  function navigateTo(page) {
    if (!VALID_PAGES.includes(page)) return;
    const targetUrl = PAGE_URLS[page] || 'index.html';
    window.location.href = targetUrl;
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

  function validateQuote(fullName, phone, area, service) {
    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    if (!fullName.trim()) return 'Please enter your full name.';
    if (!/^\+?\d{7,15}$/.test(cleanedPhone)) return 'Please enter a valid phone number.';
    if (!area) return 'Please select a location.';
    if (!service) return 'Please select a service.';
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

      const blogBtn = target.closest('[data-open-blog]');
      if (blogBtn) {
        const postId = blogBtn.getAttribute('data-open-blog');
        state.selectedBlogPost = BLOG_POSTS.find((p) => p.id === postId) || null;
        renderModals();
        return;
      }

      if (target.closest('[data-close-blog]') || target.id === 'blog-modal') {
        state.selectedBlogPost = null;
        renderModals();
        return;
      }

      if (target.closest('[data-close-quote-modal]') || target.id === 'quote-modal') {
        closeQuoteModal();
        return;
      }

      if (target.closest('[data-reset-quote-section]')) {
        state.quoteSection.submitted = false;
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
        const q = state.quoteSection;
        const err = validateQuote(q.fullName, q.phone, q.area, q.service);
        if (err) {
          q.error = err;
          renderApp();
          return;
        }
        q.error = '';
        q.waHref = buildWhatsAppQuoteUrl(q);
        q.submitted = true;
        window.open(q.waHref, '_blank', 'noopener,noreferrer');
        renderApp();
      } else if (form.id === 'modal-quote-form') {
        event.preventDefault();
        const qm = state.quoteModal;
        const err = validateQuote(qm.fullName, qm.phone, qm.area, qm.service);
        if (err) {
          qm.error = err;
          renderModals();
          return;
        }
        qm.error = '';
        qm.waHref = buildWhatsAppQuoteUrl(qm);
        qm.submitted = true;
        window.open(qm.waHref, '_blank', 'noopener,noreferrer');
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

/* ==========================================================================
   CREATE & DESIGN — Farhan Ali Shah (@gdfarhanalishah)
   Global Interactions, Portfolio Data, Case-Study Modal & Form Handler
   ========================================================================== */

'use strict';

/**
 * Curated Top 10 Flagship Projects
 * To add your own images later, set `image: "assets/images/projects/your-file.jpg"`
 */
const PORTFOLIO_PROJECTS = [
  {
    id: 'fcms-app',
    title: 'FCMS — Fazaia Schools & Colleges Web & Android App',
    category: 'web',
    categoryLabel: 'Web / UI',
    year: '2026',
    client: 'Fazaia Schools & Colleges (26 Branches)',
    role: 'Lead UI/UX Designer & FCMS Admin',
    image: 'images/fcms-app.jpg',
    summary:
      'Centralized school management web platform and Android app (published on Google Play as "Fazaia CMS") serving 26 branches nationwide.',
    challenge:
      'Unify academic, fee, and leadership reporting workflows across 26 Fazaia institutions into one intuitive, role-based digital ecosystem.',
    approach:
      'Redesigned the centralized web portal and Android interface using clean modular dashboards, advance-fee payment flows, student dossiers, and teacher class folders.',
    result:
      'Adopted across all 26 branches with real-time financial summaries (billed vs. collected), student/staff analytics, and one-click Excel/PDF exports.',
    tools: ['UI/UX Design', 'HTML5', 'CSS3', 'JavaScript', 'Android UI'],
    liveUrl: ''
  },
  {
    id: 'pak-afghan-expo',
    title: 'First Pak-Afghan International Expo',
    category: 'web',
    categoryLabel: 'Web / UI',
    year: '2025',
    client: 'Pak-Afghan International Expo',
    role: 'Lead UI Designer & Front-End Developer',
    image: 'images/pak-afghan.jpg',
    summary:
      'Official event information platform and responsive web interface designed to showcase bilateral trade, exhibitors, and registration details.',
    challenge:
      'Present high-volume international expo schedules, exhibitor categories, and visitor guidance clearly across desktop and mobile devices.',
    approach:
      'Crafted a structured, high-contrast UI system in semantic HTML5, CSS3, and Vanilla JavaScript with fast navigation and clean visual hierarchy.',
    result:
      'Delivered a fast-loading, mobile-ready international event platform ahead of the October 2025 launch.',
    tools: ['HTML5', 'CSS3', 'Vanilla JS', 'Responsive UI'],
    liveUrl: 'https://www.pakafghanexpo.com.pk/'
  },
  {
    id: 'fmun-2024',
    title: 'FMUN 2024 — Fazaians Model United Nations',
    category: 'events',
    categoryLabel: 'Print / Events',
    year: '2024',
    client: 'All Fazaia Schools & Colleges',
    role: 'Lead Event Designer',
    image: 'images/fmun24.jpg',
    summary:
      'Complete visual identity and event design system for the flagship inter-branch Fazaians Model United Nations across all Fazaia institutions.',
    challenge:
      'Establish a prestigious diplomatic visual language that unifies delegates, committees, stage backdrops, and digital communications nationwide.',
    approach:
      'Designed the overarching event branding, stage backdrops, delegate kits, certificates, standees, and coordinated social media campaign assets.',
    result:
      'Delivered a cohesive, high-impact visual experience for the central flagship event connecting students across all 26 Fazaia branches.',
    tools: ['CorelDRAW', 'Illustrator', 'Photoshop', 'Large-Format Print'],
    liveUrl: ''
  },
  {
    id: 'fazaia-flagship-events',
    title: 'Fazaia Investiture Ceremonies (2024–2026), Principal Conference & CAS Awards 2026',
    category: 'events',
    categoryLabel: 'Print / Events',
    year: '2024–2026',
    client: 'Fazaia Institutions (Islamabad & 26 Branches)',
    role: 'Main Event Graphic Designer',
    image: 'images/cas-eac.jpg',
    summary:
      'Lead visual direction and print/stage collateral for Fazaia Investiture Ceremonies (2024, 2025, 2026), Principal Conference 2026, and CAS Excellence Award Ceremony 2026.',
    challenge:
      'Maintain institutional prestige while giving each annual ceremony, leadership conference, and excellence award its own distinct visual identity.',
    approach:
      'Created custom stage screens, ceremonial crests, invitation suites, directional signage, shields/certificates, and high-resolution print backdrops.',
    result:
      'Set the institutional design benchmark across consecutive flagship ceremonies at Fazaia Inter College E-9 Islamabad and nationwide leadership summits.',
    tools: ['CorelDRAW', 'Photoshop', 'Illustrator', 'Event Branding'],
    liveUrl: 'https://www.fcms.edu.pk/'
  },
  {
    id: 'accounting-solutions-uk',
    title: 'Accounting Solutions UK',
    category: 'web',
    categoryLabel: 'Web / UI',
    year: '2024',
    client: 'Accounting Solutions UK',
    role: 'WordPress Designer & Developer',
    image: 'images/accounting-solutionsuk.jpg',
    summary:
      'Corporate WordPress website built for a UK-based accounting firm featuring structured service pages, FAQs, blogs, testimonials, and lead forms.',
    challenge:
      'Translate complex UK tax and accounting services into an approachable, trust-building digital experience for business owners.',
    approach:
      'Built a clean corporate layout with conversion-focused service breakdowns, clear navigation, and mobile-first responsiveness.',
    result:
      'Launched a polished UK corporate presence that strengthens client credibility and simplifies consultation inquiries.',
    tools: ['WordPress', 'UI Design', 'CSS3', 'SEO Structure'],
    liveUrl: 'https://accounting-solutionsuk.com/'
  },
  {
    id: 'prior-security-uk',
    title: 'Prior Security Limited — UK',
    category: 'web',
    categoryLabel: 'Web / UI',
    year: '2024',
    client: 'Prior Security Limited (UK)',
    role: 'WordPress Designer & Developer',
    image: 'images/priorsecurityuk.jpg ',
    summary:
      'Professional corporate website for a UK security services provider with dedicated service architecture and client inquiry workflows.',
    challenge:
      'Convey authority, reliability, and rapid response capability for commercial security clients in the United Kingdom.',
    approach:
      'Designed a structured, high-contrast WordPress build with dedicated service pages, responsive grids, and streamlined contact forms.',
    result:
      'Delivered a dependable, fast-loading corporate website tailored to UK commercial and residential security inquiries.',
    tools: ['WordPress', 'Responsive Design', 'UX Architecture'],
    liveUrl: ''
  },
  {
    id: 'bhamagaza-ecommerce',
    title: 'Bhamagaza.pk — E-Commerce Store',
    category: 'web',
    categoryLabel: 'Web / UI',
    year: '2024',
    client: 'Bhamagaza.pk',
    role: 'WordPress & WooCommerce Developer',
    image: 'images/bhamagaza.jpg',
    summary:
      'Full-featured WooCommerce online store with custom Elementor layouts, product catalog architecture, and Easypaisa payment integration.',
    challenge:
      'Create a smooth local e-commerce checkout experience supporting Pakistani digital payment gateways without sacrificing speed.',
    approach:
      'Configured WooCommerce with Elementor custom templates, streamlined product filtering, and local Easypaisa gateway integration.',
    result:
      'Enabled end-to-end online ordering and digital payments with a clean, mobile-friendly shopping flow.',
    tools: ['WordPress', 'WooCommerce', 'Elementor', 'Easypaisa'],
    liveUrl: ''
  },
  // {
  //   id: 'dessert-darlings-canada',
  //   title: 'Dessert Darlings — Canada',
  //   category: 'branding',
  //   categoryLabel: 'Branding',
  //   year: '2023',
  //   client: 'Dessert Darlings (Canada)',
  //   role: 'Brand & Logo Designer',
  //   image: '',
  //   summary:
  //     'Bespoke bakery and dessert brand identity featuring custom floral iconography, refined typography, and a warm pastel visual system.',
  //   challenge:
  //     'Stand out in the Canadian artisanal bakery market with a memorable, handcrafted identity that works equally well on packaging and social media.',
  //   approach:
  //     'Developed custom logo lockups integrating delicate floral elements, bespoke color tokens, and versatile brand marks.',
  //   result:
  //     'Delivered a cohesive, print- and social-ready identity system tailored for boxes, stickers, menus, and digital storefronts.',
  //   tools: ['Illustrator', 'CorelDRAW', 'Brand Identity'],
  //   liveUrl: ''
  // },
  {
    id: 'pakeducore-saas',
    title: 'PakEduCore — School Management SaaS',
    category: 'branding',
    categoryLabel: 'Branding',
    year: '2025',
    client: 'PakEduCore',
    role: 'Brand Designer & AI Video Ad Creator',
    image: 'images/pakeducore.jpg',
    summary:
      'Complete SaaS brand identity ("Smart School Management for Pakistan") paired with a 55-second AI-powered Meta video ad campaign.',
    challenge:
      'Position a modern EdTech SaaS product to school owners in Pakistan with both institutional trust and high-converting social ads.',
    approach:
      'Built the brand color system, visual identity, and promotional graphics, then produced a 55s AI presenter video ad with SMS notification animations and Click-to-WhatsApp CTA.',
    result:
      'Equipped the product launch with a unified SaaS brand kit plus dual Meta video ad variants optimized for WhatsApp lead generation.',
    tools: ['Brand Identity', 'Illustrator', 'AI Video', 'Motion Graphics'],
    liveUrl: ''
  },
  {
    id: 'prompt-studio-500',
    title: 'Portrait Prompt Studio 500',
    category: 'social',
    categoryLabel: 'Social / AI',
    year: '2025',
    client: 'Create & Design Digital Product',
    role: 'Product Creator, UI Designer & Video Ad Producer',
    image: 'images/prompt-studio.jpg',
    summary:
      'Offline desktop HTML application housing 500 categorized AI portrait prompts, supported by a 30-second vertical Meta video ad with Urdu captions.',
    challenge:
      'Package 500 curated AI portrait prompts into a fast, zero-internet desktop tool and market it effectively to regional creators.',
    approach:
      'Built a clean offline HTML interface with instant category browsing, then produced multi-version 30s vertical AI video ads combining screen recordings and Urdu captions.',
    result:
      'Launched a self-contained digital product alongside ready-to-run vertical social ad creatives.',
    tools: ['HTML5', 'CSS3', 'AI Workflows', 'Meta Video Ads'],
    liveUrl: ''
  }
];

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initActiveNav();
  initMobileDrawer();
  initScrollReveal();
  initPortfolio();
  initContactForm();
  initFooterYear();
});

/* ==========================================================================
   1. HEADER SCROLL & ACTIVE NAV LINK
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const currentPage = path === '' ? 'index.html' : path.toLowerCase();

  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
    const href = (link.getAttribute('href') || '').split('#')[0].toLowerCase();
    const isMatch = href === currentPage || (currentPage === 'index.html' && href === './');
    link.classList.toggle('is-active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

/* ==========================================================================
   2. ACCESSIBLE MOBILE SLIDE-OVER DRAWER
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('mobileBackdrop');
  const closeBtn = document.getElementById('mobileClose');

  if (!toggleBtn || !drawer || !backdrop) return;

  const openDrawer = () => {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    if (closeBtn) closeBtn.focus();
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    toggleBtn.focus();
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    isOpen ? closeDrawer() : openDrawer();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   3. SCROLL REVEAL & SKILL BAR ANIMATION
   ========================================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const triggerSkillBars = (container) => {
    container.querySelectorAll('.skill-fill[data-width]').forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  };

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => {
      el.classList.add('is-visible');
      triggerSkillBars(el);
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        triggerSkillBars(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   4. PORTFOLIO RENDERING, FILTERING & CASE-STUDY MODAL
   ========================================================================== */
function initPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  const featuredGrid = document.getElementById('featuredGrid');
  const modalBackdrop = document.getElementById('projectModalBackdrop');

  if (featuredGrid) {
    const featuredIds = ['fcms-app', 'fmun-2024', 'pak-afghan-expo', 'pakeducore-saas'];
    const featured = PORTFOLIO_PROJECTS.filter((p) => featuredIds.includes(p.id));
    featuredGrid.innerHTML = featured.map(createProjectCardMarkup).join('');
    bindCardClicks(featuredGrid);
  }

  if (grid) {
    grid.innerHTML = PORTFOLIO_PROJECTS.map(createProjectCardMarkup).join('');
    bindCardClicks(grid);
    initPortfolioFilters(grid);
  }

  if (modalBackdrop) {
    initModalEvents(modalBackdrop);
  }

  initScrollReveal();
}

function createProjectMediaMarkup(project) {
  if (project.image) {
    return `
      <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy">
    `;
  }
  return `
    <div class="image-slot">
      <span class="image-slot-badge">${escapeHtml(project.categoryLabel)}</span>
      <span class="image-slot-title">${escapeHtml(project.title)}</span>
      <span class="image-slot-hint">Visual placeholder — add image in assets/images/projects/</span>
    </div>
  `;
}

function createProjectCardMarkup(project) {
  const tagsHtml = project.tools
    .slice(0, 3)
    .map((tool) => `<span class="tag">${escapeHtml(tool)}</span>`)
    .join('');

  return `
    <article class="project-card reveal" data-category="${escapeHtml(project.category)}" data-project-id="${escapeHtml(project.id)}">
      <div class="project-media">
        ${createProjectMediaMarkup(project)}
        <div class="project-overlay">
          <button type="button" class="btn btn-primary btn-sm js-open-project" data-project-id="${escapeHtml(project.id)}">
            View Case Study →
          </button>
        </div>
      </div>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-cat">${escapeHtml(project.categoryLabel)}</span>
          <span class="project-year">${escapeHtml(project.year)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-desc">${escapeHtml(project.summary)}</p>
        <div class="project-tags">${tagsHtml}</div>
        <div class="project-foot">
          <button type="button" class="btn btn-ghost js-open-project" data-project-id="${escapeHtml(project.id)}">
            Case Study Details →
          </button>
          ${
            project.liveUrl
              ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="tag tag--blue">Live ↗</a>`
              : ''
          }
        </div>
      </div>
    </article>
  `;
}

function bindCardClicks(container) {
  container.addEventListener('click', (e) => {
    const trigger = e.target.closest('.js-open-project');
    if (!trigger) return;
    const project = PORTFOLIO_PROJECTS.find((p) => p.id === trigger.dataset.projectId);
    if (project) openProjectModal(project);
  });
}

function initPortfolioFilters(grid) {
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  if (!filterBtns.length) return;

  const counts = {
    all: PORTFOLIO_PROJECTS.length,
    branding: PORTFOLIO_PROJECTS.filter((p) => p.category === 'branding').length,
    web: PORTFOLIO_PROJECTS.filter((p) => p.category === 'web').length,
    events: PORTFOLIO_PROJECTS.filter((p) => p.category === 'events').length,
    social: PORTFOLIO_PROJECTS.filter((p) => p.category === 'social').length
  };

  filterBtns.forEach((btn) => {
    const countEl = btn.querySelector('.filter-count');
    const key = btn.dataset.filter;
    if (countEl && counts[key] !== undefined) {
      countEl.textContent = counts[key];
    }
  });

  const applyFilter = (category) => {
    filterBtns.forEach((btn) => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    grid.querySelectorAll('.project-card').forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !match);
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  // Support deep links like portfolio.html?cat=events
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get('cat');
  if (initialCat && counts[initialCat] !== undefined) {
    applyFilter(initialCat);
  }
}

let lastFocusedElement = null;

function openProjectModal(project) {
  const backdrop = document.getElementById('projectModalBackdrop');
  if (!backdrop) return;

  lastFocusedElement = document.activeElement;

  const titleEl = document.getElementById('modalProjectTitle');
  const catEl = document.getElementById('modalProjectCategory');
  const mediaEl = document.getElementById('modalProjectMedia');
  const clientEl = document.getElementById('modalProjectClient');
  const roleEl = document.getElementById('modalProjectRole');
  const yearEl = document.getElementById('modalProjectYear');
  const challengeEl = document.getElementById('modalProjectChallenge');
  const approachEl = document.getElementById('modalProjectApproach');
  const resultEl = document.getElementById('modalProjectResult');
  const toolsEl = document.getElementById('modalProjectTools');
  const liveLinkEl = document.getElementById('modalProjectLive');

  if (titleEl) titleEl.textContent = project.title;
  if (catEl) catEl.textContent = project.categoryLabel;
  if (mediaEl) mediaEl.innerHTML = createProjectMediaMarkup(project);
  if (clientEl) clientEl.textContent = project.client;
  if (roleEl) roleEl.textContent = project.role;
  if (yearEl) yearEl.textContent = project.year;
  if (challengeEl) challengeEl.textContent = project.challenge;
  if (approachEl) approachEl.textContent = project.approach;
  if (resultEl) resultEl.textContent = project.result;
  if (toolsEl) {
    toolsEl.innerHTML = project.tools
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join('');
  }

  if (liveLinkEl) {
    if (project.liveUrl) {
      liveLinkEl.href = project.liveUrl;
      liveLinkEl.style.display = 'inline-flex';
    } else {
      liveLinkEl.style.display = 'none';
    }
  }

  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');

  const closeBtn = document.getElementById('modalCloseBtn');
  if (closeBtn) closeBtn.focus();
}

function closeProjectModal() {
  const backdrop = document.getElementById('projectModalBackdrop');
  if (!backdrop || !backdrop.classList.contains('is-open')) return;

  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function initModalEvents(backdrop) {
  const closeBtn = document.getElementById('modalCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeProjectModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
}

/* ==========================================================================
   5. CONTACT FORM VALIDATION & STATIC-READY SUBMISSION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Pre-select service if navigated from services.html?service=...
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get('service');
  const serviceSelect = form.querySelector('#serviceSelect');
  if (serviceParam && serviceSelect) {
    const matchOption = Array.from(serviceSelect.options).find(
      (opt) => opt.value.toLowerCase() === serviceParam.toLowerCase()
    );
    if (matchOption) serviceSelect.value = matchOption.value;
  }

  const statusBox = document.getElementById('formStatus');
  const submitBtn = document.getElementById('formSubmitBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const firstName = form.querySelector('#firstName');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    let isValid = true;
    clearFieldError(firstName);
    clearFieldError(email);
    clearFieldError(message);

    if (!firstName.value.trim()) {
      setFieldError(firstName, 'Please enter your name.');
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      setFieldError(email, 'Please enter a valid email address.');
      isValid = false;
    }

    if (message.value.trim().length < 10) {
      setFieldError(message, 'Please share a brief overview (at least 10 characters).');
      isValid = false;
    }

    if (!isValid) return;

    const endpoint = form.getAttribute('action') || '';
    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Inquiry…';

    try {
      // If connected to Formspree / Web3Forms, submit via fetch
      if (/^https:\/\/(formspree\.io|api\.web3forms\.com)\//.test(endpoint) && !endpoint.includes('YOUR_FORM_ID')) {
        const res = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (!res.ok) throw new Error('Form endpoint error');

        showFormStatus(
          statusBox,
          'is-success',
          'Thank you! Your project inquiry has been sent. I will respond within 24 hours.'
        );
        form.reset();
      } else {
        // Zero-backend fallback: opens pre-filled email client for GitHub Pages
        const lastName = form.querySelector('#lastName')?.value.trim() || '';
        const selectedService = serviceSelect?.value || 'General Inquiry';
        const budget = form.querySelector('#budgetSelect')?.value || 'Not specified';
        const subject = encodeURIComponent(
          `[CREATE & DESIGN] ${selectedService} — ${firstName.value.trim()} ${lastName}`
        );
        const body = encodeURIComponent(
          `Name: ${firstName.value.trim()} ${lastName}\n` +
            `Email: ${email.value.trim()}\n` +
            `Service: ${selectedService}\n` +
            `Timeline / Budget: ${budget}\n\n` +
            `Project Brief:\n${message.value.trim()}`
        );

        window.location.href = `mailto:farhan.branddesigner@gmail.com?subject=${subject}&body=${body}`;
        showFormStatus(
          statusBox,
          'is-success',
          'Opening your email app with your inquiry pre-filled to farhan.branddesigner@gmail.com.'
        );
      }
    } catch (err) {
      showFormStatus(
        statusBox,
        'is-error',
        'Something went wrong sending the form. Please email farhan.branddesigner@gmail.com or message on WhatsApp.'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });
}

function setFieldError(input, msg) {
  input.classList.add('is-invalid');
  const errEl = input.closest('.form-field')?.querySelector('.form-error');
  if (errEl) errEl.textContent = msg;
}

function clearFieldError(input) {
  input.classList.remove('is-invalid');
  const errEl = input.closest('.form-field')?.querySelector('.form-error');
  if (errEl) errEl.textContent = '';
}

function showFormStatus(box, cls, text) {
  if (!box) return;
  box.className = `form-status ${cls}`;
  box.textContent = text;
}

/* ==========================================================================
   6. UTILITIES
   ========================================================================== */
function initFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Adroit India — site interactions
 * Vanilla ES6+, no dependencies.
 *  1. Mobile navigation & sticky header state
 *  2. Active-section highlighting in the nav
 *  3. Service filter + service detail modal
 *  4. Approach tabs (WAI-ARIA tabs pattern)
 *  5. Contact form real-time validation & submission
 *  6. Scroll reveal & count-up stats
 *  7. Office map pin
 */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
   * Service catalogue (single source for the detail modal)
   * ------------------------------------------------------- */
  const SERVICES = {
    salesforce: {
      category: 'Salesforce & Platforms',
      title: 'Salesforce Solutions',
      summary: 'End-to-end Salesforce CRM consulting, from strategy and implementation to Lightning migration and ongoing optimization, so your sales and service teams work from one trusted view of the customer and your CRM investment delivers measurable ROI.',
      deliverables: [
        'Salesforce CRM consulting, roadmap and org assessment',
        'Sales Cloud implementation: leads, opportunities, forecasting',
        'Service Cloud: case management, omni-channel and knowledge',
        'Salesforce Classic to Lightning Experience migration',
        'Custom Apex, Lightning Web Components and automation'
      ],
      outcomes: [
        'Higher sales productivity and forecast accuracy',
        'Faster case resolution and better customer satisfaction',
        'Stronger user adoption on a modern Lightning UI',
        'Greater return on your Salesforce licences'
      ],
      stack: ['Sales Cloud', 'Service Cloud', 'Lightning Experience', 'Apex', 'LWC', 'Salesforce Flow']
    },
    platforms: {
      category: 'Salesforce & Platforms',
      title: 'Enterprise Platforms & ERP',
      summary: 'We integrate and extend the enterprise platforms that run your business, connecting SAP, ServiceNow and Salesforce through MuleSoft so data and processes flow without manual re-entry.',
      deliverables: [
        'SAP integration with CRM and business applications',
        'ServiceNow implementation, workflows and ITSM',
        'MuleSoft API-led integration and API management',
        'Data synchronization between ERP, CRM and ITSM',
        'Integration support and monitoring'
      ],
      outcomes: [
        'A single source of truth across CRM and ERP',
        'Less manual data entry and fewer errors',
        'Faster order-to-cash and service processes',
        'Reusable APIs that speed up future projects'
      ],
      stack: ['SAP', 'ServiceNow', 'MuleSoft', 'Salesforce', 'REST APIs']
    },
    ai: {
      category: 'Data & AI',
      title: 'Practical AI & Automation',
      summary: 'AI built for real business value. We start from a measurable business problem, prove value with a focused pilot, then scale the solution with security and governance in place.',
      deliverables: [
        'Enterprise AI chatbots for customers and employees',
        'Machine learning models for forecasting and prediction',
        'Intelligent automation of repetitive, document-heavy work',
        'AI integration with Salesforce and enterprise systems',
        'Guardrails, evaluation and monitoring for AI in production'
      ],
      outcomes: [
        'Faster responses and reduced support workload',
        'Hours saved on manual, repetitive processes',
        'Better forecasts and data-driven decisions',
        'AI adoption with clear risk controls'
      ],
      stack: ['Generative AI', 'Machine Learning', 'Python', 'Chatbot platforms', 'Intelligent Automation']
    },
    data: {
      category: 'Data & AI',
      title: 'Data Engineering & BI',
      summary: 'We design and run modern data platforms: reliable pipelines, well-governed BI architecture and cloud foundations with DevOps practices that turn scattered data into decisions leaders trust.',
      deliverables: [
        'Data pipeline engineering: batch and real-time',
        'BI architecture, data modelling and warehousing',
        'Analytics and executive KPI dashboards',
        'Cloud computing setup and migration',
        'DevOps and CI/CD for data and applications'
      ],
      outcomes: [
        'One governed version of business metrics',
        'Reports in minutes instead of days',
        'Scalable, cost-efficient cloud data platforms',
        'A clean data foundation ready for AI'
      ],
      stack: ['Data Pipelines', 'BI & Analytics', 'Cloud Computing', 'DevOps', 'SQL']
    },
    engineering: {
      category: 'Engineering & Security',
      title: 'Product Engineering & Cybersecurity',
      summary: 'Custom .NET and Java development for enterprise applications, alongside data and application security practices that protect your business and your customers.',
      deliverables: [
        'Custom enterprise application development in .NET and Java',
        'Application modernization and re-engineering',
        'Enterprise data security and access controls',
        'Application security reviews and hardening',
        'Quality assurance and release management'
      ],
      outcomes: [
        'Applications built around your exact processes',
        'Reduced security risk across data and applications',
        'Maintainable code your teams can extend',
        'Faster, safer releases'
      ],
      stack: ['.NET', 'Java', 'Data Security', 'Application Security', 'QA Automation']
    },
    staffing: {
      category: 'Talent',
      title: 'IT Staffing & Talent Acquisition',
      summary: 'Right talent for your enterprise teams: dedicated technology professionals and recruitment support across Salesforce, data, AI, cloud and engineering skills.',
      deliverables: [
        'Dedicated tech talent augmentation for enterprise teams',
        'Recruitment and talent acquisition for permanent roles',
        'Salesforce, data, AI, cloud and engineering specialists',
        'Technical screening by experienced practitioners',
        'Flexible engagement models as your needs change'
      ],
      outcomes: [
        'Critical roles filled with the right skills',
        'Delivery capacity that flexes with demand',
        'Lower hiring risk with screened candidates',
        'More time for your leaders to focus on delivery'
      ],
      stack: ['Salesforce', 'Data Engineering', 'AI / ML', 'Cloud & DevOps', '.NET', 'Java']
    }
  };

  /* ---------------------------------------------------------
   * 1. Navigation & header
   * ------------------------------------------------------- */
  const header = $('.site-header');
  const navToggle = $('.nav-toggle');
  const nav = $('#primary-nav');
  const desktopNav = window.matchMedia('(min-width: 1200px)');

  const setNavOpen = (open) => {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  };

  navToggle.addEventListener('click', () => {
    setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close the drawer after choosing a link, on Escape, or when resizing to desktop
  $$('a', nav).forEach((link) => link.addEventListener('click', () => setNavOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setNavOpen(false);
      navToggle.focus();
    }
  });
  desktopNav.addEventListener('change', (e) => { if (e.matches) setNavOpen(false); });

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
   * 2. Active-section highlighting
   * ------------------------------------------------------- */
  const navLinks = $$('.nav-links a');
  const sectionMap = new Map(
    navLinks
      .map((link) => [document.getElementById(link.hash.slice(1)), link])
      .filter(([section]) => section)
  );

  if ('IntersectionObserver' in window && sectionMap.size) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
        const link = sectionMap.get(entry.target);
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sectionMap.forEach((_, section) => spy.observe(section));
  }

  /* ---------------------------------------------------------
   * 3a. Service filter
   * ------------------------------------------------------- */
  const chips = $$('.filter-bar .chip');
  const cards = $$('.service-card');
  const filterStatus = $('#filter-status');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });

      let shown = 0;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        card.classList.remove('is-entering');
        if (match) {
          shown += 1;
          // Restart the entrance animation
          void card.offsetWidth;
          card.classList.add('is-entering');
        }
      });
      filterStatus.textContent = `Showing ${shown} service${shown === 1 ? '' : 's'}.`;
    });
  });

  /* ---------------------------------------------------------
   * 3b. Service detail modal
   * ------------------------------------------------------- */
  const modal = $('#service-modal');
  const serviceSelect = $('#service');
  let lastTrigger = null;
  let activeServiceId = null;

  const fillList = (el, items) => {
    el.replaceChildren(...items.map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
  };

  const openService = (id, trigger) => {
    const data = SERVICES[id];
    if (!data || !modal) return;
    activeServiceId = id;
    lastTrigger = trigger || document.activeElement;

    $('#modal-eyebrow').textContent = data.category;
    $('#modal-title').textContent = data.title;
    $('#modal-summary').textContent = data.summary;
    fillList($('#modal-deliverables'), data.deliverables);
    fillList($('#modal-outcomes'), data.outcomes);
    fillList($('#modal-stack'), data.stack);

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
    document.body.style.overflow = 'hidden';
    $('.modal-close', modal).focus();
  };

  const closeService = () => {
    if (typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
  };

  modal.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
  });

  // Click on backdrop closes the dialog
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeService();
  });
  $$('[data-close]', modal).forEach((btn) => btn.addEventListener('click', closeService));

  $$('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => openService(btn.dataset.open, btn));
  });

  // Footer service links: scroll to services, then open the matching detail
  $$('[data-open-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = link.dataset.openLink;
      $('#services').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      window.setTimeout(() => openService(id, link), prefersReducedMotion ? 0 : 500);
    });
  });

  // "Discuss this service" pre-selects the service in the contact form
  $('#modal-cta').addEventListener('click', () => {
    if (activeServiceId && serviceSelect) {
      serviceSelect.value = activeServiceId;
      serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
    lastTrigger = null; // let focus move to the form instead of back to the card
    closeService();
    window.setTimeout(() => $('#fullName').focus({ preventScroll: true }), prefersReducedMotion ? 0 : 600);
  });

  // Any link with data-preselect (e.g. the GCC call to action) pre-selects a form service
  $$('[data-preselect]').forEach((link) => {
    link.addEventListener('click', () => {
      if (!serviceSelect) return;
      serviceSelect.value = link.dataset.preselect;
      serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });

  /* ---------------------------------------------------------
   * 4. Approach tabs (roving tabindex, arrow-key support)
   * ------------------------------------------------------- */
  const tabs = $$('.process-tab');
  const progress = $('.process-progress span');

  const selectTab = (tab, { focus = true } = {}) => {
    tabs.forEach((t, i) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !selected;
      if (selected && progress) progress.style.width = `${((i + 1) / tabs.length) * 100}%`;
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      let next = null;
      if (e.key in keys) next = tabs[(index + keys[e.key] + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        selectTab(next);
      }
    });
  });

  /* ---------------------------------------------------------
   * 5. Contact form validation
   * ------------------------------------------------------- */
  const form = $('#contact-form');
  const formStatus = $('#form-status');
  const message = $('#message');
  const messageCount = $('#message-count');

  // Free-mail domains are allowed but we nudge toward a work address
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^\+?[0-9\s\-().]{7,20}$/;

  const rules = {
    fullName: (v) => {
      if (!v.trim()) return 'Please enter your full name.';
      if (v.trim().length < 2) return 'Name must be at least 2 characters.';
      if (!/^[\p{L}\s.'-]+$/u.test(v.trim())) return 'Name can only contain letters, spaces, apostrophes and hyphens.';
      return '';
    },
    email: (v) => {
      if (!v.trim()) return 'Please enter your work email.';
      if (!EMAIL_RE.test(v.trim())) return 'Please enter a valid email address, e.g. name@company.com.';
      return '';
    },
    company: (v) => (v.trim().length >= 2 ? '' : 'Please enter your company name.'),
    phone: (v) => (!v.trim() || PHONE_RE.test(v.trim()) ? '' : 'Please enter a valid phone number, including country code.'),
    service: (v) => (v ? '' : 'Please select the service you are interested in.'),
    message: (v) => {
      const len = v.trim().length;
      if (!len) return 'Please tell us a little about your project.';
      if (len < 20) return `Please add a bit more detail (${20 - len} more characters).`;
      return '';
    },
    consent: (_, el) => (el.checked ? '' : 'Please confirm we may contact you.')
  };

  const validateField = (el) => {
    const rule = rules[el.name];
    if (!rule) return true;
    const error = rule(el.value, el);
    const field = el.closest('.field');
    const errorEl = $('#' + el.name + '-error');

    field.classList.toggle('is-invalid', Boolean(error));
    // Only mark valid once the user has entered something
    field.classList.toggle('is-valid', !error && (el.type === 'checkbox' ? el.checked : el.value.trim() !== ''));
    el.setAttribute('aria-invalid', String(Boolean(error)));
    if (errorEl) errorEl.textContent = error;
    return !error;
  };

  const fields = $$('input, select, textarea', form);

  fields.forEach((el) => {
    // Validate on blur first; once a field has been touched, validate as the user types
    el.addEventListener('blur', () => { el.dataset.touched = 'true'; validateField(el); });
    el.addEventListener('input', () => { if (el.dataset.touched) validateField(el); });
    el.addEventListener('change', () => { el.dataset.touched = 'true'; validateField(el); });
  });

  const updateCount = () => {
    messageCount.textContent = `${message.value.length} / ${message.maxLength}`;
  };
  message.addEventListener('input', updateCount);
  updateCount();

  const setStatus = (text, type) => {
    formStatus.textContent = text;
    formStatus.className = `form-status ${type ? 'is-' + type : ''}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('', '');

    const results = fields.map((el) => { el.dataset.touched = 'true'; return validateField(el); });
    if (results.includes(false)) {
      const firstInvalid = fields.find((el) => el.getAttribute('aria-invalid') === 'true');
      if (firstInvalid) firstInvalid.focus();
      setStatus('Please correct the highlighted fields and try again.', 'error');
      return;
    }

    const submitBtn = $('button[type="submit"]', form);
    const label = $('.btn-label', submitBtn);
    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;
    label.textContent = 'Sending…';

    try {
      const endpoint = form.getAttribute('action');
      if (endpoint) {
        // Production: set <form action="https://your-endpoint"> to post the lead
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      } else {
        // No endpoint configured yet: simulate network latency for the demo
        await new Promise((resolve) => setTimeout(resolve, 900));
      }

      const name = $('#fullName').value.trim().split(/\s+/)[0];
      form.reset();
      fields.forEach((el) => {
        delete el.dataset.touched;
        el.removeAttribute('aria-invalid');
        el.closest('.field').classList.remove('is-valid', 'is-invalid');
      });
      updateCount();
      setStatus(`Thank you, ${name}. Your request has been received and our Hyderabad team will be in touch soon.`, 'success');
      formStatus.focus();
    } catch (err) {
      setStatus('Sorry, we could not send your request right now. Please try again shortly, or reach us on LinkedIn.', 'error');
    } finally {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
      label.textContent = 'Request Consultation';
    }
  });

  /* ---------------------------------------------------------
   * 6. Scroll reveal & count-up stats
   * ------------------------------------------------------- */
  const revealTargets = $$('.section-head, .service-card, .gcc-market, .gcc-model, .gcc-steps, .gcc-cta, .solution-card, .process, .about-copy, .about-panel, .office-card, .map-card, .contact-info, .contact-form');

  const animateCount = (el) => {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (!target || prefersReducedMotion) return;
    const fmt = new Intl.NumberFormat('en-IN');
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${prefix}${fmt.format(Math.round(target * eased))}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const revealer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach((el) => revealer.observe(el));

    const counter = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach((el) => counter.observe(el));
  }

  /* ---------------------------------------------------------
   * 7. Office map pin: toggles the address popover
   * ------------------------------------------------------- */
  const pin = $('.map-pin');
  const popover = $('#map-popover');
  if (pin && popover) {
    pin.addEventListener('click', () => {
      const open = pin.getAttribute('aria-expanded') !== 'true';
      pin.setAttribute('aria-expanded', String(open));
      pin.setAttribute('aria-label', `Adroit India office, ${open ? 'hide' : 'show'} address`);
      popover.classList.toggle('is-hidden', !open);
    });
  }

  /* ---------------------------------------------------------
   * Misc
   * ------------------------------------------------------- */
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();

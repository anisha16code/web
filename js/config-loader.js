/**
 * config-loader.js
 * Reads SITE_CONFIG and applies it to the page:
 *  1. Injects Google Fonts
 *  2. Writes CSS custom properties
 *  3. Renders shared nav & footer
 *  4. Marks active nav link
 *  5. Builds page-specific sections (called from each page's inline script)
 */

(function () {
  const C = window.SITE_CONFIG;
  if (!C) { console.error("config.js must load before config-loader.js"); return; }

  /* ── 1. Google Fonts ─────────────────────────────── */
  function loadFonts() {
    const fonts = [C.typography.headingFont, C.typography.bodyFont]
      .filter(Boolean)
      .map(f => f.replace(/ /g, "+") + ":wght@400;500;600;700;800")
      .join("&family=");
    if (!fonts) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${fonts}&display=swap`;
    document.head.appendChild(link);
  }

  /* ── 2. CSS custom properties ────────────────────── */
  function applyCSSVars() {
    const col = C.colors;
    const typ = C.typography;
    const lay = C.layout;
    const root = document.documentElement.style;
    const set = (k, v) => root.setProperty(k, v);

    set("--color-primary",       col.primary);
    set("--color-primary-dark",  col.primaryDark);
    set("--color-secondary",     col.secondary);
    set("--color-bg",            col.background);
    set("--color-surface",       col.surface);
    set("--color-surface-light", col.surfaceLight);
    set("--color-text",          col.textPrimary);
    set("--color-text-muted",    col.textSecondary);
    set("--color-border",        col.border);
    set("--color-success",       col.success);
    set("--color-warning",       col.warning);
    set("--color-error",         col.error);

    set("--font-heading",  `'${typ.headingFont}', system-ui, sans-serif`);
    set("--font-body",     `'${typ.bodyFont}', system-ui, sans-serif`);
    set("--text-base",     typ.sizeBase);
    set("--text-sm",       typ.sizeSmall);
    set("--text-lg",       typ.sizeLarge);
    set("--text-h1",       typ.h1);
    set("--text-h2",       typ.h2);
    set("--text-h3",       typ.h3);
    set("--text-h4",       typ.h4);
    set("--leading",       typ.lineHeight);
    set("--tracking",      typ.letterSpacing);

    set("--container",    lay.containerWidth);
    set("--section-py",   lay.sectionPadding);
    set("--radius",       lay.borderRadius);
    set("--radius-lg",    lay.borderRadiusLg);
    set("--nav-h",        lay.navHeight);
  }

  /* ── 3. Render nav ───────────────────────────────── */
  function renderNav(currentPage) {
    const nav = C.nav;
    const logoHTML = C.brand.logoImage
      ? `<img src="${C.brand.logoImage}" alt="${C.brand.name}">`
      : C.brand.logoText;

    const linksHTML = nav.links.map(l => {
      const isActive = l.href === currentPage ? " active" : "";
      return `<a href="${l.href}" class="${isActive.trim()}">${l.label}</a>`;
    }).join("");

    const html = `
      <nav class="nav" id="site-nav">
        <div class="container nav-inner">
          <a href="index.html" class="nav-logo">${logoHTML}</a>
          <div class="nav-links" id="nav-links">${linksHTML}</div>
          <a href="${nav.ctaHref}" class="btn btn-primary nav-cta">${nav.ctaLabel}</a>
          <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>`;

    const el = document.getElementById("site-nav-placeholder");
    if (el) el.outerHTML = html;

    // Sticky behaviour
    if (nav.sticky) {
      window.addEventListener("scroll", () => {
        const navEl = document.getElementById("site-nav");
        if (navEl) navEl.classList.toggle("scrolled", window.scrollY > 20);
      }, { passive: true });
    }

    // Mobile toggle
    document.addEventListener("click", e => {
      const btn = document.getElementById("nav-toggle");
      const links = document.getElementById("nav-links");
      if (btn && links) {
        if (btn.contains(e.target)) links.classList.toggle("open");
        else links.classList.remove("open");
      }
    });
  }

  /* ── 4. Render footer ────────────────────────────── */
  function renderFooter() {
    const f = C.footer;
    const b = C.brand;

    const logoHTML = b.logoImage
      ? `<img src="${b.logoImage}" alt="${b.name}" style="height:36px;margin-bottom:.5rem;">`
      : "";

    const colsHTML = f.columns.map(col => `
      <div>
        <p class="footer-col-heading">${col.heading}</p>
        <ul class="footer-col-links">
          ${col.links.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}
        </ul>
      </div>`).join("");

    const socialsHTML = f.socials.map(s => `
      <a href="${s.href}" class="footer-social" aria-label="${s.platform}">${s.icon}</a>
    `).join("");

    const html = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              ${logoHTML}
              <p class="footer-brand-name">${b.logoText}</p>
              <p class="footer-desc">${f.description}</p>
              <div class="footer-socials">${socialsHTML}</div>
            </div>
            ${colsHTML}
          </div>
          <div class="footer-bottom">
            <span>${b.copyright}</span>
            <span>Made with care by ${b.name}</span>
          </div>
        </div>
      </footer>`;

    const el = document.getElementById("site-footer-placeholder");
    if (el) el.outerHTML = html;
  }

  /* ── 5. Page title & favicon ─────────────────────── */
  function applyMeta(pageTitle) {
    document.title = pageTitle
      ? `${pageTitle} — ${C.brand.name}`
      : C.brand.name + " | " + C.brand.tagline;
    if (C.brand.favicon) {
      const link = document.createElement("link");
      link.rel = "icon"; link.href = C.brand.favicon;
      document.head.appendChild(link);
    }
  }

  /* ── PUBLIC helpers used by pages ────────────────── */

  window.SiteLoader = {

    init(currentPage, pageTitle) {
      loadFonts();
      applyCSSVars();
      renderNav(currentPage);
      renderFooter();
      applyMeta(pageTitle);
    },

    /* Reusable section builders */

    badge(text) {
      return `<span class="badge">${text}</span>`;
    },

    pageHero({ badge, heading, subheading, extraHTML = "" }) {
      return `
        <section class="page-hero hero-gradient">
          <div class="container fade-up">
            ${badge ? SiteLoader.badge(badge) : ""}
            <h1>${heading}</h1>
            ${subheading ? `<p>${subheading}</p>` : ""}
            ${extraHTML}
          </div>
        </section>`;
    },

    statsBar(stats) {
      return `
        <div class="container" style="margin-bottom:var(--section-py)">
          <div class="stats-bar">
            ${stats.map(s => `
              <div class="stat">
                <div class="stat-value">${s.value}</div>
                <div class="stat-label">${s.label}</div>
              </div>`).join("")}
          </div>
        </div>`;
    },

    cardGrid(items, cols = 3) {
      return `
        <div class="grid-${cols}">
          ${items.map(item => `
            <div class="card">
              <span class="card-icon">${item.icon}</span>
              <h3>${item.title}</h3>
              <p>${item.description}</p>
            </div>`).join("")}
        </div>`;
    },

    testimonialGrid(items) {
      return `
        <div class="grid-3">
          ${items.map(t => {
            const initials = t.name.split(" ").map(n => n[0]).join("");
            const avatarHTML = t.avatar
              ? `<img src="${t.avatar}" alt="${t.name}">`
              : initials;
            return `
              <div class="testimonial">
                <blockquote>"${t.quote}"</blockquote>
                <div class="testimonial-author">
                  <div class="testimonial-avatar">${avatarHTML}</div>
                  <div>
                    <div class="testimonial-name">${t.name}</div>
                    <div class="testimonial-role">${t.role}</div>
                  </div>
                </div>
              </div>`;
          }).join("")}
        </div>`;
    },

    ctaSection({ heading, subheading, buttonLabel, buttonHref }) {
      return `
        <div class="container">
          <div class="cta-section fade-up">
            <h2>${heading}</h2>
            <p>${subheading}</p>
            <a href="${buttonHref}" class="btn btn-primary">${buttonLabel} →</a>
          </div>
        </div>`;
    },

    sectionHeader({ badge, heading, subheading }) {
      return `
        <div class="section-header fade-up">
          ${badge ? SiteLoader.badge(badge) : ""}
          <h2>${heading}</h2>
          ${subheading ? `<p>${subheading}</p>` : ""}
        </div>`;
    },

  };

})();

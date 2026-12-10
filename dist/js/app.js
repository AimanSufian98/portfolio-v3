/* ==========================================================================
   AIMAN SUFIAN — PERSONAL BRAND PORTFOLIO V3
   Zero-dependency interactive controller
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_V3;
  if (!DATA) return;

  const state = {
    pathway: "all", // 'all' | 'brand' | 'digital'
    caseFilter: "all",
    methodIndex: 0,
  };

  const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  /* ---------- Pathway Switcher (Unified / Brand & Growth / Digital, AI & Ops) ---------- */
  function renderPathwaySwitch() {
    const el = document.getElementById("pathway-switch");
    el.innerHTML = DATA.pathways
      .map(
        (p) => `
      <button
        type="button"
        id="pathway-${p.id}"
        aria-pressed="${state.pathway === p.id}"
        data-pathway="${p.id}"
        title="${escapeHtml(p.label)}"
      >${escapeHtml(p.short)}</button>`
      )
      .join("");

    el.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pathway = btn.dataset.pathway;
        state.caseFilter = state.pathway === "all" ? "all" : state.pathway;
        renderPathwaySwitch();
        updatePathwayHighlights();
        renderImpact(false);
        renderCaseFilters();
        renderCases();
      });
    });
  }

  function updatePathwayHighlights() {
    const banner = document.getElementById("pathway-banner");
    const cvBrand = document.getElementById("hero-cv-brand");
    const cvDigital = document.getElementById("hero-cv-digital");
    const active = DATA.pathways.find((p) => p.id === state.pathway);

    if (state.pathway === "all") {
      banner.classList.remove("visible");
      banner.textContent = "";
      cvBrand.classList.remove("is-highlighted");
      cvDigital.classList.remove("is-highlighted");
    } else {
      banner.classList.add("visible");
      banner.textContent = `${active.label}: ${active.note}`;
      cvBrand.classList.toggle("is-highlighted", active.primaryCv === "brand");
      cvDigital.classList.toggle(
        "is-highlighted",
        active.primaryCv === "digital"
      );
    }
  }

  /* ---------- Section 02: Professional Impact + Counter Animation ---------- */
  function animateCounter(el, target, prefix, suffix, decimals) {
    if (prefersReducedMotion()) {
      el.textContent = `${prefix}${decimals ? target.toFixed(decimals) : target.toLocaleString()}${suffix}`;
      return;
    }
    const duration = 700;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted = decimals
        ? current.toFixed(decimals)
        : Math.round(current).toLocaleString();
      el.textContent = `${prefix}${formatted}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderImpact(shouldAnimate) {
    const grid = document.getElementById("impact-grid");
    grid.innerHTML = DATA.impact
      .map((item, idx) => {
        const dimmed =
          state.pathway !== "all" && item.pathway !== state.pathway;
        return `
          <article class="impact-card${dimmed ? " is-dimmed" : ""}">
            <span class="impact-scope">${escapeHtml(item.scope)}</span>
            <div>
              <div class="impact-value" data-impact-idx="${idx}">${escapeHtml(item.display)}</div>
              <div class="impact-label">${escapeHtml(item.label)}</div>
            </div>
            <p class="impact-detail">${escapeHtml(item.detail)}</p>
          </article>
        `;
      })
      .join("");

    if (shouldAnimate && "IntersectionObserver" in window && !prefersReducedMotion()) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              grid.querySelectorAll(".impact-value").forEach((node) => {
                const item = DATA.impact[Number(node.dataset.impactIdx)];
                animateCounter(
                  node,
                  item.number,
                  item.prefix,
                  item.suffix,
                  item.decimals || 0
                );
              });
              obs.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
      obs.observe(grid);
    }
  }

  /* ---------- Section 03: Professional Experience Chapters ---------- */
  function renderExperience() {
    const root = document.getElementById("experience-chapters");
    root.innerHTML = DATA.experience
      .map(
        (exp) => `
      <article class="exp-chapter" style="--brand-accent:${exp.brandAccent}">
        <div class="exp-top">
          <div>
            <h3 class="exp-company">${escapeHtml(exp.company)}</h3>
            <p class="exp-role">${escapeHtml(exp.role)}</p>
            <div class="exp-brands">
              ${exp.brands.map((b) => `<span>${escapeHtml(b)}</span>`).join("")}
            </div>
          </div>
          <div class="exp-meta">
            <div>${escapeHtml(exp.period)}</div>
            <div>${escapeHtml(exp.location)}</div>
          </div>
        </div>
        <p class="exp-summary">${escapeHtml(exp.summary)}</p>
        <div class="exp-pillars">
          ${exp.pillars
            .map(
              (pil) => `
            <div class="exp-pillar">
              <h4>${escapeHtml(pil.title)}</h4>
              <p>${escapeHtml(pil.text)}</p>
            </div>`
            )
            .join("")}
        </div>
      </article>
    `
      )
      .join("");
  }

  /* ---------- Section 04: 8 Expandable Corporate Case Studies ---------- */
  const CASE_FILTERS = [
    { id: "all", label: "All Corporate Cases (8)" },
    { id: "brand", label: "Brand & Commercial Growth" },
    { id: "digital", label: "Digital Product, AI & Ops" },
  ];

  function renderCaseFilters() {
    const row = document.getElementById("case-filters");
    row.innerHTML = CASE_FILTERS.map(
      (f) => `
      <button
        type="button"
        id="case-filter-${f.id}"
        class="filter-btn"
        aria-pressed="${state.caseFilter === f.id}"
        data-filter="${f.id}"
      >${escapeHtml(f.label)}</button>`
    ).join("");

    row.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.caseFilter = btn.dataset.filter;
        renderCaseFilters();
        renderCases();
      });
    });
  }

  function renderCases() {
    const list = document.getElementById("case-list");
    const items =
      state.caseFilter === "all"
        ? DATA.caseStudies
        : DATA.caseStudies.filter((c) => c.pathways.includes(state.caseFilter));

    list.innerHTML = items
      .map((cs, idx) => {
        const visualsHtml = cs.visuals
          ? `<div class="case-visuals">
              ${cs.visuals
                .map(
                  (v, vIdx) => `
                <button type="button" class="case-visual-btn${v.isPack ? " is-pack" : ""}" data-case="${cs.id}" data-vidx="${vIdx}" aria-label="Enlarge image: ${escapeHtml(v.caption)}">
                  <img src="${v.src}" alt="${escapeHtml(v.caption)}" loading="lazy" />
                  <span>${escapeHtml(v.caption)}</span>
                </button>`
                )
                .join("")}
            </div>`
          : "";

        const diagramHtml = cs.diagram
          ? `<div class="case-diagram">
              <div class="case-diagram-label">${escapeHtml(cs.diagram.label)}</div>
              <ol>
                ${cs.diagram.nodes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
              </ol>
            </div>`
          : "";

        const s = cs.sections;
        return `
          <details class="case-item" id="case-${cs.id}" style="--brand-color:${cs.brandColor}" ${idx === 0 ? "open" : ""}>
            <summary class="case-summary">
              <div class="case-top-meta">
                <span>${escapeHtml(cs.number)}</span>
                <span class="case-company-tag">${escapeHtml(cs.company)}</span>
                <span>${escapeHtml(cs.year)}</span>
                <span class="case-ownership-pill">${escapeHtml(cs.ownership)}</span>
              </div>
              <h3>${escapeHtml(cs.title)}</h3>
              <p class="case-subtitle">${escapeHtml(cs.subtitle)}</p>
              <div class="case-metrics">
                ${cs.headlineMetrics.map((m) => `<span>${escapeHtml(m)}</span>`).join("")}
              </div>
              <span class="case-toggle-icon" aria-hidden="true"></span>
            </summary>

            <div class="case-body">
              ${visualsHtml}
              ${diagramHtml}

              <div class="case-structured-grid">
                <div class="case-block">
                  <h4>Business Context</h4>
                  <p>${escapeHtml(s.context)}</p>
                </div>
                <div class="case-block">
                  <h4>Problem or Opportunity</h4>
                  <p>${escapeHtml(s.problem)}</p>
                </div>
                <div class="case-block">
                  <h4>My Role &amp; Responsibilities</h4>
                  <p>${escapeHtml(s.role)}</p>
                </div>
                <div class="case-block">
                  <h4>Strategic Approach</h4>
                  <p>${escapeHtml(s.strategy)}</p>
                </div>
                <div class="case-block">
                  <h4>Execution</h4>
                  <p>${escapeHtml(s.execution)}</p>
                </div>
                <div class="case-block">
                  <h4>Deliverables</h4>
                  <p>${escapeHtml(s.deliverables)}</p>
                </div>
                <div class="case-block case-block-wide">
                  <h4>Verified Outcomes</h4>
                  <p>${escapeHtml(s.outcomes)}</p>
                </div>
                <div class="case-block case-block-wide">
                  <h4>Learnings</h4>
                  <p>${escapeHtml(s.learnings)}</p>
                </div>
              </div>

              <div class="case-competencies" aria-label="Relevant competencies">
                ${s.competencies.map((c) => `<span>${escapeHtml(c)}</span>`).join("")}
              </div>
            </div>
          </details>
        `;
      })
      .join("");

    list.querySelectorAll(".case-visual-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cs = DATA.caseStudies.find((c) => c.id === btn.dataset.case);
        const vis = cs && cs.visuals && cs.visuals[Number(btn.dataset.vidx)];
        if (vis) openLightbox(vis.src, vis.caption, Boolean(vis.isPack));
      });
    });
  }

  /* ---------- Section 05: Built Independently ---------- */
  function renderIndependent() {
    const grid = document.getElementById("independent-grid");
    grid.innerHTML = DATA.independentProjects
      .map(
        (proj) => `
      <article class="ind-card" id="ind-${proj.id}">
        <div class="ind-badges">
          <span class="ind-ownership">${escapeHtml(proj.ownership)}</span>
          <span class="ind-status">${escapeHtml(proj.status)}</span>
        </div>
        <h3>${escapeHtml(proj.name)}</h3>
        <p class="ind-tagline">${escapeHtml(proj.tagline)}</p>
        <p class="ind-desc">${escapeHtml(proj.description)}</p>
        <ul class="ind-list">
          ${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        ${
          proj.ctaHref
            ? `<a href="${proj.ctaHref}" class="btn btn-lime ind-cta">${escapeHtml(proj.ctaLabel)} ↗</a>`
            : ""
        }
      </article>
    `
      )
      .join("");
  }

  /* ---------- Section 06: How I Work ---------- */
  function renderMethodology() {
    const vc = document.getElementById("value-chain");
    vc.innerHTML = DATA.methodology.valueChain
      .map((step) => `<div class="vc-node">${escapeHtml(step)}</div>`)
      .join("");

    const tabs = document.getElementById("method-tabs");
    const stageEl = document.getElementById("method-stage");

    function paint() {
      tabs.innerHTML = DATA.methodology.stages
        .map(
          (st, idx) => `
        <button
          type="button"
          role="tab"
          id="method-tab-${idx}"
          class="method-tab"
          aria-selected="${idx === state.methodIndex}"
          data-midx="${idx}"
        >
          <small>${escapeHtml(st.step)}</small>
          <strong>${escapeHtml(st.name)}</strong>
        </button>`
        )
        .join("");

      const active = DATA.methodology.stages[state.methodIndex];
      stageEl.innerHTML = `
        <div>
          <p class="section-num">${escapeHtml(active.step)} — ${escapeHtml(active.name)}</p>
          <h3>${escapeHtml(active.headline)}</h3>
          <p>${escapeHtml(active.description)}</p>
        </div>
        <div class="method-proof">
          <small>Applied in Practice</small>
          <p>${escapeHtml(active.proof)}</p>
        </div>
      `;

      tabs.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.methodIndex = Number(btn.dataset.midx);
          paint();
        });
      });
    }

    paint();
  }

  /* ---------- Section 07: Capabilities ---------- */
  function renderCapabilities() {
    const grid = document.getElementById("capabilities-grid");
    grid.innerHTML = DATA.capabilities
      .map(
        (cap) => `
      <article class="cap-card">
        <h3>${escapeHtml(cap.title)}</h3>
        <p class="cap-outcome">${escapeHtml(cap.outcome)}</p>
        <div class="cap-tags">
          ${cap.items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
        </div>
      </article>
    `
      )
      .join("");
  }

  /* ---------- Section 08: Education ---------- */
  function renderEducation() {
    const grid = document.getElementById("education-grid");
    grid.innerHTML = DATA.education
      .map(
        (ed) => `
      <article class="edu-card">
        <span class="edu-badge${ed.badge === "In Progress" ? " is-progress" : ""}">${escapeHtml(ed.badge)}</span>
        <h3>${escapeHtml(ed.institution)}</h3>
        <p class="edu-degree">${escapeHtml(ed.degree)}</p>
        <p class="edu-honours">${escapeHtml(ed.honours)}</p>
        <span class="edu-status">${escapeHtml(ed.status)}</span>
      </article>
    `
      )
      .join("");
  }

  /* ---------- Lightbox Modal ---------- */
  function openLightbox(src, caption, isPack = false) {
    const root = document.getElementById("lightbox-root");
    root.innerHTML = `
      <div class="lightbox-backdrop" role="dialog" aria-modal="true" id="v3-lightbox">
        <div class="lightbox-panel" id="v3-lightbox-panel">
          <button type="button" class="lightbox-close" id="v3-lightbox-close" aria-label="Close image preview">×</button>
          <div class="lightbox-media${isPack ? " is-pack" : ""}">
            <img src="${src}" alt="${escapeHtml(caption)}" />
          </div>
          <div class="lightbox-caption">${escapeHtml(caption)}</div>
        </div>
      </div>
    `;

    const close = () => {
      root.innerHTML = "";
      document.removeEventListener("keydown", onEsc);
    };
    const onEsc = (e) => {
      if (e.key === "Escape") close();
    };
    document.getElementById("v3-lightbox").addEventListener("click", close);
    document
      .getElementById("v3-lightbox-panel")
      .addEventListener("click", (e) => e.stopPropagation());
    document
      .getElementById("v3-lightbox-close")
      .addEventListener("click", close);
    document.addEventListener("keydown", onEsc);
  }

  /* ---------- Header Mobile Drawer, Active Nav & Copy Email ---------- */
  function initNavigationAndContact() {
    const nav = document.getElementById("main-nav");
    const toggle = document.getElementById("menu-toggle");
    const header = document.getElementById("site-header");

    function closeMenu(returnFocus) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        closeMenu(true);
      }
    });

    document.addEventListener("pointerdown", (e) => {
      if (nav.classList.contains("open") && !header.contains(e.target)) {
        closeMenu(false);
      }
    });

    // Active section highlight
    const navLinks = Array.from(nav.querySelectorAll("a"));
    const sectionIds = navLinks.map((a) => a.getAttribute("href").slice(1));
    function onScroll() {
      const current = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el) => el && el.getBoundingClientRect().top <= window.innerHeight * 0.35)
        .at(-1);
      navLinks.forEach((a) => {
        const match = current && a.getAttribute("href") === `#${current.id}`;
        if (match) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Scroll reveal for editorial sections
    const sections = document.querySelectorAll("main .section");
    if ("IntersectionObserver" in window && !prefersReducedMotion()) {
      sections.forEach((sec) => sec.classList.add("reveal-section"));
      const revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      sections.forEach((sec) => revObs.observe(sec));
    }

    // One-click copy email
    const copyBtn = document.getElementById("copy-email-btn");
    let timer = null;
    copyBtn.addEventListener("click", async () => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(DATA.meta.email);
        ok = true;
      } catch {
        const ta = document.createElement("textarea");
        ta.value = DATA.meta.email;
        ta.style.cssText = "position:fixed;top:0;left:-9999px";
        document.body.append(ta);
        ta.select();
        try {
          ok = document.execCommand("copy");
        } catch {
          ok = false;
        }
        ta.remove();
      }
      copyBtn.textContent = ok ? "Copied!" : "Select email to copy";
      clearTimeout(timer);
      timer = setTimeout(() => {
        copyBtn.textContent = "Copy email";
      }, 2400);
    });
  }

  // Boot V3
  renderPathwaySwitch();
  updatePathwayHighlights();
  renderImpact(true);
  renderExperience();
  renderCaseFilters();
  renderCases();
  renderIndependent();
  renderMethodology();
  renderCapabilities();
  renderEducation();
  initNavigationAndContact();
})();

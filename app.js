/* ==========================================================================
   Fleur de Dance — Studio Hub Controller (app.js)
   Intent Router, Built-In Studio Stage with Mandatory Exit Cutoff,
   Multi-App Session Recipes, Surprise Me Dealer & PWA Lifecycle
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.FDD_STUDIO_DATA;
  if (!DATA) return;

  // Only include active (non-comingSoon) apps in the live Hub
  const LIVE_APPS = DATA.apps.filter((app) => !app.comingSoon);

  const STORAGE_KEYS = {
    theme: "fdd_hub_theme_v1",
    favorites: "fdd_hub_favorites_v1",
    recent: "fdd_hub_recent_v1",
    prefs: "fdd_hub_prefs_v1",
    recipeDone: "fdd_hub_recipe_done_v1",
    urlOverrides: "fdd_hub_url_overrides_v1"
  };

  /* ------------------------------------------------------------------------
     SAFE STORAGE HELPERS (Never crash in restricted iframes / Safari private)
     ------------------------------------------------------------------------ */
  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or iframe privacy blocks
    }
  }

  /* ------------------------------------------------------------------------
     SVG ICON LIBRARY (Crisp inline glyphs for routes and each studio app)
     ------------------------------------------------------------------------ */
  const ROUTE_ICONS = {
    sunrise: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><path d="M4.93 7.93l2.12 2.12"/><path d="M19.07 7.93l-2.12 2.12"/><path d="M3 16h18"/><path d="M7 16a5 5 0 0 1 10 0"/><path d="M5 20h14"/></svg>`,
    flow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12c2.5-4 5.5-4 8 0s5.5 4 8 0"/><path d="M3 7c2.5-4 5.5-4 8 0s5.5 4 8 0" opacity="0.65"/><path d="M3 17c2.5-4 5.5-4 8 0s5.5 4 8 0" opacity="0.65"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
  };

  const APP_GLYPHS = {
    downbeat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="14.5" r="4"/><circle cx="7.5" cy="14.5" r="1.4" fill="currentColor" stroke="none"/><path d="M15.5 6.5l1.3 2.5 2.7.5-2 1.9.4 2.7-2.4-1.2-2.4 1.2.4-2.7-2-1.9 2.7-.5 1.3-2.5z"/><path d="M3 20.5h18" opacity="0.6"/></svg>`,
    phrase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="3.5" height="11" rx="1.2"/><rect x="8.5" y="13" width="3.5" height="7" rx="1.2"/><rect x="14" y="10.5" width="3.5" height="9.5" rx="1.2"/><rect x="19.5" y="5" width="2.5" height="15" rx="1"/><path d="M4.75 4l1.2 1.8-1.2 1.8-1.2-1.8L4.75 4z" fill="currentColor" stroke="none"/></svg>`,
    dice: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/></svg>`,
    elemental: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c4 4.5 6 7.8 6 11a6 6 0 1 1-12 0c0-3.2 2-6.5 6-11z"/><path d="M12 11v7"/><path d="M9 14.5c1.5 1 4.5 1 6 0"/></svg>`,
    catalyst: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M12 2v20"/><path d="M3 7l18 10"/><path d="M21 7L3 17"/></svg>`,
    tensegrity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 4v16"/><path d="M5.5 8.5l13 7"/><path d="M18.5 8.5l-13 7"/></svg>`,
    "atlas-wcs": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 9h6"/><path d="M9 13h4"/></svg>`
  };

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  const defaultPrefs = {
    openInStage: true,
    showRouteTips: true
  };

  const state = {
    theme: readStorage(STORAGE_KEYS.theme, "night"),
    activeRouteId: null, // null = All Studio Apps
    styleFilter: "all",
    playerFilter: "all",
    favoritesOnly: false,
    searchQuery: "",
    projectorMode: false,
    favorites: new Set(readStorage(STORAGE_KEYS.favorites, [])),
    recent: readStorage(STORAGE_KEYS.recent, []),
    prefs: Object.assign({}, defaultPrefs, readStorage(STORAGE_KEYS.prefs, {})),
    recipeDone: readStorage(STORAGE_KEYS.recipeDone, {}),
    urlOverrides: readStorage(STORAGE_KEYS.urlOverrides, {}),
    activeStageAppId: null,
    activeRecipeContext: null, // { recipeId, stepIndex }
    currentSurprisePick: null,
    deferredInstallPrompt: null,
    toastTimer: null,
    stageLoadTimer: null,
    wakeLockSentinel: null
  };

  /* ------------------------------------------------------------------------
     DOM REFERENCES
     ------------------------------------------------------------------------ */
  const dom = {
    hubShell: document.getElementById("hubShell"),
    metaThemeColor: document.getElementById("metaThemeColor"),
    greetingKicker: document.getElementById("greetingKicker"),
    routeGrid: document.getElementById("routeGrid"),
    routeBanner: document.getElementById("routeBanner"),
    continuityStrip: document.getElementById("continuityStrip"),
    appsSectionTitle: document.getElementById("appsSectionTitle"),
    appsCountBadge: document.getElementById("appsCountBadge"),
    appsGrid: document.getElementById("appsGrid"),
    emptyState: document.getElementById("emptyState"),
    searchInput: document.getElementById("searchInput"),
    btnClearSearch: document.getElementById("btnClearSearch"),
    btnFavoritesOnly: document.getElementById("btnFavoritesOnly"),
    btnResetFilters: document.getElementById("btnResetFilters"),
    btnEmptyReset: document.getElementById("btnEmptyReset"),
    recipesGrid: document.getElementById("recipesGrid"),
    btnClearRecipeProgress: document.getElementById("btnClearRecipeProgress"),

    btnSurpriseMe: document.getElementById("btnSurpriseMe"),
    btnInstallPwa: document.getElementById("btnInstallPwa"),
    btnProjectorToggle: document.getElementById("btnProjectorToggle"),
    btnThemeToggle: document.getElementById("btnThemeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    btnOpenSettings: document.getElementById("btnOpenSettings"),
    btnFooterHelp: document.getElementById("btnFooterHelp"),

    studioStage: document.getElementById("studioStage"),
    stageIframe: document.getElementById("fdd-mg-iframe"),
    stageLoading: document.getElementById("stageLoading"),
    stageLoadingText: document.getElementById("stageLoadingText"),
    stageAppDot: document.getElementById("stageAppDot"),
    stageAppName: document.getElementById("stageAppName"),
    stageAppTip: document.getElementById("stageAppTip"),
    stageQuickSwitch: document.getElementById("stageQuickSwitch"),
    btnStageBack: document.getElementById("btnStageBack"),
    btnStageReload: document.getElementById("btnStageReload"),
    btnStageExternal: document.getElementById("btnStageExternal"),
    btnStageNextStep: document.getElementById("btnStageNextStep"),
    stageNextStepLabel: document.getElementById("stageNextStepLabel"),

    surpriseModal: document.getElementById("surpriseModal"),
    surpriseBody: document.getElementById("surpriseBody"),
    btnRerollSurprise: document.getElementById("btnRerollSurprise"),
    btnLaunchSurprise: document.getElementById("btnLaunchSurprise"),

    settingsModal: document.getElementById("settingsModal"),
    toggleStageMode: document.getElementById("toggleStageMode"),
    toggleAutoRecipeTip: document.getElementById("toggleAutoRecipeTip"),
    urlOverridesList: document.getElementById("urlOverridesList"),
    btnSaveUrls: document.getElementById("btnSaveUrls"),
    btnResetUrls: document.getElementById("btnResetUrls"),

    hubToast: document.getElementById("hubToast")
  };

  /* ------------------------------------------------------------------------
     UTILITY HELPERS
     ------------------------------------------------------------------------ */
  function getAppById(id) {
    return LIVE_APPS.find((a) => a.id === id) || null;
  }

  function getRouteById(id) {
    return DATA.routes.find((r) => r.id === id) || null;
  }

  function getAppUrl(app) {
    if (!app) return "about:blank";
    const override = state.urlOverrides && state.urlOverrides[app.id];
    return override && override.trim() ? override.trim() : app.url;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function scrollToElement(el) {
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 14;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  function showToast(message, durationMs) {
    if (!dom.hubToast) return;
    clearTimeout(state.toastTimer);
    dom.hubToast.textContent = message;
    dom.hubToast.hidden = false;
    state.toastTimer = setTimeout(() => {
      dom.hubToast.hidden = true;
    }, durationMs || 2800);
  }

  function postHubHeight() {
    if (!dom.hubShell || window.parent === window || state.activeStageAppId) return;
    try {
      const h = Math.ceil(dom.hubShell.getBoundingClientRect().height);
      if (h > 0) {
        window.parent.postMessage({ type: "studioHubHeight", height: h }, "*");
      }
    } catch {
      // Ignore cross-origin parent posting errors
    }
  }

  function postStageState(isOpen) {
    if (window.parent === window) return;
    try {
      window.parent.postMessage({ type: "studioHubStageState", open: Boolean(isOpen) }, "*");
    } catch {
      // Ignore cross-origin parent posting errors
    }
  }

  function setTimeGreeting() {
    if (!dom.greetingKicker) return;
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      dom.greetingKicker.textContent = "Good Morning · Welcome to the Floor";
    } else if (hour >= 12 && hour < 17) {
      dom.greetingKicker.textContent = "Good Afternoon · Ready to Move?";
    } else if (hour >= 17 && hour < 22) {
      dom.greetingKicker.textContent = "Good Evening · Studio Floor Is Open";
    } else {
      dom.greetingKicker.textContent = "Late-Night Studio · Move at Your Own Pace";
    }
  }

  /* ------------------------------------------------------------------------
     MANDATORY EXIT CUTOFF (AGENTS.md Section 1)
     Silences embedded iframes, speech synthesis, timers, and wake locks.
     ------------------------------------------------------------------------ */
  function silenceEmbeddedStage() {
    clearTimeout(state.stageLoadTimer);
    state.stageLoadTimer = null;

    if (dom.stageIframe) {
      try {
        if (dom.stageIframe.contentWindow) {
          dom.stageIframe.contentWindow.postMessage({ type: "fddStopAudio" }, "*");
        }
      } catch {
        // Ignore cross-origin postMessage errors
      }
      try {
        dom.stageIframe.src = "about:blank";
        dom.stageIframe.removeAttribute("src");
      } catch {
        // Ignore
      }
    }

    if (window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  function stopAllMediaAndTimers() {
    silenceEmbeddedStage();

    clearTimeout(state.toastTimer);
    state.toastTimer = null;

    if (state.wakeLockSentinel) {
      try {
        state.wakeLockSentinel.release();
      } catch {
        // Ignore
      }
      state.wakeLockSentinel = null;
    }
  }

  // Wire all three mandatory exit triggers
  window.addEventListener("pagehide", stopAllMediaAndTimers);
  window.addEventListener("beforeunload", stopAllMediaAndTimers);
  window.addEventListener("message", function (e) {
    if (e.data && e.data.type === "fddStopAudio") {
      stopAllMediaAndTimers();
      if (state.activeStageAppId) {
        closeStudioStage(true);
      }
    }
  });

  /* ------------------------------------------------------------------------
     THEME & PROJECTOR MODE
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const resolved = theme === "parchment" ? "parchment" : "night";
    state.theme = resolved;
    document.documentElement.setAttribute("data-theme", resolved);
    writeStorage(STORAGE_KEYS.theme, resolved);

    if (dom.themeIcon) {
      dom.themeIcon.textContent = resolved === "night" ? "☀" : "🌙";
    }
    if (dom.btnThemeToggle) {
      dom.btnThemeToggle.title =
        resolved === "night"
          ? "Switch to Warm Parchment (Light)"
          : "Switch to Studio Night (Dark)";
    }
    if (dom.metaThemeColor) {
      dom.metaThemeColor.setAttribute(
        "content",
        resolved === "night" ? "#0f1115" : "#F3ECDD"
      );
    }
  }

  function toggleProjectorMode(forceValue) {
    state.projectorMode =
      typeof forceValue === "boolean" ? forceValue : !state.projectorMode;
    document.body.classList.toggle("projector-mode", state.projectorMode);
    if (dom.btnProjectorToggle) {
      dom.btnProjectorToggle.setAttribute(
        "aria-pressed",
        String(state.projectorMode)
      );
    }
    showToast(
      state.projectorMode
        ? "10-Foot Studio Projector View On"
        : "Standard Studio View Restored",
      1800
    );
    requestAnimationFrame(postHubHeight);
  }

  /* ------------------------------------------------------------------------
     FILTERING & ORDERING LOGIC
     ------------------------------------------------------------------------ */
  function getFilteredApps() {
    const query = state.searchQuery.trim().toLowerCase();
    const activeRoute = getRouteById(state.activeRouteId);

    let list = LIVE_APPS.filter((app) => {
      if (activeRoute && !app.routes.includes(activeRoute.id)) {
        return false;
      }
      if (state.styleFilter !== "all" && !app.styles.includes(state.styleFilter)) {
        return false;
      }
      if (
        state.playerFilter !== "all" &&
        !app.players.includes(state.playerFilter)
      ) {
        return false;
      }
      if (state.favoritesOnly && !state.favorites.has(app.id)) {
        return false;
      }
      if (query) {
        const haystack = [
          app.name,
          app.subtitle,
          app.description,
          app.badge,
          ...(app.tags || []),
          ...(app.highlights || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    // Sort by route recommendation order when a route is selected
    if (activeRoute && Array.isArray(activeRoute.appOrder)) {
      list = list.slice().sort((a, b) => {
        const ia = activeRoute.appOrder.indexOf(a.id);
        const ib = activeRoute.appOrder.indexOf(b.id);
        const rankA = ia === -1 ? 999 : ia;
        const rankB = ib === -1 ? 999 : ib;
        return rankA - rankB;
      });
    }

    return list;
  }

  function hasActiveFilters() {
    return Boolean(
      state.activeRouteId ||
        state.styleFilter !== "all" ||
        state.playerFilter !== "all" ||
        state.favoritesOnly ||
        state.searchQuery.trim()
    );
  }

  function resetAllFilters() {
    state.activeRouteId = null;
    state.styleFilter = "all";
    state.playerFilter = "all";
    state.favoritesOnly = false;
    state.searchQuery = "";
    if (dom.searchInput) dom.searchInput.value = "";
    if (dom.btnClearSearch) dom.btnClearSearch.hidden = true;
    syncFilterButtonsUI();
    renderAll();
  }

  /* ------------------------------------------------------------------------
     RENDERERS
     ------------------------------------------------------------------------ */
  function renderRoutes() {
    if (!dom.routeGrid) return;

    dom.routeGrid.innerHTML = DATA.routes
      .map((route) => {
        const isActive = state.activeRouteId === route.id;
        const appCount = LIVE_APPS.filter((a) => a.routes.includes(route.id)).length;
        const iconSvg = ROUTE_ICONS[route.icon] || ROUTE_ICONS.spark;
        return `
          <button
            type="button"
            class="route-card ${isActive ? "active" : ""}"
            style="--route-accent: ${route.accent};"
            data-route-id="${route.id}"
            role="radio"
            aria-checked="${isActive ? "true" : "false"}"
          >
            <div class="route-card-top">
              <span class="route-icon-badge" aria-hidden="true">${iconSvg}</span>
              <span class="route-app-count">${appCount} apps</span>
            </div>
            <span class="route-kicker">${escapeHtml(route.kicker)}</span>
            <h3 class="route-title">${escapeHtml(route.label)}</h3>
            <p class="route-desc">${escapeHtml(route.summary)}</p>
            ${
              isActive
                ? `<span class="route-active-pill">● Active route · tap again for all</span>`
                : ""
            }
          </button>
        `;
      })
      .join("");

    // Contextual recommendation banner
    const activeRoute = getRouteById(state.activeRouteId);
    if (!activeRoute || !dom.routeBanner) {
      if (dom.routeBanner) dom.routeBanner.hidden = true;
      return;
    }

    const combo = activeRoute.recommendedCombo;
    const comboButtons = combo.appIds
      .map((id, idx) => {
        const app = getAppById(id);
        if (!app) return "";
        return `
          <button type="button" class="pill-btn ${idx === 0 ? "pill-btn-gold" : ""}" data-launch-app="${app.id}">
            ${idx + 1}. ${escapeHtml(app.name)}
          </button>
        `;
      })
      .join("");

    dom.routeBanner.style.borderColor = activeRoute.accent;
    dom.routeBanner.innerHTML = `
      <div class="route-banner-copy">
        <div class="route-banner-kicker">${escapeHtml(activeRoute.label)} · Suggested Flow</div>
        <h4 class="route-banner-title">${escapeHtml(combo.title)}</h4>
        <p class="route-banner-text">${escapeHtml(combo.description)}</p>
      </div>
      <div class="route-banner-actions">
        ${comboButtons}
        <button type="button" class="ghost-btn" id="btnClearRoute">Show All ${LIVE_APPS.length}</button>
      </div>
    `;
    dom.routeBanner.hidden = false;
  }

  function renderContinuityStrip() {
    if (!dom.continuityStrip) return;
    const recentApps = state.recent
      .map((id) => getAppById(id))
      .filter(Boolean)
      .slice(0, 3);
    const favApps = LIVE_APPS.filter(
      (a) => state.favorites.has(a.id) && !recentApps.some((r) => r.id === a.id)
    );

    const pills = [];
    recentApps.forEach((app) => {
      pills.push(`
        <button type="button" class="quick-launch-pill" data-launch-app="${app.id}" title="Continue ${escapeHtml(app.name)}">
          <span class="quick-dot" style="background:${app.accent};"></span>
          <span>${escapeHtml(app.name)}</span>
        </button>
      `);
    });
    favApps.slice(0, 3).forEach((app) => {
      pills.push(`
        <button type="button" class="quick-launch-pill" data-launch-app="${app.id}" title="Pinned favorite: ${escapeHtml(app.name)}">
          <span aria-hidden="true" style="color:var(--gold);">★</span>
          <span>${escapeHtml(app.name)}</span>
        </button>
      `);
    });

    if (!pills.length) {
      dom.continuityStrip.hidden = true;
      return;
    }

    const label = recentApps.length ? "Jump Back In" : "Starred Studio Apps";
    dom.continuityStrip.innerHTML = `
      <span class="continuity-label">${label}</span>
      <div class="continuity-pills">${pills.join("")}</div>
    `;
    dom.continuityStrip.hidden = false;
  }

  function renderApps() {
    if (!dom.appsGrid) return;

    const filtered = getFilteredApps();
    const activeRoute = getRouteById(state.activeRouteId);

    if (dom.appsSectionTitle) {
      dom.appsSectionTitle.textContent = activeRoute
        ? `${activeRoute.label} Picks`
        : "All Studio Apps";
    }
    if (dom.appsCountBadge) {
      dom.appsCountBadge.textContent = `${filtered.length} ${
        filtered.length === 1 ? "app" : "apps"
      }`;
    }
    if (dom.btnResetFilters) {
      dom.btnResetFilters.hidden = !hasActiveFilters();
    }

    if (!filtered.length) {
      dom.appsGrid.innerHTML = "";
      if (dom.emptyState) dom.emptyState.hidden = false;
      requestAnimationFrame(postHubHeight);
      return;
    }

    if (dom.emptyState) dom.emptyState.hidden = true;

    dom.appsGrid.innerHTML = filtered
      .map((app) => {
        const isStarred = state.favorites.has(app.id);
        const appUrl = getAppUrl(app);
        const isOverridden = Boolean(
          state.urlOverrides && state.urlOverrides[app.id]
        );
        const showPendingBadge = app.status === "local-ready" && !isOverridden;
        const routeTip =
          activeRoute &&
          state.prefs.showRouteTips &&
          app.routeTips &&
          app.routeTips[activeRoute.id]
            ? app.routeTips[activeRoute.id]
            : null;
        const glyphSvg = APP_GLYPHS[app.glyph] || APP_GLYPHS.catalyst;

        const metaTags = [];
        if (app.duration) metaTags.push(app.duration);
        if (app.players.includes("solo") && app.players.includes("partner")) {
          metaTags.push("Solo & Partner");
        } else if (app.players.includes("partner")) {
          metaTags.push("Partner & Group");
        } else {
          metaTags.push("Solo");
        }
        if (app.hasProjector) metaTags.push("10-ft Projector");

        return `
          <article class="app-card" style="--app-accent: ${app.accent};">
            <div class="app-card-head">
              <div class="app-card-identity">
                <div class="app-glyph" aria-hidden="true">${glyphSvg}</div>
                <div>
                  <div class="app-badge-row">
                    <span class="app-badge">${escapeHtml(app.badge)}</span>
                    ${
                      showPendingBadge
                        ? `<span class="status-pill status-pill-pending" title="${escapeHtml(app.statusNote || "")}">Ready to Publish</span>`
                        : isOverridden
                        ? `<span class="status-pill">Custom URL</span>`
                        : ""
                    }
                  </div>
                  <h4 class="app-name">${escapeHtml(app.name)}</h4>
                </div>
              </div>
              <button
                type="button"
                class="app-star-btn ${isStarred ? "starred" : ""}"
                data-star-app="${app.id}"
                aria-pressed="${isStarred ? "true" : "false"}"
                aria-label="${isStarred ? "Remove from favorites" : "Add to favorites"}"
                title="${isStarred ? "Remove favorite" : "Star favorite"}"
              >
                ${isStarred ? "★" : "☆"}
              </button>
            </div>

            <p class="app-subtitle">${escapeHtml(app.subtitle)}</p>

            ${
              routeTip
                ? `<p class="app-route-tip"><strong>Start here:</strong> ${escapeHtml(routeTip)}</p>`
                : `<p class="app-desc">${escapeHtml(app.description)}</p>`
            }

            <ul class="app-highlights">
              ${app.highlights
                .map((item) => `<li>${escapeHtml(item)}</li>`)
                .join("")}
            </ul>

            <div class="app-meta-row">
              ${metaTags
                .map((tag) => `<span class="meta-tag">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>

            <div class="app-card-actions">
              <button type="button" class="btn-launch-primary" data-launch-app="${app.id}">
                <span>${state.prefs.openInStage ? "Launch on Floor" : "Open App"}</span>
                <span aria-hidden="true">${state.prefs.openInStage ? "→" : "↗"}</span>
              </button>
              <a
                class="btn-launch-ext"
                href="${escapeHtml(appUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                data-ext-app="${app.id}"
                title="Open ${escapeHtml(app.name)} in a full browser tab"
                aria-label="Open ${escapeHtml(app.name)} in a new tab"
              >
                ↗
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    requestAnimationFrame(postHubHeight);
  }

  function renderRecipes() {
    if (!dom.recipesGrid) return;

    const doneKeys = Object.keys(state.recipeDone).filter(
      (k) => state.recipeDone[k]
    );
    if (dom.btnClearRecipeProgress) {
      dom.btnClearRecipeProgress.hidden = doneKeys.length === 0;
    }

    // Bring recipes matching the active route to the front
    const sortedRecipes = DATA.recipes.slice().sort((a, b) => {
      if (!state.activeRouteId) return 0;
      const aMatch = a.routeId === state.activeRouteId ? 0 : 1;
      const bMatch = b.routeId === state.activeRouteId ? 0 : 1;
      return aMatch - bMatch;
    });

    dom.recipesGrid.innerHTML = sortedRecipes
      .map((recipe) => {
        const isMatched =
          state.activeRouteId && recipe.routeId === state.activeRouteId;
        const stepsHtml = recipe.steps
          .map((step, idx) => {
            const app = getAppById(step.appId);
            if (!app) return "";
            const stepKey = `${recipe.id}::${idx}`;
            const isDone = Boolean(state.recipeDone[stepKey]);
            return `
              <li class="recipe-step ${isDone ? "done" : ""}">
                <button
                  type="button"
                  class="recipe-check-btn"
                  data-toggle-step="${stepKey}"
                  aria-pressed="${isDone ? "true" : "false"}"
                  title="${isDone ? "Mark step incomplete" : "Mark step complete"}"
                >
                  ${isDone ? "✓" : idx + 1}
                </button>
                <div class="recipe-step-body">
                  <div class="recipe-step-head">
                    <span class="recipe-step-app" style="color:${app.accent};">${escapeHtml(app.name)}</span>
                    <span class="recipe-step-time">${escapeHtml(step.duration)}</span>
                  </div>
                  <p class="recipe-step-prompt">${escapeHtml(step.prompt)}</p>
                </div>
                <button
                  type="button"
                  class="recipe-step-go"
                  data-launch-recipe="${recipe.id}"
                  data-launch-step="${idx}"
                >
                  Go →
                </button>
              </li>
            `;
          })
          .join("");

        return `
          <article class="recipe-card ${isMatched ? "recipe-matched" : ""}">
            <div class="recipe-top">
              <div class="recipe-badges">
                <span class="recipe-pill">${escapeHtml(recipe.mood)}</span>
                <span class="meta-tag">${escapeHtml(recipe.style)}</span>
              </div>
              <span class="recipe-duration">${escapeHtml(recipe.duration)}</span>
            </div>
            <h4 class="recipe-title">${escapeHtml(recipe.title)}</h4>
            <p class="recipe-desc">${escapeHtml(recipe.description)}</p>
            <ol class="recipe-steps">${stepsHtml}</ol>
            <button
              type="button"
              class="pill-btn pill-btn-gold recipe-start-btn"
              data-launch-recipe="${recipe.id}"
              data-launch-step="0"
            >
              Start Flow from Step 1 →
            </button>
          </article>
        `;
      })
      .join("");

    requestAnimationFrame(postHubHeight);
  }

  function renderStageSwitcher() {
    if (!dom.stageQuickSwitch) return;
    dom.stageQuickSwitch.innerHTML = LIVE_APPS
      .map(
        (app) =>
          `<option value="${app.id}">${escapeHtml(app.name)}</option>`
      )
      .join("");
  }

  function renderUrlOverridesSettings() {
    if (!dom.urlOverridesList) return;
    dom.urlOverridesList.innerHTML = LIVE_APPS
      .map((app) => {
        const currentVal =
          (state.urlOverrides && state.urlOverrides[app.id]) || "";
        return `
          <div class="url-override-item">
            <label for="urlOverride_${app.id}">${escapeHtml(app.name)}</label>
            <input
              type="url"
              id="urlOverride_${app.id}"
              data-override-app="${app.id}"
              value="${escapeHtml(currentVal)}"
              placeholder="${escapeHtml(app.url)}"
            />
          </div>
        `;
      })
      .join("");
  }

  function syncFilterButtonsUI() {
    document
      .querySelectorAll('[data-filter-group="style"]')
      .forEach((btn) => {
        btn.classList.toggle(
          "active",
          btn.dataset.filterValue === state.styleFilter
        );
      });
    document
      .querySelectorAll('[data-filter-group="player"]')
      .forEach((btn) => {
        btn.classList.toggle(
          "active",
          btn.dataset.filterValue === state.playerFilter
        );
      });
    if (dom.btnFavoritesOnly) {
      dom.btnFavoritesOnly.setAttribute(
        "aria-pressed",
        String(state.favoritesOnly)
      );
      dom.btnFavoritesOnly.classList.toggle("active", state.favoritesOnly);
    }
  }

  function renderAll() {
    renderRoutes();
    renderContinuityStrip();
    renderApps();
    renderRecipes();
  }

  /* ------------------------------------------------------------------------
     LAUNCHING APPS & STUDIO STAGE LIFECYCLE
     ------------------------------------------------------------------------ */
  function recordRecent(appId) {
    state.recent = [appId, ...state.recent.filter((id) => id !== appId)].slice(
      0,
      4
    );
    writeStorage(STORAGE_KEYS.recent, state.recent);
    renderContinuityStrip();
  }

  function launchApp(appId, options) {
    const app = getAppById(appId);
    if (!app) return;

    const opts = options || {};
    const targetUrl = getAppUrl(app);
    recordRecent(app.id);

    const isOverridden = Boolean(
      state.urlOverrides && state.urlOverrides[app.id]
    );
    if (app.status === "local-ready" && !isOverridden) {
      showToast(
        "Movement Atlas for WCS is ready locally — push to GitHub Pages or set a local URL in Settings (⚙).",
        4200
      );
    }

    // Direct new tab mode if user disabled Studio Stage
    if (!state.prefs.openInStage && !opts.forceStage) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      return;
    }

    // Cleanly stop any previously running app inside the Stage first
    silenceEmbeddedStage();

    state.activeStageAppId = app.id;
    state.activeRecipeContext = opts.recipeContext || null;

    if (dom.stageAppDot) dom.stageAppDot.style.background = app.accent;
    if (dom.stageAppName) dom.stageAppName.textContent = app.name;
    if (dom.stageQuickSwitch) dom.stageQuickSwitch.value = app.id;
    if (dom.btnStageExternal) dom.btnStageExternal.href = targetUrl;

    // Set coaching tip in Stage bar
    let tipText = app.subtitle;
    if (opts.customPrompt) {
      tipText = opts.customPrompt;
    } else if (
      state.prefs.showRouteTips &&
      state.activeRouteId &&
      app.routeTips &&
      app.routeTips[state.activeRouteId]
    ) {
      tipText = app.routeTips[state.activeRouteId];
    }
    if (dom.stageAppTip) {
      dom.stageAppTip.textContent = state.prefs.showRouteTips ? tipText : "";
    }

    // Recipe Next Step button
    updateStageRecipeNextButton();

    // Open stage overlay
    if (dom.studioStage) dom.studioStage.hidden = false;
    document.body.classList.add("stage-open");
    postStageState(true);

    if (dom.stageLoading) {
      dom.stageLoading.classList.remove("hidden");
      if (dom.stageLoadingText) {
        dom.stageLoadingText.textContent = `Opening ${app.name}…`;
      }
    }

    // Load iframe after short tick so previous audio cleanup registers cleanly
    state.stageLoadTimer = setTimeout(() => {
      if (dom.stageIframe && state.activeStageAppId === app.id) {
        dom.stageIframe.title = `Fleur de Dance — ${app.name}`;
        dom.stageIframe.src = targetUrl;
      }
    }, 45);
  }

  function updateStageRecipeNextButton() {
    if (!dom.btnStageNextStep) return;
    const ctx = state.activeRecipeContext;
    if (!ctx) {
      dom.btnStageNextStep.hidden = true;
      return;
    }
    const recipe = DATA.recipes.find((r) => r.id === ctx.recipeId);
    if (!recipe) {
      dom.btnStageNextStep.hidden = true;
      return;
    }
    const nextIdx = ctx.stepIndex + 1;
    if (nextIdx < recipe.steps.length) {
      const nextApp = getAppById(recipe.steps[nextIdx].appId);
      dom.stageNextStepLabel.textContent = nextApp
        ? `Next: ${nextApp.name} →`
        : "Next Step →";
      dom.btnStageNextStep.hidden = false;
    } else {
      dom.stageNextStepLabel.textContent = "Finish Recipe ✓";
      dom.btnStageNextStep.hidden = false;
    }
  }

  function closeStudioStage(silent) {
    silenceEmbeddedStage();
    state.activeStageAppId = null;
    state.activeRecipeContext = null;
    if (dom.studioStage) dom.studioStage.hidden = true;
    document.body.classList.remove("stage-open");
    postStageState(false);
    if (!silent) {
      requestAnimationFrame(postHubHeight);
    }
  }

  function launchRecipeStep(recipeId, stepIndex) {
    const recipe = DATA.recipes.find((r) => r.id === recipeId);
    if (!recipe || !recipe.steps[stepIndex]) return;
    const step = recipe.steps[stepIndex];
    launchApp(step.appId, {
      forceStage: state.prefs.openInStage,
      customPrompt: `Step ${stepIndex + 1}/${recipe.steps.length} (${step.duration}): ${step.prompt}`,
      recipeContext: { recipeId, stepIndex }
    });
  }

  function advanceRecipeStep() {
    const ctx = state.activeRecipeContext;
    if (!ctx) return;
    const recipe = DATA.recipes.find((r) => r.id === ctx.recipeId);
    if (!recipe) return;

    // Mark current step done
    const stepKey = `${ctx.recipeId}::${ctx.stepIndex}`;
    state.recipeDone[stepKey] = true;
    writeStorage(STORAGE_KEYS.recipeDone, state.recipeDone);
    renderRecipes();

    const nextIdx = ctx.stepIndex + 1;
    if (nextIdx < recipe.steps.length) {
      launchRecipeStep(ctx.recipeId, nextIdx);
    } else {
      closeStudioStage();
      showToast(`Completed "${recipe.title}"! Beautiful work on the floor.`, 3200);
    }
  }

  /* ------------------------------------------------------------------------
     SURPRISE ME DEALER
     ------------------------------------------------------------------------ */
  function pickSurpriseApp(excludeId) {
    let pool = getFilteredApps();
    if (!pool.length) pool = LIVE_APPS.slice();
    if (pool.length > 1 && excludeId) {
      pool = pool.filter((a) => a.id !== excludeId);
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    state.currentSurprisePick = chosen;

    const activeRoute = getRouteById(state.activeRouteId);
    let promptText = chosen.description;
    if (activeRoute && chosen.routeTips && chosen.routeTips[activeRoute.id]) {
      promptText = chosen.routeTips[activeRoute.id];
    } else if (chosen.routeTips) {
      const tipKeys = Object.keys(chosen.routeTips);
      if (tipKeys.length) {
        promptText =
          chosen.routeTips[tipKeys[Math.floor(Math.random() * tipKeys.length)]];
      }
    }

    if (dom.surpriseBody) {
      dom.surpriseBody.innerHTML = `
        <div class="surprise-pick" style="border-color:${chosen.accent};">
          <span class="app-badge" style="color:${chosen.accent};">${escapeHtml(chosen.badge)}</span>
          <h4 class="surprise-pick-name">${escapeHtml(chosen.name)}</h4>
          <p class="surprise-pick-sub">${escapeHtml(chosen.subtitle)}</p>
          <p class="surprise-pick-prompt" style="border-left-color:${chosen.accent};">
            <strong>Try this right now:</strong> ${escapeHtml(promptText)}
          </p>
        </div>
      `;
    }
    if (dom.surpriseModal) dom.surpriseModal.hidden = false;
  }

  /* ------------------------------------------------------------------------
     MODALS & SETTINGS
     ------------------------------------------------------------------------ */
  function openSettingsModal() {
    if (dom.toggleStageMode) {
      dom.toggleStageMode.checked = Boolean(state.prefs.openInStage);
    }
    if (dom.toggleAutoRecipeTip) {
      dom.toggleAutoRecipeTip.checked = Boolean(state.prefs.showRouteTips);
    }
    renderUrlOverridesSettings();
    if (dom.settingsModal) dom.settingsModal.hidden = false;
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.hidden = true;
  }

  /* ------------------------------------------------------------------------
     EVENT LISTENERS
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Route selection
    dom.routeGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-route-id]");
      if (!card) return;
      const routeId = card.dataset.routeId;
      state.activeRouteId = state.activeRouteId === routeId ? null : routeId;
      renderAll();
      if (state.activeRouteId) {
        const route = getRouteById(state.activeRouteId);
        if (route) showToast(`Curated for ${route.label}`, 1600);
      }
    });

    // Contextual route banner buttons
    dom.routeBanner.addEventListener("click", (e) => {
      if (e.target.closest("#btnClearRoute")) {
        state.activeRouteId = null;
        renderAll();
        return;
      }
      const launchBtn = e.target.closest("[data-launch-app]");
      if (launchBtn) {
        launchApp(launchBtn.dataset.launchApp);
      }
    });

    // Continuity strip quick launches
    dom.continuityStrip.addEventListener("click", (e) => {
      const launchBtn = e.target.closest("[data-launch-app]");
      if (launchBtn) {
        launchApp(launchBtn.dataset.launchApp);
      }
    });

    // App cards: launch, star, external link tracking
    dom.appsGrid.addEventListener("click", (e) => {
      const starBtn = e.target.closest("[data-star-app]");
      if (starBtn) {
        const appId = starBtn.dataset.starApp;
        if (state.favorites.has(appId)) {
          state.favorites.delete(appId);
        } else {
          state.favorites.add(appId);
        }
        writeStorage(STORAGE_KEYS.favorites, Array.from(state.favorites));
        renderContinuityStrip();
        renderApps();
        return;
      }

      const launchBtn = e.target.closest("[data-launch-app]");
      if (launchBtn) {
        launchApp(launchBtn.dataset.launchApp);
        return;
      }

      const extLink = e.target.closest("[data-ext-app]");
      if (extLink) {
        recordRecent(extLink.dataset.extApp);
      }
    });

    // Filter chips
    document.querySelectorAll("[data-filter-group]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const group = chip.dataset.filterGroup;
        const val = chip.dataset.filterValue;
        if (group === "style") state.styleFilter = val;
        if (group === "player") state.playerFilter = val;
        syncFilterButtonsUI();
        renderApps();
      });
    });

    dom.btnFavoritesOnly.addEventListener("click", () => {
      state.favoritesOnly = !state.favoritesOnly;
      syncFilterButtonsUI();
      renderApps();
    });

    dom.btnResetFilters.addEventListener("click", resetAllFilters);
    dom.btnEmptyReset.addEventListener("click", resetAllFilters);

    // Search input
    dom.searchInput.addEventListener("input", () => {
      state.searchQuery = dom.searchInput.value;
      dom.btnClearSearch.hidden = !state.searchQuery;
      renderApps();
    });

    dom.btnClearSearch.addEventListener("click", () => {
      state.searchQuery = "";
      dom.searchInput.value = "";
      dom.btnClearSearch.hidden = true;
      dom.searchInput.focus();
      renderApps();
    });

    // Recipes: check step or launch step
    dom.recipesGrid.addEventListener("click", (e) => {
      const checkBtn = e.target.closest("[data-toggle-step]");
      if (checkBtn) {
        const key = checkBtn.dataset.toggleStep;
        state.recipeDone[key] = !state.recipeDone[key];
        writeStorage(STORAGE_KEYS.recipeDone, state.recipeDone);
        renderRecipes();
        return;
      }

      const goBtn = e.target.closest("[data-launch-recipe]");
      if (goBtn) {
        const recipeId = goBtn.dataset.launchRecipe;
        const stepIdx = Number(goBtn.dataset.launchStep || 0);
        launchRecipeStep(recipeId, stepIdx);
      }
    });

    dom.btnClearRecipeProgress.addEventListener("click", () => {
      state.recipeDone = {};
      writeStorage(STORAGE_KEYS.recipeDone, state.recipeDone);
      renderRecipes();
      showToast("Session checkmarks cleared", 1800);
    });

    // Topbar actions
    dom.btnSurpriseMe.addEventListener("click", () => pickSurpriseApp());
    dom.btnRerollSurprise.addEventListener("click", () =>
      pickSurpriseApp(state.currentSurprisePick && state.currentSurprisePick.id)
    );
    dom.btnLaunchSurprise.addEventListener("click", () => {
      if (state.currentSurprisePick) {
        closeModal("surpriseModal");
        launchApp(state.currentSurprisePick.id);
      }
    });

    dom.btnProjectorToggle.addEventListener("click", () =>
      toggleProjectorMode()
    );
    dom.btnThemeToggle.addEventListener("click", () =>
      applyTheme(state.theme === "night" ? "parchment" : "night")
    );
    dom.btnOpenSettings.addEventListener("click", openSettingsModal);
    dom.btnFooterHelp.addEventListener("click", openSettingsModal);

    // Stage controls
    dom.btnStageBack.addEventListener("click", () => closeStudioStage());
    dom.btnStageNextStep.addEventListener("click", advanceRecipeStep);

    dom.stageQuickSwitch.addEventListener("change", () => {
      const nextId = dom.stageQuickSwitch.value;
      if (nextId && nextId !== state.activeStageAppId) {
        launchApp(nextId, { forceStage: true });
      }
    });

    dom.btnStageReload.addEventListener("click", () => {
      if (state.activeStageAppId) {
        launchApp(state.activeStageAppId, {
          forceStage: true,
          recipeContext: state.activeRecipeContext
        });
      }
    });

    dom.stageIframe.addEventListener("load", () => {
      if (dom.stageLoading && state.activeStageAppId) {
        dom.stageLoading.classList.add("hidden");
      }
    });

    // Settings controls
    dom.toggleStageMode.addEventListener("change", () => {
      state.prefs.openInStage = dom.toggleStageMode.checked;
      writeStorage(STORAGE_KEYS.prefs, state.prefs);
      renderApps();
      showToast(
        state.prefs.openInStage
          ? "Apps will open inside Studio Stage"
          : "Apps will open directly in new tabs",
        2000
      );
    });

    dom.toggleAutoRecipeTip.addEventListener("change", () => {
      state.prefs.showRouteTips = dom.toggleAutoRecipeTip.checked;
      writeStorage(STORAGE_KEYS.prefs, state.prefs);
      renderApps();
    });

    dom.btnSaveUrls.addEventListener("click", () => {
      const nextOverrides = {};
      dom.urlOverridesList
        .querySelectorAll("[data-override-app]")
        .forEach((input) => {
          const val = input.value.trim();
          if (val) nextOverrides[input.dataset.overrideApp] = val;
        });
      state.urlOverrides = nextOverrides;
      writeStorage(STORAGE_KEYS.urlOverrides, state.urlOverrides);
      renderApps();
      showToast("Custom app URLs saved on this device", 2200);
    });

    dom.btnResetUrls.addEventListener("click", () => {
      state.urlOverrides = {};
      writeStorage(STORAGE_KEYS.urlOverrides, {});
      renderUrlOverridesSettings();
      renderApps();
      showToast("Restored default Fleur de Dance URLs", 2200);
    });

    // Modal close buttons & backdrop clicks
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    [dom.surpriseModal, dom.settingsModal].forEach((backdrop) => {
      if (!backdrop) return;
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    // Safe Keyboard Shortcuts (AGENTS.md Section 3)
    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const tag = (e.target && e.target.tagName) || "";
      const isTextField =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        (e.target && e.target.isContentEditable);

      if (e.key === "Escape") {
        if (dom.surpriseModal && !dom.surpriseModal.hidden) {
          closeModal("surpriseModal");
          return;
        }
        if (dom.settingsModal && !dom.settingsModal.hidden) {
          closeModal("settingsModal");
          return;
        }
        if (state.activeStageAppId) {
          closeStudioStage();
          return;
        }
        return;
      }

      if (isTextField) return;
      if (state.activeStageAppId) return; // Don't steal shortcuts while an app is open

      if (e.key === "/") {
        e.preventDefault();
        dom.searchInput.focus();
        scrollToElement(dom.searchInput);
        return;
      }

      const lower = e.key.toLowerCase();
      if (lower === "p") {
        toggleProjectorMode();
        return;
      }
      if (lower === "r") {
        pickSurpriseApp();
        return;
      }
      if (e.key >= "1" && e.key <= "4") {
        const route = DATA.routes[Number(e.key) - 1];
        if (route) {
          state.activeRouteId =
            state.activeRouteId === route.id ? null : route.id;
          renderAll();
          scrollToElement(dom.appsSectionTitle);
        }
        return;
      }
      if (e.key === "0") {
        state.activeRouteId = null;
        renderAll();
      }
    });

    // PWA install prompt support
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      if (dom.btnInstallPwa) dom.btnInstallPwa.hidden = false;
    });

    dom.btnInstallPwa.addEventListener("click", async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      try {
        await state.deferredInstallPrompt.userChoice;
      } catch {
        // Ignore
      }
      state.deferredInstallPrompt = null;
      dom.btnInstallPwa.hidden = true;
    });

    // Resize observer for WordPress iframe auto-sizing
    if (typeof ResizeObserver !== "undefined" && dom.hubShell) {
      const ro = new ResizeObserver(() => postHubHeight());
      ro.observe(dom.hubShell);
    }
    window.addEventListener("resize", postHubHeight);
  }

  /* ------------------------------------------------------------------------
     DEEP LINK HASH SUPPORT (#route=partner-lab or #app=the-phrase-architect)
     ------------------------------------------------------------------------ */
  function applyInitialHash() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw) return;
    const params = new URLSearchParams(raw);
    const routeParam = params.get("route");
    const appParam = params.get("app");

    if (routeParam && getRouteById(routeParam)) {
      state.activeRouteId = routeParam;
    }
    if (appParam && getAppById(appParam)) {
      // Wait one tick after initial render before opening the Stage
      setTimeout(() => launchApp(appParam, { forceStage: true }), 120);
    }
  }

  /* ------------------------------------------------------------------------
     SERVICE WORKER REGISTRATION
     ------------------------------------------------------------------------ */
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (window.location.protocol !== "https:" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
      return;
    }
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Ignore SW errors in restricted embeds
      });
    });
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  function init() {
    setTimeGreeting();
    applyTheme(state.theme);
    renderStageSwitcher();
    applyInitialHash();
    syncFilterButtonsUI();
    renderAll();
    bindEvents();
    registerServiceWorker();
    postHubHeight();
  }

  init();
})();

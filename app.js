(() => {
  "use strict";

  const STORAGE_KEY_CUSTOM = "tm6_guide_custom_recipes_v1";
  const STORAGE_KEY_THEME = "tm6_guide_theme_v1";

  // ==================== STATE ====================
  const state = {
    recipes: [],
    filter: "all",
    search: "",
    activeRecipe: null,
    scale: 1,
    stepIndex: 0,
    checkedIngredients: new Set(),
    checkedStepItems: new Set(),
    timer: {
      intervalId: null,
      remainingSec: 0,
      totalSec: 0,
      running: false
    },
    wakeLock: null,
    wakeLockDesired: false
  };

  // ==================== DOM REFS ====================
  const views = {
    home: document.getElementById("view-home"),
    detail: document.getElementById("view-detail"),
    cook: document.getElementById("view-cook")
  };

  const els = {
    recipeList: document.getElementById("recipe-list"),
    searchInput: document.getElementById("search-input"),
    filterChips: document.getElementById("filter-chips"),
    detailTopbarTitle: document.getElementById("detail-topbar-title"),
    detailContent: document.getElementById("detail-content"),
    btnDetailBack: document.getElementById("btn-detail-back"),
    btnDetailDelete: document.getElementById("btn-detail-delete"),
    btnStartCooking: document.getElementById("btn-start-cooking"),

    cookStepCounter: document.getElementById("cook-step-counter"),
    cookRecipeName: document.getElementById("cook-recipe-name"),
    cookProgressBar: document.getElementById("cook-progress-bar"),
    cookStage: document.getElementById("cook-stage"),
    btnCookHome: document.getElementById("btn-cook-home"),
    btnPrevStep: document.getElementById("btn-prev-step"),
    btnNextStep: document.getElementById("btn-next-step"),
    nextBtnLabel: document.getElementById("next-btn-label"),
    btnWakeLock: document.getElementById("btn-wakelock"),
    btnDrawerIngredients: document.getElementById("btn-drawer-ingredients"),
    btnDrawerSteps: document.getElementById("btn-drawer-steps"),

    drawerBackdrop: document.getElementById("drawer-backdrop"),
    drawerTitle: document.getElementById("drawer-title"),
    drawerBody: document.getElementById("drawer-body"),
    btnCloseDrawer: document.getElementById("btn-close-drawer"),

    editorBackdrop: document.getElementById("editor-backdrop"),
    btnOpenEditor: document.getElementById("btn-open-editor"),
    btnCloseEditor: document.getElementById("btn-close-editor"),
    recipeForm: document.getElementById("recipe-form"),
    jsonPanel: document.getElementById("json-panel"),
    jsonTextarea: document.getElementById("json-textarea"),
    btnJsonImport: document.getElementById("btn-json-import"),
    btnJsonExport: document.getElementById("btn-json-export"),

    btnThemeHome: document.getElementById("btn-theme-home"),
    btnThemeCook: document.getElementById("btn-theme-cook"),
    btnRefreshRecipes: document.getElementById("btn-refresh-recipes"),
    toast: document.getElementById("toast")
  };

  // ==================== HELPERS ====================
  function loadCustomRecipes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_CUSTOM);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCustomRecipes(list) {
    localStorage.setItem(STORAGE_KEY_CUSTOM, JSON.stringify(list));
  }

  function refreshRecipes() {
    const custom = loadCustomRecipes().map(r => ({ ...r, isCustom: true }));
    const defaults = (window.DEFAULT_RECIPES || []).map(r => ({ ...r, isCustom: false }));
    state.recipes = [...custom, ...defaults];
  }

  async function refreshFromServer() {
    const btn = els.btnRefreshRecipes;
    if (!btn || btn.classList.contains("spinning")) return;
    btn.classList.add("spinning");

    const prevCount = state.recipes.length;
    try {
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) reg.update().catch(() => {});
      }

      const res = await fetch(`./recipes.js?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const code = await res.text();
      // Execute updated recipes.js cleanly so window.DEFAULT_RECIPES is refreshed
      new Function(code)();

      refreshRecipes();
      renderHome();

      const diff = state.recipes.length - prevCount;
      if (diff > 0) {
        showToast(`✨ ${diff} neue(s) Rezept(e) geladen! (${state.recipes.length} gesamt)`);
      } else {
        showToast(`✅ Rezepte aktualisiert (${state.recipes.length} Rezepte)`);
      }
    } catch {
      showToast("📡 Offline – lokale Rezepte werden angezeigt");
    } finally {
      setTimeout(() => btn.classList.remove("spinning"), 400);
    }
  }

  function formatNumberDE(num) {
    if (num == null || Number.isNaN(num)) return "";
    const rounded = Math.round(num * 10) / 10;
    return rounded.toString().replace(".", ",");
  }

  function formatAmount(amount, unit, scale = 1) {
    if (amount == null) return "";
    const scaled = amount * scale;
    const str = formatNumberDE(scaled);
    return unit ? `${str} ${unit}` : str;
  }

  function formatTimeMMSS(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2600);
  }

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.48);
      });
    } catch {
      // Audio blocked or unsupported
    }
    if (navigator.vibrate) navigator.vibrate([180, 100, 180]);
  }

  // ==================== THEME ====================
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY_THEME, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0b1117" : "#f3f6f8");
    document.querySelectorAll(".theme-icon").forEach(el => {
      el.textContent = theme === "dark" ? "☀️" : "🌙";
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  // ==================== WAKE LOCK ====================
  async function setWakeLock(enable) {
    state.wakeLockDesired = enable;
    if (!("wakeLock" in navigator)) {
      if (enable) showToast("Wake Lock wird von diesem Browser nicht unterstützt");
      return;
    }
    try {
      if (enable) {
        state.wakeLock = await navigator.wakeLock.request("screen");
        els.btnWakeLock.classList.add("active");
        showToast("Display bleibt beim Kochen an");
        state.wakeLock.addEventListener("release", () => {
          els.btnWakeLock.classList.remove("active");
        });
      } else if (state.wakeLock) {
        await state.wakeLock.release();
        state.wakeLock = null;
        els.btnWakeLock.classList.remove("active");
        showToast("Display-Sperre wieder normal");
      }
    } catch {
      els.btnWakeLock.classList.remove("active");
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && state.wakeLockDesired && views.cook.classList.contains("active")) {
      setWakeLock(true);
    }
  });

  // ==================== VIEW NAVIGATION ====================
  function showView(name) {
    stopTimer();
    Object.entries(views).forEach(([k, el]) => {
      el.classList.toggle("active", k === name);
    });
    if (name !== "cook" && state.wakeLock) {
      setWakeLock(false);
    }
  }

  // ==================== HOME VIEW ====================
  function renderHome() {
    const q = state.search.trim().toLowerCase();
    const filtered = state.recipes.filter(r => {
      if (state.filter === "TM6" && r.device !== "TM6") return false;
      if (state.filter !== "all" && state.filter !== "TM6" && r.category !== state.filter) return false;
      if (!q) return true;
      const haystack = [
        r.title,
        r.subtitle,
        r.category,
        ...(r.tags || []),
        ...(r.ingredients || []).map(i => i.name)
      ].join(" ").toLowerCase();
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      els.recipeList.innerHTML = `
        <div class="empty-state">
          <p>Keine passenden Rezepte gefunden.</p>
          <p style="font-size:0.84rem;">Versuch einen anderen Suchbegriff oder leg über <strong>+ Rezept</strong> eine neue Kreation an.</p>
        </div>`;
      return;
    }

    els.recipeList.innerHTML = filtered.map(r => {
      const n = r.nutrition || {};
      const stepCount = (r.steps || []).length;
      const imgSrc = r.image || (!r.isCustom ? `./images/${r.id}.jpg` : "");
      return `
        <button class="recipe-card" data-recipe-id="${escapeHtml(r.id)}">
          <div class="recipe-card-header">
            ${imgSrc ? `
              <div class="recipe-thumb">
                <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(r.title)}" loading="lazy" onerror="this.parentElement.style.display='none'" />
              </div>` : ""}
            <div class="recipe-card-info">
              <div class="badge-row">
                <span class="badge ${r.device === "TM6" ? "tm6" : ""}">${escapeHtml(r.device || "TM6")}</span>
                <span class="badge">${escapeHtml(r.category || "Rezept")}</span>
                <span class="badge">⏱ ${r.totalTimeMin || "–"} Min.</span>
              </div>
              <h2>${escapeHtml(r.title)}</h2>
              ${r.subtitle ? `<p>${escapeHtml(r.subtitle)}</p>` : ""}
            </div>
          </div>
          ${n.kcal != null ? `
            <div class="macro-strip">
              <div class="macro-cell">
                <span class="macro-val">${n.kcal} kcal</span>
                <span class="macro-lbl">Energie</span>
              </div>
              <div class="macro-cell">
                <span class="macro-val">${formatNumberDE(n.protein)} g</span>
                <span class="macro-lbl">Eiweiß</span>
              </div>
              <div class="macro-cell">
                <span class="macro-val">${formatNumberDE(n.carbs)} g</span>
                <span class="macro-lbl">KH</span>
              </div>
              <div class="macro-cell">
                <span class="macro-val">${formatNumberDE(n.fiber)} g</span>
                <span class="macro-lbl">Ballastst.</span>
              </div>
            </div>` : ""}
        </button>`;
    }).join("");

    els.recipeList.querySelectorAll(".recipe-card").forEach(card => {
      card.addEventListener("click", () => {
        const recipe = state.recipes.find(r => r.id === card.dataset.recipeId);
        if (recipe) openRecipeDetail(recipe);
      });
    });
  }

  // ==================== DETAIL VIEW ====================
  function openRecipeDetail(recipe) {
    state.activeRecipe = recipe;
    state.scale = 1;
    state.checkedIngredients = new Set();
    state.checkedStepItems = new Set();
    els.detailTopbarTitle.textContent = recipe.title;
    els.btnDetailDelete.classList.toggle("hidden", !recipe.isCustom);
    renderDetail();
    showView("detail");
  }

  function renderDetail() {
    const r = state.activeRecipe;
    if (!r) return;
    const n = r.nutrition;

    const imgSrc = r.image || (!r.isCustom ? `./images/${r.id}.jpg` : "");

    els.detailContent.innerHTML = `
      ${imgSrc ? `
        <div class="detail-cover">
          <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(r.title)}" onerror="this.parentElement.style.display='none'" />
        </div>` : ""}
      <div class="detail-hero">
        <div class="badge-row">
          <span class="badge ${r.device === "TM6" ? "tm6" : ""}">${escapeHtml(r.device)}</span>
          <span class="badge">${escapeHtml(r.category)}</span>
          ${(r.tags || []).slice(0, 4).map(t => `<span class="badge">#${escapeHtml(t)}</span>`).join("")}
        </div>
        <h2>${escapeHtml(r.title)}</h2>
        ${r.subtitle ? `<p>${escapeHtml(r.subtitle)}</p>` : ""}
      </div>

      <div class="meta-cards">
        <div class="meta-card">
          <strong>${r.totalTimeMin || "–"} Min.</strong>
          <span>Gesamtzeit</span>
        </div>
        <div class="meta-card">
          <strong>${(r.steps || []).length}</strong>
          <span>TM6-Schritte</span>
        </div>
        <div class="meta-card">
          <strong>${escapeHtml(r.difficulty || "Einfach")}</strong>
          <span>Aufwand</span>
        </div>
      </div>

      ${n && n.kcal != null ? `
        <div class="section-card">
          <div class="section-card-head">
            <h3>Nährwerte</h3>
            <span style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(n.scope || "Pro Portion")}</span>
          </div>
          <div class="macro-strip" style="border-top:none;padding-top:0;">
            <div class="macro-cell"><span class="macro-val">${n.kcal}</span><span class="macro-lbl">kcal</span></div>
            <div class="macro-cell"><span class="macro-val">${formatNumberDE(n.protein)} g</span><span class="macro-lbl">Eiweiß</span></div>
            <div class="macro-cell"><span class="macro-val">${formatNumberDE(n.fat)} g</span><span class="macro-lbl">Fett</span></div>
            <div class="macro-cell"><span class="macro-val">${formatNumberDE(n.fiber)} g</span><span class="macro-lbl">Ballastst.</span></div>
          </div>
        </div>` : ""}

      <div class="section-card">
        <div class="section-card-head">
          <h3>Zutaten · ${escapeHtml(r.servingsLabel || (r.servings + " Port."))}</h3>
          <div class="scale-bar" aria-label="Mengen skalieren">
            ${[0.5, 1, 1.5, 2].map(s => `
              <button class="scale-btn ${state.scale === s ? "active" : ""}" data-scale="${s}">${formatNumberDE(s)}×</button>
            `).join("")}
          </div>
        </div>
        <ul class="ing-list">
          ${(r.ingredients || []).map((ing, idx) => {
            const checked = state.checkedIngredients.has(idx);
            return `
              <li class="ing-item ${checked ? "checked" : ""}">
                <label class="ing-left">
                  <input type="checkbox" class="ing-check" data-ing-idx="${idx}" ${checked ? "checked" : ""} />
                  <span class="ing-name">
                    ${escapeHtml(ing.name)}
                    ${ing.note ? `<span class="ing-note">${escapeHtml(ing.note)}</span>` : ""}
                  </span>
                </label>
                <span class="ing-amount">${escapeHtml(formatAmount(ing.amount, ing.unit, state.scale))}</span>
              </li>`;
          }).join("")}
        </ul>
      </div>
    `;

    els.detailContent.querySelectorAll(".scale-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.scale = parseFloat(btn.dataset.scale);
        renderDetail();
      });
    });

    els.detailContent.querySelectorAll(".ing-check").forEach(cb => {
      cb.addEventListener("change", () => {
        const idx = parseInt(cb.dataset.ingIdx, 10);
        if (cb.checked) state.checkedIngredients.add(idx);
        else state.checkedIngredients.delete(idx);
        cb.closest(".ing-item").classList.toggle("checked", cb.checked);
      });
    });
  }

  // ==================== SVG ILLUSTRATIONS (MODERN TM6 STYLE) ====================
  function getStepIllustration(type) {
    switch (type) {
      case "add":
        return `
          <svg viewBox="0 0 120 120" fill="none">
            <path d="M60 12v28m0 0-11-11m11 11 11-11" stroke="var(--emerald)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M26 52h60l-8 44a10 10 0 0 1-9.8 8H43.8A10 10 0 0 1 34 96l-8-44Z" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/>
            <path d="M84 58h12a7 7 0 0 1 6.6 9.2l-6.6 19.8a7 7 0 0 1-6.6 4.8H79" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M35 88h42l-2 10a6 6 0 0 1-6 4H43a6 6 0 0 1-6-4l-2-10Z" fill="var(--emerald)" opacity="0.28"/>
          </svg>`;
      case "lid":
        return `
          <svg viewBox="0 0 120 120" fill="none">
            <rect x="44" y="16" width="24" height="14" rx="4" stroke="var(--emerald)" stroke-width="4"/>
            <path d="M56 35v12m0 0-7-7m7 7 7-7" stroke="var(--emerald)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="20" y1="54" x2="92" y2="54" stroke="var(--emerald)" stroke-width="6" stroke-linecap="round"/>
            <path d="M26 56h60l-8 42a10 10 0 0 1-9.8 8H43.8A10 10 0 0 1 34 98l-8-42Z" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/>
            <path d="M84 62h12a7 7 0 0 1 6.6 9.2l-6.6 19.8a7 7 0 0 1-6.6 4.8H79" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/>
          </svg>`;
      case "basket":
        return `
          <svg viewBox="0 0 120 120" fill="none">
            <path d="M36 22h40l-4 24H40l-4-24Z" fill="var(--emerald)" fill-opacity="0.22" stroke="var(--emerald)" stroke-width="4" stroke-linejoin="round"/>
            <line x1="48" y1="22" x2="48" y2="46" stroke="var(--emerald)" stroke-width="2.5" opacity="0.7"/>
            <line x1="56" y1="22" x2="56" y2="46" stroke="var(--emerald)" stroke-width="2.5" opacity="0.7"/>
            <line x1="64" y1="22" x2="64" y2="46" stroke="var(--emerald)" stroke-width="2.5" opacity="0.7"/>
            <line x1="20" y1="52" x2="92" y2="52" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/>
            <path d="M26 54h60l-8 44a10 10 0 0 1-9.8 8H43.8A10 10 0 0 1 34 98l-8-44Z" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/>
            <path d="M84 60h12a7 7 0 0 1 6.6 9.2l-6.6 19.8a7 7 0 0 1-6.6 4.8H79" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/>
          </svg>`;
      case "spatula":
        return `
          <svg viewBox="0 0 120 120" fill="none">
            <path d="M68 14 48 64l8 4 16-48-4-6Z" fill="var(--emerald)" fill-opacity="0.25" stroke="var(--emerald)" stroke-width="4" stroke-linejoin="round"/>
            <path d="M44 74v14m0 0-7-7m7 7 7-7" stroke="var(--emerald)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M26 52h60l-8 44a10 10 0 0 1-9.8 8H43.8A10 10 0 0 1 34 96l-8-44Z" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/>
            <path d="M84 58h12a7 7 0 0 1 6.6 9.2l-6.6 19.8a7 7 0 0 1-6.6 4.8H79" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/>
          </svg>`;
      case "pour":
        return `
          <svg viewBox="0 0 120 120" fill="none">
            <g transform="rotate(-32 68 50)">
              <path d="M46 28h46l-6 34a8 8 0 0 1-8 7H60a8 8 0 0 1-8-7l-6-34Z" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/>
            </g>
            <path d="M40 54c-8 6-10 14-10 22" stroke="var(--emerald)" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="6 6"/>
            <path d="M16 86h42a21 21 0 0 1-42 0Z" fill="var(--emerald)" fill-opacity="0.24" stroke="var(--emerald)" stroke-width="4"/>
          </svg>`;
      case "serve":
      default:
        return `
          <svg viewBox="0 0 120 120" fill="none">
            <path d="M44 36c0-7 6-7 6-14M60 34c0-7 6-7 6-14M76 36c0-7 6-7 6-14" stroke="var(--emerald)" stroke-width="4" stroke-linecap="round"/>
            <path d="M20 56h80a40 40 0 0 1-80 0Z" fill="var(--emerald)" fill-opacity="0.22" stroke="var(--emerald)" stroke-width="4.5" stroke-linejoin="round"/>
            <line x1="36" y1="102" x2="84" y2="102" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
          </svg>`;
    }
  }

  // ==================== TIMER ====================
  function stopTimer() {
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.running = false;
  }

  function initTimerForStep(timeSec) {
    stopTimer();
    state.timer.totalSec = timeSec || 0;
    state.timer.remainingSec = timeSec || 0;
  }

  function updateTimerUI() {
    const valEl = document.getElementById("dial-time-val");
    const arcEl = document.getElementById("dial-time-arc");
    const btnEl = document.getElementById("btn-toggle-timer");
    if (valEl) valEl.textContent = formatTimeMMSS(state.timer.remainingSec);
    if (arcEl && state.timer.totalSec > 0) {
      const circ = 2 * Math.PI * 38;
      const ratio = state.timer.remainingSec / state.timer.totalSec;
      arcEl.style.strokeDashoffset = String(circ * (1 - ratio));
    }
    if (btnEl) {
      btnEl.classList.toggle("running", state.timer.running);
      btnEl.innerHTML = state.timer.running
        ? `⏸ Timer pausieren`
        : (state.timer.remainingSec < state.timer.totalSec && state.timer.remainingSec > 0
            ? `▶ Weiterlaufen lassen`
            : `▶ Handy-Timer starten`);
    }
  }

  function toggleTimer() {
    if (state.timer.running) {
      stopTimer();
      updateTimerUI();
      return;
    }
    if (state.timer.remainingSec <= 0) {
      state.timer.remainingSec = state.timer.totalSec;
    }
    state.timer.running = true;
    updateTimerUI();
    state.timer.intervalId = setInterval(() => {
      state.timer.remainingSec -= 1;
      if (state.timer.remainingSec <= 0) {
        state.timer.remainingSec = 0;
        stopTimer();
        updateTimerUI();
        playChime();
        showToast("⏰ Schritt fertig! Weiter zum nächsten Schritt.");
      } else {
        updateTimerUI();
      }
    }, 1000);
  }

  // ==================== GUIDED COOKING VIEW ====================
  function startCooking(startAt = 0) {
    if (!state.activeRecipe) return;
    state.stepIndex = startAt;
    els.cookRecipeName.textContent = state.activeRecipe.title;
    showView("cook");
    renderStep();
    setWakeLock(true);
  }

  function renderStep() {
    const recipe = state.activeRecipe;
    const steps = recipe.steps || [];
    const step = steps[state.stepIndex];
    if (!step) return;

    stopTimer();
    const total = steps.length;
    els.cookStepCounter.textContent = `Schritt ${state.stepIndex + 1} / ${total}`;
    els.cookProgressBar.style.width = `${((state.stepIndex + 1) / total) * 100}%`;

    els.btnPrevStep.disabled = state.stepIndex === 0;
    const isLast = state.stepIndex === total - 1;
    els.nextBtnLabel.textContent = isLast ? "FERTIG" : "WEITER";

    if (step.type === "cook") {
      initTimerForStep(step.timeSec || 0);
      renderCookStep(step);
    } else {
      renderActionStep(step);
    }
  }

  function renderCookStep(step) {
    const hasTemp = Boolean(step.temp && step.temp !== "---");
    const circ = 2 * Math.PI * 38;
    const speedNum = parseFloat(String(step.speed || "0").replace(",", ".")) || 0;
    const speedRatio = Math.min(1, Math.max(0.12, speedNum / 10));
    const tempNum = parseInt(String(step.temp || "0"), 10) || 0;
    const tempRatio = hasTemp ? Math.min(1, Math.max(0.25, tempNum / 120)) : 0;

    els.cookStage.innerHTML = `
      <div class="step-card">
        <span class="step-kicker ${hasTemp ? "heat" : ""}">
          ${hasTemp ? "🔥 Am TM6 einstellen" : "⚙️ Am TM6 einstellen"} · ${escapeHtml(step.label || "Kochen")}
        </span>

        <div class="tm-dials">
          <!-- ZEIT -->
          <div class="tm-dial">
            <div class="dial-ring-wrap">
              <svg class="dial-svg" viewBox="0 0 88 88">
                <circle class="dial-track" cx="44" cy="44" r="38"/>
                <circle id="dial-time-arc" class="dial-arc" cx="44" cy="44" r="38"
                  stroke-dasharray="${circ}" stroke-dashoffset="0"/>
              </svg>
              <div class="dial-center">
                <span id="dial-time-val" class="dial-value">${formatTimeMMSS(step.timeSec || 0)}</span>
                <span class="dial-unit">Min : Sek</span>
              </div>
            </div>
            <span class="dial-label">Zeit</span>
          </div>

          <!-- TEMPERATUR -->
          <div class="tm-dial">
            <div class="dial-ring-wrap">
              <svg class="dial-svg" viewBox="0 0 88 88">
                <circle class="dial-track" cx="44" cy="44" r="38"/>
                <circle class="dial-arc ${hasTemp ? "heat" : "cool"}" cx="44" cy="44" r="38"
                  stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - tempRatio)}"/>
              </svg>
              <div class="dial-center">
                <span class="dial-value" style="${hasTemp ? "color:var(--heat)" : "color:var(--text-dim)"}">
                  ${hasTemp ? escapeHtml(step.temp.replace(" °C", "").replace("°C", "")) : "---"}
                </span>
                <span class="dial-unit">°C</span>
              </div>
            </div>
            <span class="dial-label">Temperatur</span>
          </div>

          <!-- STUFE / LINKSLAUF -->
          <div class="tm-dial">
            <div class="dial-ring-wrap">
              <svg class="dial-svg" viewBox="0 0 88 88">
                <circle class="dial-track" cx="44" cy="44" r="38"/>
                <circle class="dial-arc ${step.reverse ? "reverse" : ""}" cx="44" cy="44" r="38"
                  stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - speedRatio)}"/>
              </svg>
              <div class="dial-center">
                <span class="dial-value" style="${step.reverse ? "color:var(--reverse)" : ""}">
                  ${escapeHtml(step.speed || "1")}
                </span>
                <span class="dial-unit">${step.reverse ? "↺ Links" : "Stufe"}</span>
              </div>
            </div>
            <span class="dial-label">Stufe</span>
            ${step.reverse ? `<span class="reverse-badge">↺ Linkslauf</span>` : ""}
          </div>
        </div>

        ${step.timeSec > 0 ? `
          <div class="timer-bar">
            <button id="btn-toggle-timer" class="timer-btn" type="button">▶ Handy-Timer starten</button>
            <button id="btn-reset-timer" class="timer-reset" type="button">Reset</button>
          </div>` : ""}

        ${step.note ? `<p class="step-note">${escapeHtml(step.note)}</p>` : ""}
      </div>`;

    const toggleBtn = document.getElementById("btn-toggle-timer");
    const resetBtn = document.getElementById("btn-reset-timer");
    if (toggleBtn) toggleBtn.addEventListener("click", toggleTimer);
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        initTimerForStep(step.timeSec || 0);
        updateTimerUI();
      });
    }
  }

  function renderActionStep(step) {
    const amountText = step.amount != null ? formatAmount(step.amount, step.unit, state.scale) : "";
    const mainText = step.ingredient || step.instruction || "";
    const checklistHtml = Array.isArray(step.checklist) && step.checklist.length > 0
      ? `<ul class="step-checklist">
          ${step.checklist.map((item, idx) => {
            const key = `${state.stepIndex}:${idx}`;
            const done = state.checkedStepItems.has(key);
            return `
              <li>
                <label class="step-check-row ${done ? "done" : ""}">
                  <input type="checkbox" data-check-key="${key}" ${done ? "checked" : ""} />
                  <span>${escapeHtml(item)}</span>
                </label>
              </li>`;
          }).join("")}
        </ul>`
      : "";

    els.cookStage.innerHTML = `
      <div class="step-card step-card--action">
        <span class="step-kicker">${escapeHtml(step.label || "Schritt")}</span>
        <div class="step-action-grid">
          <div class="step-illustration">${getStepIllustration(step.type)}</div>
          <div class="step-action-body">
            ${amountText ? `<div class="step-amount-hero">${escapeHtml(amountText)}</div>` : ""}
            <h2 class="step-main-text">${escapeHtml(mainText)}</h2>
            ${step.scale ? `<span class="scale-pill">⚖️ Auf der TM6-Waage abwiegen${state.scale !== 1 ? ` (${formatNumberDE(state.scale)}× skaliert)` : ""}</span>` : ""}
            ${checklistHtml}
            ${step.note ? `<p class="step-note">${escapeHtml(step.note)}</p>` : ""}
          </div>
        </div>
      </div>`;

    els.cookStage.querySelectorAll("input[data-check-key]").forEach(cb => {
      cb.addEventListener("change", () => {
        const key = cb.dataset.checkKey;
        if (cb.checked) state.checkedStepItems.add(key);
        else state.checkedStepItems.delete(key);
        cb.closest(".step-check-row").classList.toggle("done", cb.checked);
      });
    });
  }

  function nextStep() {
    if (!state.activeRecipe) return;
    const total = state.activeRecipe.steps.length;
    if (state.stepIndex < total - 1) {
      state.stepIndex += 1;
      renderStep();
    } else {
      playChime();
      showToast("🎉 Guten Appetit! Rezept abgeschlossen.");
      showView("detail");
    }
  }

  function prevStep() {
    if (state.stepIndex > 0) {
      state.stepIndex -= 1;
      renderStep();
    }
  }

  // ==================== DRAWERS (INGREDIENTS / ALL STEPS) ====================
  function openDrawer(mode) {
    const r = state.activeRecipe;
    if (!r) return;

    if (mode === "ingredients") {
      els.drawerTitle.textContent = `Zutaten (${formatNumberDE(state.scale)}×)`;
      els.drawerBody.innerHTML = `
        <ul class="ing-list">
          ${(r.ingredients || []).map((ing, idx) => {
            const checked = state.checkedIngredients.has(idx);
            return `
              <li class="ing-item ${checked ? "checked" : ""}">
                <label class="ing-left">
                  <input type="checkbox" class="ing-check" data-ing-idx="${idx}" ${checked ? "checked" : ""} />
                  <span class="ing-name">${escapeHtml(ing.name)}</span>
                </label>
                <span class="ing-amount">${escapeHtml(formatAmount(ing.amount, ing.unit, state.scale))}</span>
              </li>`;
          }).join("")}
        </ul>`;
      els.drawerBody.querySelectorAll(".ing-check").forEach(cb => {
        cb.addEventListener("change", () => {
          const idx = parseInt(cb.dataset.ingIdx, 10);
          if (cb.checked) state.checkedIngredients.add(idx);
          else state.checkedIngredients.delete(idx);
          cb.closest(".ing-item").classList.toggle("checked", cb.checked);
        });
      });
    } else {
      els.drawerTitle.textContent = "Alle Schritte";
      els.drawerBody.innerHTML = (r.steps || []).map((s, idx) => {
        let title = s.ingredient || s.instruction || s.label || "Schritt";
        let sub = s.label || "";
        if (s.type === "cook") {
          title = `${formatTimeMMSS(s.timeSec || 0)} · ${s.temp || "ohne Temp."} · ${s.reverse ? "↺ " : ""}Stufe ${s.speed}`;
          sub = s.label || "TM6";
        } else if (s.amount != null) {
          title = `${formatAmount(s.amount, s.unit, state.scale)} ${s.ingredient || ""}`;
        }
        return `
          <button class="step-jump-item ${idx === state.stepIndex ? "current" : ""}" data-jump-idx="${idx}">
            <span class="step-jump-num">${idx + 1}</span>
            <span class="step-jump-text">
              <strong>${escapeHtml(title)}</strong>
              <span>${escapeHtml(sub)}</span>
            </span>
          </button>`;
      }).join("");

      els.drawerBody.querySelectorAll(".step-jump-item").forEach(btn => {
        btn.addEventListener("click", () => {
          state.stepIndex = parseInt(btn.dataset.jumpIdx, 10);
          closeDrawer();
          renderStep();
        });
      });
    }

    els.drawerBackdrop.classList.remove("hidden");
    els.drawerBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    els.drawerBackdrop.classList.add("hidden");
    els.drawerBackdrop.setAttribute("aria-hidden", "true");
  }

  // ==================== RECIPE EDITOR & JSON IMPORT ====================
  function parseDurationToSec(raw) {
    const str = raw.trim().toLowerCase();
    let total = 0;
    const minMatch = str.match(/(\d+)\s*m/);
    const secMatch = str.match(/(\d+)\s*s/);
    if (minMatch) total += parseInt(minMatch[1], 10) * 60;
    if (secMatch) total += parseInt(secMatch[1], 10);
    if (!minMatch && !secMatch) {
      const mmss = str.match(/^(\d+):(\d+)$/);
      if (mmss) total = parseInt(mmss[1], 10) * 60 + parseInt(mmss[2], 10);
      else total = parseInt(str, 10) || 0;
    }
    return total;
  }

  function parseQuickSteps(text) {
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const steps = [];
    const ingredients = [];

    for (const line of lines) {
      if (line.startsWith("+")) {
        const body = line.slice(1).trim();
        const m = body.match(/^([\d.,]+)\s*(g|ml|kg|l|tl|el|prise|stück|zehen|dose|dosen)?\s+(.+)$/i);
        if (m) {
          const amount = parseFloat(m[1].replace(",", "."));
          const unit = m[2] || "";
          const name = m[3].trim();
          ingredients.push({ name, amount, unit });
          steps.push({ type: "add", label: "Zugeben", ingredient: name, amount, unit, scale: unit.toLowerCase() === "g" || unit.toLowerCase() === "ml" });
        } else {
          ingredients.push({ name: body, amount: null, unit: "" });
          steps.push({ type: "add", label: "Zugeben", ingredient: body });
        }
      } else if (/^tm\s*:/i.test(line)) {
        const body = line.replace(/^tm\s*:/i, "").trim();
        const noteMatch = body.match(/\(([^)]+)\)\s*$/);
        const note = noteMatch ? noteMatch[1].trim() : "";
        const clean = noteMatch ? body.slice(0, noteMatch.index).trim() : body;
        const parts = clean.split("|").map(p => p.trim());
        const timeSec = parseDurationToSec(parts[0] || "0");
        const tempRaw = parts[1] || "";
        const temp = (!tempRaw || tempRaw === "-" || tempRaw === "---") ? null : tempRaw;
        const speedRaw = parts[2] || "1";
        const reverse = /^l\b|links/i.test(speedRaw);
        const speed = speedRaw.replace(/^l\s*|linkslauf\s*/i, "").trim() || "1";
        steps.push({ type: "cook", label: note || "TM6-Schritt", timeSec, temp, speed, reverse, note });
      } else if (/^spatel\s*:/i.test(line)) {
        steps.push({ type: "spatula", label: "Nach unten schieben", instruction: line.replace(/^spatel\s*:/i, "").trim() });
      } else if (/^deckel\s*:/i.test(line)) {
        const instr = line.replace(/^deckel\s*:/i, "").trim();
        const isBasket = /gareinsatz|spritzschutz/i.test(instr);
        steps.push({ type: isBasket ? "basket" : "lid", label: isBasket ? "Spritzschutz" : "Vorbereiten", instruction: instr });
      } else if (/^umfüllen\s*:/i.test(line)) {
        steps.push({ type: "pour", label: "Umfüllen", instruction: line.replace(/^umfüllen\s*:/i, "").trim() });
      } else if (/^servieren\s*:/i.test(line)) {
        steps.push({ type: "serve", label: "Servieren", instruction: line.replace(/^servieren\s*:/i, "").trim() });
      } else {
        steps.push({ type: "lid", label: "Hinweis", instruction: line });
      }
    }
    return { steps, ingredients };
  }

  function openEditor() {
    els.editorBackdrop.classList.remove("hidden");
    els.editorBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeEditor() {
    els.editorBackdrop.classList.add("hidden");
    els.editorBackdrop.setAttribute("aria-hidden", "true");
  }

  // ==================== SWIPE & KEYBOARD ====================
  let touchStartX = 0;
  let touchStartY = 0;

  els.cookStage.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  els.cookStage.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    const dy = e.changedTouches[0].screenY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) nextStep();
      else prevStep();
    }
  }, { passive: true });

  document.addEventListener("keydown", e => {
    if (!views.cook.classList.contains("active")) return;
    if (!els.drawerBackdrop.classList.contains("hidden")) {
      if (e.key === "Escape") closeDrawer();
      return;
    }
    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      nextStep();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevStep();
    }
  });

  // ==================== EVENT WIRING ====================
  els.searchInput.addEventListener("input", e => {
    state.search = e.target.value;
    renderHome();
  });

  els.filterChips.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      els.filterChips.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state.filter = chip.dataset.filter;
      renderHome();
    });
  });

  els.btnDetailBack.addEventListener("click", () => showView("home"));
  els.btnStartCooking.addEventListener("click", () => startCooking(0));
  els.btnCookHome.addEventListener("click", () => showView("detail"));
  els.btnPrevStep.addEventListener("click", prevStep);
  els.btnNextStep.addEventListener("click", nextStep);
  els.btnWakeLock.addEventListener("click", () => setWakeLock(!state.wakeLockDesired));
  els.btnDrawerIngredients.addEventListener("click", () => openDrawer("ingredients"));
  els.btnDrawerSteps.addEventListener("click", () => openDrawer("steps"));
  els.btnCloseDrawer.addEventListener("click", closeDrawer);
  els.drawerBackdrop.addEventListener("click", e => {
    if (e.target === els.drawerBackdrop) closeDrawer();
  });

  els.btnThemeHome.addEventListener("click", toggleTheme);
  els.btnThemeCook.addEventListener("click", toggleTheme);
  if (els.btnRefreshRecipes) {
    els.btnRefreshRecipes.addEventListener("click", refreshFromServer);
  }

  els.btnDetailDelete.addEventListener("click", () => {
    if (!state.activeRecipe || !state.activeRecipe.isCustom) return;
    if (!confirm(`Eigenes Rezept "${state.activeRecipe.title}" wirklich löschen?`)) return;
    const custom = loadCustomRecipes().filter(r => r.id !== state.activeRecipe.id);
    saveCustomRecipes(custom);
    refreshRecipes();
    renderHome();
    showView("home");
    showToast("Rezept gelöscht");
  });

  els.btnOpenEditor.addEventListener("click", openEditor);
  els.btnCloseEditor.addEventListener("click", closeEditor);
  els.editorBackdrop.addEventListener("click", e => {
    if (e.target === els.editorBackdrop) closeEditor();
  });

  document.querySelectorAll("[data-editor-tab]").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-editor-tab]").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const mode = tab.dataset.editorTab;
      els.recipeForm.classList.toggle("hidden", mode !== "form");
      els.jsonPanel.classList.toggle("hidden", mode !== "json");
    });
  });

  els.recipeForm.addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("f-title").value.trim();
    if (!title) return;
    const { steps, ingredients } = parseQuickSteps(document.getElementById("f-steps").value);
    if (steps.length === 0) {
      showToast("Bitte mindestens einen Schritt eingeben.");
      return;
    }
    const kcalVal = document.getElementById("f-kcal").value;
    const protVal = document.getElementById("f-protein").value;
    const newRecipe = {
      id: "custom-" + Date.now(),
      title,
      subtitle: document.getElementById("f-subtitle").value.trim(),
      category: document.getElementById("f-category").value,
      device: document.getElementById("f-device").value,
      servings: 2,
      servingsLabel: "1 Rezept",
      totalTimeMin: parseInt(document.getElementById("f-time").value, 10) || 20,
      difficulty: "Eigenkreation",
      tags: [document.getElementById("f-device").value, document.getElementById("f-category").value],
      nutrition: kcalVal ? {
        scope: "Pro Portion",
        kcal: parseInt(kcalVal, 10),
        protein: parseFloat(protVal) || 0,
        carbs: 0,
        fat: 0,
        fiber: 0
      } : null,
      ingredients,
      steps
    };
    const custom = loadCustomRecipes();
    custom.unshift(newRecipe);
    saveCustomRecipes(custom);
    refreshRecipes();
    renderHome();
    els.recipeForm.reset();
    closeEditor();
    showToast("Rezept gespeichert!");
  });

  els.btnJsonImport.addEventListener("click", () => {
    try {
      const parsed = JSON.parse(els.jsonTextarea.value.trim());
      const incoming = Array.isArray(parsed) ? parsed : [parsed];
      const custom = loadCustomRecipes();
      incoming.forEach(item => {
        if (!item.title || !Array.isArray(item.steps)) throw new Error("Ungültiges Format");
        item.id = item.id || "import-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
        custom.unshift(item);
      });
      saveCustomRecipes(custom);
      refreshRecipes();
      renderHome();
      els.jsonTextarea.value = "";
      closeEditor();
      showToast(`${incoming.length} Rezept(e) importiert!`);
    } catch {
      showToast("Ungültiges JSON – bitte Format prüfen.");
    }
  });

  els.btnJsonExport.addEventListener("click", () => {
    els.jsonTextarea.value = JSON.stringify(state.recipes, null, 2);
    els.jsonTextarea.select();
    showToast("Alle Rezepte als JSON ausgegeben");
  });

  // ==================== INIT ====================
  const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) || "dark";
  applyTheme(savedTheme);
  refreshRecipes();
  renderHome();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();

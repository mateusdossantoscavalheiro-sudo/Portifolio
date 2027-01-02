/* ================= STATE & FAST BOOT ================= */
function saveState() {
    try {
        localStorage.setItem("portfolio_lang", currentLang);
        localStorage.setItem("portfolio_theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
        localStorage.setItem("portfolio_accent", currentAccent);
    } catch (e) {}
}

function dismissPreloader() {
    const pre = document.getElementById("preloader");
    if (pre && pre.parentNode) {
        pre.parentNode.removeChild(pre);
    }
}

function loadState() {
    if (bootCompleted) return;
    bootCompleted = true;

    prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    canHoverSpotlight = window.matchMedia ? window.matchMedia("(hover: hover)").matches : true;

    let savedLang = null;
    let savedTheme = null;
    let savedAccent = null;
    try {
        savedLang = localStorage.getItem("portfolio_lang");
        savedTheme = localStorage.getItem("portfolio_theme");
        savedAccent = localStorage.getItem("portfolio_accent");
    } catch (e) {}

    if (savedLang && uiStrings[savedLang]) currentLang = savedLang;
    if (savedAccent && accentsOrder.includes(savedAccent)) currentAccent = savedAccent;

    const themeIcon = document.getElementById("theme-icon");
    if (savedTheme === "light") {
        document.body.classList.remove("dark-mode");
        if (themeIcon) themeIcon.className = "fa-solid fa-moon";
    } else {
        document.body.classList.add("dark-mode");
        if (themeIcon) themeIcon.className = "fa-solid fa-sun";
    }

    setAccent(currentAccent, false);
    updateLanguageIndicators();
    updateUI(false);
    renderProjectsShowcase();
    renderProjectsGallery();
    renderEcosystemSection();
    renderBuildLog();
    renderAwardsSection();
    renderSkillsModal();

    updateViewportMetrics();
    initHudClock();
    initUnifiedEvents();
    initScrollRevealsAndKinetic();
    initSectionSpy();
    initHeroCanvas();
    initMotorLab();
    initAiLab();
    initVigiliaLab();
    initPraxisLab();
    initAetherLab();
    if (typeof initVectisLab === "function") initVectisLab();
    if (typeof initNexusLab === "function") initNexusLab();
    if (typeof initDromosLab === "function") initDromosLab();
    initGithubFeed();
    syncAudioButton();
    syncLabDockStatuses();
    startWelcomeAutoCycle();

    // Act 1 Ignition show (<=1.2s, skippable, full on first visit of session); falls back cleanly
    if (window.ShowAct1 && typeof window.ShowAct1.init === "function") {
        window.ShowAct1.init();
    } else {
        setTimeout(dismissPreloader, prefersReducedMotion ? 50 : 700);
    }
}

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    playSfx("nav");
    const y = el.getBoundingClientRect().top + window.scrollY - 60;
    window.scrollTo({ top: Math.max(0, y), behavior: prefersReducedMotion ? "auto" : "smooth" });
}

function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._hideTimer);
    t._hideTimer = setTimeout(() => t.classList.remove("show"), 2400);
}


function switchLabMode(mode) {
    labMode = mode;
    document.getElementById("lab-tab-motor").classList.toggle("active", mode === "motor");
    document.getElementById("lab-tab-ai").classList.toggle("active", mode === "ai");
    const vTab = document.getElementById("lab-tab-vigilia");
    if (vTab) vTab.classList.toggle("active", mode === "vigilia");
    const pTab = document.getElementById("lab-tab-praxis");
    if (pTab) pTab.classList.toggle("active", mode === "praxis");
    const aTab = document.getElementById("lab-tab-aether");
    if (aTab) aTab.classList.toggle("active", mode === "aether");
    document.getElementById("lab-panel-motor").hidden = mode !== "motor";
    document.getElementById("lab-panel-ai").hidden = mode !== "ai";
    const vPanel = document.getElementById("lab-panel-vigilia");
    if (vPanel) vPanel.hidden = mode !== "vigilia";
    const pPanel = document.getElementById("lab-panel-praxis");
    if (pPanel) pPanel.hidden = mode !== "praxis";
    const aPanel = document.getElementById("lab-panel-aether");
    if (aPanel) aPanel.hidden = mode !== "aether";
    if (mode !== "motor" && typeof disposeMotor3D === "function") disposeMotor3D();
    if (mode !== "praxis" && typeof disposePraxis3D === "function") disposePraxis3D();
    const vecTab = document.getElementById("lab-tab-vectis");
    if (vecTab) vecTab.classList.toggle("active", mode === "vectis");
    const vecPanel = document.getElementById("lab-panel-vectis");
    if (vecPanel) vecPanel.hidden = mode !== "vectis";
    if (mode === "vectis" && typeof drawVectisCharts === "function") drawVectisCharts();
    const nxTab = document.getElementById("lab-tab-nexus");
    if (nxTab) nxTab.classList.toggle("active", mode === "nexus");
    const nxPanel = document.getElementById("lab-panel-nexus");
    if (nxPanel) nxPanel.hidden = mode !== "nexus";
    if (mode === "nexus" && typeof renderNexusLab === "function") renderNexusLab();
    const drTab = document.getElementById("lab-tab-dromos");
    if (drTab) drTab.classList.toggle("active", mode === "dromos");
    const drPanel = document.getElementById("lab-panel-dromos");
    if (drPanel) drPanel.hidden = mode !== "dromos";
    if (mode === "dromos" && typeof drawDromosFrame === "function") drawDromosFrame();
    if (mode === "aether" && typeof dismissAetherAlert === "function") dismissAetherAlert();
    if (mode === "motor" && typeof motorViewMode !== "undefined" && motorViewMode === "3d" && typeof bootMotor3D === "function") {
        bootMotor3D();
    }
    if (mode === "praxis") {
        if (typeof praxisViewMode !== "undefined" && praxisViewMode === "3d" && typeof bootPraxis3D === "function") {
            bootPraxis3D();
        } else {
            drawPraxisCellFrame();
        }
    }
    if (mode === "aether") renderAetherLab();
    if (typeof syncLabDockStatuses === "function") syncLabDockStatuses();
    if (window.ShowEngine && window.ShowEngine.bootLabPanel) window.ShowEngine.bootLabPanel(mode);
    playSfx("labTab", mode);
}

/* Lightweight status pill sync for minimized dock rail bars (zero canvas redraw!) */
function syncLabDockStatuses() {
    const setPill = (id, text, tone = "") => {
        const el = document.getElementById(id);
        if (!el) return;
        el.textContent = text;
        el.className = "dock-status-pill" + (tone ? " " + tone : "");
    };

    if (typeof vigiliaEvent !== "undefined") {
        const vTone = vigiliaEvent === "DDEATH" || vigiliaEvent === "ANOMALY" ? "is-alert" : vigiliaEvent === "MICROSTOP" ? "is-warn" : "";
        setPill("dock-stat-vigilia", vigiliaEvent === "ANOMALY" ? "Z-HIGH" : vigiliaEvent, vTone);
    }

    if (typeof aetherOrders !== "undefined") {
        const openCnt = aetherOrders.filter(o => o.status === "OPEN" || o.status === "IN_PROGRESS").length;
        const badge = document.getElementById("aether-open-badge");
        if (badge) {
            badge.textContent = String(openCnt);
            badge.hidden = openCnt === 0;
        }
    }

    if (typeof vectisAssets !== "undefined") {
        const hasShed = Object.values(vectisAssets).some(a => a.state === "SHED");
        const hasFault = Object.values(vectisAssets).some(a => a.state === "FAULT");
        setPill("dock-stat-vectis", hasFault ? "FAULT" : hasShed ? "SHED" : "OK", hasFault ? "is-alert" : hasShed ? "is-warn" : "");
    }

    const motorBadge = document.getElementById("motor-health-badge");
    if (motorBadge) {
        const txt = (motorBadge.textContent || "NOM").trim().toUpperCase();
        const isCrit = txt.includes("CRIT") || txt.includes("OVER");
        const isWarn = txt.includes("WARN") || txt.includes("ATEN");
        setPill("dock-stat-motor", isCrit ? "CRIT" : isWarn ? "WARN" : "NOM", isCrit ? "is-alert" : isWarn ? "is-warn" : "");
    }

    const prxText = document.getElementById("praxis-status-badge");
    if (prxText) {
        const t = (prxText.textContent || "IDLE").trim().toUpperCase().slice(0, 6);
        setPill("dock-stat-praxis", t, t.includes("RUN") || t.includes("EXEC") ? "" : t.includes("HOLD") || t.includes("WARN") ? "is-warn" : "");
    }

    if (typeof nexusState !== "undefined") {
        const nt = nexusState === "ABORTED" ? "is-alert" : nexusState === "REWORKING" ? "is-warn" : "";
        setPill("dock-stat-nexus", nexusState === "COMPLETED" ? "OK" : nexusState === "REWORKING" ? "RWK" : nexusState.slice(0, 5), nt);
    }

    if (typeof updateDromosHud === "function" && typeof dromosAmrs !== "undefined" && dromosAmrs.length) {
        const rescuing = dromosAmrs.some(a => a.state === "RESCUE" || a.state === "CHARGING");
        setPill("dock-stat-dromos", rescuing ? "RESC" : dromosAutoMode ? "AUTO" : "SUPV", rescuing ? "is-warn" : "");
    }
}


/* ================= COPY EMAIL & MODALS ================= */
function copyEmail() {
    const email = "mateusdossantoscavalheiro@gmail.com";
    const ui = uiStrings[currentLang];
    playSfx("copy");
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast(ui.emailCopied));
    } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(ui.emailCopied);
    }
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.style.display = "flex";
}

function closeAllModals(silent = false) {
    const performClose = () => {
        clearInterval(carouselInterval);
        let anyOpen = false;
        document.querySelectorAll(".modal-overlay").forEach(m => {
            if (m.style.display === "flex") anyOpen = true;
            m.style.display = "none";
        });
        if (!silent && anyOpen) playSfx("closeModal");
    };

    if (!silent && window.ShowEngine && window.ShowEngine.closeProjectWithVT) {
        window.ShowEngine.closeProjectWithVT(performClose);
    } else {
        performClose();
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadState);
} else {
    loadState();
}

window.addEventListener("click", e => {
    if (!e.target.closest("#color-picker-wrap")) {
        closeColorFan();
    }
    if (!e.target.closest("#quick-fab")) {
        closeQuickFab();
    }
    if (!e.target.closest("#hero-search-capsule")) {
        closeHeroSuggestions();
    }
    if (e.target.id === "lightbox-modal") {
        closeLightbox();
        return;
    }
    if (e.target.classList.contains("modal-overlay")) {
        closeAllModals();
    }
});

window.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        scrollToSection("hero");
        const heroInput = document.getElementById("hero-cmd-input");
        if (heroInput) {
            heroInput.focus();
            openHeroSuggestions();
        }
        return;
    }
    if (e.key === "Escape") {
        closeColorFan();
        closeQuickFab();
        closeHeroSuggestions();
        const lb = document.getElementById("lightbox-modal");
        if (lb && lb.style.display === "flex") {
            closeLightbox();
        } else {
            closeAllModals();
        }
    }
    const prjModal = document.getElementById("project-modal");
    if (prjModal && prjModal.style.display === "flex") {
        if (e.key === "ArrowRight") stepCarousel(1);
        if (e.key === "ArrowLeft") stepCarousel(-1);
    }
});


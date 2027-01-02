/* ================= ACCENT (8 COLORS FAN), THEME & LANGUAGE ================= */
function setAccent(accent, persist = true) {
    if (!accentsOrder.includes(accent)) return;
    currentAccent = accent;
    document.body.setAttribute("data-accent", accent);
    document.documentElement.setAttribute("data-init-accent", accent);
    document.querySelectorAll(".fan-swatch").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-accent-btn") === accent);
    });
    refreshThemeCache();
    drawSkillsRadar();
    if (persist) {
        playSfx("accent", accent);
        saveState();
    }
}

function toggleColorFan(e) {
    if (e) e.stopPropagation();
    const fan = document.getElementById("color-fan-popover");
    if (fan) {
        const willOpen = !fan.classList.contains("open");
        fan.classList.toggle("open", willOpen);
        playSfx("colorFan", willOpen);
    }
}

function closeColorFan() {
    const fan = document.getElementById("color-fan-popover");
    if (fan) fan.classList.remove("open");
}

function selectAccentFromFan(accent) {
    const swatchEl = document.querySelector(`.fan-swatch[data-accent-btn="${accent}"]`);
    if (window.ShowEngine && window.ShowEngine.runCircularWave) {
        window.ShowEngine.runCircularWave(() => {
            setAccent(accent);
            closeColorFan();
        }, swatchEl);
    } else {
        setAccent(accent);
        closeColorFan();
    }
}

function cycleAccent() {
    const idx = (accentsOrder.indexOf(currentAccent) + 1) % accentsOrder.length;
    const emblem = document.querySelector(".pass-emblem-wrap");
    if (window.ShowEngine && window.ShowEngine.runCircularWave) {
        window.ShowEngine.runCircularWave(() => setAccent(accentsOrder[idx]), emblem);
    } else {
        setAccent(accentsOrder[idx]);
    }
}

function toggleTheme() {
    const btn = document.getElementById("theme-icon")?.closest("button") || document.getElementById("theme-icon");
    const applyTheme = () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        const icon = document.getElementById("theme-icon");
        if (icon) icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
        refreshThemeCache();
        drawSkillsRadar();
        playSfx("theme", isDark ? "dark" : "light");
        saveState();
    };
    if (window.ShowEngine && window.ShowEngine.runCircularWave) {
        window.ShowEngine.runCircularWave(applyTheme, btn);
    } else {
        applyTheme();
    }
}

function updateLanguageIndicators() {
    const flagCode = flagMap[currentLang] || "br";
    const topFlag = document.getElementById("current-lang-flag");
    const topCode = document.getElementById("current-lang-code");
    const bigFlag = document.getElementById("animated-flag");

    if (topFlag) topFlag.className = `fi fi-${flagCode}`;
    if (topCode) topCode.textContent = currentLang.toUpperCase();
    if (bigFlag) bigFlag.className = `fi fi-${flagCode} big-flag`;

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });
}

function scrambleText(el, targetText) {
    if (!el) return;
    if (prefersReducedMotion) {
        el.textContent = targetText;
        return;
    }
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*";
    let step = 0;
    const totalSteps = 12;
    clearInterval(scrambleTimer);
    el.dataset.scrambling = "1";
    if (window.ShowEngine && window.ShowEngine.resetTitleSplitCache) window.ShowEngine.resetTitleSplitCache();

    scrambleTimer = setInterval(() => {
        step++;
        const progress = step / totalSteps;
        const revealCount = Math.floor(targetText.length * progress);
        let out = "";
        for (let i = 0; i < targetText.length; i++) {
            const ch = targetText[i];
            if (ch === " " || i < revealCount) {
                out += ch;
            } else {
                out += chars[(i + step * 3) % chars.length];
            }
        }
        el.textContent = out;
        if (step >= totalSteps) {
            clearInterval(scrambleTimer);
            el.textContent = targetText;
            delete el.dataset.scrambling;
        }
    }, 24);
}

function updateUI(animateTitle = true) {
    const ui = uiStrings[currentLang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (ui[key]) el.textContent = ui[key];
    });

    const cmdInput = document.getElementById("hero-cmd-input");
    if (cmdInput) cmdInput.placeholder = ui.cmdPlaceholder;

    const skillInput = document.getElementById("skill-search-input");
    if (skillInput) skillInput.placeholder = ui.skillSearchPlaceholder;

    const statProjects = document.getElementById("stat-projects");
    if (statProjects) statProjects.textContent = String(projectsData.length).padStart(2, "0");

    const statAwards = document.getElementById("stat-awards");
    if (statAwards) statAwards.textContent = String(awardsData.length).padStart(2, "0");

    const statDomains = document.getElementById("stat-domains");
    if (statDomains) statDomains.textContent = String(skillsData.length).padStart(2, "0");

    const titleEl = document.getElementById("welcome-title");
    if (titleEl && ui.welcomeMessages) {
        welcomeIndex = welcomeIndex % ui.welcomeMessages.length;
        const target = ui.welcomeMessages[welcomeIndex];
        if (animateTitle) scrambleText(titleEl, target);
        else titleEl.textContent = target;
    }
}

function startWelcomeAutoCycle() {
    clearInterval(welcomeAutoTimer);
    if (prefersReducedMotion) return;
    welcomeAutoTimer = setInterval(() => {
        cycleWelcomeMessage(false);
    }, 6200);
}

function cycleWelcomeMessage(manual = true) {
    const ui = uiStrings[currentLang];
    const titleEl = document.getElementById("welcome-title");
    if (!titleEl || !ui.welcomeMessages) return;
    welcomeIndex = (welcomeIndex + 1) % ui.welcomeMessages.length;
    scrambleText(titleEl, ui.welcomeMessages[welcomeIndex]);
    if (manual) {
        playSfx("phrase");
        startWelcomeAutoCycle();
    }
}

function changeLanguage(lang) {
    if (!uiStrings[lang]) return;
    currentLang = lang;
    welcomeIndex = 0;

    updateLanguageIndicators();
    updateUI(true);
    renderProjectsShowcase();
    renderProjectsGallery();
    renderEcosystemSection();
    if (typeof renderBuildLog === "function") renderBuildLog();
    renderAwardsSection();
    renderSkillsModal();
    renderAiBars();
    if (typeof renderVigiliaLab === "function") renderVigiliaLab();
    if (typeof renderAetherLab === "function") renderAetherLab();
    if (typeof renderGithubTelemetry === "function") renderGithubTelemetry(window._lastGhData || ghFallbackData);
    updateViewportMetrics();
    playSfx("lang", lang);
    saveState();
    closeAllModals(true);
    if (window.ShowEngine && window.ShowEngine.scrambleVisibleI18n) {
        window.ShowEngine.scrambleVisibleI18n();
    }
}

/* ================= HUD CLOCK & UNIFIED DELEGATED EVENTS (rAF) ================= */
function initHudClock() {
    const clockEl = document.getElementById("hud-clock");
    const updateClock = () => {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        if (clockEl) clockEl.textContent = `BR // ${hh}:${mm}:${ss}`;
    };
    updateClock();
    setInterval(updateClock, 1000);
}

let mouseX = 0;
let mouseY = 0;
let lastPointerTarget = null;
let pointerRafPending = false;
let scrollRafPending = false;
let resizeRafPending = false;
let activeTiltEl = null;

function initUnifiedEvents() {
    const coords = document.getElementById("hud-coords");
    const preview = document.getElementById("hover-preview");
    const progressBar = document.getElementById("scroll-progress");

    // 1. Single Delegated Mousemove Listener + Single rAF (Spotlight + 3D Tilt + HUD + List Preview)
    const flushPointerFrame = () => {
        pointerRafPending = false;

        if (coords) {
            coords.textContent = `XY: ${String(mouseX).padStart(4, "0")} · ${String(mouseY).padStart(4, "0")}`;
        }

        if (preview && preview.classList.contains("visible")) {
            const px = Math.min(window.innerWidth - 290, mouseX + 22);
            const py = Math.max(80, mouseY - 90);
            preview.style.transform = `translate3d(${px}px, ${py}px, 0) scale(1)`;
        }

        if (!canHoverSpotlight || !lastPointerTarget || typeof lastPointerTarget.closest !== "function") {
            if (activeTiltEl) {
                activeTiltEl.style.transform = "";
                activeTiltEl = null;
            }
            return;
        }

        // Delegated Spotlight CSS Variables (--mouse-x, --mouse-y)
        const spotCard = lastPointerTarget.closest(".spotlight-card");
        if (spotCard) {
            const rect = spotCard.getBoundingClientRect();
            spotCard.style.setProperty("--mouse-x", `${(mouseX - rect.left).toFixed(1)}px`);
            spotCard.style.setProperty("--mouse-y", `${(mouseY - rect.top).toFixed(1)}px`);
        }

        // Delegated 3D Tilt for elements with [data-tilt]
        const tiltTarget = !prefersReducedMotion ? lastPointerTarget.closest("[data-tilt]") : null;
        if (activeTiltEl && activeTiltEl !== tiltTarget) {
            activeTiltEl.style.transform = "";
            activeTiltEl = null;
        }
        if (tiltTarget) {
            activeTiltEl = tiltTarget;
            const tRect = tiltTarget.getBoundingClientRect();
            const maxDeg = Number(tiltTarget.getAttribute("data-tilt")) || 12;
            const nx = (mouseX - tRect.left) / (tRect.width || 1) - 0.5;
            const ny = (mouseY - tRect.top) / (tRect.height || 1) - 0.5;
            tiltTarget.style.transform = `rotateX(${(-ny * maxDeg).toFixed(2)}deg) rotateY(${(nx * (maxDeg + 2)).toFixed(2)}deg)`;
        }
    };

    let _scrollIdleTimer = null;
    let _isScrollingNow = false;
    window.addEventListener("mousemove", e => {
        if (_isScrollingNow) return; // skip costly spotlight/tilt recalc mid-scroll!
        mouseX = e.clientX;
        mouseY = e.clientY;
        lastPointerTarget = e.target;
        if (!pointerRafPending) {
            pointerRafPending = true;
            requestAnimationFrame(flushPointerFrame);
        }
    }, { passive: true });

    // 2. Single Consolidated Scroll Listener + Single rAF (GPU scaleX Progress + Kinetic Outline Text)
    const flushScrollFrame = () => {
        scrollRafPending = false;
        heroRectDirty = true;

        const scrollY = window.scrollY || window.pageYOffset || 0;
        const topbar = document.getElementById("topbar");
        if (topbar) topbar.classList.toggle("is-scrolled", scrollY > 14);
        if (progressBar) {
            const ratio = Math.min(1, Math.max(0, scrollY / maxScrollHeight));
            progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }

        // Hand off kinetic outline & Act 2/4 scroll animations cleanly to ShowEngine (single owner, zero fighting!)
        if (window.ShowEngine && window.ShowEngine.onScroll) {
            window.ShowEngine.onScroll(scrollY);
        } else if (!prefersReducedMotion && visibleKineticDividers.size > 0) {
            visibleKineticDividers.forEach(divider => {
                const cachedCenter = typeof divider._cachedCenterY === "number"
                    ? divider._cachedCenterY
                    : (divider.getBoundingClientRect().top + scrollY + divider.offsetHeight * 0.5);
                const centerDelta = (cachedCenter - scrollY - viewportHeight * 0.5) / viewportHeight;
                const rows = divider._rows || (divider._rows = Array.from(divider.querySelectorAll(".outline-ticker-row")));
                for (let i = 0; i < rows.length; i++) {
                    const row = rows[i];
                    const dir = Number(row.getAttribute("data-kinetic-dir")) || 1;
                    row.style.transform = `translate3d(${(centerDelta * dir * -150).toFixed(1)}px, 0, 0)`;
                }
            });
        }
    };

    window.addEventListener("scroll", () => {
        _isScrollingNow = true;
        clearTimeout(_scrollIdleTimer);
        _scrollIdleTimer = setTimeout(() => { _isScrollingNow = false; }, 140);
        if (!scrollRafPending) {
            scrollRafPending = true;
            requestAnimationFrame(flushScrollFrame);
        }
    }, { passive: true });

    // 3. Single Consolidated Resize Listener + Single rAF
    window.addEventListener("resize", () => {
        if (!resizeRafPending) {
            resizeRafPending = true;
            requestAnimationFrame(() => {
                resizeRafPending = false;
                updateViewportMetrics();
                if (heroCanvasResizeFn) heroCanvasResizeFn();
                if (window.ShowEngine && window.ShowEngine.onResize) window.ShowEngine.onResize();
            });
        }
    }, { passive: true });
}

/* ================= INTERSECTION OBSERVER: TITLE REVEALS & KINETIC DIVIDERS ================= */
function initScrollRevealsAndKinetic() {
    const revealEls = document.querySelectorAll("[data-reveal]");
    const dividers = document.querySelectorAll(".kinetic-divider");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealEls.forEach(el => el.classList.add("is-revealed"));
        return;
    }

    // Bidirectional Section Title Reveal (slow silky entrance when clearly in view, smooth reset on exit)
    const revealObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            entry.target.classList.toggle("is-revealed", entry.isIntersecting);
        });
    }, { threshold: 0.2, rootMargin: "0px 0px -12% 0px" });

    revealEls.forEach(el => revealObs.observe(el));

    // Track only visible kinetic typography dividers for scroll parallax
    const kineticObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) visibleKineticDividers.add(entry.target);
            else visibleKineticDividers.delete(entry.target);
        });
    }, { rootMargin: "160px 0px 160px 0px" });

    dividers.forEach(div => kineticObs.observe(div));
}

/* Active Section Spy for Topbar HUD Sector Pill (localized) */
function initSectionSpy() {
    const labelEl = document.getElementById("topbar-sector-label");
    if (!labelEl || !("IntersectionObserver" in window)) return;

    const map = [
        { id: "hero",          key: "spyHero" },
        { id: "sec-projects",  key: "spyProjects" },
        { id: "sec-ecosystem", key: "spyEco" },
        { id: "sec-evidence",  key: "spyEvidence" },
        { id: "sec-buildlog",  key: "spyBuild" },
        { id: "sec-awards",    key: "spyAwards" },
        { id: "sec-certs",     key: "spyCerts" },
        { id: "sec-skills",    key: "spySkills" },
        { id: "sec-lab",       key: "spyLab" },
        { id: "sec-github",    key: "spyGh" },
        { id: "sec-contact",   key: "spyContact" }
    ];

    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const hit = map.find(m => m.id === entry.target.id);
                const ui = uiStrings[currentLang] || uiStrings.pt;
                if (hit && ui[hit.key]) labelEl.textContent = ui[hit.key];
            }
        });
    }, { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 });

    map.forEach(m => {
        const el = document.getElementById(m.id);
        if (el) obs.observe(el);
    });
}

/* ================= HERO TELEMETRY CANVAS & WAVE ================= */
function initHeroCanvas() {
    const canvas = document.getElementById("telemetry-canvas");
    const hero = document.getElementById("hero");
    const wavePath = document.getElementById("hero-wave-path");
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let heroVisible = true;
    let phase = 0;

    heroCanvasResizeFn = () => {
        width = hero.clientWidth;
        height = hero.clientHeight;
        canvas.width = width;
        canvas.height = height;
        heroRectDirty = true;
    };
    heroCanvasResizeFn();

    let rafId = null;
    let lastDrawMs = 0;
    let lastMouseX = -999;
    let lastMouseY = -999;
    let lastWaveMs = 0;

    const step = now => {
        rafId = null;
        if (!heroVisible || document.hidden) return;

        // Throttle Hero canvas to ~30 fps and only repaint dots when cursor moves or first boot
        if (now - lastDrawMs >= 32) {
            lastDrawMs = now;
            if (heroRectDirty) {
                const rect = hero.getBoundingClientRect();
                heroRectLeft = rect.left;
                heroRectTop = rect.top;
                heroRectDirty = false;
                lastMouseX = -999; // force 1 redraw after resize/scroll settle
            }

            if (mouseX !== lastMouseX || mouseY !== lastMouseY) {
                lastMouseX = mouseX;
                lastMouseY = mouseY;
                ctx.clearRect(0, 0, width, height);
                const baseDot = cachedIsDark ? "rgba(255,255,255,0.11)" : "rgba(11,13,18,0.13)";
                const localX = mouseX - heroRectLeft;
                const localY = mouseY - heroRectTop;
                const spacing = 74;
                const hitDots = [];

                ctx.fillStyle = baseDot;
                ctx.beginPath();
                for (let x = 37; x < width; x += spacing) {
                    for (let y = 37; y < height; y += spacing) {
                        const dx = x - localX;
                        const dy = y - localY;
                        const distSq = dx * dx + dy * dy;
                        if (canHoverSpotlight && distSq < 19600) {
                            hitDots.push(x, y, dx, dy, distSq);
                        } else {
                            ctx.rect(x, y, 2, 2);
                        }
                    }
                }
                ctx.fill();

                if (hitDots.length > 0) {
                    ctx.fillStyle = cachedAccentColor;
                    ctx.beginPath();
                    for (let i = 0; i < hitDots.length; i += 5) {
                        const x = hitDots[i], y = hitDots[i + 1], dx = hitDots[i + 2], dy = hitDots[i + 3], distSq = hitDots[i + 4];
                        const dist = Math.sqrt(distSq);
                        const force = (140 - dist) / 140;
                        const ox = x + (dx / (dist || 1)) * force * 7;
                        const oy = y + (dy / (dist || 1)) * force * 7;
                        const r = 1.6 + force * 1.4;
                        ctx.moveTo(ox + r, oy);
                        ctx.arc(ox, oy, r, 0, Math.PI * 2);
                    }
                    ctx.fill();
                }
            }
        }

        // Throttle SVG wave path update to ~20 fps (prevents constant SVG paint inside tilted card!)
        if (!prefersReducedMotion && wavePath && now - lastWaveMs >= 50) {
            lastWaveMs = now;
            phase += 0.14 + (window._showScrollBoost || 0) * 0.25;
            const pts = [];
            for (let x = 0; x <= 280; x += 28) {
                const y = 24 + Math.sin(x * 0.05 + phase) * 10 + Math.cos(x * 0.09 - phase * 1.3) * 4.5;
                pts.push(`${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`);
            }
            wavePath.setAttribute("d", pts.join(" "));
        }
        rafId = requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(entries => {
            heroVisible = entries[0].isIntersecting;
            if (heroVisible && !rafId) rafId = requestAnimationFrame(step);
        }, { threshold: 0.02 });
        obs.observe(hero);
    }
    rafId = requestAnimationFrame(step);
}

/* ================= UNIFIED HERO SEARCH & RETRACTABLE FAB ================= */
function getSearchableDestinations() {
    const ui = uiStrings[currentLang];
    return [
        { icon: "fa-layer-group", label: `01 · ${ui.btnProjects}`, tag: "SECTION", keywords: "projetos projects vitrine", run: () => scrollToSection("sec-projects") },
        { icon: "fa-circle-nodes", label: `02 · ${ui.navEcosystem} — ISA-95 (6 Systems)`, tag: "BLUEPRINT", keywords: "ecossistema ecosystem isa-95 piramide pyramid dromos viraldi arquitetura", run: () => scrollToSection("sec-ecosystem") },
        { icon: "fa-photo-film", label: `03 · ${ui.ecoProofSectionTitle || "Evidence"}`, tag: "PROOFS", keywords: "evidencias evidence provas trio integracao", run: () => scrollToSection("sec-evidence") },
        { icon: "fa-timeline", label: `04 · ${ui.navBuildLog} — Evolução Passo a Passo`, tag: "TIMELINE", keywords: "build log evolucao passo historia trajetoria", run: () => scrollToSection("sec-buildlog") },
        { icon: "fa-trophy", label: `05 · ${ui.navAwards} — 1º Lugar Grand Prix SENAI`, tag: "AWARD", keywords: "premiacoes premios senai grand prix 1 lugar", run: () => { scrollToSection("sec-awards"); setTimeout(celebrateAward, 380); } },
        { icon: "fa-certificate", label: `06 · ${ui.certsTitle || "Certificates"}`, tag: "CERTS", keywords: "certificados licencas credentials linkedin", run: () => scrollToSection("sec-certs") },
        { icon: "fa-bolt", label: `07 · ${ui.btnSkills}`, tag: "SECTION", keywords: "habilidades skills radar competencias", run: () => scrollToSection("sec-skills") },
        { icon: "fa-wave-square", label: `08 · ${ui.navLab}`, tag: "SANDBOX", keywords: "lab simulador mqtt neural sandbox 3d webgl nexus", run: () => scrollToSection("sec-lab") },
        { icon: "fa-brands fa-github", label: `09 · ${ui.navGithub} — Repositórios & Commits`, tag: "LIVE API", keywords: "github repos commits codigo api", run: () => scrollToSection("sec-github") },
        { icon: "fa-paper-plane", label: `10 · ${ui.btnContact}`, tag: "SECTION", keywords: "contato whatsapp linkedin email github", run: () => scrollToSection("sec-contact") },
        { icon: "fa-truck-fast", label: "DROMOS // AMR — VDA 5050 Fleet Control Tower (:8060)", tag: "PROJECT", keywords: "dromos amr agv vda 5050 whca iso 3691-4 lidar intralogistica fleet andon rework", run: () => openProject("dromos") },
        { icon: "fa-layer-group", label: "NEXUS // APS — ISA-95 L4 Order Orchestrator (:8050)", tag: "PROJECT", keywords: "nexus aps erp l4 isa-95 iec 62264 iatf 16949 orders txt rework packml abort parallel", run: () => openProject("nexus") },
        { icon: "fa-screwdriver-wrench", label: "AETHER // CMMS — FMEA, MTBF & Confiabilidade", tag: "PROJECT", keywords: "aether cmms fmea rpn mtbf mttr manutencao estoque docker argon2id", run: () => openProject("aether") },
        { icon: "fa-bolt", label: "VECTIS // EMS — ISO 50001, ANEEL & Power Quality", tag: "PROJECT", keywords: "vectis ems energia iso 50001 aneel demanda capacitor kvar fp fator potencia load shed", run: () => openProject("vectis") },
        { icon: "fa-robot", label: "PRAXIS // MES 3D — Digital Twin & OpenCV", tag: "PROJECT", keywords: "praxis mes digital twin 3d three.js webgl opencv c# .net packml fastapi sqlite", run: () => openProject("praxis") },
        { icon: "fa-network-wired", label: "VIGILIA // UNS — OPC UA & Sparkplug B", tag: "PROJECT", keywords: "vigilia uns opc ua sparkplug protobuf isa-95 oee digital twin scada", run: () => openProject("vigilia") },
        { icon: "fa-brain", label: "PRAESCIO — Telemetria & Machine Learning", tag: "PROJECT", keywords: "praescio python pygame ml ia jogo", run: () => openProject("praescio") },
        { icon: "fa-microchip", label: "Monitoramento de Motor — ESP32 & MQTT", tag: "PROJECT", keywords: "motor esp32 java c++ mqtt iot", run: () => openProject("engine_monitoring") },
        { icon: "fa-copy", label: `${ui.btnCopyEmail} (mateusdossantoscavalheiro@gmail.com)`, tag: "ACTION", keywords: "copiar email gmail", run: () => copyEmail() },
        { icon: "fa-circle-half-stroke", label: "Alternar Tema (Escuro / Claro)", tag: "THEME", keywords: "tema theme dark light claro escuro", run: () => toggleTheme() }
    ];
}

function openHeroSuggestions() {
    const input = document.getElementById("hero-cmd-input");
    filterHeroSuggestions(input ? input.value : "");
}

function closeHeroSuggestions() {
    const box = document.getElementById("hero-suggestions");
    if (box) box.hidden = true;
}

function filterHeroSuggestions(query) {
    const box = document.getElementById("hero-suggestions");
    if (!box) return;
    const q = (query || "").toLowerCase().trim();
    const items = getSearchableDestinations().filter(item =>
        !q || item.label.toLowerCase().includes(q) || item.keywords.includes(q) || item.tag.toLowerCase().includes(q)
    );

    if (items.length === 0) {
        box.hidden = true;
        return;
    }

    box.innerHTML = "";
    items.forEach(item => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hero-sug-item";
        btn.innerHTML = `<i class="fa-solid ${item.icon}"></i><span>${item.label}</span><span class="hero-sug-tag">${item.tag}</span>`;
        btn.onclick = () => {
            const input = document.getElementById("hero-cmd-input");
            if (input) input.value = "";
            closeHeroSuggestions();
            playSfx("searchSelect");
            item.run();
        };
        box.appendChild(btn);
    });
    box.hidden = false;
}

function handleHeroCommand(e) {
    e.preventDefault();
    const input = document.getElementById("hero-cmd-input");
    const output = document.getElementById("hero-cmd-output");
    if (!input || !output) return;

    const raw = input.value.trim();
    if (!raw) {
        openHeroSuggestions();
        return;
    }
    const cmd = raw.toLowerCase();
    closeHeroSuggestions();

    if (accentsOrder.includes(cmd)) {
        setAccent(cmd);
        output.hidden = false;
        output.textContent = `> Cor tema alterada para [${cmd.toUpperCase()}].`;
        input.value = "";
        return;
    }
    if (["pt", "en", "es", "de"].includes(cmd)) {
        changeLanguage(cmd);
        input.value = "";
        return;
    }
    if (cmd === "clear" || cmd === "cls") {
        output.hidden = true;
        input.value = "";
        return;
    }
    if (cmd === "help" || cmd === "?") {
        output.hidden = false;
        output.textContent = "> Digite ou selecione: projetos | grandprix | praescio | motor | skills | lab | contato | email | theme | volt..gold";
        input.value = "";
        return;
    }

    const match = getSearchableDestinations().find(item =>
        item.label.toLowerCase().includes(cmd) || item.keywords.split(" ").some(k => k.includes(cmd) || cmd.includes(k))
    );

    if (match) {
        output.hidden = true;
        input.value = "";
        playSfx("searchSelect");
        match.run();
    } else {
        output.hidden = false;
        output.textContent = `> '${raw}' não encontrado. Clique na barra para ver as opções disponíveis.`;
        input.value = "";
        playSfx("searchError");
    }
}

/* Compact Auto-Collapsing Floating Button */
function toggleQuickFab(e) {
    if (e) e.stopPropagation();
    const fab = document.getElementById("quick-fab");
    if (!fab) return;
    const willOpen = !fab.classList.contains("open");
    if (willOpen) {
        fab.classList.add("open");
        syncFabIcon(true);
        playSfx("fab", true);
        resetFabAutoClose();
    } else {
        playSfx("fab", false);
        closeQuickFab();
    }
}

function syncFabIcon(isOpen) {
    const icon = document.getElementById("quick-fab-icon");
    if (icon) icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-compass";
}

function resetFabAutoClose() {
    const fab = document.getElementById("quick-fab");
    if (!fab || !fab.classList.contains("open")) return;
    clearTimeout(fabAutoCloseTimer);
    fabAutoCloseTimer = setTimeout(() => {
        closeQuickFab();
    }, 3200);
}

function closeQuickFab() {
    clearTimeout(fabAutoCloseTimer);
    const fab = document.getElementById("quick-fab");
    if (fab) fab.classList.remove("open");
    syncFabIcon(false);
}

function fabGo(sectionId) {
    closeQuickFab();
    scrollToSection(sectionId);
}


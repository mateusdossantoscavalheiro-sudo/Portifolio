/* ================= SHOW ENGINE — ATOS 1 & 2 (PURE JS, SINGLE RAF, FILE:// SAFE) ================= */
(function () {
    const ACT1_SESSION_KEY = "portfolio_show_act1_seen";
    const ACT1_DURATION_MS = 1180;

    let act1Finished = false;
    let act1Timeout = null;
    let act1RafId = null;
    let statTargets = [];

    /* ── Act 2: Scroll-linked Takeoff & Velocity State (zero getBoundingClientRect per frame!) ── */
    let reducedMotion = false;
    let heroEl = null;
    let heroTitleEl = null;
    let heroSubtitleEl = null;
    let heroHudEl = null;
    let heroRightEl = null;
    let marqueeTrackEl = null;
    let heroScrollHeight = 760;
    let lastScrollY = 0;
    let lastScrollTime = 0;
    let rawVelocity = 0;
    let scrollBoost = 0;        // 0..1 smoothed boost
    let outlineDrift = 0;       // persistent opposing drift for kinetic outline rows
    let showRafId = null;
    let titleSplitSource = "";
    let titleLineEls = [];
    let marqueeAnim = null;
    let marqueeVisible = true;
    let heroVisible = true;
    let heroIsResting = true;

    /* ── Act 3: Project Cover Reveal, FLIP & View Transitions ── */
    const revealedProjectIds = new Set();
    let coverRevealObs = null;
    let lastOpenedProjectId = null;
    let activeVtRunning = false;

    // 1. Add missing DOM hooks & smoother unified scroll lerp (fixes outline text jitter!)
    let outlineCurrentMap = new WeakMap();
    let outlineTargetMap = new WeakMap();
    let marqueeRateCurrent = 1.0;

    /* ── Act 4: ISA-95 Pinned Scroll Tour, Assembly & Comet Trails ── */
    let ecoSectionEl = null;
    let ecoRunwayEl = null;
    let ecoAssembled = false;
    let ecoTourSkipped = false;
    let ecoLastPinStep = -1;
    let ecoRunwayTop = 0;
    let ecoRunwayRange = 1;
    let ecoPinActive = false;

    /* ── Act 5: Build Log Scroll Fill, Grand Prix Checkered Sweep & Radar Axis Draw ── */
    let blSectionEl = null;
    let blRailEl = null;
    let blNodeEls = [];
    let blTop = 0;
    let blHeight = 520;
    let lastMarqueeAppliedRate = 1.0;
    let awardsVisibleState = false;
    let awardsLastPlayAt = 0;
    let radarDrawn = false;
    let radarRafId = null;
    window._blManualMode = false;

    /* ── Act 6: Lab Power-On Scanline, LED Wakeup & Gauge Ramp ── */
    let labBootRafId = null;
    let labBootRestoreList = [];

    /* ── Act 7: Circular Wave, Multi-Scramble i18n & Magnetic Contact ── */
    let lastWaveOrigin = { x: 0, y: 0, valid: false };
    let waveRunning = false;
    let i18nScrambleTimer = null;
    let i18nScrambleRestore = [];
    let contactLanded = false;

    function removeShowElement(id) {
        const el = document.getElementById(id);
        if (el && el.parentNode) el.parentNode.removeChild(el);
    }

    function readStatTargets() {
        const ids = ["stat-projects", "stat-awards", "stat-domains"];
        return ids.map(id => {
            const el = document.getElementById(id);
            if (!el) return null;
            const target = parseInt((el.textContent || "0").trim(), 10) || 0;
            return { el, target };
        }).filter(Boolean);
    }

    function setStatsFinal() {
        statTargets.forEach(item => {
            item.el.textContent = String(item.target).padStart(2, "0");
        });
    }

    function finishAct1(skipped = false) {
        if (act1Finished) return;
        act1Finished = true;

        clearTimeout(act1Timeout);
        if (act1RafId) {
            cancelAnimationFrame(act1RafId);
            act1RafId = null;
        }

        const root = document.documentElement;
        if (skipped) {
            root.classList.add("show-act1-skipped");
            if (typeof scrambleTimer !== "undefined") clearInterval(scrambleTimer);
            const titleEl = document.getElementById("welcome-title");
            if (titleEl && typeof uiStrings !== "undefined" && typeof currentLang !== "undefined") {
                const ui = uiStrings[currentLang] || uiStrings.en;
                const msg = (ui.welcomeMessages && ui.welcomeMessages[0]) || titleEl.textContent;
                titleEl.textContent = msg;
            }
        }

        setStatsFinal();
        root.classList.remove("show-act1-play");
        root.classList.add("show-act1-done");
        removeShowElement("show-grid-iris");

        window.removeEventListener("keydown", onAct1Key);
        if (skipped) setTimeout(() => removeShowElement("preloader"), 150);
        else removeShowElement("preloader");

        // Prepare Act 2 hero metrics once Act 1 settles
        cacheAct2Metrics();
        applyHeroTakeoff(window.scrollY || 0);
    }

    function onAct1Key(e) {
        if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
            finishAct1(true);
        }
    }

    function startStatCounters() {
        statTargets = readStatTargets();
        if (statTargets.length === 0) return;

        statTargets.forEach(item => { item.el.textContent = "00"; });
        const startTime = performance.now() + 260;
        const duration = 680;

        const tick = now => {
            if (act1Finished) return;
            if (document.hidden) {
                act1RafId = requestAnimationFrame(tick);
                return;
            }
            const t = Math.max(0, Math.min(1, (now - startTime) / duration));
            const eased = 1 - Math.pow(1 - t, 3);
            for (let i = 0; i < statTargets.length; i++) {
                const item = statTargets[i];
                item.el.textContent = String(Math.round(item.target * eased)).padStart(2, "0");
            }
            if (t < 1) {
                act1RafId = requestAnimationFrame(tick);
            } else {
                act1RafId = null;
                setStatsFinal();
            }
        };
        act1RafId = requestAnimationFrame(tick);
    }

    function prepareTopoIsolines() {
        document.querySelectorAll(".topo-svg > path").forEach(p => p.setAttribute("pathLength", "100"));
    }

    /* ── Act 2 Helpers ── */
    function cacheAct2Metrics() {
        heroEl = document.getElementById("hero");
        heroTitleEl = document.getElementById("welcome-title");
        heroSubtitleEl = document.getElementById("welcome-subtitle");
        heroHudEl = document.querySelector(".hero-hud-row");
        heroRightEl = document.querySelector(".hero-right");
        marqueeTrackEl = document.getElementById("marquee-track");
        heroScrollHeight = heroEl ? Math.max(420, heroEl.offsetHeight) : 760;

        if (marqueeTrackEl && typeof marqueeTrackEl.getAnimations === "function") {
            const anims = marqueeTrackEl.getAnimations();
            marqueeAnim = anims.length ? anims[0] : null;
        }
    }

    function ensureHeroTitleSplit() {
        if (!heroTitleEl || reducedMotion) return;
        // Skip splitting while scrambleText is actively animating characters
        if (heroTitleEl.dataset.scrambling === "1") return;

        const currentText = (heroTitleEl.textContent || "").replace(/\s+/g, " ").trim();
        if (!currentText) return;

        if (titleLineEls.length === 2 && titleSplitSource === currentText && heroTitleEl.contains(titleLineEls[0])) {
            return;
        }

        const words = currentText.split(" ");
        if (words.length < 2) {
            titleLineEls = [];
            return;
        }
        const mid = Math.ceil(words.length / 2);
        const partA = words.slice(0, mid).join(" ");
        const partB = words.slice(mid).join(" ");

        heroTitleEl.innerHTML =
            `<span class="show-title-line" data-depth="1">${partA}</span> ` +
            `<span class="show-title-line" data-depth="2">${partB}</span>`;
        titleSplitSource = currentText;
        titleLineEls = Array.from(heroTitleEl.querySelectorAll(".show-title-line"));
    }

    function clearHeroTitleTransforms() {
        titleLineEls.forEach(el => {
            el.style.transform = "";
            el.style.opacity = "";
            el.classList.remove("is-show-moving");
        });
        if (heroSubtitleEl) { heroSubtitleEl.style.transform = ""; heroSubtitleEl.style.opacity = ""; heroSubtitleEl.classList.remove("is-show-moving"); }
        if (heroHudEl) { heroHudEl.style.transform = ""; heroHudEl.style.opacity = ""; heroHudEl.classList.remove("is-show-moving"); }
        if (heroRightEl) { heroRightEl.style.transform = ""; heroRightEl.style.opacity = ""; heroRightEl.classList.remove("is-show-parallax"); }
        heroIsResting = true;
    }

    function applyHeroTakeoff(scrollY) {
        if (reducedMotion || !act1Finished || !heroEl) return;

        const p = Math.max(0, Math.min(1, scrollY / (heroScrollHeight * 0.9)));

        if (p <= 0.002) {
            if (!heroIsResting) clearHeroTitleTransforms();
            return;
        }

        heroIsResting = false;
        if (!heroVisible && p >= 0.99) return;

        ensureHeroTitleSplit();

        if (titleLineEls.length === 2) {
            const l1 = titleLineEls[0];
            const l2 = titleLineEls[1];
            l1.classList.add("is-show-moving");
            l2.classList.add("is-show-moving");
            l1.style.transform = `translate3d(${(-p * 34).toFixed(1)}px, ${(-p * 18).toFixed(1)}px, 0)`;
            l2.style.transform = `translate3d(${(p * 42).toFixed(1)}px, ${(-p * 42).toFixed(1)}px, 0)`;
            const tOp = Math.max(0.28, 1 - p * 0.65).toFixed(3);
            l1.style.opacity = tOp;
            l2.style.opacity = tOp;
        }

        if (heroHudEl) {
            heroHudEl.classList.add("is-show-moving");
            heroHudEl.style.transform = `translate3d(0, ${(-p * 14).toFixed(1)}px, 0)`;
            heroHudEl.style.opacity = Math.max(0.2, 1 - p * 0.85).toFixed(3);
        }

        if (heroSubtitleEl) {
            heroSubtitleEl.classList.add("is-show-moving");
            heroSubtitleEl.style.transform = `translate3d(0, ${(-p * 26).toFixed(1)}px, 0)`;
            heroSubtitleEl.style.opacity = Math.max(0.22, 1 - p * 0.72).toFixed(3);
        }

        // Transform applied to .hero-right wrapper so #hero-card-3d keeps its own [data-tilt] cleanly!
        if (heroRightEl) {
            heroRightEl.classList.add("is-show-parallax");
            const rotX = (p * 15).toFixed(2);
            const rotY = (p * -9).toFixed(2);
            const ty = (p * 38).toFixed(1);
            const sc = (1 - p * 0.13).toFixed(3);
            heroRightEl.style.transform = `perspective(1100px) translate3d(0, ${ty}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${sc})`;
            heroRightEl.style.opacity = Math.max(0.32, 1 - p * 0.62).toFixed(3);
        }
    }

    function cacheDividerPositions() {
        const sy = window.scrollY || 0;
        document.querySelectorAll(".kinetic-divider").forEach(div => {
            const rect = div.getBoundingClientRect();
            div._cachedCenterY = rect.top + sy + rect.height * 0.5;
            div._rows = Array.from(div.querySelectorAll(".outline-ticker-row"));
        });
        cacheEcoRunwayMetrics();
        cacheAct5Metrics();
    }

    function cacheAct5Metrics() {
        blSectionEl = document.getElementById("sec-buildlog");
        blRailEl = document.getElementById("bl-rail-fill");
        blNodeEls = Array.from(document.querySelectorAll("#bl-steps-row .bl-step-node"));
        if (blSectionEl) {
            const rect = blSectionEl.getBoundingClientRect();
            blTop = rect.top + (window.scrollY || 0);
            blHeight = Math.max(300, blSectionEl.offsetHeight || 520);
        }
    }

    function updateBuildLogScroll(scrollY) {
        if (reducedMotion || window._blManualMode || !blSectionEl || !blRailEl) return;
        if (blNodeEls.length === 0) {
            blNodeEls = Array.from(document.querySelectorAll("#bl-steps-row .bl-step-node"));
            if (blNodeEls.length === 0) return;
        }

        const vh = window.innerHeight || 800;
        const start = blTop - vh * 0.72;
        const end = blTop + blHeight * 0.35 - vh * 0.3;
        const p = Math.max(0, Math.min(1, (scrollY - start) / Math.max(180, end - start)));
        if (p <= 0) return;

        blRailEl.style.transform = `scaleX(${p.toFixed(3)})`;
        const denom = Math.max(1, blNodeEls.length - 1);
        for (let i = 0; i < blNodeEls.length; i++) {
            blNodeEls[i].classList.toggle("is-scroll-lit", (i / denom) <= p + 0.04);
        }
    }

    function cacheEcoRunwayMetrics() {
        ecoSectionEl = document.getElementById("sec-ecosystem");
        ecoRunwayEl = document.getElementById("eco-pin-runway");
        if (!ecoRunwayEl) return;
        const rect = ecoRunwayEl.getBoundingClientRect();
        const sy = window.scrollY || 0;
        ecoRunwayTop = rect.top + sy;
        const vh = window.innerHeight || 800;
        ecoRunwayRange = Math.max(1, ecoRunwayEl.offsetHeight - vh);
    }

    function updateKineticTargets(scrollY) {
        if (typeof visibleKineticDividers === "undefined" || visibleKineticDividers.size === 0) return;
        const vh = window.innerHeight || 800;
        visibleKineticDividers.forEach(divider => {
            const cachedCenter = typeof divider._cachedCenterY === "number"
                ? divider._cachedCenterY
                : (divider.getBoundingClientRect().top + scrollY + divider.offsetHeight * 0.5);
            const centerDelta = (cachedCenter - scrollY - vh * 0.5) / vh;
            const rows = divider._rows || (divider._rows = Array.from(divider.querySelectorAll(".outline-ticker-row")));
            for (let i = 0; i < rows.length; i++) {
                const row = rows[i];
                const dir = Number(row.getAttribute("data-kinetic-dir")) || 1;
                outlineTargetMap.set(row, centerDelta * dir * -140);
            }
        });
    }

    function applyVelocityEffects() {
        window._showScrollBoost = scrollBoost;
        const targetRate = 1 + scrollBoost * 1.9;
        marqueeRateCurrent += (targetRate - marqueeRateCurrent) * 0.08;
        if (Math.abs(marqueeRateCurrent - 1) < 0.02) marqueeRateCurrent = 1;

        if (marqueeTrackEl && marqueeVisible && Math.abs(marqueeRateCurrent - lastMarqueeAppliedRate) >= 0.07) {
            if (!marqueeAnim && typeof marqueeTrackEl.getAnimations === "function") {
                const anims = marqueeTrackEl.getAnimations();
                marqueeAnim = anims.length ? anims[0] : null;
            }
            if (marqueeAnim) {
                marqueeAnim.playbackRate = marqueeRateCurrent;
                lastMarqueeAppliedRate = marqueeRateCurrent;
            }
        }
    }

    function stepShowRaf() {
        showRafId = null;
        if (document.hidden || reducedMotion) return;

        // Smoothly damp scroll boost (silky ease-in/ease-out, zero wheel-tick spikes!)
        const targetBoost = Math.min(1, Math.abs(rawVelocity) / 2.8);
        rawVelocity *= 0.88;
        scrollBoost += (targetBoost - scrollBoost) * 0.11;
        if (scrollBoost < 0.004) scrollBoost = 0;
        applyVelocityEffects();

        // Single silky owner of .outline-ticker-row transforms via lerp
        let outlineMoving = false;
        if (typeof visibleKineticDividers !== "undefined" && visibleKineticDividers.size > 0) {
            visibleKineticDividers.forEach(divider => {
                const rows = divider._rows || [];
                for (let i = 0; i < rows.length; i++) {
                    const row = rows[i];
                    const target = outlineTargetMap.get(row) || 0;
                    const cur = outlineCurrentMap.has(row) ? outlineCurrentMap.get(row) : 0;
                    const next = cur + (target - cur) * 0.14;
                    if (Math.abs(target - next) > 0.6) {
                        outlineCurrentMap.set(row, next);
                        row.style.transform = `translate3d(${next.toFixed(1)}px, 0, 0)`;
                        outlineMoving = true;
                    } else if (cur !== target || !row.style.transform) {
                        outlineCurrentMap.set(row, target);
                        row.style.transform = `translate3d(${target.toFixed(1)}px, 0, 0)`;
                    }
                }
            });
        }

        // Self-stop loop once velocities and outline lerp completely settle
        if (scrollBoost > 0 || outlineMoving || Math.abs(marqueeRateCurrent - 1) > 0.015 || Math.abs(rawVelocity) > 0.01) {
            showRafId = requestAnimationFrame(stepShowRaf);
        }
    }

    function ensureShowRaf() {
        if (!showRafId && !reducedMotion && !document.hidden) {
            showRafId = requestAnimationFrame(stepShowRaf);
        }
    }

    function updateEcoPinnedTour(scrollY) {
        if (reducedMotion || ecoTourSkipped || !ecoRunwayEl || !ecoSectionEl) return;
        if (window.innerWidth <= 980) {
            ecoSectionEl.classList.remove("is-tour-active");
            return;
        }
        if (typeof ecoCycleRunning !== "undefined" && ecoCycleRunning) return;

        // Re-sync cached runway height if images/layout changed post-load (only if invalid)
        if (ecoRunwayRange < 200) cacheEcoRunwayMetrics();

        const progress = (scrollY - (ecoRunwayTop - 66)) / ecoRunwayRange;
        if (progress < -0.04 || progress > 1.04) {
            if (ecoPinActive) {
                ecoPinActive = false;
                ecoSectionEl.classList.remove("is-tour-active");
            }
            return;
        }
        ecoPinActive = true;
        ecoSectionEl.classList.add("is-tour-active");
        const clamped = Math.max(0, Math.min(0.999, progress));
        const fillEl = document.getElementById("eco-ticker-fill");
        if (fillEl) fillEl.style.transform = `scaleX(${clamped.toFixed(3)})`;
        const stepIdx = Math.floor(clamped * 6);
        if (stepIdx !== ecoLastPinStep && typeof ecosystemTourOrder !== "undefined" && typeof selectEcoNode === "function") {
            ecoLastPinStep = stepIdx;
            selectEcoNode(ecosystemTourOrder[stepIdx], false);
            if (fillEl) fillEl.style.transform = `scaleX(${((stepIdx + 1) / 6).toFixed(3)})`;
        }
    }

    function onScroll(scrollY) {
        if (reducedMotion) return;
        const now = performance.now();
        const dt = Math.max(12, now - (lastScrollTime || now));
        const dy = scrollY - lastScrollY;
        lastScrollY = scrollY;
        lastScrollTime = now;

        const instVel = Math.max(-2.6, Math.min(2.6, dy / dt));
        rawVelocity = rawVelocity * 0.65 + instVel * 0.35;

        applyHeroTakeoff(scrollY);
        updateKineticTargets(scrollY);
        updateEcoPinnedTour(scrollY);
        updateBuildLogScroll(scrollY);
        ensureShowRaf();
    }

    function onResize() {
        cacheAct2Metrics();
        cacheDividerPositions();
        applyHeroTakeoff(window.scrollY || 0);
    }

    function initAct2Observers() {
        if (!("IntersectionObserver" in window)) return;
        if (heroEl) {
            const hObs = new IntersectionObserver(entries => {
                heroVisible = entries[0].isIntersecting;
            }, { rootMargin: "120px 0px 120px 0px" });
            hObs.observe(heroEl);
        }
        if (marqueeTrackEl) {
            const mObs = new IntersectionObserver(entries => {
                marqueeVisible = entries[0].isIntersecting;
            }, { rootMargin: "80px 0px 80px 0px" });
            mObs.observe(marqueeTrackEl);
        }
    }

    function initShow() {
        reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const root = document.documentElement;

        cacheAct2Metrics();
        cacheDividerPositions();
        initAct2Observers();
        initAct3CoverReveal();
        initAct4EcosystemShow();
        initAct5Journey();
        initAct7Details();

        lastScrollY = window.scrollY || 0;
        lastScrollTime = performance.now();

        let seen = false;
        try { seen = sessionStorage.getItem(ACT1_SESSION_KEY) === "1"; } catch (e) {}

        if (reducedMotion || seen) {
            root.classList.add(reducedMotion ? "show-reduced" : "show-skip-act1", "show-act1-done");
            removeShowElement("preloader");
            removeShowElement("show-grid-iris");
            act1Finished = true;
            if (!reducedMotion) applyHeroTakeoff(lastScrollY);
            return;
        }

        try { sessionStorage.setItem(ACT1_SESSION_KEY, "1"); } catch (e) {}

        root.classList.add("show-act1-play");
        prepareTopoIsolines();

        const pre = document.getElementById("preloader");
        if (pre) pre.addEventListener("click", () => finishAct1(true), { once: true });
        const skipBtn = document.getElementById("preloader-skip-btn");
        if (skipBtn) {
            skipBtn.addEventListener("click", e => {
                e.stopPropagation();
                finishAct1(true);
            }, { once: true });
        }
        window.addEventListener("keydown", onAct1Key);

        setTimeout(() => {
            if (act1Finished) return;
            const titleEl = document.getElementById("welcome-title");
            if (titleEl && typeof scrambleText === "function") {
                const target = titleEl.textContent.trim();
                if (target) scrambleText(titleEl, target);
            }
        }, 210);

        startStatCounters();
        act1Timeout = setTimeout(() => finishAct1(false), ACT1_DURATION_MS);
    }

    function resetTitleSplitCache() {
        titleSplitSource = "";
        titleLineEls = [];
    }

    /* ── Act 3 Helpers: Chamfer Cover Reveal, FLIP & View Transitions ── */
    function initAct3CoverReveal() {
        if (reducedMotion || !("IntersectionObserver" in window)) return;
        document.documentElement.classList.add("show-act3-ready");

        if (!coverRevealObs) {
            coverRevealObs = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const cover = entry.target;
                        cover.classList.add("is-cover-revealed");
                        const pid = cover.closest("[data-project-id]")?.getAttribute("data-project-id");
                        if (pid) revealedProjectIds.add(pid);
                        coverRevealObs.unobserve(cover);
                    }
                });
            }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
        }
        observeProjectCovers();
    }

    function observeProjectCovers() {
        const covers = document.querySelectorAll("#projects-showcase .showcase-cover");
        if (!covers.length) return;
        if (reducedMotion || !coverRevealObs) {
            covers.forEach(c => c.classList.add("is-cover-revealed"));
            return;
        }
        covers.forEach((cover, idx) => {
            const pid = cover.closest("[data-project-id]")?.getAttribute("data-project-id");
            if (pid && revealedProjectIds.has(pid)) {
                cover.classList.add("is-cover-revealed");
                return;
            }
            cover.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;
            coverRevealObs.observe(cover);
        });
    }

    function runProjectsFlip(updateDomFn) {
        if (reducedMotion) {
            updateDomFn();
            observeProjectCovers();
            return;
        }
        const container = document.getElementById("projects-showcase");
        if (!container) {
            updateDomFn();
            return;
        }

        // First: snapshot rects once on user click (zero per-frame layout reads!)
        const firstRects = new Map();
        container.querySelectorAll("[data-project-id]").forEach(el => {
            firstRects.set(el.getAttribute("data-project-id"), el.getBoundingClientRect());
        });

        updateDomFn();

        // Mark already-revealed covers visible immediately so FLIP glides cleanly
        observeProjectCovers();

        const animItems = [];
        container.querySelectorAll("[data-project-id]").forEach(el => {
            const pid = el.getAttribute("data-project-id");
            const first = firstRects.get(pid);
            if (!first) {
                el.classList.add("show-flip-enter");
                setTimeout(() => el.classList.remove("show-flip-enter"), 420);
                return;
            }
            const last = el.getBoundingClientRect();
            const dx = first.left - last.left;
            const dy = first.top - last.top;
            const sx = last.width ? first.width / last.width : 1;
            const sy = last.height ? first.height / last.height : 1;
            if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.02 && Math.abs(sy - 1) < 0.02) {
                return;
            }
            el.style.transformOrigin = "top left";
            el.style.transition = "none";
            el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
            animItems.push(el);
        });

        if (animItems.length > 0) {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    animItems.forEach(el => {
                        el.style.transition = "transform 0.42s cubic-bezier(0.16, 1, 0.3, 1)";
                        el.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
                    });
                    setTimeout(() => {
                        animItems.forEach(el => {
                            el.style.transition = "";
                            el.style.transform = "";
                            el.style.transformOrigin = "";
                        });
                    }, 460);
                });
            });
        }
    }

    function clearVtNames() {
        document.querySelectorAll('[style*="view-transition-name"]').forEach(el => {
            el.style.viewTransitionName = "";
        });
    }

    /* Clean zero-shake modal open/close (no flying/stretching cover morph!) */
    function openProjectWithVT(id, renderModalFn) {
        lastOpenedProjectId = id;
        renderModalFn();
    }

    function closeProjectWithVT(closeDomFn) {
        closeDomFn();
    }

    /* ── Act 4: Bottom-to-Top Assembly, Pinned Scroll Tour, Comet Trails & Fault Wave ── */
    function initAct4EcosystemShow() {
        ecoSectionEl = document.getElementById("sec-ecosystem");
        ecoRunwayEl = document.getElementById("eco-pin-runway");
        if (!ecoSectionEl) return;

        if (reducedMotion) {
            document.querySelectorAll("#sec-ecosystem .eco-p-node").forEach(n => n.classList.add("is-assembled"));
            return;
        }

        document.documentElement.classList.add("show-act4-ready", "show-act4-pin");
        cacheEcoRunwayMetrics();
        window.addEventListener("load", () => { cacheDividerPositions(); cacheEcoRunwayMetrics(); }, { once: true });

        // One-shot bottom-to-top assembly + edge draw on first viewport entry
        if ("IntersectionObserver" in window) {
            const assembleObs = new IntersectionObserver(entries => {
                if (entries[0].isIntersecting && !ecoAssembled) {
                    ecoAssembled = true;
                    assemblePyramid();
                    assembleObs.disconnect();
                }
            }, { threshold: 0.14 });
            assembleObs.observe(ecoSectionEl);

            // Mobile vertical timeline scroll-light (no pinning on <= 980px!)
            const tlItems = document.querySelectorAll("#eco-mobile-timeline .eco-tl-node, #eco-mobile-timeline .eco-tl-connector");
            const tlObs = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    entry.target.classList.toggle("is-tl-lit", entry.isIntersecting);
                });
            }, { rootMargin: "-15% 0px -20% 0px", threshold: 0.25 });
            tlItems.forEach(el => tlObs.observe(el));
        } else {
            assemblePyramid();
        }
    }

    function assemblePyramid() {
        const order = ["dromos", "vectis", "vigilia", "praxis", "aether", "nexus"];
        const delays = { dromos: 0, vectis: 90, vigilia: 180, praxis: 270, aether: 270, nexus: 370 };
        order.forEach(id => {
            const el = document.querySelector(`.eco-p-node[data-eco-node="${id}"]`);
            if (!el) return;
            setTimeout(() => el.classList.add("is-assembled"), delays[id] || 0);
        });

        // Draw edges briefly with stroke-dashoffset then restore native dashed styles
        const edgePaths = document.querySelectorAll("#eco-pyramid-stage .eco-edge-path");
        edgePaths.forEach((p, idx) => {
            p.setAttribute("pathLength", "100");
            p.style.animationDelay = `${180 + idx * 75}ms`;
            p.classList.add("is-drawing");
        });
        setTimeout(() => {
            edgePaths.forEach(p => {
                p.classList.remove("is-drawing");
                p.style.animationDelay = "";
                p.removeAttribute("pathLength");
            });
        }, 1450);
    }

    function skipEcoTour() {
        ecoTourSkipped = true;
        ecoPinActive = false;
        if (ecoRunwayEl) ecoRunwayEl.classList.add("is-skipped");
        if (ecoSectionEl) ecoSectionEl.classList.remove("is-tour-active");
        if (typeof playSfx === "function") playSfx("ecoNav", 1);
        const proofEl = document.querySelector("#sec-ecosystem .eco-proof-block");
        const target = proofEl || document.getElementById("sec-buildlog");
        if (target) {
            const y = target.getBoundingClientRect().top + window.scrollY - 68;
            window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
        cacheDividerPositions();
        if (typeof updateViewportMetrics === "function") updateViewportMetrics();
    }

    function playCometBurst(edgeIds, targetNodeId, isFault = false) {
        if (reducedMotion) return;
        const svg = document.querySelector("#eco-pyramid-stage .eco-pyramid-svg");
        const stage = document.getElementById("eco-pyramid-stage");
        const ns = "http://www.w3.org/2000/svg";

        // Spawn comet head + 2 fading tail dots along each active real edge
        if (svg && Array.isArray(edgeIds)) {
            const layer = document.createElementNS(ns, "g");
            edgeIds.forEach(id => {
                const pathEl = svg.querySelector(`#${id} .eco-edge-path`);
                if (!pathEl) return;
                const d = pathEl.getAttribute("d");
                if (!d) return;
                [0, 0.045, 0.09].forEach((delay, ti) => {
                    const dot = document.createElementNS(ns, "circle");
                    dot.setAttribute("r", ti === 0 ? "4.6" : ti === 1 ? "3.2" : "2.1");
                    dot.setAttribute("class", (ti === 0 ? "eco-comet-head" : ti === 1 ? "eco-comet-tail" : "eco-comet-tail is-fade") + (isFault ? " is-fault" : ""));
                    const anim = document.createElementNS(ns, "animateMotion");
                    anim.setAttribute("dur", "0.78s");
                    anim.setAttribute("begin", "indefinite");
                    anim.setAttribute("fill", "freeze");
                    anim.setAttribute("path", d);
                    dot.appendChild(anim);
                    layer.appendChild(dot);
                    setTimeout(() => {
                        try { anim.beginElement(); } catch (e) {}
                    }, Math.round(delay * 1000));
                });
            });
            svg.appendChild(layer);
            setTimeout(() => { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 980);
        }

        // Pulse receiving node (or red alert shockwave on fault/abort/NOK)
        const targetNode = document.querySelector(`.eco-p-node[data-eco-node="${targetNodeId}"]`);
        if (targetNode) {
            targetNode.classList.remove("is-receiving", "is-fault-wave");
            void targetNode.offsetWidth; // single click-triggered restart
            targetNode.classList.add(isFault ? "is-fault-wave" : "is-receiving");
            setTimeout(() => targetNode.classList.remove("is-receiving", "is-fault-wave"), 920);
        }
        if (stage && isFault) {
            stage.classList.add("is-fault-flash");
            setTimeout(() => stage.classList.remove("is-fault-flash"), 650);
        }
    }

    function buildCheckeredFlagSvg(sideCls) {
        return `<svg class="show-gp-flag ${sideCls}" viewBox="0 0 64 64" aria-hidden="true">
            <rect x="6" y="8" width="4" height="52" rx="2" fill="var(--accent)"/>
            <g transform="rotate(-12 10 12)">
                <rect x="10" y="10" width="40" height="28" rx="3" fill="#07080b" stroke="var(--accent)" stroke-width="2"/>
                <rect x="12" y="12" width="9" height="8" fill="#f8fafc"/>
                <rect x="30" y="12" width="9" height="8" fill="#f8fafc"/>
                <rect x="21" y="20" width="9" height="8" fill="#f8fafc"/>
                <rect x="39" y="20" width="9" height="8" fill="#f8fafc"/>
                <rect x="12" y="28" width="9" height="8" fill="#f8fafc"/>
                <rect x="30" y="28" width="9" height="8" fill="#f8fafc"/>
            </g>
        </svg>`;
    }

    function playAwardsFinishLine(awardsSec) {
        if (!awardsSec || reducedMotion) return;
        const old = awardsSec.querySelector(".show-gp-finish-wrap");
        if (old && old.parentNode) old.parentNode.removeChild(old);

        const wrap = document.createElement("div");
        wrap.className = "show-gp-finish-wrap";
        wrap.setAttribute("aria-hidden", "true");
        wrap.innerHTML =
            `<div class="show-checkered-banner"></div>` +
            buildCheckeredFlagSvg("is-left") +
            buildCheckeredFlagSvg("is-right");
        awardsSec.appendChild(wrap);

        setTimeout(() => {
            if (typeof celebrateAward === "function") celebrateAward();
        }, 320);
        setTimeout(() => {
            if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        }, 2350);
    }

    function initAct5Journey() {
        cacheAct5Metrics();
        if (reducedMotion || !("IntersectionObserver" in window)) return;

        // 1. Grand Prix checkered finish ribbon + waving flags EVERY time user scrolls into #sec-awards
        const awardsSec = document.getElementById("sec-awards");
        if (awardsSec) {
            const awObs = new IntersectionObserver(entries => {
                const visible = entries[0].isIntersecting;
                if (visible && !awardsVisibleState) {
                    const now = performance.now();
                    if (now - awardsLastPlayAt > 3000) {
                        awardsLastPlayAt = now;
                        playAwardsFinishLine(awardsSec);
                    }
                }
                awardsVisibleState = visible;
            }, { threshold: 0.22 });
            awObs.observe(awardsSec);
        }

        // 2. Skills Radar draws axis-by-axis when entering viewport
        const radarCanvas = document.getElementById("skills-radar");
        if (radarCanvas && typeof drawSkillsRadar === "function") {
            const rObs = new IntersectionObserver(entries => {
                if (entries[0].isIntersecting && !radarDrawn) {
                    radarDrawn = true;
                    rObs.disconnect();
                    animateRadarDraw();
                }
            }, { threshold: 0.3 });
            rObs.observe(radarCanvas);
        }
    }

    /* ── Act 6: Power-on Scanline, LED Wakeup & Instrument Ramp for each Lab ── */
    function cancelLabBootRamp() {
        if (labBootRafId) {
            cancelAnimationFrame(labBootRafId);
            labBootRafId = null;
        }
        labBootRestoreList.forEach(item => {
            if (item.el) item.el.textContent = item.orig;
        });
        labBootRestoreList = [];
    }

    function bootLabPanel(mode) {
        if (reducedMotion) return;
        const panelMap = {
            motor: "lab-panel-motor",
            ai: "lab-panel-ai",
            vigilia: "lab-panel-vigilia",
            praxis: "lab-panel-praxis",
            aether: "lab-panel-aether",
            vectis: "lab-panel-vectis",
            nexus: "lab-panel-nexus"
        };
        const panel = document.getElementById(panelMap[mode] || "");
        if (!panel || panel.hidden) return;

        cancelLabBootRamp();

        // 1. Scanline power-on sweep
        const oldScan = panel.querySelector(".show-lab-scanline");
        if (oldScan && oldScan.parentNode) oldScan.parentNode.removeChild(oldScan);
        const scan = document.createElement("div");
        scan.className = "show-lab-scanline";
        scan.setAttribute("aria-hidden", "true");
        panel.appendChild(scan);
        setTimeout(() => { if (scan.parentNode) scan.parentNode.removeChild(scan); }, 640);

        // 2. Staggered LED / KPI wakeup
        panel.classList.remove("is-lab-booting");
        void panel.offsetWidth;
        panel.classList.add("is-lab-booting");
        setTimeout(() => panel.classList.remove("is-lab-booting"), 520);

        // 3. Instruments ramp smoothly 0 -> real current numeric value (keeps prefix/unit intact!)
        const readouts = panel.querySelectorAll(".gauge-num, .v-kpi strong");
        const items = [];
        readouts.forEach(el => {
            const orig = (el.textContent || "").trim();
            const match = orig.match(/^([^0-9-]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
            if (!match) return;
            const target = parseFloat(match[2]);
            if (!isFinite(target) || target === 0) return;
            const decimals = (match[2].split(".")[1] || "").length;
            items.push({ el, orig, prefix: match[1], suffix: match[3], target, decimals });
        });

        if (items.length === 0) return;
        labBootRestoreList = items;
        const start = performance.now();
        const dur = 460;

        const tick = now => {
            const t = Math.max(0, Math.min(1, (now - start) / dur));
            const eased = 1 - Math.pow(1 - t, 3);
            for (let i = 0; i < items.length; i++) {
                const it = items[i];
                const cur = it.target * eased;
                it.el.textContent = `${it.prefix}${cur.toFixed(it.decimals)}${it.suffix}`;
            }
            if (t < 1) {
                labBootRafId = requestAnimationFrame(tick);
            } else {
                labBootRafId = null;
                items.forEach(it => { it.el.textContent = it.orig; });
                labBootRestoreList = [];
            }
        };
        labBootRafId = requestAnimationFrame(tick);
    }

    function animateRadarDraw() {
        if (radarRafId) cancelAnimationFrame(radarRafId);
        const start = performance.now();
        const dur = 860;
        const tick = now => {
            if (document.hidden) {
                radarRafId = requestAnimationFrame(tick);
                return;
            }
            const t = Math.max(0, Math.min(1, (now - start) / dur));
            drawSkillsRadar(t);
            if (t < 1) radarRafId = requestAnimationFrame(tick);
            else radarRafId = null;
        };
        radarRafId = requestAnimationFrame(tick);
    }

    /* ── Act 7: Circular Wave (Theme/Accent), Visible i18n Scramble & Magnetic Contact ── */
    function initAct7Details() {
        document.addEventListener("pointerdown", e => {
            lastWaveOrigin.x = e.clientX;
            lastWaveOrigin.y = e.clientY;
            lastWaveOrigin.valid = true;
        }, { passive: true, capture: true });

        if (reducedMotion) return;
        document.documentElement.classList.add("show-act7-ready");

        const contactSec = document.getElementById("sec-contact");
        const contactTitle = contactSec ? contactSec.querySelector(".contact-big-title") : null;
        if (contactSec && contactTitle && "IntersectionObserver" in window) {
            const cObs = new IntersectionObserver(entries => {
                contactTitle.classList.toggle("is-contact-landed", entries[0].isIntersecting);
            }, { threshold: 0.2 });
            cObs.observe(contactSec);
        }

        const canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
        if (contactSec && canHover) {
            let magTarget = null;
            let magRaf = false;
            let magX = 0, magY = 0;

            const flushMag = () => {
                magRaf = false;
                if (!magTarget) return;
                const rect = magTarget._magRect || (magTarget._magRect = magTarget.getBoundingClientRect());
                const nx = (magX - (rect.left + rect.width * 0.5)) / Math.max(1, rect.width * 0.5);
                const ny = (magY - (rect.top + rect.height * 0.5)) / Math.max(1, rect.height * 0.5);
                const tx = Math.max(-9, Math.min(9, nx * 8));
                const ty = Math.max(-6, Math.min(6, ny * 5));
                magTarget.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
            };

            contactSec.addEventListener("mousemove", e => {
                const hit = e.target.closest(".list-item, .copy-email-btn");
                if (magTarget && magTarget !== hit) {
                    magTarget.style.transform = "";
                    magTarget._magRect = null;
                    magTarget = null;
                }
                if (!hit) return;
                if (magTarget !== hit) {
                    magTarget = hit;
                    magTarget._magRect = hit.getBoundingClientRect();
                }
                magX = e.clientX;
                magY = e.clientY;
                if (!magRaf) {
                    magRaf = true;
                    requestAnimationFrame(flushMag);
                }
            }, { passive: true });

            contactSec.addEventListener("mouseleave", () => {
                if (magTarget) {
                    magTarget.style.transform = "";
                    magTarget._magRect = null;
                    magTarget = null;
                }
            }, { passive: true });
        }
    }

    function runCircularWave(applyFn, originEl = null) {
        if (reducedMotion) {
            applyFn();
            return;
        }

        const vw = window.innerWidth || 1280;
        const vh = window.innerHeight || 720;
        let x = lastWaveOrigin.valid ? lastWaveOrigin.x : vw * 0.85;
        let y = lastWaveOrigin.valid ? lastWaveOrigin.y : 32;
        if (originEl && typeof originEl.getBoundingClientRect === "function") {
            const r = originEl.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) {
                x = r.left + r.width * 0.5;
                y = r.top + r.height * 0.5;
            }
        }
        const maxR = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));

        if (typeof document.startViewTransition !== "function" || waveRunning) {
            applyFn();
            const ring = document.createElement("div");
            ring.className = "show-wave-ring";
            ring.style.left = `${x}px`;
            ring.style.top = `${y}px`;
            const size = maxR * 2;
            ring.style.width = `${size}px`;
            ring.style.height = `${size}px`;
            document.body.appendChild(ring);
            setTimeout(() => { if (ring.parentNode) ring.parentNode.removeChild(ring); }, 600);
            return;
        }

        waveRunning = true;
        document.documentElement.classList.add("vt-wave-active");
        const vt = document.startViewTransition(() => {
            applyFn();
        });

        vt.ready.then(() => {
            try {
                document.documentElement.animate(
                    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR.toFixed(0)}px at ${x}px ${y}px)`] },
                    {
                        duration: 480,
                        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                        pseudoElement: "::view-transition-new(root)"
                    }
                );
            } catch (e) {}
        }).catch(() => {});

        vt.finished.finally(() => {
            document.documentElement.classList.remove("vt-wave-active");
            waveRunning = false;
        });
    }

    function scrambleVisibleI18n() {
        if (reducedMotion) return;
        if (i18nScrambleTimer) {
            clearInterval(i18nScrambleTimer);
            i18nScrambleTimer = null;
            i18nScrambleRestore.forEach(item => { item.el.textContent = item.target; });
            i18nScrambleRestore = [];
        }

        const vh = window.innerHeight || 800;
        const nodes = Array.from(document.querySelectorAll("[data-i18n]"));
        const targets = [];

        for (let i = 0; i < nodes.length && targets.length < 14; i++) {
            const el = nodes[i];
            if (el.id === "welcome-title") continue;
            if (el.children.length > 0) continue;
            const txt = (el.textContent || "").trim();
            if (!txt || txt.length > 46 || txt.length < 2) continue;
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (rect.bottom < 0 || rect.top > vh) continue;
            targets.push({ el, target: txt });
        }

        if (targets.length === 0) return;
        i18nScrambleRestore = targets;
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*";
        let step = 0;
        const total = 10;

        i18nScrambleTimer = setInterval(() => {
            step++;
            const progress = step / total;
            for (let t = 0; t < targets.length; t++) {
                const { el, target } = targets[t];
                const rev = Math.floor(target.length * progress);
                let out = "";
                for (let j = 0; j < target.length; j++) {
                    const ch = target[j];
                    out += (ch === " " || j < rev) ? ch : chars[(j + step * 3 + t) % chars.length];
                }
                el.textContent = out;
            }
            if (step >= total) {
                clearInterval(i18nScrambleTimer);
                i18nScrambleTimer = null;
                targets.forEach(it => { it.el.textContent = it.target; });
                i18nScrambleRestore = [];
            }
        }, 28);
    }

    window.ShowAct1 = {
        init: initShow,
        skip: () => finishAct1(true),
        isFinished: () => act1Finished
    };

    window.ShowEngine = {
        onScroll,
        onResize,
        resetTitleSplitCache,
        observeProjectCovers,
        runProjectsFlip,
        openProjectWithVT,
        closeProjectWithVT,
        skipEcoTour,
        playCometBurst,
        bootLabPanel,
        runCircularWave,
        scrambleVisibleI18n
    };
})();

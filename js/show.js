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

    window._showScrollBoost = 0;
    window._showOutlineBoost = 0;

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

    function applyVelocityEffects() {
        window._showScrollBoost = scrollBoost;
        window._showOutlineBoost = outlineDrift;

        if (marqueeTrackEl && marqueeVisible) {
            if (!marqueeAnim && typeof marqueeTrackEl.getAnimations === "function") {
                const anims = marqueeTrackEl.getAnimations();
                marqueeAnim = anims.length ? anims[0] : null;
            }
            if (marqueeAnim) {
                marqueeAnim.playbackRate = Number((1 + scrollBoost * 4.2).toFixed(2));
            }
        }
    }

    function stepShowRaf() {
        showRafId = null;
        if (document.hidden || reducedMotion) return;

        // Exponential ease toward target velocity and smooth decay back to 0
        const targetBoost = Math.min(1, Math.abs(rawVelocity) / 2.2);
        rawVelocity *= 0.86;
        scrollBoost += (targetBoost - scrollBoost) * 0.16;
        outlineDrift += (rawVelocity * 28 - outlineDrift) * 0.14;

        if (scrollBoost < 0.004) scrollBoost = 0;
        if (Math.abs(outlineDrift) < 0.25) outlineDrift = 0;

        applyVelocityEffects();

        // Keep kinetic dividers visibly gliding while outlineDrift decays
        if (typeof visibleKineticDividers !== "undefined" && visibleKineticDividers.size > 0 && Math.abs(outlineDrift) > 0) {
            const vh = window.innerHeight || 800;
            visibleKineticDividers.forEach(divider => {
                const cachedCenter = divider._cachedCenterY;
                if (typeof cachedCenter !== "number") return;
                const centerDelta = (cachedCenter - (window.scrollY || 0) - vh * 0.5) / vh;
                const rows = divider._rows || (divider._rows = Array.from(divider.querySelectorAll(".outline-ticker-row")));
                for (let i = 0; i < rows.length; i++) {
                    const row = rows[i];
                    const dir = Number(row.getAttribute("data-kinetic-dir")) || 1;
                    const shift = centerDelta * dir * -150 + outlineDrift * dir;
                    row.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
                }
            });
        }

        // Self-stop loop once velocities settle at rest (zero idle CPU!)
        if (scrollBoost > 0 || Math.abs(outlineDrift) > 0 || Math.abs(rawVelocity) > 0.02) {
            showRafId = requestAnimationFrame(stepShowRaf);
        }
    }

    function ensureShowRaf() {
        if (!showRafId && !reducedMotion && !document.hidden) {
            showRafId = requestAnimationFrame(stepShowRaf);
        }
    }

    function onScroll(scrollY) {
        if (reducedMotion) return;
        const now = performance.now();
        const dt = Math.max(8, now - (lastScrollTime || now));
        const dy = scrollY - lastScrollY;
        lastScrollY = scrollY;
        lastScrollTime = now;

        // Track scroll velocity (px / ms), clamped against jump scrolls
        const instVel = Math.max(-3.2, Math.min(3.2, dy / dt));
        if (Math.abs(instVel) > Math.abs(rawVelocity) * 0.5) {
            rawVelocity = instVel;
        }

        applyHeroTakeoff(scrollY);
        ensureShowRaf();
    }

    function cacheDividerPositions() {
        const sy = window.scrollY || 0;
        document.querySelectorAll(".kinetic-divider").forEach(div => {
            const rect = div.getBoundingClientRect();
            div._cachedCenterY = rect.top + sy + rect.height * 0.5;
        });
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

    function openProjectWithVT(id, renderModalFn) {
        lastOpenedProjectId = id;
        const canVT = !reducedMotion && typeof document.startViewTransition === "function" && !activeVtRunning;
        const srcImg = document.getElementById(`cover-img-${id}`);
        const srcVisible = srcImg && srcImg.offsetParent !== null;

        if (!canVT || !srcVisible) {
            renderModalFn();
            return;
        }

        activeVtRunning = true;
        clearVtNames();
        srcImg.style.viewTransitionName = "show-project-cover";

        const vt = document.startViewTransition(() => {
            srcImg.style.viewTransitionName = "";
            renderModalFn();
            const dstImg = document.getElementById("carousel-img");
            if (dstImg) dstImg.style.viewTransitionName = "show-project-cover";
        });

        vt.finished.finally(() => {
            clearVtNames();
            activeVtRunning = false;
        });
    }

    function closeProjectWithVT(closeDomFn) {
        const prjModal = document.getElementById("project-modal");
        const isPrjOpen = prjModal && prjModal.style.display === "flex";
        const canVT = !reducedMotion && isPrjOpen && lastOpenedProjectId && typeof document.startViewTransition === "function" && !activeVtRunning;
        const dstImg = lastOpenedProjectId ? document.getElementById(`cover-img-${lastOpenedProjectId}`) : null;
        const curImg = document.getElementById("carousel-img");

        if (!canVT || !curImg || !dstImg || dstImg.offsetParent === null) {
            closeDomFn();
            return;
        }

        activeVtRunning = true;
        clearVtNames();
        curImg.style.viewTransitionName = "show-project-cover";

        const vt = document.startViewTransition(() => {
            curImg.style.viewTransitionName = "";
            closeDomFn();
            dstImg.style.viewTransitionName = "show-project-cover";
        });

        vt.finished.finally(() => {
            clearVtNames();
            activeVtRunning = false;
        });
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
        closeProjectWithVT
    };
})();

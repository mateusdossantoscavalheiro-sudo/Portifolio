/* ================= 05. AWARDS ARENA (COMPACT GRAND PRIX + SINERGIA + ROUTEMIND) & CERTS ================= */

function getPartnerWordmarkSvg(name) {
    const map = {
        "SENAI": `<svg viewBox="0 0 88 26" class="gp-partner-svg" aria-label="SENAI"><text x="44" y="18.5" text-anchor="middle" fill="currentColor" font-family="Syne, sans-serif" font-weight="800" font-size="16.5" letter-spacing="1.6">SENAI</text></svg>`,
        "PETROBRAS": `<svg viewBox="0 0 156 26" class="gp-partner-svg is-wide" aria-label="Petrobras"><rect x="2" y="4" width="22" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><text x="13" y="16.5" text-anchor="middle" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="9.5" letter-spacing="0.2">BR</text><text x="32" y="17.5" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="13.5" letter-spacing="0.9">PETROBRAS</text></svg>`,
        "LHOIST": `<svg viewBox="0 0 86 26" class="gp-partner-svg" aria-label="Lhoist"><circle cx="11" cy="13" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><text x="24" y="17.5" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="14" letter-spacing="0.5">Lhoist</text></svg>`,
        "SCHNEIDER ELECTRIC": `<svg viewBox="0 0 112 26" class="gp-partner-svg" aria-label="Schneider Electric"><text x="56" y="13" text-anchor="middle" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="12.5" letter-spacing="0.2">Schneider</text><text x="56" y="23" text-anchor="middle" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="8.5" letter-spacing="1.4">ELECTRIC</text></svg>`,
        "IVECO GROUP": `<svg viewBox="0 0 86 26" class="gp-partner-svg" aria-label="IVECO Group"><text x="43" y="13.5" text-anchor="middle" fill="currentColor" font-family="Syne, sans-serif" font-weight="800" font-size="12.5" letter-spacing="1.2">IVECO</text><text x="43" y="23" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-weight="700" font-size="7.8" letter-spacing="2">GROUP</text></svg>`,
        "VALE": `<svg viewBox="0 0 90 26" class="gp-partner-svg" aria-label="Vale"><path d="M2 7 L10 20 L18 7 L14.2 7 L10 14 L5.8 7 Z" fill="currentColor"/><text x="26" y="18.2" fill="currentColor" font-family="Syne, sans-serif" font-weight="800" font-size="14.5" letter-spacing="1.1">VALE</text></svg>`
    };
    return map[name] || `<span class="gp-partner-fallback">${name}</span>`;
}

function selectAward(awardId) {
    if (!awardsData.some(a => a.id === awardId)) return;
    activeAwardId = awardId;
    playSfx("awardSelect");
    renderAwardsSection();
    setTimeout(() => celebrateAward(), 120);
}

function renderAwardsSection() {
    const selectorEl = document.getElementById("awards-selector");
    const stageWrap = document.getElementById("award-stage-wrap");
    const certsGrid = document.getElementById("certs-grid");
    if (!selectorEl || !stageWrap || !certsGrid) return;

    const ui = uiStrings[currentLang] || uiStrings.en;

    let selectorHtml = awardsData.map(aw => {
        const loc = aw[currentLang] || aw.en;
        const isActive = aw.id === activeAwardId;
        return `
            <button type="button"
                    class="award-select-pill ${isActive ? "active" : ""}"
                    style="--pill-color: ${aw.palette.primary};"
                    onclick="selectAward('${aw.id}')">
                <i class="fa-solid fa-trophy"></i>
                <span>${loc.pillLabel}</span>
            </button>
        `;
    }).join("");

    selectorHtml += `
        <span class="award-select-pill locked">
            <i class="fa-solid fa-lock"></i>
            <span>${ui.nextAwardLocked}</span>
        </span>
    `;
    selectorEl.innerHTML = selectorHtml;

    const aw = awardsData.find(a => a.id === activeAwardId) || awardsData[0];
    const loc = aw[currentLang] || aw.en;
    const ticksHtml = Array.from({ length: 10 }, (_, idx) => `<span class="gp-pill-tick" style="animation-delay:${(idx * 0.14).toFixed(2)}s"></span>`).join("");
    const checkersHtml = Array.from({ length: 6 }, () => `<span class="gp-checker-tile"></span>`).join("");
    const partnersHtml = (aw.partners || []).map(p => `<div class="gp-partner-mark">${getPartnerWordmarkSvg(p)}</div>`).join("");

    const teamSorted = [...(aw.teamMembers || [])].sort((a, b) => a.localeCompare(b, "pt-BR"));
    const teamHtml = teamSorted.map(member => {
        const isOwner = member.toLowerCase().includes("mateus");
        return `<span class="gp-member-pill ${isOwner ? "is-me" : ""}">${member}</span>`;
    }).join("");

    const pillarsHtml = (loc.projPillars || []).map(pl => `
        <div class="rm-pillar">
            <div class="rm-pillar-head">
                <i class="fa-solid ${pl.icon}"></i>
                <strong>${pl.title}</strong>
            </div>
            <p>${pl.text}</p>
        </div>
    `).join("");

    stageWrap.innerHTML = `
        <article class="award-stage spotlight-card" id="award-stage" style="
            --aw-primary: ${aw.palette.primary};
            --aw-secondary: ${aw.palette.secondary};
            --aw-dark: ${aw.palette.dark};
            --aw-cream: ${aw.palette.cream};
            --aw-cream-2: ${aw.palette.cream2};
        ">
            <!-- Pure-CSS 60 FPS Celebration Overlay (Zero Canvas Stutter!) -->
            <div class="gp-fx-layer" id="gp-fx-layer" aria-hidden="true"></div>

            <!-- Compact Navy Header Band with Grand Prix Logo + Celebrate Trigger -->
            <header class="gp-banner-head">
                <div class="gp-banner-brand">
                    <img src="${aw.logoGp}?v=2" alt="Grand Prix SENAI de Inovação" class="gp-logo-img" decoding="async">
                    <div class="gp-banner-tags">
                        <span class="gp-saga-tag"><i class="fa-solid fa-bolt"></i> ${loc.programTag}</span>
                        <span class="gp-rank-ribbon"><i class="fa-solid fa-crown"></i> ${loc.rankRibbon}</span>
                    </div>
                </div>
                <div class="gp-banner-right">
                    <div class="gp-pill-meter" aria-hidden="true">${ticksHtml}</div>
                    <button type="button" class="gp-btn-primary" onclick="celebrateAward()">
                        <i class="fa-solid fa-trophy"></i> ${ui.btnCelebrate}
                    </button>
                </div>
            </header>

            <!-- Clean, Generously Padded Body (Zero Overlapping Ribbons!) -->
            <div class="award-stage-inner">
                <div class="gp-info-col">
                    <h3 class="gp-stage-title">
                        ${loc.titleMain} <span>${loc.titleAccent}</span>
                    </h3>

                    <div class="gp-theme-box">
                        <span class="gp-theme-lbl">${ui.themeChallengeLbl}</span>
                        <span class="gp-theme-val">${loc.themeValue}</span>
                    </div>

                    <p class="gp-stage-desc">${loc.desc}</p>

                    <div class="gp-meta-pills">
                        <span class="gp-meta-pill"><i class="fa-regular fa-calendar-check"></i> ${loc.dateChallenge}</span>
                        <span class="gp-meta-pill"><i class="fa-solid fa-location-dot"></i> ${loc.locationIssued}</span>
                        <span class="gp-meta-pill"><i class="fa-solid fa-signature"></i> ${loc.signer}</span>
                    </div>

                    <!-- Team Sinergia Tribute (Alphabetical Order!) -->
                    <div class="gp-team-card">
                        <div class="gp-team-head">
                            <div class="gp-team-logo-wrap">
                                <img src="${aw.logoTeam}?v=2" alt="Equipe ${aw.teamName}" class="gp-team-logo" decoding="async">
                            </div>
                            <div class="gp-team-head-copy">
                                <strong>${loc.teamHeading}</strong>
                                <small>${loc.teamCredit}</small>
                            </div>
                        </div>
                        <div class="gp-members-row">${teamHtml}</div>
                    </div>
                </div>

                <div class="gp-cert-showcase">
                    <div class="gp-cert-frame" id="gp-cert-frame" data-tilt="8" onclick="openImageLightbox('${aw.image}')">
                        <span class="gp-medal-floating"><i class="fa-solid fa-crown"></i> 1º</span>
                        <img src="${aw.image}" alt="${loc.titleMain} ${loc.titleAccent}" loading="lazy" decoding="async">
                        <span class="gp-zoom-chip"><i class="fa-solid fa-magnifying-glass-plus"></i> ZOOM</span>
                        <span class="gp-cert-sheen" aria-hidden="true"></span>
                    </div>
                </div>
            </div>

            <!-- RouteMind Winning Solution Card (Confidentiality-Safe!) -->
            <div class="rm-band">
                <div class="rm-band-head">
                    <div class="rm-brand-wrap">
                        <img src="${aw.logoProject}?v=2" alt="RouteMind" class="rm-logo-img" decoding="async">
                    </div>
                    <div class="rm-band-meta">
                        <span class="rm-kicker">${loc.projKicker}</span>
                        <small class="rm-nda-note"><i class="fa-solid fa-shield-halved"></i> ${loc.ndaNote}</small>
                    </div>
                </div>
                <div class="rm-pillars-grid">${pillarsHtml}</div>
            </div>

            <!-- Clean Partner Wordmark Logos Strip -->
            <footer class="gp-checkered-footer">
                <div class="gp-checkers-deco" aria-hidden="true">${checkersHtml}</div>
                <div class="gp-partners-row">
                    <span class="gp-partners-lbl">${ui.partnersLbl}</span>
                    <div class="gp-partners-logos">${partnersHtml}</div>
                </div>
            </footer>
        </article>
    `;

    certsGrid.innerHTML = certificatesData.map(c => {
        const cLoc = c[currentLang] || c.en;
        const actionHtml = c.image
            ? `<button type="button" class="cert-view-btn" onclick="playSfx('certOpen'); openImageLightbox('${c.image}')"><i class="fa-solid fa-eye"></i> ${cLoc.btn}</button>`
            : `<a href="${c.url}" target="_blank" rel="noopener noreferrer" class="cert-view-btn" onclick="playSfx('externalLink')"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${cLoc.btn}</a>`;
        const iconClass = c.icon.includes("fa-brands") ? c.icon : `fa-solid ${c.icon}`;

        return `
            <article class="cert-card spotlight-card">
                <div class="cert-card-top">
                    <span class="cert-issuer-badge" style="background:${c.badgeBg}; color:${c.badgeColor};">
                        <i class="${iconClass}"></i>
                    </span>
                    <div class="cert-meta-top">
                        <span class="cert-issuer-name">${c.issuer}</span>
                        <h4 class="cert-title">${cLoc.title}</h4>
                    </div>
                </div>
                <p class="cert-desc">${cLoc.desc}</p>
                <div class="cert-footer">
                    <span class="cert-date"><i class="fa-regular fa-calendar"></i> ${c.date}</span>
                    ${actionHtml}
                </div>
            </article>
        `;
    }).join("");
    updateViewportMetrics();
}

let gpCelebrateTimer = null;

/* 60 FPS Pure-CSS Triumph Burst (Replaces laggy 46-particle canvas loop!) */
function celebrateAward() {
    playSfx("fanfare");
    if (prefersReducedMotion) return;
    const stage = document.getElementById("award-stage");
    const fxLayer = document.getElementById("gp-fx-layer");
    if (!stage || !fxLayer) return;

    clearTimeout(gpCelebrateTimer);
    stage.classList.remove("is-celebrating");
    void stage.offsetWidth;
    stage.classList.add("is-celebrating");

    // 14 lightweight GPU CSS spark ribbons (transform + opacity only!)
    const colors = ["#E0533C", "#FFB703", "#F2EFE9", "#394A6D"];
    let html = `<span class="gp-shockwave"></span><span class="gp-shockwave is-delay"></span>`;
    for (let i = 0; i < 14; i++) {
        const angle = ((Math.PI * 2) / 14) * i + (i % 2 ? 0.14 : -0.1);
        const dist = 140 + (i % 3) * 58;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * (dist * 0.62) - 24;
        const rot = ((i * 53) % 360) - 180;
        const col = colors[i % colors.length];
        html += `<span class="gp-spark" style="--sx:${tx.toFixed(0)}px;--sy:${ty.toFixed(0)}px;--sr:${rot}deg;--sc:${col};animation-delay:${(i * 22)}ms;"></span>`;
    }
    fxLayer.innerHTML = html;

    gpCelebrateTimer = setTimeout(() => {
        stage.classList.remove("is-celebrating");
        fxLayer.innerHTML = "";
    }, 1750);
}

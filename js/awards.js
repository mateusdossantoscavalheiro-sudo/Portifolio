/* ================= 02. AWARDS ARENA & CERTIFICATES VAULT ================= */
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

    const ui = uiStrings[currentLang];

    let selectorHtml = awardsData.map(aw => {
        const loc = aw[currentLang] || aw.pt;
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
    const loc = aw[currentLang] || aw.pt;
    const starSvg = `<svg viewBox="0 0 40 40" fill="currentColor"><path d="M20 0 C22 14, 26 18, 40 20 C26 22, 22 26, 20 40 C18 26, 14 22, 0 20 C14 18, 18 14, 20 0 Z"/></svg>`;
    const ticksHtml = Array.from({ length: 11 }, (_, idx) => `<span class="gp-pill-tick" style="animation-delay:${(idx * 0.12).toFixed(2)}s"></span>`).join("");
    const checkersHtml = Array.from({ length: 6 }, () => `<span class="gp-checker-tile"></span>`).join("");
    const partnersHtml = (aw.partners || []).map(p => `<span class="gp-partner-chip">${p}</span>`).join("");

    stageWrap.innerHTML = `
        <article class="award-stage spotlight-card" id="award-stage" style="
            --aw-primary: ${aw.palette.primary};
            --aw-secondary: ${aw.palette.secondary};
            --aw-dark: ${aw.palette.dark};
            --aw-cream: ${aw.palette.cream};
            --aw-cream-2: ${aw.palette.cream2};
        ">
            <canvas id="award-fx-canvas"></canvas>

            <div class="gp-geo-left"></div>
            <div class="gp-vertical-word">${aw.verticalWord}</div>
            <div class="gp-top-wedge"></div>
            <div class="gp-right-corner"></div>
            <div class="gp-bottom-peak"></div>
            <div class="gp-star star-1">${starSvg}</div>
            <div class="gp-star star-2">${starSvg}</div>
            <div class="gp-star star-3">${starSvg}</div>

            <div class="award-stage-inner">
                <div class="gp-info-col">
                    <div class="gp-top-bar">
                        <span class="gp-saga-tag"><i class="fa-solid fa-bolt"></i> ${loc.programTag}</span>
                        <div class="gp-pill-meter" aria-hidden="true">${ticksHtml}</div>
                    </div>

                    <div class="gp-rank-ribbon">
                        <i class="fa-solid fa-medal"></i> ${loc.rankRibbon}
                    </div>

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

                    <div class="gp-actions-row">
                        <button type="button" class="gp-btn-primary" onclick="celebrateAward()">
                            <i class="fa-solid fa-trophy"></i> ${ui.btnCelebrate}
                        </button>
                        <button type="button" class="gp-btn-secondary" onclick="openImageLightbox('${aw.image}')">
                            <i class="fa-solid fa-expand"></i> ${ui.btnZoomCert}
                        </button>
                    </div>
                </div>

                <div class="gp-cert-showcase">
                    <div class="gp-cert-frame" id="gp-cert-frame" data-tilt="10" onclick="openImageLightbox('${aw.image}')">
                        <span class="gp-medal-floating"><i class="fa-solid fa-crown"></i> 1º LUGAR</span>
                        <img src="${aw.image}" alt="${loc.titleMain} ${loc.titleAccent}" loading="lazy" decoding="async">
                        <span class="gp-zoom-chip"><i class="fa-solid fa-magnifying-glass-plus"></i> ZOOM</span>
                    </div>
                </div>
            </div>

            <div class="gp-checkered-footer">
                <div class="gp-checkers-deco" aria-hidden="true">${checkersHtml}</div>
                <div class="gp-partners-row">
                    <span class="gp-partners-lbl">${ui.partnersLbl}</span>
                    ${partnersHtml}
                </div>
            </div>
        </article>
    `;

    certsGrid.innerHTML = certificatesData.map(c => {
        const cLoc = c[currentLang] || c.pt;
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

function celebrateAward() {
    playSfx("fanfare");
    if (prefersReducedMotion) return;
    const stage = document.getElementById("award-stage");
    const canvas = document.getElementById("award-fx-canvas");
    if (!stage || !canvas) return;

    const aw = awardsData.find(a => a.id === activeAwardId) || awardsData[0];
    const colors = [aw.palette.primary, aw.palette.secondary, "#FFB703", "#FFFFFF"];

    canvas.width = stage.clientWidth;
    canvas.height = stage.clientHeight;
    const ctx = canvas.getContext("2d");

    cancelAnimationFrame(awardConfettiAnim);

    const particles = Array.from({ length: 46 }, () => ({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.45,
        vx: (Math.random() - 0.5) * 11,
        vy: -4 - Math.random() * 8,
        size: 6 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.floor(Math.random() * 3),
        alpha: 1
    }));

    const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.28;
            p.rot += p.vrot;
            p.alpha -= 0.014;

            if (p.alpha > 0 && p.y < canvas.height + 20) {
                alive = true;
                ctx.save();
                ctx.globalAlpha = Math.max(0, p.alpha);
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;

                if (p.shape === 0) {
                    ctx.transform(1, 0, -0.25, 1, 0, 0);
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                } else if (p.shape === 1) {
                    ctx.beginPath();
                    ctx.moveTo(0, -p.size * 0.7);
                    ctx.lineTo(p.size * 0.65, p.size * 0.6);
                    ctx.lineTo(-p.size * 0.65, p.size * 0.6);
                    ctx.closePath();
                    ctx.fill();
                } else {
                    const s = p.size * 0.8;
                    ctx.beginPath();
                    ctx.moveTo(0, -s);
                    ctx.quadraticCurveTo(s * 0.2, -s * 0.2, s, 0);
                    ctx.quadraticCurveTo(s * 0.2, s * 0.2, 0, s);
                    ctx.quadraticCurveTo(-s * 0.2, s * 0.2, -s, 0);
                    ctx.quadraticCurveTo(-s * 0.2, -s * 0.2, 0, -s);
                    ctx.fill();
                }
                ctx.restore();
            }
        }

        if (alive) {
            awardConfettiAnim = requestAnimationFrame(tick);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    };
    awardConfettiAnim = requestAnimationFrame(tick);
}


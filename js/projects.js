/* ================= 01. PROJECTS SHOWCASE & FLASHCARD ================= */
function setProjectCategory(cat) {
    activeProjectCat = cat;
    document.querySelectorAll("#project-cat-filters .filter-pill").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-cat") === cat);
    });
    playSfx("filter", cat);
    if (window.ShowEngine && window.ShowEngine.runProjectsFlip) {
        window.ShowEngine.runProjectsFlip(renderProjectsShowcase);
    } else {
        renderProjectsShowcase();
    }
}

function setProjectView(mode) {
    activeProjectView = mode;
    document.getElementById("view-grid-btn").classList.toggle("active", mode === "grid");
    document.getElementById("view-list-btn").classList.toggle("active", mode === "list");
    hideHoverPreview();
    playSfx("viewToggle", mode);
    if (window.ShowEngine && window.ShowEngine.runProjectsFlip) {
        window.ShowEngine.runProjectsFlip(renderProjectsShowcase);
    } else {
        renderProjectsShowcase();
    }
}

/* Helper: returns [cover, ...images] when cover exists, otherwise images */
function getProjectSlides(p) {
    const imgs = Array.isArray(p.images) ? p.images : [];
    if (p.cover) {
        return [p.cover, ...imgs.filter(src => src !== p.cover)];
    }
    return imgs;
}

function swapCardCover(projectId, imgIndex, event) {
    if (event) event.stopPropagation();
    cardImageIndices[projectId] = imgIndex;
    const p = projectsData.find(x => x.id === projectId);
    if (!p) return;
    const slides = getProjectSlides(p);
    if (!slides[imgIndex]) return;

    const imgEl = document.getElementById(`cover-img-${projectId}`);
    if (imgEl) imgEl.src = slides[imgIndex];

    document.querySelectorAll(`[data-thumb-for="${projectId}"]`).forEach((btn, idx) => {
        btn.classList.toggle("active", idx === imgIndex);
    });
    playSfx("thumbSwap");
}

function showHoverPreview(imgSrc, statusText) {
    if (!canHoverSpotlight) return;
    const preview = document.getElementById("hover-preview");
    const img = document.getElementById("hover-preview-img");
    const tag = document.getElementById("hover-preview-tag");
    if (!preview || !img) return;
    img.src = imgSrc;
    if (tag) tag.textContent = statusText;
    preview.classList.add("visible");
}

function hideHoverPreview() {
    const preview = document.getElementById("hover-preview");
    if (preview) preview.classList.remove("visible");
}

function renderProjectsShowcase() {
    const box = document.getElementById("projects-showcase");
    if (!box) return;
    const ui = uiStrings[currentLang];

    const list = activeProjectCat === "all"
        ? projectsData
        : activeProjectCat === "isa95"
            ? projectsData.filter(p => ["vigilia", "praxis", "aether", "vectis", "nexus"].includes(p.id))
            : projectsData.filter(p => p.category === activeProjectCat);

    if (activeProjectView === "list") {
        box.className = "projects-showcase-list";
        box.innerHTML = list.map((p, i) => {
            const data = p[currentLang] || p.pt;
            const slides = getProjectSlides(p);
            const cover = slides[0] || "";
            const statusTxt = ui[p.statusKey] || p.statusKey;
            return `
                <div class="track-row"
                     data-project-id="${p.id}"
                     onclick="openProject('${p.id}')"
                     onmouseenter="showHoverPreview('${cover}', '${statusTxt}')"
                     onmouseleave="hideHoverPreview()">
                    <span class="track-num">0${i + 1}</span>
                    <strong class="track-name">${data.title}</strong>
                    <span class="track-sub">${data.subtitle}</span>
                    <span class="track-plat">${data.platform}</span>
                    <span class="track-date">${p.date}</span>
                    <span class="track-arrow"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
                </div>
            `;
        }).join("");
        updateViewportMetrics();
        return;
    }

    box.className = "projects-showcase-grid";
    box.innerHTML = list.map((p, i) => {
        const data = p[currentLang] || p.pt;
        const slides = getProjectSlides(p);
        const activeIdx = cardImageIndices[p.id] || 0;
        const coverSrc = slides[activeIdx] || slides[0] || "";
        const statusTxt = ui[p.statusKey] || p.statusKey;
        const thumbsHtml = slides.length > 1
            ? `<div class="thumb-strip">
                ${slides.map((src, idx) => `
                    <button class="mini-thumb-btn ${idx === activeIdx ? "active" : ""}"
                            data-thumb-for="${p.id}"
                            onclick="swapCardCover('${p.id}', ${idx}, event)"
                            aria-label="${p.cover && idx === 0 ? "Capa" : `Preview ${idx + (p.cover ? 0 : 1)}`}">
                        <img src="${src}" alt="" loading="lazy" decoding="async">
                    </button>
                `).join("")}
               </div>`
            : "";

        const tagsHtml = (p.tags || []).map(t => `<span class="tech-tag">${t}</span>`).join("");

        return `
            <article class="showcase-card spotlight-card ${i === 0 && list.length > 2 ? "is-featured" : ""}" id="showcase-card-${p.id}" data-project-id="${p.id}">
                <div class="showcase-cover" onclick="openProject('${p.id}')">
                    <img id="cover-img-${p.id}" src="${coverSrc}" alt="${data.title}" loading="lazy" decoding="async">
                    <div class="showcase-top-badges">
                        <span class="idx-badge">0${i + 1} // <i class="fa-solid ${p.icon}"></i></span>
                        <span class="state-badge">${statusTxt}</span>
                    </div>
                    <span class="showcase-cover-cta">${ui.btnInspect} <i class="fa-solid fa-arrow-right"></i></span>
                </div>
                ${thumbsHtml}
                <div class="showcase-body">
                    <span class="showcase-kicker">${data.subtitle}</span>
                    <h3 class="showcase-title" onclick="openProject('${p.id}')">${data.title}</h3>
                    <p class="showcase-desc">${data.desc}</p>
                    <div class="project-tags-row">${tagsHtml}</div>
                    <div class="showcase-footer">
                        <span class="showcase-date"><i class="fa-regular fa-calendar-days"></i> ${p.date}</span>
                        <button class="open-card-btn" onclick="openProject('${p.id}')">
                            ${ui.btnInspect} <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
    updateViewportMetrics();
    if (window.ShowEngine && window.ShowEngine.observeProjectCovers) window.ShowEngine.observeProjectCovers();
}

function renderProjectsGallery() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = projectsData.map(p => {
        const data = p[currentLang] || p.pt;
        const slides = getProjectSlides(p);
        const coverSrc = slides[0] || "";
        const coverHtml = coverSrc
            ? `<img src="${coverSrc}" alt="${data.title}" loading="lazy" decoding="async">`
            : `<i class="fa-solid ${p.icon}" style="font-size: 2rem; opacity: 0.4;"></i>`;

        return `
            <article class="project-square-card spotlight-card" onclick="openProject('${p.id}')">
                <div class="project-card-cover">
                    ${coverHtml}
                    <div class="project-card-icon-badge"><i class="fa-solid ${p.icon}"></i></div>
                </div>
                <div class="project-card-body">
                    <h3 class="project-card-title">${data.title}</h3>
                    <p class="project-card-subtitle">${data.subtitle}</p>
                    <div class="project-card-footer">
                        <span><i class="fa-regular fa-calendar-days"></i> ${p.date}</span>
                        <i class="fa-solid fa-arrow-right accent-txt"></i>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function openProjectsGallery() {
    renderProjectsGallery();
    openModal("projects-gallery-modal");
}

function backToProjectsGallery() {
    playSfx("backGallery");
    closeAllModals(true);
    openModal("projects-gallery-modal");
}

function openProject(id) {
    const idx = projectsData.findIndex(item => item.id === id);
    if (idx === -1) return;
    const p = projectsData[idx];

    const runOpen = () => {
        const lang = p[currentLang] || p.pt;
        const ui = uiStrings[currentLang];

        hideHoverPreview();
        closeAllModals(true);
        playSfx("openProject");

        const idxTag = document.getElementById("modal-index-tag");
        if (idxTag) idxTag.textContent = `PRJ // 0${idx + 1}`;

        document.getElementById("modal-subtitle").textContent = lang.subtitle;
        document.getElementById("modal-title").textContent = lang.title;
        document.getElementById("modal-desc").textContent = lang.desc;
        document.getElementById("modal-date").textContent = p.date;
        document.getElementById("modal-platform").textContent = lang.platform;
        document.getElementById("modal-status").textContent = ui[p.statusKey] || p.statusKey;
        document.getElementById("label-date").textContent = ui.dateLabel;
        document.getElementById("label-status").textContent = ui.statusLabel;
        document.getElementById("label-platform").textContent = ui.platformLabel;
        document.getElementById("label-action").textContent = ui.actionLabel;

        const tagsEl = document.getElementById("modal-tags");
        if (tagsEl) {
            tagsEl.innerHTML = (p.tags || []).map(t => `<span class="tech-tag">${t}</span>`).join("");
        }

        setupCarousel(p);

        document.getElementById("modal-github").href = p.github || "#";
        const docUrl = (p.docs && (p.docs[currentLang] || p.docs.default)) || p.pdf || "";
        const pdfBtn = document.getElementById("modal-pdf");
        if (docUrl && docUrl !== "#") {
            pdfBtn.href = docUrl;
            pdfBtn.style.display = "inline-flex";
        } else {
            pdfBtn.style.display = "none";
        }

        const demoBtn = document.getElementById("modal-demo");
        const demoLabel = document.getElementById("label-demo");
        if (demoLabel && ui.btnDemo) demoLabel.textContent = ui.btnDemo;

        if (p.demo) {
            demoBtn.href = p.demo;
            demoBtn.style.display = "inline-flex";
        } else {
            demoBtn.style.display = "none";
        }

        const installBtn = document.getElementById("modal-install");
        const installLabel = document.getElementById("label-install");
        if (installLabel && ui.btnInstall) installLabel.textContent = ui.btnInstall;
        if (installBtn) {
            if (p.install) {
                installBtn.href = p.install;
                installBtn.style.display = "inline-flex";
            } else {
                installBtn.style.display = "none";
            }
        }

        openModal("project-modal");
    };

    if (window.ShowEngine && window.ShowEngine.openProjectWithVT) {
        window.ShowEngine.openProjectWithVT(id, runOpen);
    } else {
        runOpen();
    }
}

function setupCarousel(p) {
    clearInterval(carouselInterval);
    const mediaBox = document.getElementById("modal-media");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const dotsBox = document.getElementById("carousel-dots");

    currentCarouselImages = getProjectSlides(p);
    currentCarouselIndex = 0;

    if (currentCarouselImages.length > 0) {
        mediaBox.innerHTML = `<img src="${currentCarouselImages[0]}" id="carousel-img" alt="Project preview" decoding="async" style="opacity: 1; transition: opacity 240ms ease; cursor: zoom-in;" onclick="openLightboxFromCarousel()">`;
        const showControls = currentCarouselImages.length > 1;
        prevBtn.style.display = showControls ? "inline-flex" : "none";
        nextBtn.style.display = showControls ? "inline-flex" : "none";
        renderCarouselDots();

        if (showControls && !prefersReducedMotion) {
            carouselInterval = setInterval(() => stepCarousel(1, true), 4800);
        }
    } else {
        prevBtn.style.display = "none";
        nextBtn.style.display = "none";
        dotsBox.innerHTML = "";
        mediaBox.innerHTML = "";
    }
}

function renderCarouselDots() {
    const dotsBox = document.getElementById("carousel-dots");
    const thumbStrip = document.getElementById("carousel-thumb-strip");
    if (thumbStrip) {
        if (currentCarouselImages.length > 1) {
            thumbStrip.innerHTML = currentCarouselImages.map((src, idx) => `
                <button type="button" class="carousel-thumb-btn ${idx === currentCarouselIndex ? "active" : ""}" onclick="playSfx('carouselDot', ${idx}); goToSlide(${idx})" aria-label="Slide ${idx + 1}">
                    <img src="${src}" alt="" decoding="async">
                </button>
            `).join("");
        } else {
            thumbStrip.innerHTML = "";
        }
    }
    if (!dotsBox) return;
    if (currentCarouselImages.length <= 1) {
        dotsBox.innerHTML = "";
        return;
    }
    dotsBox.innerHTML = currentCarouselImages
        .map((_, idx) => `<button class="carousel-dot ${idx === currentCarouselIndex ? "active" : ""}" onclick="playSfx('carouselDot', ${idx}); goToSlide(${idx})" aria-label="Slide ${idx + 1}"></button>`)
        .join("");
}

function goToSlide(index) {
    if (currentCarouselImages.length === 0) return;
    currentCarouselIndex = (index + currentCarouselImages.length) % currentCarouselImages.length;

    const img = document.getElementById("carousel-img");
    if (img) {
        img.style.opacity = "0";
        setTimeout(() => {
            img.src = currentCarouselImages[currentCarouselIndex];
            img.style.opacity = "1";
        }, 130);
    }
    renderCarouselDots();

    if (currentCarouselImages.length > 1 && !prefersReducedMotion) {
        clearInterval(carouselInterval);
        carouselInterval = setInterval(() => stepCarousel(1, true), 4800);
    }
}

function stepCarousel(delta, silent = false) {
    if (!silent) playSfx("carouselStep", delta);
    goToSlide(currentCarouselIndex + delta);
}

function openImageLightbox(src) {
    if (!src) return;
    const img = document.getElementById("lightbox-img");
    const modal = document.getElementById("lightbox-modal");
    if (img && modal) {
        img.src = src;
        modal.style.display = "flex";
        playSfx("zoom");
    }
}

function openLightboxFromCarousel() {
    if (!currentCarouselImages.length) return;
    openImageLightbox(currentCarouselImages[currentCarouselIndex]);
}

function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    if (modal) {
        modal.style.display = "none";
        playSfx("zoomClose");
    }
}


/* ================= 03. SKILLS RADAR & MATRIX ================= */
function setSkillFilter(filterId) {
    activeSkillFilter = filterId;
    playSfx("skillTab", filterId);
    renderSkillsModal();
}

function handleSkillSearch(val) {
    skillSearchQuery = (val || "").toLowerCase().trim();
    renderSkillsModal();
}

function inspectSkillConnection(skillText) {
    selectedSkillName = skillText;
    playSfx("skillTrace");
    const ui = uiStrings[currentLang];
    const caption = document.getElementById("radar-caption");
    const norm = skillText.toLowerCase();

    // Explicit, accurate mapping across ALL Hard & Soft Skills
    const matchIds = new Set();

    // TO & Industrial
    if (norm.includes("iiot") || norm.includes("iot")) ["engine_monitoring", "vigilia", "vectis", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("mqtt")) ["engine_monitoring", "vigilia", "vectis", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("opc") || norm.includes("sparkplug") || norm.includes("uns") || norm.includes("isa-95")) ["vigilia", "vectis", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("mes") || norm.includes("packml")) ["praxis", "nexus", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("telemetr")) ["engine_monitoring", "praescio", "vigilia", "vectis", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));

    // TI & Software
    if (norm.includes("python") || norm.includes("fastapi")) ["praescio", "vigilia", "vectis", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("c#") || norm.includes(".net")) matchIds.add("praxis");
    if (norm.includes("three") || norm.includes("webgl")) matchIds.add("praxis");
    if (norm.includes("opencv") || norm.includes("visão") || norm.includes("vision") || norm.includes("visión")) matchIds.add("praxis");
    if (norm.includes("machine") || norm.includes("mlp") || norm.includes("z-score")) ["praescio", "vigilia"].forEach(id => matchIds.add(id));
    if (norm.includes("java") || norm.includes("c++")) matchIds.add("engine_monitoring");
    if (norm.includes("sqlite") || norm.includes("postgresql")) ["vigilia", "vectis", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("html") || norm.includes("css") || norm.includes("git")) ["engine_monitoring", "praescio", "vigilia", "vectis", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));

    // Electrical & Embedded
    if (norm.includes("esp32") || norm.includes("microcontrol") || norm.includes("mikrocontroller") || norm.includes("wokwi") || norm.includes("esquema") || norm.includes("schaltplan") || norm.includes("schematic")) matchIds.add("engine_monitoring");
    if (norm.includes("motor")) ["engine_monitoring", "vectis"].forEach(id => matchIds.add(id));
    if (norm.includes("iso 50001") || norm.includes("efic") || norm.includes("energ") || norm.includes("kvar") || norm.includes("capacit") || norm.includes("kondensat") || norm.includes("aneel") || norm.includes("demanda") || norm.includes("demand") || norm.includes("lastmanage") || norm.includes("blindleist")) matchIds.add("vectis");
    if (norm.includes("sensor")) ["engine_monitoring", "vigilia", "vectis", "praxis", "aether", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("6-dof") || norm.includes("robótica") || norm.includes("robotics") || norm.includes("robotik")) ["praxis", "dromos"].forEach(id => matchIds.add(id));

    // Management & Product
    if (norm.includes("document")) ["engine_monitoring", "praescio", "vigilia", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("arquitet") || norm.includes("architect") || norm.includes("architektur")) ["vigilia", "praxis", "aether", "vectis", "nexus", "praescio", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("aps") || norm.includes("62264") || norm.includes("16949")) ["nexus", "dromos"].forEach(id => matchIds.add(id));
    if (norm.includes("oee") || norm.includes("parada") || norm.includes("downtime") || norm.includes("stillstand")) ["vigilia", "praxis", "aether", "nexus"].forEach(id => matchIds.add(id));
    if (norm.includes("cmms") || norm.includes("fmea") || norm.includes("mtbf") || norm.includes("confiab") || norm.includes("reliab") || norm.includes("zuverl")) matchIds.add("aether");
    if (norm.includes("planej") || norm.includes("plan") || norm.includes("resolu") || norm.includes("problem") || norm.includes("visão de produto") || norm.includes("product vision") || norm.includes("visión de producto") || norm.includes("produktvision")) {
        ["engine_monitoring", "praescio", "vigilia", "vectis", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));
    }

    // Soft Skills (mapped to the projects where each was actively exercised)
    if (norm.includes("gestão de tempo") || norm.includes("time management") || norm.includes("gestión del tiempo") || norm.includes("zeitmanagement")) {
        ["praescio", "vigilia", "praxis", "nexus", "dromos"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("criatividade") || norm.includes("creativity") || norm.includes("creatividad") || norm.includes("kreativität")) {
        ["praescio", "praxis", "nexus", "dromos"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("analític") || norm.includes("analytic") || norm.includes("analytisch")) {
        ["engine_monitoring", "praescio", "vigilia", "vectis", "praxis", "nexus", "dromos"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("aprendiz") || norm.includes("learning") || norm.includes("lernen")) {
        ["engine_monitoring", "praescio", "vigilia", "vectis", "praxis", "aether", "nexus", "dromos"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("proativ") || norm.includes("proactiv")) {
        ["vigilia", "praxis", "aether", "nexus", "praescio", "dromos"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("adaptab") || norm.includes("anpassung")) {
        ["praescio", "vigilia", "praxis", "nexus", "dromos"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("comunica") || norm.includes("communic") || norm.includes("kommunik")) {
        ["engine_monitoring", "vigilia", "praxis", "nexus", "dromos"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("equipe") || norm.includes("team")) {
        ["engine_monitoring", "praxis", "nexus", "dromos"].forEach(id => matchIds.add(id));
    }

    const matched = projectsData.filter(p => matchIds.has(p.id));

    renderSkillsModal();

    if (caption) {
        if (matched.length > 0) {
            const chips = matched.map(p => {
                const fullTitle = (p[currentLang] || p.pt).title;
                const shortTitle = fullTitle.includes("//") ? fullTitle.split("//")[0].trim() : fullTitle;
                const compactTitle = shortTitle.length > 16 ? shortTitle.split(" ")[0] : shortTitle;
                return `<a href="#sec-projects" onclick="openProject('${p.id}'); return false;" class="radar-proj-chip" title="${fullTitle.replace(/"/g, "&quot;")}">${compactTitle}</a>`;
            }).join("");
            caption.innerHTML = `<div class="radar-connected-head"><strong>${skillText}</strong><span class="radar-connected-count">${matched.length}</span></div><div class="radar-connected-chips">${chips}</div>`;
        } else {
            caption.innerHTML = `<strong>[${skillText}]</strong> — ${ui.noProjectMatch}`;
        }
    }
}

let expandedSkillCats = new Set();

function toggleSkillCat(catId) {
    activeSkillFilter = (activeSkillFilter === catId) ? "all" : catId;
    playSfx("skillTab", catId);
    renderSkillsModal();
}

function toggleAllSkills() {
    activeSkillFilter = "all";
    playSfx("viewToggle", "grid");
    renderSkillsModal();
}

function renderSkillsModal() {
    const contentEl = document.getElementById("skills-content");
    const countEl = document.getElementById("radar-total-count");
    if (!contentEl) return;

    const ui = uiStrings[currentLang] || uiStrings.en;

    let totalSkills = 0;
    skillsData.forEach(c => { totalSkills += (c.items[currentLang] || c.items.pt).length; });
    if (countEl) countEl.textContent = `${totalSkills} SKILLS`;

    // Default to first domain when entering fresh (or keep "all" if explicitly picked / searching)
    const tilesHtml = skillsData.map(cat => {
        const label = cat.names[currentLang] || cat.names.pt;
        const count = (cat.items[currentLang] || cat.items.pt).length;
        const typeLbl = cat.type === "soft" ? ui.softTag : ui.hardTag;
        const isActive = activeSkillFilter === cat.id;
        return `
            <button type="button" class="skill-domain-tile ${isActive ? "active" : ""}" onclick="toggleSkillCat('${cat.id}')" aria-pressed="${isActive}">
                <div class="sdt-top">
                    <span class="sdt-icon"><i class="fa-solid ${cat.icon}"></i></span>
                    <span class="sdt-count">${count}</span>
                </div>
                <span class="sdt-title">${label}</span>
                <span class="sdt-type">${typeLbl}</span>
            </button>
        `;
    }).join("");

    let stageTitle = ui.skillsAll || "All";
    let stageIcon = "fa-border-all";
    let stageBody = "";

    if (skillSearchQuery) {
        const blocks = skillsData.map(cat => {
            const label = cat.names[currentLang] || cat.names.pt;
            const items = (cat.items[currentLang] || cat.items.pt).filter(s => s.toLowerCase().includes(skillSearchQuery));
            if (!items.length) return "";
            return `
                <div class="skill-group-block">
                    <span class="skill-group-label">${label.toUpperCase()} · ${items.length}</span>
                    <div class="skill-pills">
                        ${items.map(skill => {
                            const escaped = skill.replace(/'/g, "\\'");
                            return `<button type="button" class="skill-pill ${selectedSkillName === skill ? "selected" : ""}" onclick="inspectSkillConnection('${escaped}')">${skill}</button>`;
                        }).join("")}
                    </div>
                </div>
            `;
        }).filter(Boolean).join("");
        stageBody = blocks || `<p class="skills-empty-msg">${ui.noProjectMatch || "No matching skills."}</p>`;
        stageTitle = `"${skillSearchQuery}"`;
        stageIcon = "fa-magnifying-glass";
    } else if (activeSkillFilter === "all") {
        stageBody = skillsData.map(cat => {
            const label = cat.names[currentLang] || cat.names.pt;
            const items = cat.items[currentLang] || cat.items.pt;
            return `
                <div class="skill-group-block">
                    <span class="skill-group-label">${label.toUpperCase()} · ${items.length}</span>
                    <div class="skill-pills">
                        ${items.map(skill => {
                            const escaped = skill.replace(/'/g, "\\'");
                            return `<button type="button" class="skill-pill ${selectedSkillName === skill ? "selected" : ""}" onclick="inspectSkillConnection('${escaped}')">${skill}</button>`;
                        }).join("")}
                    </div>
                </div>
            `;
        }).join("");
    } else {
        const cat = skillsData.find(c => c.id === activeSkillFilter) || skillsData[0];
        stageTitle = cat.names[currentLang] || cat.names.pt;
        stageIcon = cat.icon;
        const items = cat.items[currentLang] || cat.items.pt;
        stageBody = `
            <div class="skill-pills">
                ${items.map(skill => {
                    const escaped = skill.replace(/'/g, "\\'");
                    return `<button type="button" class="skill-pill ${selectedSkillName === skill ? "selected" : ""}" onclick="inspectSkillConnection('${escaped}')">${skill}</button>`;
                }).join("")}
            </div>
        `;
    }

    contentEl.innerHTML = `
        <div class="skills-domain-grid">${tilesHtml}</div>
        <div class="skills-stage">
            <div class="skills-stage-head">
                <div class="skills-stage-title"><i class="fa-solid ${stageIcon}"></i> <span>${stageTitle}</span></div>
                <div class="skills-stage-actions">
                    <button type="button" class="skill-show-all-btn ${activeSkillFilter === "all" ? "active" : ""}" onclick="toggleAllSkills()">
                        <i class="fa-solid fa-border-all"></i> ${ui.skillsAll || "All"} (${totalSkills})
                    </button>
                </div>
            </div>
            ${stageBody}
        </div>
    `;

    drawSkillsRadar();
    updateViewportMetrics();
}

function drawSkillsRadar(progress = 1) {
    const canvas = document.getElementById("skills-radar");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2 + 4;
    const radius = 96;
    const pGlobal = Math.max(0, Math.min(1, progress));

    ctx.clearRect(0, 0, w, h);

    const accent = cachedAccentColor;
    const gridStroke = cachedIsDark ? "rgba(255,255,255,0.12)" : "rgba(11,13,18,0.15)";
    const labelColor = cachedIsDark ? "#cbd5e1" : "#283244";
    const n = skillsData.length;

    const ringScale = 1 - Math.pow(1 - Math.min(1, pGlobal * 1.4), 3);
    for (let ring = 1; ring <= 4; ring++) {
        const r = (radius / 4) * ring * ringScale;
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
            const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
            const x = cx + Math.cos(angle) * r;
            const y = cy + Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = gridStroke;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    ctx.font = "700 10px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const axisScales = [];
    for (let i = 0; i < n; i++) {
        const rawA = Math.max(0, Math.min(1, pGlobal * 1.45 - i * 0.1));
        const aEase = pGlobal >= 0.999 ? 1 : (1 - Math.pow(1 - rawA, 3));
        axisScales.push(aEase);

        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const x = cx + Math.cos(angle) * (radius * aEase);
        const y = cy + Math.sin(angle) * (radius * aEase);

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = gridStroke;
        ctx.stroke();

        const lx = cx + Math.cos(angle) * (radius + 26);
        const ly = cy + Math.sin(angle) * (radius + 20);
        const isHighlighted = activeSkillFilter === skillsData[i].id;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, aEase));
        ctx.fillStyle = isHighlighted ? accent : labelColor;
        ctx.fillText(skillsData[i].shortLabel, lx, ly);
        ctx.restore();
    }

    ctx.beginPath();
    const pts = [];
    for (let i = 0; i < n; i++) {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const boost = activeSkillFilter === skillsData[i].id ? 1.0 : skillsData[i].score;
        const r = radius * boost * axisScales[i];
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        pts.push({ x, y, active: activeSkillFilter === skillsData[i].id, a: axisScales[i] });
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.save();
    ctx.globalAlpha = (cachedIsDark ? 0.17 : 0.22) * ringScale;
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        if (pt.a <= 0.05) continue;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.active ? 5.5 : 3.8, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
    }
}


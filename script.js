const projectsData = [
    {
        id: "engine_monitoring",
        date: "Fev. 2026",
        statusKey: "statusComplete",
        icon: "fa-microchip",
        github: "https://github.com/mateusscavalheiro-afk/PROVA2_MONITORAMENTO_DE_MOTOR",
        demo: "https://wokwi.com/projects/456836244021857281",
        docs: {
            default: "./assets/engine_monitoring/Engine_Monitoring_Project.pdf"
        },
        images: [
            "./assets/engine_monitoring/miniature_p1.png",
            "./assets/engine_monitoring/miniature_p2.png",
            "./assets/engine_monitoring/miniature_p3.png",
            "./assets/engine_monitoring/miniature_p4.png",
            "./assets/engine_monitoring/miniature_p5.png"
        ],
        pt: {
            title: "Monitoramento de Motor",
            subtitle: "IoT & Integração Industrial",
            platform: "VSCode (C++) & IntelliJ (Java)",
            desc: "Desenvolvimento de um cibersistema para monitoramento de motor industrial, integrando hardware (ESP32) e software (Java) através do protocolo MQTT para recolha de telemetria em tempo real."
        },
        en: {
            title: "Engine Monitoring",
            subtitle: "IoT & Industrial Integration",
            platform: "VSCode (C++) & IntelliJ (Java)",
            desc: "Development of a cyber-physical system for industrial motor monitoring, integrating hardware (ESP32) and software (Java) via MQTT protocol for real-time telemetry."
        },
        es: {
            title: "Monitoreo de Motor",
            subtitle: "IoT e Integración Industrial",
            platform: "VSCode (C++) & IntelliJ (Java)",
            desc: "Desarrollo de un cibersistema para el monitoreo de un motor industrial, integrando hardware (ESP32) y software (Java) mediante protocolo MQTT para la recolección de telemetría en tiempo real."
        },
        de: {
            title: "Motorüberwachung",
            subtitle: "IoT & Industrielle Integration",
            platform: "VSCode (C++) & IntelliJ (Java)",
            desc: "Entwicklung eines cyber-physischen Systems zur industriellen Motorüberwachung. Integration von Hardware (ESP32) und Software (Java) über das MQTT-Protokoll zur Erfassung von Telemetriedaten in Echtzeit."
        }
    },
    {
        id: "praescio",
        date: "Set. 2026",
        statusKey: "statusIncomplete",
        icon: "fa-brain",
        github: "https://github.com/mateusdossantoscavalheiro-sudo/PRAESCIO.git",
        demo: "",
        docs: {
            default: ""
        },
        images: [
            "./assets/praescio/miniature_p1.png",
            "./assets/praescio/miniature_p2.png",
            "./assets/praescio/miniature_p3.png",
            "./assets/praescio/miniature_p4.png",
            "./assets/praescio/miniature_p5.jpg"
        ],
        pt: {
            title: "PRAESCIO",
            subtitle: "Telemetria & Machine Learning",
            platform: "VSCode (Python & Pygame)",
            desc: "Desenvolvimento de um jogo 2D top-down de survival horror industrial, integrando telemetria comportamental em tempo real e Machine Learning para antecipar rotas e hábitos do jogador."
        },
        en: {
            title: "PRAESCIO",
            subtitle: "Telemetry & Machine Learning",
            platform: "VSCode (Python & Pygame)",
            desc: "Development of a 2D top-down industrial survival horror game, integrating real-time behavioral telemetry and Machine Learning to anticipate player routes and habits."
        },
        es: {
            title: "PRAESCIO",
            subtitle: "Telemetría y Machine Learning",
            platform: "VSCode (Python & Pygame)",
            desc: "Desarrollo de un juego 2D top-down de survival horror industrial, integrando telemetría conductual en tiempo real y Machine Learning para anticipar rutas y hábitos del jugador."
        },
        de: {
            title: "PRAESCIO",
            subtitle: "Telemetrie & Machine Learning",
            platform: "VSCode (Python & Pygame)",
            desc: "Entwicklung eines 2D-Top-Down-Survival-Horror-Spiels im Industriesetting mit Echtzeit-Verhaltenstelemetrie und Machine Learning zur Vorhersage von Spielerwegen und -gewohnheiten."
        }
    }
];

const skillsData = [
    {
        id: "to",
        icon: "fa-industry",
        type: "hard",
        names: { pt: "TO & Automação", en: "OT & Automation", es: "TO y Automatización", de: "OT & Automatisierung" },
        items: {
            pt: ["IoT Industrial (IIoT)", "Protocolo MQTT", "Telemetria em Tempo Real", "Integração Hardware & Software", "Monitoramento de Máquinas", "Indústria 4.0"],
            en: ["Industrial IoT (IIoT)", "MQTT Protocol", "Real-Time Telemetry", "Hardware & Software Integration", "Machine Monitoring", "Industry 4.0"],
            es: ["IoT Industrial (IIoT)", "Protocolo MQTT", "Telemetría en Tiempo Real", "Integración Hardware y Software", "Monitoreo de Máquinas", "Industria 4.0"],
            de: ["Industrielles IoT (IIoT)", "MQTT-Protokoll", "Echtzeit-Telemetrie", "Hardware- & Software-Integration", "Maschinenüberwachung", "Industrie 4.0"]
        }
    },
    {
        id: "ti",
        icon: "fa-code",
        type: "hard",
        names: { pt: "TI & Desenvolvimento", en: "IT & Development", es: "TI y Desarrollo", de: "IT & Entwicklung" },
        items: {
            pt: ["Java", "C / C++", "HTML5 & CSS3", "JavaScript", "UI / UX Design", "Git & GitHub", "VSCode & IntelliJ"],
            en: ["Java", "C / C++", "HTML5 & CSS3", "JavaScript", "UI / UX Design", "Git & GitHub", "VSCode & IntelliJ"],
            es: ["Java", "C / C++", "HTML5 y CSS3", "JavaScript", "Diseño UI / UX", "Git y GitHub", "VSCode e IntelliJ"],
            de: ["Java", "C / C++", "HTML5 & CSS3", "JavaScript", "UI / UX Design", "Git & GitHub", "VSCode & IntelliJ"]
        }
    },
    {
        id: "eletrica",
        icon: "fa-bolt",
        type: "hard",
        names: { pt: "Elétrica & Eletrônica", en: "Electrical & Electronics", es: "Eléctrica y Electrónica", de: "Elektrotechnik & Elektronik" },
        items: {
            pt: ["ESP32 & Microcontroladores", "Sensores Industriais", "Motores Elétricos", "Prototipagem (Wokwi)", "Leitura de Esquemas", "Sistemas Embarcados"],
            en: ["ESP32 & Microcontrollers", "Industrial Sensors", "Electric Motors", "Prototyping (Wokwi)", "Schematic Reading", "Embedded Systems"],
            es: ["ESP32 y Microcontroladores", "Sensores Industriales", "Motores Eléctricos", "Prototipado (Wokwi)", "Lectura de Esquemas", "Sistemas Embebidos"],
            de: ["ESP32 & Mikrocontroller", "Industriesensoren", "Elektromotoren", "Prototyping (Wokwi)", "Schaltplanlesen", "Eingebettete Systeme"]
        }
    },
    {
        id: "gestao",
        icon: "fa-diagram-project",
        type: "hard",
        names: { pt: "Gestão & Projetos", en: "Management & Projects", es: "Gestión y Proyectos", de: "Management & Projekte" },
        items: {
            pt: ["Documentação Técnica", "Planejamento de Projetos", "Resolução de Problemas", "Organização & Entregas", "Visão de Produto"],
            en: ["Technical Documentation", "Project Planning", "Problem Solving", "Organization & Delivery", "Product Vision"],
            es: ["Documentación Técnica", "Planificación de Proyectos", "Resolución de Problemas", "Organización y Entregas", "Visión de Producto"],
            de: ["Technische Dokumentation", "Projektplanung", "Problemlösung", "Organisation & Lieferung", "Produktvision"]
        }
    },
    {
        id: "softskills",
        icon: "fa-comments",
        type: "soft",
        names: { pt: "Soft Skills", en: "Soft Skills", es: "Habilidades Blandas", de: "Soft Skills" },
        items: {
            pt: ["Comunicação Clara", "Trabalho em Equipe", "Aprendizado Contínuo", "Proatividade", "Adaptabilidade", "Pensamento Analítico"],
            en: ["Clear Communication", "Teamwork", "Continuous Learning", "Proactivity", "Adaptability", "Analytical Thinking"],
            es: ["Comunicación Clara", "Trabajo en Equipo", "Aprendizaje Continuo", "Proactividad", "Adaptabilidad", "Pensamiento Analítico"],
            de: ["Klare Kommunikation", "Teamarbeit", "Kontinuierliches Lernen", "Proaktivität", "Anpassungsfähigkeit", "Analytisches Denken"]
        }
    }
];

const uiStrings = {
    pt: {
        headerTitle: "Mateus",
        heroBadge: "Portfólio Interativo",
        heroSubtitle: "Explore projetos, competências técnicas e formas de contato.",
        capsulePrompt: "O que você gostaria de explorar hoje?",
        welcomeMessages: [
            "Olá! Conheça os projetos do Mateus",
            "Onde TO, TI e Design se conectam",
            "Bem-vindo ao meu espaço de projetos"
        ],
        sidebarProjects: "PROJETOS",
        projectsGalleryTitle: "Meus Projetos",
        projectsGallerySub: "Selecione um projeto para abrir os detalhes completos.",
        btnProjects: "Projetos",
        btnSkills: "Habilidades",
        btnContact: "Contato",
        btnBack: "Voltar",
        skillsKicker: "COMPETÊNCIAS",
        skillsTitle: "Habilidades & Áreas",
        skillsSub: "Filtre por área de conhecimento ou visualize o panorama completo.",
        skillsAll: "Todas",
        hardTag: "Hard Skills",
        softTag: "Soft Skills",
        langTitle: "Selecione o idioma",
        contactTitle: "Vamos conversar?",
        whatsappSub: "Enviar mensagem",
        dateLabel: "Criado em:",
        statusLabel: "Status:",
        platformLabel: "Plataforma:",
        statusComplete: "Completo",
        statusIncomplete: "Em desenvolvimento",
        actionLabel: "Acesse o projeto:",
        btnDemo: "TESTAR"
    },
    en: {
        headerTitle: "Mateus",
        heroBadge: "Interactive Portfolio",
        heroSubtitle: "Explore projects, technical skills, and ways to get in touch.",
        capsulePrompt: "What would you like to explore today?",
        welcomeMessages: [
            "Hi! Explore Mateus' work & projects",
            "Where OT, IT, and Design connect",
            "Welcome to my interactive portfolio"
        ],
        sidebarProjects: "PROJECTS",
        projectsGalleryTitle: "My Projects",
        projectsGallerySub: "Select a project to open its full details.",
        btnProjects: "Projects",
        btnSkills: "Skills",
        btnContact: "Contact",
        btnBack: "Back",
        skillsKicker: "COMPETENCIES",
        skillsTitle: "Skills & Domains",
        skillsSub: "Filter by knowledge area or view the full overview.",
        skillsAll: "All",
        hardTag: "Hard Skills",
        softTag: "Soft Skills",
        langTitle: "Select language",
        contactTitle: "Let's talk?",
        whatsappSub: "Send a message",
        dateLabel: "Created on:",
        statusLabel: "Status:",
        platformLabel: "Platform:",
        statusComplete: "Complete",
        statusIncomplete: "Under Development",
        actionLabel: "Access the project:",
        btnDemo: "DEMO"
    },
    es: {
        headerTitle: "Mateus",
        heroBadge: "Portafolio Interactivo",
        heroSubtitle: "Explora proyectos, competencias técnicas y formas de contacto.",
        capsulePrompt: "¿Qué te gustaría explorar hoy?",
        welcomeMessages: [
            "¡Hola! Conoce los proyectos de Mateus",
            "Donde TO, TI y Diseño se conectan",
            "Bienvenido a mi espacio de proyectos"
        ],
        sidebarProjects: "PROYECTOS",
        projectsGalleryTitle: "Mis Proyectos",
        projectsGallerySub: "Selecciona un proyecto para ver todos los detalles.",
        btnProjects: "Proyectos",
        btnSkills: "Habilidades",
        btnContact: "Contacto",
        btnBack: "Volver",
        skillsKicker: "COMPETENCIAS",
        skillsTitle: "Habilidades y Áreas",
        skillsSub: "Filtra por área de conocimiento o visualiza el panorama completo.",
        skillsAll: "Todas",
        hardTag: "Hard Skills",
        softTag: "Soft Skills",
        langTitle: "Seleccionar idioma",
        contactTitle: "¿Hablamos?",
        whatsappSub: "Enviar mensaje",
        dateLabel: "Creado en:",
        statusLabel: "Estado:",
        platformLabel: "Plataforma:",
        statusComplete: "Completo",
        statusIncomplete: "En desarrollo",
        actionLabel: "Acceder al proyecto:",
        btnDemo: "PROBAR"
    },
    de: {
        headerTitle: "Mateus",
        heroBadge: "Interaktives Portfolio",
        heroSubtitle: "Entdecke Projekte, technische Kompetenzen und Kontaktmöglichkeiten.",
        capsulePrompt: "Was möchtest du heute entdecken?",
        welcomeMessages: [
            "Hallo! Entdecke Mateus' Projekte",
            "Wo OT, IT und Design sich verbinden",
            "Willkommen in meinem Portfolio"
        ],
        sidebarProjects: "PROJEKTE",
        projectsGalleryTitle: "Meine Projekte",
        projectsGallerySub: "Wähle ein Projekt aus, um alle Details zu öffnen.",
        btnProjects: "Projekte",
        btnSkills: "Fähigkeiten",
        btnContact: "Kontakt",
        btnBack: "Zurück",
        skillsKicker: "KOMPETENZEN",
        skillsTitle: "Fähigkeiten & Bereiche",
        skillsSub: "Nach Fachbereich filtern oder die gesamte Übersicht ansehen.",
        skillsAll: "Alle",
        hardTag: "Hard Skills",
        softTag: "Soft Skills",
        langTitle: "Sprache auswählen",
        contactTitle: "Reden wir?",
        whatsappSub: "Nachricht senden",
        dateLabel: "Erstellt am:",
        statusLabel: "Status:",
        platformLabel: "Plattform:",
        statusComplete: "Vollständig",
        statusIncomplete: "In Entwicklung",
        actionLabel: "Projekt aufrufen:",
        btnDemo: "TESTEN"
    }
};

const flagMap = { pt: "br", en: "us", es: "es", de: "de" };

let currentLang = "pt";
let welcomeIndex = 0;
let welcomeInterval = null;
let activeSkillFilter = "all";

let carouselInterval = null;
let currentCarouselImages = [];
let currentCarouselIndex = 0;

function saveState() {
    localStorage.setItem("portfolio_lang", currentLang);
    localStorage.setItem("portfolio_theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
}

function loadState() {
    const savedLang = localStorage.getItem("portfolio_lang");
    const savedTheme = localStorage.getItem("portfolio_theme");

    if (savedLang && uiStrings[savedLang]) {
        currentLang = savedLang;
    }

    if (savedTheme === "light") {
        document.body.classList.remove("dark-mode");
        document.getElementById("theme-icon").className = "fa-solid fa-moon";
    } else {
        document.body.classList.add("dark-mode");
        document.getElementById("theme-icon").className = "fa-solid fa-sun";
    }

    updateLanguageIndicators();
    updateUI();
    renderProjectsGallery();
    renderSkillsModal();
    startWelcomeRotation();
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

function updateUI() {
    const ui = uiStrings[currentLang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (ui[key]) el.textContent = ui[key];
    });

    const titleEl = document.getElementById("welcome-title");
    if (titleEl && ui.welcomeMessages && ui.welcomeMessages.length > 0) {
        welcomeIndex = welcomeIndex % ui.welcomeMessages.length;
        titleEl.textContent = ui.welcomeMessages[welcomeIndex];
    }
}

function cycleWelcomeMessage() {
    const ui = uiStrings[currentLang];
    const titleEl = document.getElementById("welcome-title");
    if (!titleEl || !ui.welcomeMessages || ui.welcomeMessages.length < 2) return;

    titleEl.classList.add("swapping");
    setTimeout(() => {
        welcomeIndex = (welcomeIndex + 1) % ui.welcomeMessages.length;
        titleEl.textContent = ui.welcomeMessages[welcomeIndex];
        titleEl.classList.remove("swapping");
    }, 240);
}

function startWelcomeRotation() {
    clearInterval(welcomeInterval);
    welcomeInterval = setInterval(cycleWelcomeMessage, 6500);
}

/* ================= PROJECTS GALLERY & FLASHCARD ================= */
function renderProjectsGallery() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = "";
    projectsData.forEach(p => {
        const data = p[currentLang] || p.pt;
        const coverSrc = Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : "";
        const coverHtml = coverSrc
            ? `<img src="${coverSrc}" alt="${data.title}">`
            : `<i class="fa-solid ${p.icon}" style="font-size: 2rem; opacity: 0.4;"></i>`;

        grid.innerHTML += `
            <article class="project-square-card" onclick="openProject('${p.id}')">
                <div class="project-card-cover">
                    ${coverHtml}
                    <div class="project-card-icon-badge"><i class="fa-solid ${p.icon}"></i></div>
                </div>
                <div class="project-card-body">
                    <h3 class="project-card-title">${data.title}</h3>
                    <p class="project-card-subtitle">${data.subtitle}</p>
                    <div class="project-card-footer">
                        <span><i class="fa-regular fa-calendar-days"></i> ${p.date}</span>
                        <i class="fa-solid fa-arrow-right project-card-arrow"></i>
                    </div>
                </div>
            </article>
        `;
    });
}

function openProjectsGallery() {
    renderProjectsGallery();
    openModal("projects-gallery-modal");
}

function backToProjectsGallery() {
    closeAllModals();
    openModal("projects-gallery-modal");
}

function openProject(id) {
    const p = projectsData.find(item => item.id === id);
    if (!p) return;

    const lang = p[currentLang] || p.pt;
    const ui = uiStrings[currentLang];

    closeAllModals();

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
    if (demoLabel && ui.btnDemo) {
        demoLabel.textContent = ui.btnDemo;
    }

    if (p.demo) {
        demoBtn.href = p.demo;
        demoBtn.style.display = "inline-flex";
    } else {
        demoBtn.style.display = "none";
    }

    openModal("project-modal");
}

function setupCarousel(p) {
    clearInterval(carouselInterval);
    const mediaBox = document.getElementById("modal-media");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const dotsBox = document.getElementById("carousel-dots");

    currentCarouselImages = Array.isArray(p.images) && p.images.length > 0
        ? p.images
        : (p.media && p.media.type === "image" && Array.isArray(p.media.src) ? p.media.src : []);
    currentCarouselIndex = 0;

    if (currentCarouselImages.length > 0) {
        mediaBox.innerHTML = `<img src="${currentCarouselImages[0]}" id="carousel-img" alt="Project preview" style="opacity: 1; transition: opacity 450ms ease;">`;
        const showControls = currentCarouselImages.length > 1;
        prevBtn.style.display = showControls ? "inline-flex" : "none";
        nextBtn.style.display = showControls ? "inline-flex" : "none";
        renderCarouselDots();

        if (showControls) {
            carouselInterval = setInterval(() => stepCarousel(1), 4800);
        }
    } else if (p.media) {
        prevBtn.style.display = "none";
        nextBtn.style.display = "none";
        dotsBox.innerHTML = "";
        mediaBox.innerHTML = p.media.type === "video"
            ? `<video autoplay muted loop playsinline><source src="${p.media.src}" type="video/mp4"></video>`
            : `<img src="${p.media.src}" alt="Project preview">`;
    } else {
        prevBtn.style.display = "none";
        nextBtn.style.display = "none";
        dotsBox.innerHTML = "";
        mediaBox.innerHTML = "";
    }
}

function renderCarouselDots() {
    const dotsBox = document.getElementById("carousel-dots");
    if (!dotsBox) return;
    if (currentCarouselImages.length <= 1) {
        dotsBox.innerHTML = "";
        return;
    }

    dotsBox.innerHTML = currentCarouselImages
        .map((_, idx) => `<button class="carousel-dot ${idx === currentCarouselIndex ? "active" : ""}" onclick="goToSlide(${idx})" aria-label="Slide ${idx + 1}"></button>`)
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
        }, 200);
    }
    renderCarouselDots();

    if (currentCarouselImages.length > 1) {
        clearInterval(carouselInterval);
        carouselInterval = setInterval(() => stepCarousel(1), 4800);
    }
}

function stepCarousel(delta) {
    goToSlide(currentCarouselIndex + delta);
}

/* ================= SKILLS MODAL ================= */
function openSkillsModal() {
    renderSkillsModal();
    openModal("skills-modal");
}

function setSkillFilter(filterId) {
    activeSkillFilter = filterId;
    renderSkillsModal();
}

function renderSkillsModal() {
    const tabsEl = document.getElementById("skills-tabs");
    const contentEl = document.getElementById("skills-content");
    if (!tabsEl || !contentEl) return;

    const ui = uiStrings[currentLang];

    let tabsHtml = `
        <button class="skill-tab-btn ${activeSkillFilter === "all" ? "active" : ""}" onclick="setSkillFilter('all')">
            <i class="fa-solid fa-border-all"></i> ${ui.skillsAll}
        </button>
    `;

    skillsData.forEach(cat => {
        const label = cat.names[currentLang] || cat.names.pt;
        tabsHtml += `
            <button class="skill-tab-btn ${activeSkillFilter === cat.id ? "active" : ""}" onclick="setSkillFilter('${cat.id}')">
                <i class="fa-solid ${cat.icon}"></i> ${label}
            </button>
        `;
    });
    tabsEl.innerHTML = tabsHtml;

    const filtered = activeSkillFilter === "all"
        ? skillsData
        : skillsData.filter(cat => cat.id === activeSkillFilter);

    contentEl.innerHTML = filtered.map(cat => {
        const title = cat.names[currentLang] || cat.names.pt;
        const items = cat.items[currentLang] || cat.items.pt;
        const tag = cat.type === "soft" ? ui.softTag : ui.hardTag;

        return `
            <section class="skill-category-card">
                <div class="skill-cat-header">
                    <span class="skill-cat-icon"><i class="fa-solid ${cat.icon}"></i></span>
                    <h3 class="skill-cat-title">${title}</h3>
                    <span class="skill-cat-tag">${tag}</span>
                </div>
                <div class="skill-pills">
                    ${items.map(skill => `<span class="skill-pill">${skill}</span>`).join("")}
                </div>
            </section>
        `;
    }).join("");
}

/* ================= LANGUAGE, THEME & MODALS ================= */
function changeLanguage(lang) {
    if (!uiStrings[lang]) return;
    currentLang = lang;
    welcomeIndex = 0;

    updateLanguageIndicators();
    updateUI();
    renderProjectsGallery();
    renderSkillsModal();
    saveState();
    closeAllModals();
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    document.getElementById("theme-icon").className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    saveState();
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.style.display = "flex";
}

function closeAllModals() {
    clearInterval(carouselInterval);
    document.querySelectorAll(".modal-overlay").forEach(m => {
        m.style.display = "none";
    });
}

window.onload = loadState;
window.onclick = e => {
    if (e.target.classList.contains("modal-overlay")) {
        closeAllModals();
    }
};
window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeAllModals();
});

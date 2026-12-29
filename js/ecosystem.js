/* ================= 02. ECOSYSTEM LIVE-INTEGRATED TRILOGY (VIGILIA -> VECTIS -> AETHER) ================= */
const ecosystemNodes = {
    vigilia: {
        id: "vigilia",
        level: "ISA-95 L2 // UNS",
        icon: "fa-network-wired",
        cover: "./assets/vigilia/cover.jpg",
        proto: "OPC UA · SpB v3",
        labMode: "vigilia",
        metrics: [
            { label: "WIRE FRAME", val: "~182 B PB" },
            { label: "ANALYTICS", val: "OEE + Z-Score" },
            { label: "FAILSAFE", val: "LWT / DDEATH" }
        ],
        pt: {
            title: "VIGILIA // Telemetria & Unified Namespace",
            role: "Converge sinais de TO via OPC UA e Sparkplug B para alimentar VECTIS e AETHER em tempo real.",
            desc: "Sistema nervoso central da planta Viraldi Estamparia: lê os servidores OPC UA dos ativos (cnc_01, press_01, conveyor_01, robot_01), serializa Protobuf Sparkplug B e publica estados RUN/IDLE/FAULT/DDEATH ao vivo.",
            btnLab: "Abrir Fluxo VIGILIA"
        },
        en: {
            title: "VIGILIA // Telemetry & Unified Namespace",
            role: "Bridges OT signals over OPC UA & Sparkplug B to drive VECTIS and AETHER live.",
            desc: "Central nervous system of Viraldi Stamping: reads OPC UA servers (cnc_01, press_01, conveyor_01, robot_01), serializes Sparkplug B Protobuf, and publishes live RUN/IDLE/FAULT/DDEATH states.",
            btnLab: "Open VIGILIA Flow"
        },
        es: {
            title: "VIGILIA // Telemetría y Unified Namespace",
            role: "Une señales OT vía OPC UA y Sparkplug B alimentando VECTIS y AETHER en vivo.",
            desc: "Sistema nervioso central de Viraldi Estamparia: lee servidores OPC UA (cnc_01, press_01, conveyor_01, robot_01), serializa Sparkplug B Protobuf y publica estados RUN/IDLE/FAULT/DDEATH.",
            btnLab: "Abrir Flujo VIGILIA"
        },
        de: {
            title: "VIGILIA // Telemetrie & Unified Namespace",
            role: "Verbindet OT-Signale über OPC UA & Sparkplug B live mit VECTIS und AETHER.",
            desc: "Zentrales Nervensystem von Viraldi Stamping: liest OPC-UA-Server (cnc_01, press_01, conveyor_01, robot_01), serialisiert Sparkplug B Protobuf und sendet RUN/IDLE/FAULT/DDEATH.",
            btnLab: "VIGILIA-Fluss öffnen"
        }
    },
    vectis: {
        id: "vectis",
        level: "ISO 50001 // EMS",
        icon: "fa-bolt",
        cover: "./assets/vectis/cover.jpg",
        proto: "ANEEL · kVAR · MQTT",
        labMode: "vectis",
        metrics: [
            { label: "WINDOW", val: "15m Forecast" },
            { label: "POWER", val: "P / Q / S · PF" },
            { label: "CONTROL", val: "SHED / RESTORE" }
        ],
        pt: {
            title: "VECTIS // Gestão de Energia & Demanda",
            role: "Lê os estados reais do VIGILIA, derruba consumo em falhas e protege o contrato ANEEL.",
            desc: "Camada elétrica ISO 50001: sincroniza `vigilia_historian.db` em modo read-only, projeta a janela de 15 min (REN 1000/2021), corrige fator de potência (banco de capacitores kVAR) e envia corte/religamento seletivo bidirecional (SHED/RESTORE via MQTT).",
            btnLab: "Abrir Simulador VECTIS"
        },
        en: {
            title: "VECTIS // Energy Management & Demand",
            role: "Reads live VIGILIA states, drops draw on faults, and protects the utility contract.",
            desc: "ISO 50001 electrical layer: syncs `vigilia_historian.db` read-only, forecasts 15-min billing windows (ANEEL REN 1000/2021), sizes the capacitor bank (kVAR), and sends bidirectional MQTT SHED/RESTORE commands.",
            btnLab: "Open VECTIS Simulator"
        },
        es: {
            title: "VECTIS // Gestión de Energía y Demanda",
            role: "Lee estados reales de VIGILIA, baja consumo en fallas y protege el contrato ANEEL.",
            desc: "Capa eléctrica ISO 50001: sincroniza `vigilia_historian.db` read-only, proyecta la ventana de 15 min (REN 1000/2021), dimensiona banco de capacitores (kVAR) y envía comandos SHED/RESTORE vía MQTT.",
            btnLab: "Abrir Simulador VECTIS"
        },
        de: {
            title: "VECTIS // Energiemanagement & Bedarf",
            role: "Liest Live-VIGILIA-Zustände, senkt Last bei Fehlern und schützt den Tarifvertrag.",
            desc: "ISO-50001-Energieschicht: liest `vigilia_historian.db` read-only, prognostiziert 15-Min-Lastfenster (ANEEL REN 1000/2021), steuert Kondensatorbank (kVAR) und sendet MQTT-SHED/RESTORE.",
            btnLab: "VECTIS-Simulator öffnen"
        }
    },
    aether: {
        id: "aether",
        level: "ISA-95 L4 // CMMS",
        icon: "fa-screwdriver-wrench",
        cover: "./assets/aether/cover.jpg",
        proto: "FMEA · MTBF/MTTR",
        labMode: "aether",
        metrics: [
            { label: "TRIAGE", val: "AUTO MWO" },
            { label: "ENGINE", val: "FMEA / RPN" },
            { label: "RELIABILITY", val: "MTBF · Ai" }
        ],
        pt: {
            title: "AETHER // Manutenção & Confiabilidade",
            role: "Escuta falhas do VIGILIA para abrir MWOs com diagnóstico FMEA e baixar estoque.",
            desc: "Fecha o ciclo validado em tempo real: ao receber DDATA/DDEATH ou Z-Score ≥ 80 do VIGILIA, abre automaticamente a MWO priorizada (ex.: MWO-2026-0022 em cnc_01) com checklist técnico e KPIs MTBF, MTTR e Disponibilidade (Ai).",
            btnLab: "Abrir Kanban AETHER"
        },
        en: {
            title: "AETHER // Maintenance & Reliability",
            role: "Listens to VIGILIA faults to auto-open FMEA-guided MWOs and track spare parts.",
            desc: "Closes the validated live loop: DDATA/DDEATH or Z-Score ≥ 80 from VIGILIA automatically opens prioritized MWOs (e.g. MWO-2026-0022 on cnc_01) with checklists and live MTBF, MTTR & Availability KPIs.",
            btnLab: "Open AETHER Kanban"
        },
        es: {
            title: "AETHER // Mantenimiento y Confiabilidad",
            role: "Escucha fallas de VIGILIA para abrir MWOs FMEA y controlar repuestos.",
            desc: "Cierra el ciclo real validado: alertas DDATA/DDEATH o Z-Score ≥ 80 abren MWOs priorizadas (ej.: MWO-2026-0022 en cnc_01) con checklist técnico y métricas MTBF/MTTR/Ai.",
            btnLab: "Abrir Kanban AETHER"
        },
        de: {
            title: "AETHER // Instandhaltung & Zuverlässigkeit",
            role: "Verarbeitet VIGILIA-Fehler zu FMEA-gestützten MWOs und Ersatzteilbuchungen.",
            desc: "Schließt den live validierten Kreis: DDATA/DDEATH oder Z-Score ≥ 80 öffnen automatisch priorisierte MWOs (z. B. MWO-2026-0022 auf cnc_01) mit Checklisten und MTBF/MTTR/Ai-KPIs.",
            btnLab: "AETHER-Kanban öffnen"
        }
    }
};

let activeEcoNode = "vectis";
let ecoCycleRunning = false;
let ecoCycleTimer = null;

function selectEcoNode(nodeId, userAction = true) {
    if (!ecosystemNodes[nodeId]) return;
    activeEcoNode = nodeId;
    if (userAction) playSfx("ecoNode", nodeId);
    renderEcosystemSection();
}

function jumpEcoToLab(labModeId) {
    switchLabMode(labModeId);
    scrollToSection("sec-lab");
}

function runEcosystemCycle() {
    if (ecoCycleRunning) return;
    ecoCycleRunning = true;

    const btn = document.getElementById("eco-run-btn");
    const logEl = document.getElementById("eco-cycle-log");
    const loopBar = document.getElementById("eco-return-loop");
    const b1 = document.getElementById("eco-bridge-1");
    const b2 = document.getElementById("eco-bridge-2");
    if (btn) btn.disabled = true;
    if (b1) b1.classList.add("is-fast");
    if (b2) b2.classList.add("is-fast");

    const steps = {
        pt: [
            { node: "vigilia", text: "01/04 · VIGILIA reportou cnc_01 FAULT (68.3°C · 6.19 mm/s · 0 ms) via Sparkplug B." },
            { node: "vectis",  text: "02/04 · VECTIS derrubou cnc_01 de 30.3 kW para 0.9 kW — contrato ANEEL protegido!" },
            { node: "aether",  text: "03/04 · AETHER abriu MWO-2026-0022 automaticamente (HIGH_VIB_NORMAL_TEMP · RPN 140)." },
            { node: "vigilia", text: "04/04 · Ativo reparado -> VIGILIA retorna RUN · VECTIS restabelece carga · Ai recuperado!" }
        ],
        en: [
            { node: "vigilia", text: "01/04 · VIGILIA reported cnc_01 FAULT (68.3°C · 6.19 mm/s · 0 ms) via Sparkplug B." },
            { node: "vectis",  text: "02/04 · VECTIS dropped cnc_01 from 30.3 kW to 0.9 kW — utility contract protected!" },
            { node: "aether",  text: "03/04 · AETHER auto-opened MWO-2026-0022 (HIGH_VIB_NORMAL_TEMP · RPN 140)." },
            { node: "vigilia", text: "04/04 · Asset repaired -> VIGILIA resumes RUN · VECTIS restores draw · Ai recovered!" }
        ],
        es: [
            { node: "vigilia", text: "01/04 · VIGILIA reportó cnc_01 FAULT (68.3°C · 6.19 mm/s · 0 ms) vía Sparkplug B." },
            { node: "vectis",  text: "02/04 · VECTIS bajó cnc_01 de 30.3 kW a 0.9 kW — ¡contrato ANEEL protegido!" },
            { node: "aether",  text: "03/04 · AETHER abrió MWO-2026-0022 automáticamente (HIGH_VIB_NORMAL_TEMP · RPN 140)." },
            { node: "vigilia", text: "04/04 · Activo reparado -> VIGILIA vuelve a RUN · VECTIS restaura carga!" }
        ],
        de: [
            { node: "vigilia", text: "01/04 · VIGILIA meldete cnc_01 FAULT (68.3°C · 6.19 mm/s · 0 ms) per Sparkplug B." },
            { node: "vectis",  text: "02/04 · VECTIS senkte cnc_01 von 30.3 kW auf 0.9 kW — Vertrag geschützt!" },
            { node: "aether",  text: "03/04 · AETHER öffnete MWO-2026-0022 automatisch (HIGH_VIB_NORMAL_TEMP · RPN 140)." },
            { node: "vigilia", text: "04/04 · Anlage repariert -> VIGILIA RUN · VECTIS gibt Last frei!" }
        ]
    };

    const seq = steps[currentLang] || steps.pt;
    let i = 0;

    const advance = () => {
        const cur = seq[i];
        activeEcoNode = cur.node;
        renderEcosystemSection();

        document.querySelectorAll(".eco-node").forEach(el => {
            el.classList.toggle("is-pulsing", el.getAttribute("data-eco-node") === cur.node);
        });
        if (loopBar) loopBar.classList.toggle("is-active", i === seq.length - 1);
        if (logEl) { logEl.hidden = false; logEl.textContent = cur.text; }

        if (i < seq.length - 1) {
            playSfx("ecoStep", i);
            i++;
            ecoCycleTimer = setTimeout(advance, 1300);
        } else {
            playSfx("ecoDone");
            ecoCycleTimer = setTimeout(() => {
                ecoCycleRunning = false;
                if (btn) btn.disabled = false;
                if (b1) b1.classList.remove("is-fast");
                if (b2) b2.classList.remove("is-fast");
                if (loopBar) loopBar.classList.remove("is-active");
                document.querySelectorAll(".eco-node").forEach(el => el.classList.remove("is-pulsing"));
            }, 900);
        }
    };
    advance();
}

function renderEcosystemSection() {
    const detailEl = document.getElementById("eco-detail-panel");
    if (!detailEl) return;

    const ui = uiStrings[currentLang] || uiStrings.pt;
    const node = ecosystemNodes[activeEcoNode] || ecosystemNodes.vectis;
    const loc = node[currentLang] || node.pt;

    document.querySelectorAll(".eco-node").forEach(el => {
        el.classList.toggle("active", el.getAttribute("data-eco-node") === node.id);
    });

    const metricsHtml = node.metrics.map(m => `
        <div class="eco-metric-box">
            <span>${m.label}</span>
            <strong>${m.val}</strong>
        </div>
    `).join("");

    detailEl.innerHTML = `
        <div class="eco-preview-frame" onclick="openProject('${node.id}')">
            <img src="${node.cover}" alt="${loc.title}" loading="lazy" decoding="async">
            <span class="eco-preview-tag">${node.level}</span>
        </div>
        <div class="eco-detail-copy">
            <span class="mono-tag">${node.proto}</span>
            <h3 class="eco-detail-title">${loc.title}</h3>
            <p class="eco-detail-desc">${loc.desc}</p>
            <div class="eco-detail-metrics">${metricsHtml}</div>
            <div class="eco-detail-actions">
                <button type="button" class="open-card-btn" onclick="openProject('${node.id}')">
                    ${ui.btnInspect} <i class="fa-solid fa-arrow-right"></i>
                </button>
                <button type="button" class="lab-toggle-btn" onclick="jumpEcoToLab('${node.labMode}')">
                    <i class="fa-solid fa-wave-square"></i> ${loc.btnLab}
                </button>
            </div>
        </div>
    `;
}

/* ================= 02. ECOSYSTEM ISA-95 CLOSED-LOOP BLUEPRINT ================= */
const ecosystemNodes = {
    praxis: {
        id: "praxis",
        level: "ISA-95 L3 // MES",
        icon: "fa-robot",
        cover: "./assets/praxis/cover.jpg",
        proto: "PackML · DCMD",
        labMode: "praxis",
        metrics: [
            { label: "ENGINE", val: "C# 20 Hz" },
            { label: "TWIN 3D", val: "Three.js IK" },
            { label: "VISION", val: "OpenCV CPU" }
        ],
        pt: {
            title: "PRAXIS // Execução & Gêmeo 3D",
            role: "Converte ordens de produção em manufatura simulada e inspeção óptica Cam 4.",
            desc: "Responsável por despachar receitas (Furação, Usinagem e Estampagem), controlar os estados PackML dos 4 ativos industriais (cnc_01, press_01, robot_01, conveyor_01) e validar cada peça em tempo real via OpenCV.",
            btnLab: "Abrir Célula PRAXIS"
        },
        en: {
            title: "PRAXIS // Execution & 3D Twin",
            role: "Converts production orders into simulated manufacturing and Cam 4 optical inspection.",
            desc: "Dispatches recipes (Drilling, Machining, Stamping), supervises PackML states across the 4 shared assets (cnc_01, press_01, robot_01, conveyor_01), and inspects each part in real time with OpenCV.",
            btnLab: "Open PRAXIS Cell"
        },
        es: {
            title: "PRAXIS // Ejecución y Gemelo 3D",
            role: "Convierte órdenes de producción en manufactura simulada e inspección óptica Cam 4.",
            desc: "Despacha recetas (Perforado, Mecanizado y Estampado), controla estados PackML sobre los 4 activos (cnc_01, press_01, robot_01, conveyor_01) e inspecciona cada pieza en tiempo real vía OpenCV.",
            btnLab: "Abrir Celda PRAXIS"
        },
        de: {
            title: "PRAXIS // Ausführung & 3D-Twin",
            role: "Wandelt Fertigungsaufträge in simulierte Produktion und optische Cam-4-Prüfung um.",
            desc: "Sendet Rezepte (Bohren, Zerspanung, Stanzen), steuert PackML-Zustände der 4 Anlagen (cnc_01, press_01, robot_01, conveyor_01) und prüft jedes Teil in Echtzeit mit OpenCV.",
            btnLab: "PRAXIS-Zelle öffnen"
        }
    },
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
            role: "Converge sinais de TO via OPC UA e Sparkplug B para calcular OEE e anomalias.",
            desc: "Atua como sistema nervoso central: um Edge Gateway em trilho DIN lê os servidores OPC UA dos ativos, serializa frames Protobuf Sparkplug B e aplica detecção multivariada Z-Score para sinalizar paradas e desvios.",
            btnLab: "Abrir Fluxo VIGILIA"
        },
        en: {
            title: "VIGILIA // Telemetry & Unified Namespace",
            role: "Bridges OT signals over OPC UA and Sparkplug B to compute OEE and anomalies.",
            desc: "Acts as the central nervous system: a DIN-rail Edge Gateway reads OPC UA asset servers, serializes Sparkplug B Protobuf frames, and runs multivariate Z-Score anomaly detection for instant drift awareness.",
            btnLab: "Open VIGILIA Flow"
        },
        es: {
            title: "VIGILIA // Telemetría y Unified Namespace",
            role: "Une señales OT vía OPC UA y Sparkplug B para calcular OEE y anomalías.",
            desc: "Funciona como sistema nervioso central: un Edge Gateway en riel DIN lee servidores OPC UA, serializa tramas Protobuf Sparkplug B y aplica detección multivariada Z-Score.",
            btnLab: "Abrir Flujo VIGILIA"
        },
        de: {
            title: "VIGILIA // Telemetrie & Unified Namespace",
            role: "Verbindet OT-Signale über OPC UA und Sparkplug B für OEE und Anomalieerkennung.",
            desc: "Fungiert als zentrales Nervensystem: Ein DIN-Rail-Edge-Gateway liest OPC-UA-Server, serialisiert Sparkplug-B-Protobuf-Frames und erkennt Abweichungen per multivariatem Z-Score.",
            btnLab: "VIGILIA-Fluss öffnen"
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
            role: "Escuta falhas e anomalias do VIGILIA para abrir MWOs com diagnóstico FMEA.",
            desc: "Fecha o ciclo produtivo transformando alertas DDATA, quedas DDEATH e spikes de ML (score ≥ 80) em ordens priorizadas com checklist técnico, baixa de estoque crítico e indicadores MTBF, MTTR e Disponibilidade Inerente (Ai).",
            btnLab: "Abrir Kanban AETHER"
        },
        en: {
            title: "AETHER // Maintenance & Reliability",
            role: "Listens to VIGILIA faults and ML spikes to open FMEA-guided work orders.",
            desc: "Closes the manufacturing loop by converting DDATA faults, DDEATH drops, and ML spikes (score ≥ 80) into prioritized MWOs with checklists, spare-parts tracking, and live MTBF, MTTR & Ai KPIs.",
            btnLab: "Open AETHER Kanban"
        },
        es: {
            title: "AETHER // Mantenimiento y Confiabilidad",
            role: "Escucha fallas y anomalías de VIGILIA para abrir MWOs con diagnóstico FMEA.",
            desc: "Cierra el ciclo convirtiendo alertas DDATA, caídas DDEATH y picos ML (score ≥ 80) en órdenes priorizadas con checklist técnico, control de repuestos y métricas MTBF/MTTR/Ai.",
            btnLab: "Abrir Kanban AETHER"
        },
        de: {
            title: "AETHER // Instandhaltung & Zuverlässigkeit",
            role: "Verarbeitet VIGILIA-Fehler und ML-Spitzen zu FMEA-gestützten Aufträgen.",
            desc: "Schließt den Regelkreis: DDATA-Fehler, DDEATH-Abbrüche und ML-Spitzen (Score ≥ 80) öffnen priorisierte MWOs mit Checklisten, Ersatzteillager und MTBF/MTTR/Ai-Kennzahlen.",
            btnLab: "AETHER-Kanban öffnen"
        }
    }
};

let activeEcoNode = "vigilia";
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
            { node: "praxis",  text: "01/04 · PRAXIS despachou OP-0042 (REC-EST-01) -> press_01 em EXECUTE." },
            { node: "vigilia", text: "02/04 · VIGILIA detectou Z-Score 88.6 (DDATA) via Sparkplug B Protobuf." },
            { node: "aether",  text: "03/04 · AETHER abriu MWO-2026-0042 automaticamente (FMEA-BRG-01 · RPN 252)." },
            { node: "praxis",  text: "04/04 · Rolamento 6205-2RS substituído · Disponibilidade (Ai) restaurada para 99.1%!" }
        ],
        en: [
            { node: "praxis",  text: "01/04 · PRAXIS dispatched OP-0042 (REC-EST-01) -> press_01 in EXECUTE." },
            { node: "vigilia", text: "02/04 · VIGILIA detected Z-Score 88.6 (DDATA) over Sparkplug B Protobuf." },
            { node: "aether",  text: "03/04 · AETHER auto-opened MWO-2026-0042 (FMEA-BRG-01 · RPN 252)." },
            { node: "praxis",  text: "04/04 · Bearing 6205-2RS replaced · Availability (Ai) restored to 99.1%!" }
        ],
        es: [
            { node: "praxis",  text: "01/04 · PRAXIS despachó OP-0042 (REC-EST-01) -> press_01 en EXECUTE." },
            { node: "vigilia", text: "02/04 · VIGILIA detectó Z-Score 88.6 (DDATA) vía Sparkplug B Protobuf." },
            { node: "aether",  text: "03/04 · AETHER abrió MWO-2026-0042 automáticamente (FMEA-BRG-01 · RPN 252)." },
            { node: "praxis",  text: "04/04 · Rodamiento 6205-2RS reemplazado · Disponibilidad (Ai) en 99.1%!" }
        ],
        de: [
            { node: "praxis",  text: "01/04 · PRAXIS startete OP-0042 (REC-EST-01) -> press_01 auf EXECUTE." },
            { node: "vigilia", text: "02/04 · VIGILIA meldete Z-Score 88.6 (DDATA) über Sparkplug B Protobuf." },
            { node: "aether",  text: "03/04 · AETHER öffnete MWO-2026-0042 automatisch (FMEA-BRG-01 · RPN 252)." },
            { node: "praxis",  text: "04/04 · Lager 6205-2RS ersetzt · Verfügbarkeit (Ai) wieder bei 99.1%!" }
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
        if (logEl) {
            logEl.hidden = false;
            logEl.textContent = cur.text;
        }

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
    const node = ecosystemNodes[activeEcoNode] || ecosystemNodes.vigilia;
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

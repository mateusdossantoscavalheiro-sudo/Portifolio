/* ================= 02. VIRALDI ISA-95 STICKY SPLIT SCROLLYTELLING (6 SYSTEMS + 4 SCENARIOS) ================= */
const ecosystemTourOrder = ["nexus", "praxis", "vigilia", "aether", "vectis", "dromos"];

const ecosystemScenarios = {
    parallel: {
        id: "parallel",
        icon: "fa-layer-group",
        labelKey: "ecoScParallel",
        steps: {
            en: [
                { node: "nexus",   edges: ["edge-nexus-praxis"], text: "01/04 · NEXUS (:8050) parses 1 v2 .txt order PED-2026-TRIO55 (26 pcs, 3 recipes)." },
                { node: "vigilia", edges: ["edge-vigilia-nexus"], text: "02/04 · VIGILIA (:8000) polled READ-ONLY (graceful > 1.5s FALLBACK safe)." },
                { node: "praxis",  edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "03/04 · PRAXIS (:8003) executes 3 concurrent 3D cells: 367.9s → 189.04s (1.95× faster!)." },
                { node: "dromos",  edges: ["edge-dromos-roadmap"], text: "04/04 · DROMOS (:8060) ferries RAW/OK/NOK crates via 8-Dir WHCA* (VDA 5050)." }
            ],
            pt: [
                { node: "nexus",   edges: ["edge-nexus-praxis"], text: "01/04 · NEXUS (:8050) lê 1 contrato .txt v2 PED-2026-TRIO55 (26 pçs, 3 receitas)." },
                { node: "vigilia", edges: ["edge-vigilia-nexus"], text: "02/04 · VIGILIA (:8000) consultado READ-ONLY (fallback gracioso > 1.5s)." },
                { node: "praxis",  edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "03/04 · PRAXIS (:8003) roda 3 células 3D em paralelo: 367.9s → 189.04s (1.95×!)." },
                { node: "dromos",  edges: ["edge-dromos-roadmap"], text: "04/04 · DROMOS (:8060) transporta caixas RAW/OK/NOK via WHCA* 8-Dir (VDA 5050)." }
            ],
            es: [
                { node: "nexus",   edges: ["edge-nexus-praxis"], text: "01/04 · NEXUS (:8050) analiza 1 contrato .txt v2 PED-2026-TRIO55 (26 uds, 3 recetas)." },
                { node: "vigilia", edges: ["edge-vigilia-nexus"], text: "02/04 · VIGILIA (:8000) consultado READ-ONLY (fallback > 1.5s)." },
                { node: "praxis",  edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "03/04 · PRAXIS (:8003) lanza 3 celdas 3D en paralelo: 367.9s → 189.04s (1.95×)." },
                { node: "dromos",  edges: ["edge-dromos-roadmap"], text: "04/04 · DROMOS (:8060) mueve cajas RAW/OK/NOK vía WHCA* 8-Dir (VDA 5050)." }
            ],
            de: [
                { node: "nexus",   edges: ["edge-nexus-praxis"], text: "01/04 · NEXUS (:8050) liest 1 .txt-v2-Auftrag PED-2026-TRIO55 (26 Teile, 3 Rezepte)." },
                { node: "vigilia", edges: ["edge-vigilia-nexus"], text: "02/04 · VIGILIA (:8000) READ-ONLY abgefragt (Fallback > 1.5s)." },
                { node: "praxis",  edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "03/04 · PRAXIS (:8003) startet 3 parallele 3D-Zellen: 367.9s → 189.04s (1.95×)." },
                { node: "dromos",  edges: ["edge-dromos-roadmap"], text: "04/04 · DROMOS (:8060) fährt RAW/OK/NOK-Kisten per 8-Dir WHCA* (VDA 5050)." }
            ]
        }
    },
    rework: {
        id: "rework",
        icon: "fa-arrows-rotate",
        labelKey: "ecoScRework",
        steps: {
            en: [
                { node: "vigilia", edges: ["edge-vigilia-nexus"], text: "01/04 · VIGILIA flags HIGH risk (anomaly=100.0) → NEXUS enforces risk split." },
                { node: "nexus",   edges: ["edge-nexus-praxis"], text: "02/04 · PED-2026-TRIO67 dispatches 39 pcs across drilling, machining & stamping." },
                { node: "praxis",  edges: ["edge-praxis-nexus"], text: "03/04 · OpenCV reports 4 NOK (1 drill, 3 turn) → streams deficit to NEXUS." },
                { node: "nexus",   edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "04/04 · Targeted REWORK OP-0057 (1) + OP-0058 (3) closes 39/39 OK (RCP-PED-2026-TRIO67)." }
            ],
            pt: [
                { node: "vigilia", edges: ["edge-vigilia-nexus"], text: "01/04 · VIGILIA aponta RISCO ALTO (anomalia=100.0) → NEXUS ativa split." },
                { node: "nexus",   edges: ["edge-nexus-praxis"], text: "02/04 · PED-2026-TRIO67 despacha 39 pçs entre furação, usinagem e estampagem." },
                { node: "praxis",  edges: ["edge-praxis-nexus"], text: "03/04 · OpenCV detecta 4 NOK (1 fur, 3 usi) → reporta déficit ao NEXUS." },
                { node: "nexus",   edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "04/04 · REWORK dirigido OP-0057 (1) + OP-0058 (3) fecha 39/39 OK (RCP-PED-2026-TRIO67)." }
            ],
            es: [
                { node: "vigilia", edges: ["edge-vigilia-nexus"], text: "01/04 · VIGILIA indica RIESGO ALTO → NEXUS activa split por lotes." },
                { node: "nexus",   edges: ["edge-nexus-praxis"], text: "02/04 · PED-2026-TRIO67 despacha 39 uds en 3 celdas paralelas." },
                { node: "praxis",  edges: ["edge-praxis-nexus"], text: "03/04 · OpenCV reporta 4 NOK y devuelve déficit exacto a NEXUS." },
                { node: "nexus",   edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "04/04 · REWORK dirigido OP-0057 (1) + OP-0058 (3) cierra 39/39 OK." }
            ],
            de: [
                { node: "vigilia", edges: ["edge-vigilia-nexus"], text: "01/04 · VIGILIA meldet HIGH RISK → NEXUS aktiviert Risiko-Splitting." },
                { node: "nexus",   edges: ["edge-nexus-praxis"], text: "02/04 · PED-2026-TRIO67 startet 39 Teile über 3 parallele Zellen." },
                { node: "praxis",  edges: ["edge-praxis-nexus"], text: "03/04 · OpenCV erkennt 4 NOK und meldet Defizit an NEXUS zurück." },
                { node: "nexus",   edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "04/04 · Gezielter REWORK OP-0057 (1) + OP-0058 (3) schließt 39/39 OK." }
            ]
        }
    },
    abort: {
        id: "abort",
        icon: "fa-ban",
        labelKey: "ecoScAbort",
        steps: {
            en: [
                { node: "nexus",  edges: ["edge-nexus-praxis"], text: "01/03 · Operator cancels active PED-2026-00422 (Reason: PRIORITY_CHANGE)." },
                { node: "nexus",  edges: ["edge-nexus-praxis"], text: "02/03 · NEXUS clears QUEUED siblings first, then fires MQTT PackML ABORT." },
                { node: "praxis", edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "03/03 · PRAXIS halts OP-0053 (ABORTED) & logs immutable IATF 16949 audit trail." }
            ],
            pt: [
                { node: "nexus",  edges: ["edge-nexus-praxis"], text: "01/03 · Operador cancela PED-2026-00422 em curso (Motivo: PRIORITY_CHANGE)." },
                { node: "nexus",  edges: ["edge-nexus-praxis"], text: "02/03 · NEXUS limpa OPs QUEUED antes e dispara MQTT PackML ABORT." },
                { node: "praxis", edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "03/03 · PRAXIS para OP-0053 (ABORTED) e registra auditoria IATF 16949." }
            ],
            es: [
                { node: "nexus",  edges: ["edge-nexus-praxis"], text: "01/03 · Operador cancela PED-2026-00422 (Motivo: PRIORITY_CHANGE)." },
                { node: "nexus",  edges: ["edge-nexus-praxis"], text: "02/03 · NEXUS limpia OPs en cola y emite MQTT PackML ABORT." },
                { node: "praxis", edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "03/03 · PRAXIS detiene OP-0053 (ABORTED) con auditoría IATF 16949." }
            ],
            de: [
                { node: "nexus",  edges: ["edge-nexus-praxis"], text: "01/03 · Bediener storniert PED-2026-00422 (Grund: PRIORITY_CHANGE)." },
                { node: "nexus",  edges: ["edge-nexus-praxis"], text: "02/03 · NEXUS löscht QUEUED-Lose und sendet MQTT PackML ABORT." },
                { node: "praxis", edges: ["edge-nexus-praxis", "edge-praxis-nexus"], text: "03/03 · PRAXIS stoppt OP-0053 (ABORTED) mit IATF-16949-Audit." }
            ]
        }
    },
    fault: {
        id: "fault",
        icon: "fa-bolt",
        labelKey: "ecoScFault",
        steps: {
            en: [
                { node: "vigilia", edges: ["edge-vigilia-vectis", "edge-vigilia-aether"], text: "01/04 · VIGILIA detects cnc_01 FAULT (68.3°C · 6.19 mm/s) on Sparkplug B." },
                { node: "vectis",  edges: ["edge-vigilia-vectis", "edge-vectis-vigilia"], text: "02/04 · VECTIS drops cnc_01 from 30.3 kW → 0.9 kW (ANEEL demand protected!)." },
                { node: "aether",  edges: ["edge-vigilia-aether"], text: "03/04 · AETHER auto-opens MWO-2026-0022 (HIGH_VIB_NORMAL_TEMP · RPN 140)." },
                { node: "vigilia", edges: ["edge-vectis-vigilia", "edge-vigilia-aether"], text: "04/04 · Repaired → VIGILIA RUN · VECTIS restores draw · Ai KPI recovered." }
            ],
            pt: [
                { node: "vigilia", edges: ["edge-vigilia-vectis", "edge-vigilia-aether"], text: "01/04 · VIGILIA acusa cnc_01 FAULT (68.3°C · 6.19 mm/s) no Sparkplug B." },
                { node: "vectis",  edges: ["edge-vigilia-vectis", "edge-vectis-vigilia"], text: "02/04 · VECTIS derruba cnc_01 de 30.3 kW → 0.9 kW (contrato ANEEL salvo!)." },
                { node: "aether",  edges: ["edge-vigilia-aether"], text: "03/04 · AETHER abre MWO-2026-0022 automaticamente (RPN 140 · FMEA)." },
                { node: "vigilia", edges: ["edge-vectis-vigilia", "edge-vigilia-aether"], text: "04/04 · Reparado → VIGILIA RUN · VECTIS restabelece carga · Ai recuperado." }
            ],
            es: [
                { node: "vigilia", edges: ["edge-vigilia-vectis", "edge-vigilia-aether"], text: "01/04 · VIGILIA detecta cnc_01 FAULT (68.3°C · 6.19 mm/s) vía Sparkplug B." },
                { node: "vectis",  edges: ["edge-vigilia-vectis", "edge-vectis-vigilia"], text: "02/04 · VECTIS baja cnc_01 de 30.3 kW → 0.9 kW (contrato protegido)." },
                { node: "aether",  edges: ["edge-vigilia-aether"], text: "03/04 · AETHER abre MWO-2026-0022 (RPN 140 · FMEA)." },
                { node: "vigilia", edges: ["edge-vectis-vigilia", "edge-vigilia-aether"], text: "04/04 · Reparado → VIGILIA RUN · VECTIS restaura carga · Ai recuperado." }
            ],
            de: [
                { node: "vigilia", edges: ["edge-vigilia-vectis", "edge-vigilia-aether"], text: "01/04 · VIGILIA meldet cnc_01 FAULT (68.3°C · 6.19 mm/s) per Sparkplug B." },
                { node: "vectis",  edges: ["edge-vigilia-vectis", "edge-vectis-vigilia"], text: "02/04 · VECTIS senkt cnc_01 von 30.3 kW → 0.9 kW (ANEEL-Vertrag geschützt!)." },
                { node: "aether",  edges: ["edge-vigilia-aether"], text: "03/04 · AETHER öffnet MWO-2026-0022 (RPN 140 · FMEA)." },
                { node: "vigilia", edges: ["edge-vectis-vigilia", "edge-vigilia-aether"], text: "04/04 · Repariert → VIGILIA RUN · VECTIS gibt Last frei · Ai erholt." }
            ]
        }
    }
};

const ecosystemNodes = {
    nexus: {
        id: "nexus", step: "01", name: "NEXUS", port: ":8050", level: "ISA-95 L4 // APS",
        icon: "fa-layer-group", accentColor: "#f59e0b", cover: "./assets/nexus/cover.jpg",
        isRoadmap: false, labMode: "nexus",
        standards: ["ISA-95", "IEC 62264", "IATF 16949", "Argon2id", "RBAC", "SQLite WAL", "PackML ABORT"],
        metrics: [{ label: "PARALLEL 3D", val: "1.95× / -48.6%" }, { label: "AUTO-REWORK", val: "39 / 39 OK" }, { label: "ADVISOR", val: "RO > 1.5s FB" }],
        edgesOut: [
            { kind: "cmd", to: "praxis", textKey: "ecoEdgeNexusPraxisCmd" },
            { kind: "tel", from: "praxis", to: "nexus", textKey: "ecoEdgePraxisNexusTel" },
            { kind: "ro", from: "vigilia", to: "nexus", textKey: "ecoEdgeVigiliaNexusRo" },
            { kind: "ro", to: "dromos", textKey: "ecoEdgeNexusDromos" }
        ],
        edgeIds: ["edge-nexus-praxis", "edge-praxis-nexus", "edge-vigilia-nexus", "edge-dromos-roadmap"],
        pt: { shortRole: "Orquestrador .txt v1/v2 e APS.", title: "NEXUS // APS & Order Orchestrator", industryRole: "Planejamento (APS): decide o que, quanto e em qual ordem produzir — acima da execução peça a peça do MES.", desc: "Split por risco após leitura read-only do VIGILIA (fallback > 1.5s), 3 células 3D simultâneas no PRAXIS (367.9s → 189.04s), retrabalho direcionado (39/39 OK) e cancelamento bilateral via MQTT PackML ABORT." },
        en: { shortRole: ".txt v1/v2 orchestrator & APS.", title: "NEXUS // APS & Order Orchestrator", industryRole: "Planning (APS): decides what, how much, and in what order to produce — distinct from piece-by-piece MES execution.", desc: "Risk-aware batch splits via read-only VIGILIA health (> 1.5s fallback), 3 concurrent 3D cells in PRAXIS (367.9s → 189.04s), targeted rework (39/39 OK), and bilateral MQTT PackML ABORT." },
        es: { shortRole: "Orquestador .txt v1/v2 y APS.", title: "NEXUS // APS y Orquestador", industryRole: "Planificación (APS): define qué, cuánto y en qué orden producir — sobre la ejecución MES.", desc: "División por riesgo tras lectura read-only de VIGILIA (fallback > 1.5s), 3 celdas 3D paralelas (1.95×), retrabajo dirigido (39/39 OK) y cancelación MQTT PackML ABORT." },
        de: { shortRole: ".txt v1/v2 Orchestrierung & APS.", title: "NEXUS // APS & Auftragsorchestrierung", industryRole: "Planung (APS): legt fest, was, wie viel und in welcher Reihenfolge gefertigt wird.", desc: "Risiko-Split via Read-only-VIGILIA (Fallback > 1.5s), 3 parallele 3D-Zellen (1.95×), gezielte Nacharbeit (39/39 OK) und MQTT PackML ABORT." }
    },
    praxis: {
        id: "praxis", step: "02", name: "PRAXIS", port: ":8003", level: "ISA-95 L3 // MES",
        icon: "fa-robot", accentColor: "#3b82f6", cover: "./assets/praxis/cover.jpg",
        isRoadmap: false, labMode: "praxis",
        standards: ["ISA-95 L3", "PackML", "C# .NET 8 (20 Hz)", "Three.js", "OpenCV :8002", "MQTT :1884"],
        metrics: [{ label: "OT ENGINE", val: "C# · 20 Hz" }, { label: "CELLS", val: "3× 3D Twin" }, { label: "VISION", val: "OpenCV CPU" }],
        edgesOut: [
            { kind: "cmd", from: "nexus", to: "praxis", textKey: "ecoEdgeNexusPraxisCmd" },
            { kind: "tel", to: "nexus", textKey: "ecoEdgePraxisNexusTel" },
            { kind: "tel", to: "dromos", textKey: "ecoEdgePraxisDromos" }
        ],
        edgeIds: ["edge-nexus-praxis", "edge-praxis-nexus", "edge-dromos-roadmap"],
        pt: { shortRole: "MES, robô 6-DOF e visão OpenCV.", title: "PRAXIS // MES & 3D Digital Twin", industryRole: "Execução (MES): controla como produzir, receitas de célula, estados PackML e inspeção óptica OK/NOK.", desc: "Recebe OPs do NEXUS (sem acoplamento direto ao VIGILIA), executa até 3 células 3D simultâneas em C# 20 Hz e reporta OK/NOK ao NEXUS." },
        en: { shortRole: "MES, 6-DOF robot & OpenCV.", title: "PRAXIS // MES & 3D Digital Twin", industryRole: "Execution (MES): controls how to manufacture, active recipes, PackML states, and optical OK/NOK inspection.", desc: "Receives OPs from NEXUS (zero direct coupling to VIGILIA), runs up to 3 concurrent 3D cells on a 20 Hz C# engine, and reports OK/NOK to NEXUS." },
        es: { shortRole: "MES, robot 6-DOF y OpenCV.", title: "PRAXIS // MES y Gemelo Digital 3D", industryRole: "Ejecución (MES): controla cómo producir, recetas, PackML e inspección óptica OK/NOK.", desc: "Recibe OPs de NEXUS (sin enlace directo a VIGILIA), ejecuta 3 celdas 3D en C# 20 Hz y reporta OK/NOK a NEXUS." },
        de: { shortRole: "MES, 6-DOF-Roboter & OpenCV.", title: "PRAXIS // MES & 3D Digital Twin", industryRole: "Ausführung (MES): steuert Rezepte, PackML-Zustände und optische OK/NOK-Prüfung.", desc: "Empfängt OPs von NEXUS (keine direkte Kopplung zu VIGILIA), fährt 3 parallele 3D-Zellen (20 Hz C#) und meldet OK/NOK zurück." }
    },
    vigilia: {
        id: "vigilia", step: "03", name: "VIGILIA", port: ":8000", level: "ISA-95 L2/L3 // UNS",
        icon: "fa-network-wired", accentColor: "#c8ff00", cover: "./assets/vigilia/cover.jpg",
        isRoadmap: false, labMode: "vigilia",
        standards: ["OPC UA 4840–4843", "Sparkplug B PB", "ISO 22400", "IEC 62443", "Z-Score ML"],
        metrics: [{ label: "WIRE FRAME", val: "~182 B PB" }, { label: "ANALYTICS", val: "OEE + Z-Score" }, { label: "FAILSAFE", val: "LWT / DDEATH" }],
        edgesOut: [
            { kind: "ro", to: "nexus", textKey: "ecoEdgeVigiliaNexusRo" },
            { kind: "tel", to: "aether", textKey: "ecoEdgeVigiliaAetherTel" },
            { kind: "ro", to: "vectis", textKey: "ecoEdgeVigiliaVectisRo" },
            { kind: "cmd", from: "vectis", to: "vigilia", textKey: "ecoEdgeVectisVigiliaCmd" }
        ],
        edgeIds: ["edge-vigilia-nexus", "edge-vigilia-aether", "edge-vigilia-vectis", "edge-vectis-vigilia"],
        pt: { shortRole: "UNS, OPC UA, Sparkplug B e ML.", title: "VIGILIA // UNS, SCADA/IIoT & ML", industryRole: "Supervisão (SCADA/UNS): coleta telemetria, mantém historiador e sinaliza anomalias em tempo real.", desc: "Alimenta AETHER (MWOs), VECTIS (historiador elétrico) e NEXUS (conselheiro read-only). Sem conexão direta com PRAXIS." },
        en: { shortRole: "UNS, OPC UA, SpB & ML.", title: "VIGILIA // UNS, SCADA/IIoT & ML", industryRole: "Supervision (SCADA/UNS): collects telemetry, maintains the historian, and flags live anomalies.", desc: "Feeds AETHER (MWOs), VECTIS (energy historian), and NEXUS (read-only advisor). No direct connection to PRAXIS." },
        es: { shortRole: "UNS, OPC UA, SpB y ML.", title: "VIGILIA // UNS, SCADA/IIoT y ML", industryRole: "Supervisión (SCADA/UNS): recolecta telemetría, mantiene historiador y detecta anomalías.", desc: "Alimenta AETHER (MWOs), VECTIS (energía) y NEXUS (read-only). Sin enlace directo a PRAXIS." },
        de: { shortRole: "UNS, OPC UA, SpB & ML.", title: "VIGILIA // UNS, SCADA/IIoT & ML", industryRole: "Überwachung (SCADA/UNS): sammelt Telemetrie, führt den Historian und erkennt Anomalien.", desc: "Speist AETHER (MWOs), VECTIS (Energie) und NEXUS (Read-only). Keine direkte Kopplung zu PRAXIS." }
    },
    aether: {
        id: "aether", step: "04", name: "AETHER", port: ":8040", level: "ISA-95 L3/L4 // CMMS",
        icon: "fa-screwdriver-wrench", accentColor: "#a855f7", cover: "./assets/aether/cover.jpg",
        isRoadmap: false, labMode: "aether",
        standards: ["CMMS", "FMEA / RPN", "MTBF / MTTR", "Ai KPI", "Sparkplug B", "Argon2id"],
        metrics: [{ label: "TRIAGE", val: "AUTO MWO" }, { label: "ENGINE", val: "FMEA / RPN" }, { label: "RELIABILITY", val: "MTBF · Ai" }],
        edgesOut: [{ kind: "tel", from: "vigilia", to: "aether", textKey: "ecoEdgeVigiliaAetherTel" }],
        edgeIds: ["edge-vigilia-aether"],
        pt: { shortRole: "Manutenção, MWOs e FMEA/RPN.", title: "AETHER // CMMS & Reliability", industryRole: "Manutenção (CMMS): converte alarmes em ordens de serviço (MWOs), gestão de peças e confiabilidade.", desc: "Escuta DDATA/DDEATH e Z-Score ≥ 80 do VIGILIA via Sparkplug B, abrindo MWOs com diagnóstico FMEA/RPN e MTBF/MTTR/Ai." },
        en: { shortRole: "CMMS, MWOs & FMEA/RPN.", title: "AETHER // CMMS & Reliability", industryRole: "Maintenance (CMMS): turns alarms into traceable MWOs, spare-part deduction, and reliability KPIs.", desc: "Consumes VIGILIA DDATA/DDEATH and Z-Score ≥ 80 over Sparkplug B to auto-open FMEA-guided MWOs and track MTBF/MTTR/Ai." },
        es: { shortRole: "CMMS, MWOs y FMEA/RPN.", title: "AETHER // CMMS y Confiabilidad", industryRole: "Mantenimiento (CMMS): convierte alarmas en MWOs trazables, repuestos y confiabilidad.", desc: "Escucha DDATA/DDEATH y Z-Score ≥ 80 de VIGILIA vía Sparkplug B abriendo MWOs con FMEA/RPN." },
        de: { shortRole: "CMMS, MWOs & FMEA/RPN.", title: "AETHER // CMMS & Zuverlässigkeit", industryRole: "Instandhaltung (CMMS): überführt Alarme in MWOs, Ersatzteilbuchung und Zuverlässigkeits-KPIs.", desc: "Empfängt DDATA/DDEATH und Z-Score ≥ 80 von VIGILIA per Sparkplug B für automatische FMEA-MWOs." }
    },
    vectis: {
        id: "vectis", step: "05", name: "VECTIS", port: ":8001", level: "Cross-Layer // EMS",
        icon: "fa-bolt", accentColor: "#00e5ff", cover: "./assets/vectis/cover.jpg",
        isRoadmap: false, labMode: "vectis",
        standards: ["ISO 50001", "ANEEL REN 1000/2021", "P/Q/S Triangle", "kVAR Bank", "MQTT SHED"],
        metrics: [{ label: "WINDOW", val: "15m Forecast" }, { label: "POWER", val: "P / Q / S · PF" }, { label: "CONTROL", val: "SHED / RESTORE" }],
        edgesOut: [
            { kind: "ro", from: "vigilia", to: "vectis", textKey: "ecoEdgeVigiliaVectisRo" },
            { kind: "cmd", to: "vigilia", textKey: "ecoEdgeVectisVigiliaCmd" }
        ],
        edgeIds: ["edge-vigilia-vectis", "edge-vectis-vigilia"],
        pt: { shortRole: "Energia ISO 50001 e Load Shed.", title: "VECTIS // Energy Mgmt (EMS)", industryRole: "Energia (EMS): evita multas de demanda de 15 min, corrige fator de potência e alivia cargas em picos.", desc: "Sincroniza `vigilia_historian.db` em read-only e dispara SHED/RESTORE bidirecional via MQTT." },
        en: { shortRole: "ISO 50001, kVAR & Load Shed.", title: "VECTIS // Energy Mgmt (EMS)", industryRole: "Energy (EMS): prevents 15-min overrun penalties, corrects power factor, and sheds non-critical loads.", desc: "Syncs `vigilia_historian.db` read-only and dispatches bidirectional MQTT SHED/RESTORE commands." },
        es: { shortRole: "ISO 50001, kVAR y SHED.", title: "VECTIS // Gestión Energética (EMS)", industryRole: "Energía (EMS): evita multas de demanda de 15 min, corrige FP y recorta cargas en picos.", desc: "Sincroniza `vigilia_historian.db` read-only y envía SHED/RESTORE vía MQTT." },
        de: { shortRole: "ISO 50001, kVAR & SHED.", title: "VECTIS // Energiemanagement (EMS)", industryRole: "Energie (EMS): verhindert 15-Min-Laststrafen, kompensiert Blindleistung und wirft Lasten ab.", desc: "Synchronisiert `vigilia_historian.db` read-only und sendet bidirektional MQTT SHED/RESTORE." }
    },
    dromos: {
        id: "dromos", step: "06", name: "DROMOS", port: ":8060", level: "ISA-95 L2/3 // AMR",
        icon: "fa-truck-fast", accentColor: "#14b8a6", cover: "./assets/dromos/cover.jpg",
        isRoadmap: false, labMode: null,
        standards: ["VDA 5050 v2.x", "ISO 3691-4", "8-Dir WHCA*", "IEC 62443", "SQLite WAL", "Argon2id"],
        metrics: [{ label: "MAP GRID", val: "48×30 · 2L" }, { label: "ROUTING", val: "8-Dir WHCA*" }, { label: "INTEGRATION", val: "45/45 + 1 RW" }],
        edgesOut: [
            { kind: "ro", from: "nexus", to: "dromos", textKey: "ecoEdgeNexusDromos" },
            { kind: "tel", from: "praxis", to: "dromos", textKey: "ecoEdgePraxisDromos" }
        ],
        edgeIds: ["edge-dromos-roadmap"],
        pt: { shortRole: "Torre AMR VDA 5050 e WHCA*.", title: "DROMOS // AMR Control Tower", industryRole: "Intralogística (AMR): movimenta lotes RAW, OK e NOK entre estoque, células PRAXIS e retrabalho com segurança ISO 3691-4.", desc: "Conecta-se em modo viewer (read-only) ao NEXUS (:8050) para despachar missões reais e ao PRAXIS (:8003) para exibir painéis Andon ao vivo nas paredes." },
        en: { shortRole: "VDA 5050 AMR & WHCA* tower.", title: "DROMOS // AMR Control Tower", industryRole: "Intralogistics (AMR): ferries RAW, OK, and NOK crates between racks, PRAXIS cells, and rework under ISO 3691-4 safety.", desc: "Polls NEXUS (:8050) read-only for real closed-receipt missions and PRAXIS (:8003) for live wall-mounted Andon panels." },
        es: { shortRole: "Torre AMR VDA 5050 y WHCA*.", title: "DROMOS // Torre de Control AMR", industryRole: "Intralogística (AMR): mueve cajas RAW, OK y NOK entre estantes, celdas PRAXIS y retrabajo bajo ISO 3691-4.", desc: "Consulta NEXUS (:8050) read-only para misiones reales y PRAXIS (:8003) para paneles Andon en vivo." },
        de: { shortRole: "VDA-5050-AMR & WHCA*-Leitstand.", title: "DROMOS // AMR Control Tower", industryRole: "Intralogistik (AMR): bewegt RAW-, OK- und NOK-Kisten zwischen Lager, PRAXIS und Nacharbeit nach ISO 3691-4.", desc: "Liest NEXUS (:8050) read-only für reale Fahraufträge und PRAXIS (:8003) für Live-Andon-Tafeln." }
    }
};

const ecosystemProofs = [
    { group: "intralogistics", src: "./assets/ecosystem/dromos_nexus_dispatch.png", alt: "NEXUS Command Deck — PED-2026-TRIO-DROMO", titleKey: "ecoProofIntra1Title", descKey: "ecoProofIntra1Desc", badge: "NEXUS DISPATCH" },
    { group: "intralogistics", src: "./assets/ecosystem/dromos_praxis_running.png", alt: "PRAXIS Running Queue — OP-0059/60/61", titleKey: "ecoProofIntra2Title", descKey: "ecoProofIntra2Desc", badge: "PRAXIS 3× RUN" },
    { group: "intralogistics", src: "./assets/ecosystem/dromos_live_andon.jpg", alt: "DROMOS Live Andon Panels — FUR/EST/USI", titleKey: "ecoProofIntra3Title", descKey: "ecoProofIntra3Desc", badge: "LIVE ANDON" },
    { group: "intralogistics", src: "./assets/ecosystem/dromos_praxis_completed.png", alt: "PRAXIS Completed — OP-0062 Rework", titleKey: "ecoProofIntra4Title", descKey: "ecoProofIntra4Desc", badge: "AUTO REWORK" },
    { group: "intralogistics", src: "./assets/ecosystem/dromos_nexus_timeline.png", alt: "NEXUS Batch Split & Rework Timeline", titleKey: "ecoProofIntra5Title", descKey: "ecoProofIntra5Desc", badge: "45/45 + 1 RW" },
    { group: "intralogistics", src: "./assets/ecosystem/dromos_amrs_rework.jpg", alt: "DROMOS AMRs — NOK Rework & RAW Replenish", titleKey: "ecoProofIntra6Title", descKey: "ecoProofIntra6Desc", badge: "AMR FLEET" },
    { group: "execution", src: "./assets/ecosystem/nexus_trio55_3cells.jpg", alt: "NEXUS + PRAXIS — 3 simultaneous 3D cells", titleKey: "ecoProofExec6Title", descKey: "ecoProofExec6Desc", badge: "3× 3D CELLS" },
    { group: "execution", src: "./assets/ecosystem/nexus_trio_op0034.png", alt: "NEXUS + PRAXIS + VIGILIA — OP-0034", titleKey: "ecoProofExec2Title", descKey: "ecoProofExec2Desc", badge: "OP-0034 LIVE" },
    { group: "execution", src: "./assets/ecosystem/nexus_split_live.png", alt: "NEXUS + PRAXIS — split batch", titleKey: "ecoProofExec5Title", descKey: "ecoProofExec5Desc", badge: "RISK SPLIT" },
    { group: "execution", src: "./assets/ecosystem/nexus_3d_batch1.jpg", alt: "NEXUS + PRAXIS 3D Digital Twin", titleKey: "ecoProofExec4Title", descKey: "ecoProofExec4Desc", badge: "3D TWIN" },
    { group: "execution", src: "./assets/ecosystem/nexus_advisor_sync.jpg", alt: "NEXUS Advisor vs VIGILIA :8000", titleKey: "ecoProofExec3Title", descKey: "ecoProofExec3Desc", badge: "RO SYNC" },
    { group: "execution", src: "./assets/ecosystem/nexus_trio_planned.jpg", alt: "Trio standby", titleKey: "ecoProofExec1Title", descKey: "ecoProofExec1Desc", badge: "STANDBY" },
    { group: "energy", src: "./assets/ecosystem/triple_cnc_fault.jpg", alt: "VIGILIA + VECTIS + AETHER — cnc_01 fault", titleKey: "ecoProof1Title", descKey: "ecoProof1Desc", badge: "CNC FAULT" },
    { group: "energy", src: "./assets/ecosystem/triple_conveyor_fault.jpg", alt: "VIGILIA + VECTIS + AETHER — conveyor_01 fault", titleKey: "ecoProof2Title", descKey: "ecoProof2Desc", badge: "CONV FAULT" },
    { group: "energy", src: "./assets/ecosystem/triple_all_healthy.jpg", alt: "VIGILIA + VECTIS + AETHER — 4x RUN", titleKey: "ecoProof3Title", descKey: "ecoProof3Desc", badge: "4× RUN" }
];

let activeEcoNode = "nexus";
let activeEcoScenario = "parallel";
let activeProofTab = "all";
let ecoProofExpanded = true;
let ecoCycleRunning = false;
let ecoCycleTimer = null;
let ecoChapterObserver = null;

function activateEcoChapter(nodeId, opts = {}) {
    if (!ecosystemNodes[nodeId]) return;
    const { force = false, userAction = false, overrideEdges = null } = opts;
    // Ignore repeated calls for the already-active chapter (prevents flicker during smooth scroll!)
    if (!force && !overrideEdges && nodeId === activeEcoNode) return;

    activeEcoNode = nodeId;
    if (userAction) playSfx("ecoNode", nodeId);
    syncEcoVisualState(overrideEdges);
}

function selectEcoNode(nodeId, userAction = true, scrollToChapter = true) {
    if (!ecosystemNodes[nodeId]) return;
    activateEcoChapter(nodeId, { userAction });
    if (scrollToChapter && userAction) {
        const ch = document.getElementById(`eco-ch-${nodeId}`);
        if (ch) ch.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
    }
}

function selectEcoScenario(scenarioId) {
    if (!ecosystemScenarios[scenarioId]) return;
    activeEcoScenario = scenarioId;
    playSfx("filter", "isa95");
    if (ecoCycleRunning) {
        clearTimeout(ecoCycleTimer);
        ecoCycleRunning = false;
        const btn = document.getElementById("eco-run-btn");
        if (btn) btn.disabled = false;
    }
    const sc = ecosystemScenarios[scenarioId];
    const seq = sc.steps[currentLang] || sc.steps.en;
    activateEcoChapter(seq[0].node, { force: true, overrideEdges: seq[0].edges });
    setEcoTicker(seq[0].text, 0, sc.labelKey);
}

function stepEcoTour(delta) {
    if (ecoCycleRunning) return;
    const idx = ecosystemTourOrder.indexOf(activeEcoNode);
    const nextIdx = (idx + delta + ecosystemTourOrder.length) % ecosystemTourOrder.length;
    const nextId = ecosystemTourOrder[nextIdx];
    playSfx("ecoNav", delta);
    selectEcoNode(nextId, false, false);
    const ch = document.getElementById(`eco-ch-${nextId}`);
    if (ch) ch.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
}

function setProofTab(tab) {
    activeProofTab = tab;
    if (!ecoProofExpanded) { ecoProofExpanded = true; syncProofCollapse(); }
    playSfx("proofTab", tab);
    renderEcosystemProofs();
}

function toggleProofGallery() {
    ecoProofExpanded = !ecoProofExpanded;
    playSfx("ecoNav", ecoProofExpanded ? 1 : -1);
    syncProofCollapse();
}

function syncProofCollapse() {
    const grid = document.getElementById("eco-proof-grid");
    const icon = document.getElementById("eco-proof-toggle-icon");
    if (grid) grid.hidden = !ecoProofExpanded;
    if (icon) icon.className = ecoProofExpanded ? "fa-solid fa-chevron-up" : "fa-solid fa-chevron-down";
}

function setEcoTicker(text, ratio, labelKey = null) {
    const logEl = document.getElementById("eco-cycle-log");
    const fillEl = document.getElementById("eco-ticker-fill");
    const scLbl = document.getElementById("eco-ticker-sc-lbl");
    const ui = uiStrings[currentLang] || uiStrings.en;
    if (logEl) logEl.textContent = text;
    if (fillEl) fillEl.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio)).toFixed(3)})`;
    if (scLbl && labelKey) scLbl.textContent = ui[labelKey] || labelKey;
}

function jumpEcoToLab(labModeId) {
    if (!labModeId) return;
    switchLabMode(labModeId);
    scrollToSection("sec-lab");
}

function runEcosystemCycle() {
    if (ecoCycleRunning) return;
    ecoCycleRunning = true;

    const btn = document.getElementById("eco-run-btn");
    const stageEl = document.getElementById("eco-pyramid-stage");
    if (btn) btn.disabled = true;
    if (stageEl) stageEl.classList.add("is-simulating");

    const sc = ecosystemScenarios[activeEcoScenario] || ecosystemScenarios.parallel;
    const seq = sc.steps[currentLang] || sc.steps.en;
    let i = 0;

    const advance = () => {
        const cur = seq[i];
        activateEcoChapter(cur.node, { force: true, overrideEdges: cur.edges });
        setEcoTicker(cur.text, (i + 1) / seq.length, sc.labelKey);

        const isFaultStep = /FAULT|ABORT|NOK|HIGH risk|RISCO ALTO|RIESGO ALTO|HIGH RISK|DDEATH/i.test(cur.text);
        if (window.ShowEngine && window.ShowEngine.playCometBurst) {
            window.ShowEngine.playCometBurst(cur.edges, cur.node, isFaultStep);
        }

        document.querySelectorAll(".eco-p-node").forEach(el => {
            el.classList.toggle("is-pulsing", el.getAttribute("data-eco-node") === cur.node);
        });

        if (i < seq.length - 1) {
            playSfx("ecoStep", i);
            i++;
            ecoCycleTimer = setTimeout(advance, 1250);
        } else {
            playSfx("ecoDone");
            ecoCycleTimer = setTimeout(() => {
                ecoCycleRunning = false;
                if (btn) btn.disabled = false;
                if (stageEl) stageEl.classList.remove("is-simulating");
                document.querySelectorAll(".eco-p-node").forEach(el => el.classList.remove("is-pulsing"));
                syncEcoVisualState();
            }, 900);
        }
    };
    advance();
}

function syncEcoVisualState(overrideEdgeIds = null) {
    const ui = uiStrings[currentLang] || uiStrings.en;
    const node = ecosystemNodes[activeEcoNode] || ecosystemNodes.nexus;
    const loc = node[currentLang] || node.en;
    const stepIdx = ecosystemTourOrder.indexOf(node.id);
    const stepEl = document.getElementById("eco-tour-counter");
    if (stepEl) stepEl.textContent = `${String(stepIdx + 1).padStart(2, "0")} / 06`;

    document.querySelectorAll("[data-eco-sc]").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-eco-sc") === activeEcoScenario);
    });
    document.querySelectorAll("[data-eco-node]").forEach(el => {
        el.classList.toggle("active", el.getAttribute("data-eco-node") === node.id);
    });
    document.querySelectorAll(".eco-chapter").forEach(el => {
        el.classList.toggle("is-active", el.getAttribute("data-eco-chapter") === node.id);
    });

    const activeEdges = new Set(overrideEdgeIds || node.edgeIds);
    document.querySelectorAll(".eco-edge").forEach(el => {
        const isOn = activeEdges.has(el.id);
        el.classList.toggle("is-active", isOn);
        el.classList.toggle("is-dim", !isOn);
    });

    if (!ecoCycleRunning) {
        const sc = ecosystemScenarios[activeEcoScenario] || ecosystemScenarios.parallel;
        setEcoTicker(`${loc.title} — ${ui.ecoClickRunHint || "Scroll chapters or click Run Scenario."}`, (stepIdx + 1) / 6, sc.labelKey);
    }
}

function renderEcosystemChapters() {
    const track = document.getElementById("eco-chapters-track");
    if (!track) return;
    const ui = uiStrings[currentLang] || uiStrings.en;

    const kindMeta = {
        cmd: { cls: "is-cmd", lbl: "CMD" },
        ro: { cls: "is-ro", lbl: "RO" },
        tel: { cls: "is-tel", lbl: "TEL" },
        roadmap: { cls: "is-roadmap", lbl: "WIP" }
    };

    track.innerHTML = ecosystemTourOrder.map(id => {
        const node = ecosystemNodes[id];
        const loc = node[currentLang] || node.en;
        const connsHtml = node.edgesOut.map(c => {
            const km = kindMeta[c.kind] || kindMeta.cmd;
            return `<li class="eco-conn-item"><span class="eco-conn-pill ${km.cls}">${km.lbl}</span><span>${ui[c.textKey] || ""}</span></li>`;
        }).join("");
        const metricsHtml = node.metrics.map(m => `<div class="eco-metric-box"><span>${m.label}</span><strong>${m.val}</strong></div>`).join("");
        const standardsHtml = node.standards.map(s => `<span class="eco-std-tag">${s}</span>`).join("");
        const previewHtml = node.isRoadmap
            ? `<div class="eco-preview-frame is-roadmap-frame"><i class="fa-solid ${node.icon}"></i></div>`
            : `<div class="eco-preview-frame" onclick="openProject('${node.id}')"><img src="${node.cover}" alt="${loc.title}" loading="lazy" decoding="async"></div>`;
        const actionsHtml = node.isRoadmap
            ? `<div class="eco-detail-actions"><span class="eco-roadmap-action-badge"><i class="fa-solid fa-compass-drafting"></i> ${ui.ecoRoadmapNote || "ROADMAP // IN DEVELOPMENT"}</span></div>`
            : `<div class="eco-detail-actions">
                   <button type="button" class="open-card-btn" onclick="openProject('${node.id}')">${ui.ecoViewProject || ui.btnInspect} <i class="fa-solid fa-arrow-right"></i></button>
                   ${node.labMode ? `<button type="button" class="lab-toggle-btn" onclick="jumpEcoToLab('${node.labMode}')"><i class="fa-solid fa-wave-square"></i> ${ui.ecoOpenLab || "SANDBOX"}</button>` : ""}
               </div>`;

        return `
            <article class="eco-chapter ${id === activeEcoNode ? "is-active" : ""}" id="eco-ch-${id}" data-eco-chapter="${id}" style="--node-accent:${node.accentColor};">
                <div class="eco-ch-head">
                    ${previewHtml}
                    <div class="eco-ch-head-meta">
                        <div class="eco-detail-meta-row">
                            <span class="eco-layer-chip">${node.step} / 06 · ${node.level}</span>
                            <span class="eco-port-chip">${node.port}</span>
                        </div>
                        <h3 class="eco-detail-title">${loc.title}</h3>
                    </div>
                </div>
                <div class="eco-industry-box">
                    <span class="eco-sub-lbl">${ui.ecoRoleHeading || "WHAT IT DOES IN INDUSTRY"}</span>
                    <p>${loc.industryRole}</p>
                </div>
                <p class="eco-detail-desc">${loc.desc}</p>
                <div class="eco-detail-metrics">${metricsHtml}</div>
                <div>
                    <span class="eco-sub-lbl">${ui.ecoConnectionsHeading || "REAL ECOSYSTEM CONNECTIONS"}</span>
                    <ul class="eco-conns-list">${connsHtml}</ul>
                </div>
                <div>
                    <span class="eco-sub-lbl">${ui.ecoStandardsHeading || "STANDARDS & ENABLING TECH"}</span>
                    <div class="eco-std-row">${standardsHtml}</div>
                </div>
                ${actionsHtml}
            </article>
        `;
    }).join("");

    initEcoChapterObserver();
}

let ecoScrollTicking = false;
let ecoScrollBound = false;

function updateEcoScrollyProgress() {
    ecoScrollTicking = false;
    if (ecoCycleRunning) return;
    const track = document.getElementById("eco-chapters-track");
    if (!track) return;
    const chapters = track.querySelectorAll(".eco-chapter");
    if (!chapters.length) return;

    const isMobile = window.innerWidth <= 980;
    if (isMobile || (typeof prefersReducedMotion !== "undefined" && prefersReducedMotion)) {
        chapters.forEach(ch => {
            ch.style.removeProperty("--ch-op");
            ch.style.removeProperty("--ch-ty");
            ch.style.removeProperty("--ch-sc");
        });
        return;
    }

    const trackRect = track.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (trackRect.bottom < -120 || trackRect.top > vh + 120) return;

    const vpCenter = 72 + (vh - 72) * 0.45;
    let bestId = null;
    let bestDist = Infinity;

    chapters.forEach(ch => {
        const r = ch.getBoundingClientRect();
        const chCenter = r.top + r.height * 0.5;
        const absDist = Math.abs(chCenter - vpCenter);
        const norm = Math.min(1, absDist / (Math.max(r.height * 0.92, vh * 0.48)));
        const ease = 1 - norm * norm * (3 - 2 * norm); // smoothstep proximity 1 -> 0
        const op = 0.22 + 0.78 * ease;
        const ty = (1 - ease) * (chCenter > vpCenter ? 18 : -14);
        const sc = 0.968 + 0.032 * ease;
        ch.style.setProperty("--ch-op", op.toFixed(3));
        ch.style.setProperty("--ch-ty", `${ty.toFixed(1)}px`);
        ch.style.setProperty("--ch-sc", sc.toFixed(3));
        if (absDist < bestDist) {
            bestDist = absDist;
            bestId = ch.getAttribute("data-eco-chapter");
        }
    });

    if (bestId) activateEcoChapter(bestId);
}

function initEcoChapterObserver() {
    if (ecoChapterObserver) { ecoChapterObserver.disconnect(); ecoChapterObserver = null; }
    if (!ecoScrollBound) {
        ecoScrollBound = true;
        const onScrollOrResize = () => {
            if (!ecoScrollTicking) {
                ecoScrollTicking = true;
                requestAnimationFrame(updateEcoScrollyProgress);
            }
        };
        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize, { passive: true });
    }
    requestAnimationFrame(updateEcoScrollyProgress);
}

function renderEcosystemProofs() {
    const grid = document.getElementById("eco-proof-grid");
    if (!grid) return;
    const ui = uiStrings[currentLang] || uiStrings.en;
    document.querySelectorAll("[data-proof-tab]").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-proof-tab") === activeProofTab);
    });
    const filtered = activeProofTab === "all" ? ecosystemProofs : ecosystemProofs.filter(item => item.group === activeProofTab);
    grid.innerHTML = filtered.map(item => `
        <article class="eco-proof-card" onclick="openImageLightbox('${item.src}')">
            <div class="eco-proof-media">
                <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async">
                <span class="eco-proof-badge ${item.group === "execution" ? "is-exec" : item.group === "intralogistics" ? "is-intra" : "is-energy"}">${item.badge}</span>
            </div>
            <div class="eco-proof-meta">
                <strong>${ui[item.titleKey] || item.alt}</strong>
                <small>${ui[item.descKey] || ""}</small>
            </div>
        </article>
    `).join("");
}

function renderEcosystemSection(overrideEdgeIds = null) {
    Object.values(ecosystemNodes).forEach(n => {
        const nLoc = n[currentLang] || n.en;
        document.querySelectorAll(`[data-eco-short="${n.id}"]`).forEach(el => {
            el.textContent = nLoc.shortRole;
        });
    });
    renderEcosystemChapters();
    syncEcoVisualState(overrideEdgeIds);
    renderEcosystemProofs();
    syncProofCollapse();
}

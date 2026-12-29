/* ================= 03. INTERACTIVE PROJECT BUILD LOG (FULL PT/EN/ES/DE I18N) ================= */
const buildLogData = {
    nexus: {
        label: "NEXUS // APS",
        icon: "fa-layer-group",
        steps: [
            {
                img: "./assets/nexus/miniature_p2.png",
                en: { tag: "01 // CONTRACT", short: ".txt v1/v2", title: "Standardized .txt v1/v2 order intake", desc: "Key-value order contracts (<= 64 KB) with live client preview supporting both single-recipe v1 and multi-process v2 batches.", deliverable: "Strict Parser + Safe Audit Log" },
                pt: { tag: "01 // CONTRATO", short: ".txt v1/v2", title: "Ingestão padronizada .txt v1 e v2", desc: "Contratos KEY=VALUE (<= 64 KB) com preview ao vivo suportando lotes simples (v1) e multiprocesso simultâneo (v2).", deliverable: "Parser Estrito + Auditoria Segura" },
                es: { tag: "01 // CONTRATO", short: ".txt v1/v2", title: "Entrada estandarizada .txt v1 y v2", desc: "Contratos KEY=VALUE (<= 64 KB) con vista previa en vivo para pedidos simples (v1) y multiproceso (v2).", deliverable: "Parser Estricto + Auditoría" },
                de: { tag: "01 // VERTRAG", short: ".txt v1/v2", title: "Standardisierte .txt v1/v2 Auftragserfassung", desc: "KEY=VALUE-Verträge (<= 64 KB) mit Live-Vorschau für Einzelrezepte (v1) und parallele Mehrprozessaufträge (v2).", deliverable: "Strikter Parser + Audit-Log" }
            },
            {
                img: "./assets/nexus/miniature_p4.png",
                en: { tag: "02 // ADVISOR", short: "RO Risk Split", title: "Read-only VIGILIA advisor & batch splitting", desc: "Consults VIGILIA OEE and anomaly score (graceful > 1.5s fallback). High risk splits PED-2026-0042 (20 pcs) into OP-0035 (10) + OP-0036 (10).", deliverable: "PED-2026-0042 · 20/20 OK" },
                pt: { tag: "02 // ADVISOR", short: "Split Risco", title: "Leitura read-only do VIGILIA e split por risco", desc: "Consulta OEE e anomalia do VIGILIA (fallback > 1.5s). Sob risco alto, divide PED-2026-0042 (20 pçs) em OP-0035 (10) + OP-0036 (10).", deliverable: "PED-2026-0042 · 20/20 OK" },
                es: { tag: "02 // ADVISOR", short: "Split Riesgo", title: "Consejero VIGILIA read-only y split por riesgo", desc: "Consulta OEE y anomalía (fallback > 1.5s). Con riesgo alto divide PED-2026-0042 en OP-0035 (10) + OP-0036 (10).", deliverable: "PED-2026-0042 · 20/20 OK" },
                de: { tag: "02 // ADVISOR", short: "Risiko-Split", title: "Read-only-VIGILIA-Berater & Los-Splitting", desc: "Prüft OEE & Anomalie (Fallback > 1.5s). Bei hohem Risiko wird PED-2026-0042 in OP-0035 (10) + OP-0036 (10) geteilt.", deliverable: "PED-2026-0042 · 20/20 OK" }
            },
            {
                img: "./assets/ecosystem/nexus_trio55_3cells.jpg",
                en: { tag: "03 // PARALLEL", short: "3× 3D Cells", title: "3 simultaneous 3D cells from 1 v2 order", desc: "PED-2026-TRIO55 launched drilling, machining & stamping concurrently in PRAXIS: 367.9s sequential condensed into 189.04s wall-clock.", deliverable: "1.95× Speedup / 48.6% Faster" },
                pt: { tag: "03 // PARALELO", short: "3× Células 3D", title: "3 células 3D simultâneas de 1 pedido v2", desc: "PED-2026-TRIO55 disparou furação, usinagem e estampagem ao mesmo tempo no PRAXIS: 367.9s sequencial caiu para 189.04s.", deliverable: "1.95× Speedup / 48.6% mais rápido" },
                es: { tag: "03 // PARALELO", short: "3× Celdas 3D", title: "3 celdas 3D simultáneas desde 1 pedido v2", desc: "PED-2026-TRIO55 lanzó perforado, mecanizado y estampado en paralelo: 367.9s bajó a 189.04s.", deliverable: "1.95× Speedup / 48.6% más rápido" },
                de: { tag: "03 // PARALLEL", short: "3× 3D-Zellen", title: "3 gleichzeitige 3D-Zellen aus 1 v2-Auftrag", desc: "PED-2026-TRIO55 startete Bohren, Zerspanen & Stanzen parallel in PRAXIS: 367.9s sanken auf 189.04s.", deliverable: "1.95× Speedup / 48.6% schneller" }
            },
            {
                img: "./assets/ecosystem/nexus_split_live.png",
                en: { tag: "04 // GOVERNANCE", short: "PackML ABORT", title: "Bilateral cancel with MQTT PackML ABORT", desc: "Pre-dispatch edits and mid-run cancellation propagate mandatory reasons straight to PRAXIS (OP-0053 ABORTED, PRIORITY_CHANGE).", deliverable: "IATF 16949 Audit Trail" },
                pt: { tag: "04 // GOVERNANÇA", short: "PackML ABORT", title: "Cancelamento bilateral via MQTT PackML ABORT", desc: "Edição pré-despacho e cancelamento em execução propagam motivo obrigatório ao PRAXIS (OP-0053 ABORTED, PRIORITY_CHANGE).", deliverable: "Trilha de Auditoria IATF 16949" },
                es: { tag: "04 // GOBIERNO", short: "PackML ABORT", title: "Cancelación bilateral vía MQTT PackML ABORT", desc: "Edición y cancelación en ejecución propagan motivo obligatorio a PRAXIS (OP-0053 ABORTED).", deliverable: "Auditoría IATF 16949" },
                de: { tag: "04 // GOVERNANCE", short: "PackML ABORT", title: "Bilaterales Storno per MQTT PackML ABORT", desc: "Stornierungen im laufenden Betrieb senden den Pflichtgrund an PRAXIS (OP-0053 ABORTED, PRIORITY_CHANGE).", deliverable: "IATF-16949-Audit-Trail" }
            },
            {
                img: "./assets/nexus/miniature_p3.png",
                en: { tag: "05 // REWORK", short: "39 / 39 OK", title: "Targeted per-recipe closed-loop rework", desc: "On PED-2026-TRIO67, 4 NOK parts triggered only OP-0057 (1 pc) & OP-0058 (3 pcs), completing 39/39 OK with receipt RCP-PED-2026-TRIO67.", deliverable: "Receipt RCP-PED-2026-TRIO67" },
                pt: { tag: "05 // RETRABALHO", short: "39 / 39 OK", title: "Retrabalho direcionado por receita", desc: "Em PED-2026-TRIO67, 4 NOK dispararam apenas OP-0057 (1 pç) e OP-0058 (3 pçs), fechando 39/39 OK com recibo imutável.", deliverable: "Recibo RCP-PED-2026-TRIO67" },
                es: { tag: "05 // RETRABAJO", short: "39 / 39 OK", title: "Retrabajo dirigido por receta", desc: "En PED-2026-TRIO67, 4 NOK dispararon solo OP-0057 (1) y OP-0058 (3), cerrando 39/39 OK con certificado.", deliverable: "Recibo RCP-PED-2026-TRIO67" },
                de: { tag: "05 // NACHARBEIT", short: "39 / 39 OK", title: "Gezielte Nacharbeit pro Rezept", desc: "Bei PED-2026-TRIO67 lösten 4 NOK nur OP-0057 (1) & OP-0058 (3) aus und schlossen mit 39/39 OK ab.", deliverable: "Beleg RCP-PED-2026-TRIO67" }
            }
        ]
    },
    vectis: {
        label: "VECTIS // EMS",
        icon: "fa-bolt",
        steps: [
            {
                img: "./assets/vectis/cover.jpg",
                pt: { tag: "01 // ESCOPO", short: "ISO 50001", title: "Camada elétrica & controle de demanda ANEEL", desc: "Criação do sistema de gestão de energia para fechar a trinca real com VIGILIA e AETHER sob regras da ANEEL REN 1000/2021.", deliverable: "Arquitetura ISO 50001 + SQLite WAL" },
                en: { tag: "01 // SCOPE", short: "ISO 50001", title: "Electrical layer & ANEEL demand control", desc: "Building the energy management layer that completes the live-integrated trilogy with VIGILIA and AETHER under ANEEL REN 1000/2021.", deliverable: "ISO 50001 Architecture + SQLite WAL" },
                es: { tag: "01 // ALCANCE", short: "ISO 50001", title: "Capa eléctrica y control de demanda ANEEL", desc: "Diseño del sistema energético que cierra la trinidad real con VIGILIA y AETHER bajo ANEEL REN 1000/2021.", deliverable: "Arquitectura ISO 50001 + SQLite WAL" },
                de: { tag: "01 // KONZEPT", short: "ISO 50001", title: "Energieschicht & ANEEL-Lastmanagement", desc: "Aufbau der EMS-Ebene für die live integrierte Trilogie mit VIGILIA und AETHER nach ANEEL REN 1000/2021.", deliverable: "ISO-50001-Architektur + SQLite WAL" }
            },
            {
                img: "./assets/vectis/miniature_p1.png",
                pt: { tag: "02 // DEMANDA", short: "15m Window", title: "Previsão da janela de 15 min & triângulo P/Q/S", desc: "Modelagem trifásica com projeção ao vivo, faixa de tolerância de 5%, risco de multa 2x e banco de capacitores interativo (kVAR).", deliverable: "SVG Power Triangle + Auto-Size kVAR" },
                en: { tag: "02 // DEMAND", short: "15m Window", title: "15-min billing forecast & P/Q/S triangle", desc: "Three-phase modeling with live projection, 5% tolerance band, 2x overrun penalty, and interactive capacitor bank (kVAR).", deliverable: "SVG Power Triangle + Auto-Size kVAR" },
                es: { tag: "02 // DEMANDA", short: "15m Window", title: "Proyección de 15 min y triángulo P/Q/S", desc: "Modelado trifásico con proyección en vivo, tolerancia del 5%, multa 2x y banco de capacitores interactivo.", deliverable: "Triángulo SVG + Auto-Size kVAR" },
                de: { tag: "02 // BEDARF", short: "15m-Fenster", title: "15-Min-Prognose & P/Q/S-Dreieck", desc: "Dreiphasen-Modell mit Live-Prognose, 5%-Toleranz, 2x-Straftarif und Kondensatorbank (kVAR).", deliverable: "SVG-Leistungsdreieck + Auto-Size" }
            },
            {
                img: "./assets/vectis/miniature_p2.png",
                pt: { tag: "03 // ROI", short: "IE1 → IE5", title: "Simulador financeiro de eficiência de motores", desc: "Comparativo de perdas anuais, economia em R$/ano, CO₂ evitado e payback ao migrar motores antigos (ex.: press_01 IE2 → IE4).", deliverable: "Motor Upgrade ROI Engine" },
                en: { tag: "03 // ROI", short: "IE1 → IE5", title: "Motor efficiency upgrade ROI simulator", desc: "Annual energy loss comparison, savings, avoided CO₂, and payback calculation for upgrading IE2 → IE4 motors.", deliverable: "Motor Upgrade ROI Engine" },
                es: { tag: "03 // ROI", short: "IE1 → IE5", title: "Simulador ROI de eficiencia de motores", desc: "Comparación de pérdidas anuales, ahorro, CO₂ evitado y retorno al migrar motores IE2 → IE4.", deliverable: "Motor Upgrade ROI Engine" },
                de: { tag: "03 // ROI", short: "IE1 → IE5", title: "ROI-Rechner für Motoreffizienz", desc: "Jahresverlust-Vergleich, Einsparung, vermiedenes CO₂ und Amortisation beim Wechsel IE2 → IE4.", deliverable: "Motor-Upgrade-ROI-Engine" }
            },
            {
                img: "./assets/ecosystem/triple_cnc_fault.jpg",
                pt: { tag: "04 // INTEGRAÇÃO", short: "Trinca Real", title: "Validação ao vivo: VIGILIA + VECTIS + AETHER", desc: "Em falha do cnc_01 no VIGILIA, o VECTIS derrubou a carga para 0.9 kW e o AETHER abriu a MWO-2026-0022 (RPN 140) simultaneamente.", deliverable: "Sync read-only + MQTT SHED/RESTORE" },
                en: { tag: "04 // INTEGRATION", short: "Live Trio", title: "Live validation: VIGILIA + VECTIS + AETHER", desc: "On cnc_01 FAULT in VIGILIA, VECTIS dropped draw to 0.9 kW while AETHER opened MWO-2026-0022 (RPN 140) simultaneously.", deliverable: "Read-only sync + MQTT SHED/RESTORE" },
                es: { tag: "04 // INTEGRACIÓN", short: "Trío Real", title: "Validación real: VIGILIA + VECTIS + AETHER", desc: "Con cnc_01 en FAULT, VECTIS bajó la carga a 0.9 kW y AETHER abrió MWO-2026-0022 (RPN 140).", deliverable: "Sync read-only + MQTT SHED/RESTORE" },
                de: { tag: "04 // INTEGRATION", short: "Live-Trio", title: "Live-Test: VIGILIA + VECTIS + AETHER", desc: "Bei cnc_01-FAULT senkte VECTIS die Last auf 0.9 kW, während AETHER MWO-2026-0022 (RPN 140) öffnete.", deliverable: "Read-only-Sync + MQTT SHED/RESTORE" }
            },
            {
                img: "./assets/ecosystem/triple_conveyor_fault.jpg",
                pt: { tag: "05 // RELES", short: "Auto-SHED", title: "Corte e religamento automático por histerese", desc: "Com banda de histerese de 10%, o VECTIS desliga cargas sheddable no pico e religa automaticamente quando a demanda estabiliza.", deliverable: "20/20 testes pytest + Docker Compose" },
                en: { tag: "05 // RELAYS", short: "Auto-SHED", title: "Automatic hysteresis SHED & RESTORE", desc: "With a 10% hysteresis band, VECTIS sheds non-critical loads on peaks and auto-restores them once demand stabilizes.", deliverable: "20/20 pytest passing + Docker Compose" },
                es: { tag: "05 // RELÉS", short: "Auto-SHED", title: "Corte y reconexión automática por histéresis", desc: "Con banda del 10%, VECTIS corta cargas no críticas en picos y reconecta automáticamente.", deliverable: "20/20 pytest + Docker Compose" },
                de: { tag: "05 // RELAIS", short: "Auto-SHED", title: "Automatisches SHED & RESTORE mit Hysterese", desc: "Mit 10%-Hysterese schaltet VECTIS Lasten bei Spitzen ab und gibt sie stabil wieder frei.", deliverable: "20/20 pytest + Docker Compose" }
            }
        ]
    },
    aether: {
        label: "AETHER // CMMS",
        icon: "fa-screwdriver-wrench",
        steps: [
            {
                img: "./assets/aether/cover.jpg",
                pt: { tag: "01 // ESCOPO", short: "Escopo", title: "Definindo a camada de manutenção da trinca", desc: "Após VIGILIA (monitoramento) e PRAXIS (execução), surgiu a lacuna da confiabilidade: transformar alertas e paradas em Ordens de Manutenção (MWOs) rastreáveis.", deliverable: "Arquitetura ISA-95 Nível 4 + SQLite WAL" },
                en: { tag: "01 // SCOPE", short: "Scope", title: "Defining the maintenance layer of the trilogy", desc: "After VIGILIA (monitoring) and PRAXIS (execution), the reliability gap emerged: turning fault alerts and downtime into traceable Maintenance Work Orders (MWOs).", deliverable: "ISA-95 Level 4 Architecture + SQLite WAL" },
                es: { tag: "01 // ALCANCE", short: "Alcance", title: "Definiendo la capa de mantenimiento", desc: "Tras VIGILIA (monitoreo) y PRAXIS (ejecución), surgió la brecha de confiabilidad: convertir alertas en Órdenes de Mantenimiento (MWOs) trazables.", deliverable: "Arquitectura ISA-95 Nivel 4 + SQLite WAL" },
                de: { tag: "01 // KONZEPT", short: "Konzept", title: "Instandhaltungsschicht der Trilogie definiert", desc: "Nach VIGILIA (Monitoring) und PRAXIS (Ausführung) entstand die Zuverlässigkeitsebene: Alarme und Stillstände in nachverfolgbare MWOs umwandeln.", deliverable: "ISA-95 Level-4-Architektur + SQLite WAL" }
            },
            {
                img: "./assets/aether/miniature_p3.png",
                pt: { tag: "02 // INGESTÃO", short: "Sparkplug B", title: "Assinando eventos reais do VIGILIA via MQTT", desc: "O backend FastAPI escuta tópicos DDATA, DDEATH e scores de ML (≥ 80) do VIGILIA em Sparkplug B, realizando triagem automática.", deliverable: "Subscriber MQTT SpB + Deduplicação de falhas" },
                en: { tag: "02 // INGESTION", short: "Sparkplug B", title: "Subscribing to live VIGILIA events over MQTT", desc: "The FastAPI backend listens to VIGILIA DDATA, DDEATH, and ML anomaly scores (≥ 80) over Sparkplug B for instant automated triage.", deliverable: "MQTT SpB Subscriber + Fault deduplication" },
                es: { tag: "02 // INGESTA", short: "Sparkplug B", title: "Suscripción a eventos reales de VIGILIA vía MQTT", desc: "El backend FastAPI escucha tópicos DDATA, DDEATH y scores ML (≥ 80) de VIGILIA en Sparkplug B con triaje automático.", deliverable: "Suscriptor MQTT SpB + Deduplicación" },
                de: { tag: "02 // INGESTION", short: "Sparkplug B", title: "Echtzeit-VIGILIA-Events über MQTT abonnieren", desc: "Das FastAPI-Backend empfängt DDATA, DDEATH und ML-Scores (≥ 80) von VIGILIA über Sparkplug B zur automatischen Triage.", deliverable: "MQTT-SpB-Subscriber + Fehler-Deduplizierung" }
            },
            {
                img: "./assets/aether/miniature_p5.png",
                pt: { tag: "03 // FMEA ENGINE", short: "FMEA / RPN", title: "Diagnóstico guiado com checklist técnico", desc: "Cada assinatura de falha aciona uma regra FMEA com modo de falha, causa provável, índice RPN e checklist passo a passo.", deliverable: "FMEA Drawer + Priorização CRITICAL / HIGH" },
                en: { tag: "03 // FMEA ENGINE", short: "FMEA / RPN", title: "Guided diagnostics with technician checklists", desc: "Each fault signature triggers an FMEA rule with failure mode, probable cause, RPN score, and a step-by-step repair checklist.", deliverable: "FMEA Drawer + CRITICAL / HIGH prioritization" },
                es: { tag: "03 // MOTOR FMEA", short: "FMEA / RPN", title: "Diagnóstico guiado con checklist técnico", desc: "Cada firma de falla activa una regla FMEA con modo de falla, causa probable, índice RPN y checklist paso a paso.", deliverable: "Panel FMEA + Priorización CRITICAL / HIGH" },
                de: { tag: "03 // FMEA-ENGINE", short: "FMEA / RPN", title: "Geführte Diagnose mit Techniker-Checkliste", desc: "Jede Fehlersignatur löst eine FMEA-Regel mit Fehlerart, Ursache, RPN-Score und Schritt-für-Schritt-Checkliste aus.", deliverable: "FMEA-Drawer + CRITICAL / HIGH-Priorisierung" }
            },
            {
                img: "./assets/aether/miniature_p4.png",
                pt: { tag: "04 // ESTOQUE", short: "Peças", title: "Baixa automática de sobressalentes críticos", desc: "Ao encerrar uma MWO no Kanban, o sistema abate a peça consumida (rolamento 6205-2RS, sensor M12, correia) e alerta estoque baixo.", deliverable: "Controle de SKU + KPIs MTBF / MTTR / Ai" },
                en: { tag: "04 // INVENTORY", short: "Parts", title: "Automatic deduction of critical spare parts", desc: "Closing an MWO on the Kanban deducts the consumed part (6205-2RS bearing, M12 sensor, drive belt) and flags low stock alerts.", deliverable: "SKU Tracking + MTBF / MTTR / Ai KPIs" },
                es: { tag: "04 // STOCK", short: "Repuestos", title: "Baja automática de repuestos críticos", desc: "Al cerrar una MWO en el Kanban, el sistema descuenta la pieza consumida (rodamiento 6205-2RS, sensor M12) y alerta bajo stock.", deliverable: "Control SKU + KPIs MTBF / MTTR / Ai" },
                de: { tag: "04 // LAGER", short: "Ersatzteile", title: "Automatische Abbuchung kritischer Ersatzteile", desc: "Beim Schließen einer MWO im Kanban wird das verbrauchte Teil (Lager 6205-2RS, Sensor M12) abgebucht und Bestand gewarnt.", deliverable: "SKU-Bestand + MTBF / MTTR / Ai-KPIs" }
            },
            {
                img: "./assets/aether/miniature_p2.png",
                pt: { tag: "05 // VALIDAÇÃO", short: "Docker & Live", title: "Fechando o ciclo lado a lado com o VIGILIA", desc: "Validação ponta a ponta com painel em tempo real, Argon2id, empacotamento Docker e sandbox interativo com limite de 5 cards por coluna.", deliverable: "Scorecard 99% Ai + Demo integrada" },
                en: { tag: "05 // VALIDATION", short: "Docker & Live", title: "Closing the loop side-by-side with VIGILIA", desc: "End-to-end validation with live reliability scorecards, Argon2id auth, Docker packaging, and interactive Kanban sandbox.", deliverable: "99% Ai Scorecard + Integrated Demo" },
                es: { tag: "05 // VALIDACIÓN", short: "Docker & Live", title: "Cerrando el ciclo junto a VIGILIA", desc: "Validación extremo a extremo con indicadores en tiempo real, Argon2id, Docker y sandbox interactivo.", deliverable: "Scorecard 99% Ai + Demo integrada" },
                de: { tag: "05 // VALIDIERUNG", short: "Docker & Live", title: "Kreislauf Seite an Seite mit VIGILIA geschlossen", desc: "Ende-zu-Ende-Test mit Echtzeit-Scorecards, Argon2id-Auth, Docker-Setup und interaktivem Kanban-Sandbox-Labor.", deliverable: "99% Ai-Scorecard + Integrierte Demo" }
            }
        ]
    },
    praxis: {
        label: "PRAXIS // MES 3D",
        icon: "fa-robot",
        steps: [
            {
                img: "./assets/praxis/cover.jpg",
                pt: { tag: "01 // CONCEITO", short: "MES L3", title: "Comandando os mesmos ativos do VIGILIA", desc: "Planejamento de um MES em malha fechada capaz de receber ordens de produção (OP) e acionar exatamente cnc_01, press_01, robot_01 e conveyor_01.", deliverable: "Receitas REC-FUR-01, REC-USI-01 e REC-EST-01" },
                en: { tag: "01 // CONCEPT", short: "MES L3", title: "Commanding the exact same assets as VIGILIA", desc: "Designing a closed-loop MES that receives production orders and drives cnc_01, press_01, robot_01, and conveyor_01.", deliverable: "Recipes REC-FUR-01, REC-USI-01 & REC-EST-01" },
                es: { tag: "01 // CONCEPTO", short: "MES L3", title: "Comandando los mismos activos de VIGILIA", desc: "Diseño de un MES en lazo cerrado que recibe órdenes y acciona exactamente cnc_01, press_01, robot_01 y conveyor_01.", deliverable: "Recetas REC-FUR-01, REC-USI-01 y REC-EST-01" },
                de: { tag: "01 // KONZEPT", short: "MES L3", title: "Steuerung derselben Anlagen wie VIGILIA", desc: "Planung eines geschlossenen MES, das Fertigungsaufträge an cnc_01, press_01, robot_01 und conveyor_01 ausführt.", deliverable: "Rezepte REC-FUR-01, REC-USI-01 & REC-EST-01" }
            },
            {
                img: "./assets/praxis/miniature_p3.jpg",
                pt: { tag: "02 // OT ENGINE", short: "C# 20 Hz", title: "Motor determinístico em C# (.NET 8)", desc: "Física operacional a 20 Hz com estados PackML (IDLE, EXECUTE, HOLD, ABORT) e transmissão contínua via WebSocket.", deliverable: "PackML ISA-TR88.00.02 + Broker UNS" },
                en: { tag: "02 // OT ENGINE", short: "C# 20 Hz", title: "Deterministic C# (.NET 8) OT Engine", desc: "20 Hz operational physics with PackML states (IDLE, EXECUTE, HOLD, ABORT) streamed continuously over WebSocket.", deliverable: "PackML ISA-TR88.00.02 + UNS Broker" },
                es: { tag: "02 // MOTOR OT", short: "C# 20 Hz", title: "Motor determinista en C# (.NET 8)", desc: "Física operativa a 20 Hz con estados PackML (IDLE, EXECUTE, HOLD, ABORT) transmitidos vía WebSocket.", deliverable: "PackML ISA-TR88.00.02 + Broker UNS" },
                de: { tag: "02 // OT-ENGINE", short: "C# 20 Hz", title: "Deterministische C# (.NET 8) OT-Engine", desc: "20-Hz-Anlagenphysik mit PackML-Zuständen (IDLE, EXECUTE, HOLD, ABORT) und Live-WebSocket-Stream.", deliverable: "PackML ISA-TR88.00.02 + UNS-Broker" }
            },
            {
                img: "./assets/praxis/miniature_p4.jpg",
                pt: { tag: "03 // GÊMEO 3D", short: "Three.js", title: "Célula robótica 3D sob demanda com WebGL único", desc: "Modelagem em Three.js com braço 6-DOF (IK), câmeras Orbit / Robot POV e dispose() ao sair para liberar 100% da GPU.", deliverable: "Single-WebGL Selector + 3 células ativas" },
                en: { tag: "03 // 3D TWIN", short: "Three.js", title: "On-demand 3D robotic cell (Single-WebGL)", desc: "Three.js cell featuring a 6-DOF IK robot arm, Orbit / Robot POV cameras, and clean dispose() to free 100% of GPU memory.", deliverable: "Single-WebGL Selector + 3 active cells" },
                es: { tag: "03 // GEMELO 3D", short: "Three.js", title: "Celda robótica 3D bajo demanda (Single-WebGL)", desc: "Escena Three.js con brazo 6-DOF (IK), cámaras Orbit / Robot POV y dispose() para liberar 100% de la GPU.", deliverable: "Selector Single-WebGL + 3 celdas activas" },
                de: { tag: "03 // 3D-TWIN", short: "Three.js", title: "On-Demand-3D-Roboterzelle (Single-WebGL)", desc: "Three.js-Zelle mit 6-DOF-IK-Roboterarm, Orbit / Robot POV-Kameras und dispose() zur vollständigen GPU-Freigabe.", deliverable: "Single-WebGL-Selector + 3 aktive Zellen" }
            },
            {
                img: "./assets/praxis/miniature_p1.jpg",
                pt: { tag: "04 // VISÃO", short: "OpenCV", title: "Inspeção óptica Cam 4 em tempo real", desc: "Cada peça passa sob o scanner óptico onde OpenCV avalia conformidade (OK / NOK), alimentando a taxa de qualidade do OEE.", deliverable: "Robot POV + Optical Scanner HoughCircles" },
                en: { tag: "04 // VISION", short: "OpenCV", title: "Real-time Cam 4 optical inspection", desc: "Every part rides under the optical scanner where OpenCV checks quality (OK / NOK), feeding live OEE metrics.", deliverable: "Robot POV + HoughCircles Optical Scanner" },
                es: { tag: "04 // VISIÓN", short: "OpenCV", title: "Inspección óptica Cam 4 en tiempo real", desc: "Cada pieza pasa bajo el escáner óptico donde OpenCV evalúa conformidad (OK / NOK) para el OEE.", deliverable: "Robot POV + Escáner óptico HoughCircles" },
                de: { tag: "04 // VISION", short: "OpenCV", title: "Optische Echtzeit-Prüfung mit Cam 4", desc: "Jedes Teil läuft unter dem Scanner durch, wo OpenCV die Qualität (OK / NOK) für den Live-OEE bewertet.", deliverable: "Robot POV + HoughCircles-Scanner" }
            },
            {
                img: "./assets/praxis/miniature_p2.png",
                pt: { tag: "05 // RASTREIO", short: "Histórico", title: "Fila de lotes, métricas e encerramento", desc: "Tabela consolidada de ordens com progresso em tempo real, inspeção OK/NOK, taxa de defeitos e short-close.", deliverable: "Work Order Queue & History em SQLite" },
                en: { tag: "05 // TRACKING", short: "History", title: "Batch queue, quality rates & completion", desc: "Consolidated work-order table with real-time progress bars, OK/NOK counts, fault rate, and short-close reasons.", deliverable: "SQLite Work Order Queue & History" },
                es: { tag: "05 // TRAZABILIDAD", short: "Historial", title: "Cola de lotes, métricas y cierre", desc: "Tabla consolidada de órdenes con progreso en tiempo real, conteo OK/NOK y tasa de defectos.", deliverable: "Cola e historial de órdenes en SQLite" },
                de: { tag: "05 // HISTORIE", short: "Historie", title: "Auftragswarteschlange & Qualitätsrate", desc: "Konsolidierte Auftragstabelle mit Echtzeit-Fortschritt, OK/NOK-Zählung, Fehlerquote und Abschlussstatus.", deliverable: "SQLite-Auftragsqueue & Historie" }
            }
        ]
    },
    vigilia: {
        label: "VIGILIA // UNS",
        icon: "fa-network-wired",
        steps: [
            {
                img: "./assets/vigilia/cover.jpg",
                pt: { tag: "01 // OT_NET", short: "OPC UA", title: "Expondo 4 máquinas via servidores OPC UA", desc: "Nós IEC 62541 isolados (portas 4840–4843) expondo temperatura, vibração, ciclo, peças boas e refugo de cada ativo.", deliverable: "Namespace urn:viraldi:stamping:*" },
                en: { tag: "01 // OT_NET", short: "OPC UA", title: "Exposing 4 assets via OPC UA servers", desc: "Isolated IEC 62541 servers (ports 4840–4843) exposing temperature, vibration, cycle time, good parts, and scrap.", deliverable: "Namespace urn:viraldi:stamping:*" },
                es: { tag: "01 // OT_NET", short: "OPC UA", title: "Exponiendo 4 activos vía servidores OPC UA", desc: "Servidores IEC 62541 aislados (puertos 4840–4843) con temperatura, vibración, ciclo y piezas.", deliverable: "Namespace urn:viraldi:stamping:*" },
                de: { tag: "01 // OT_NET", short: "OPC UA", title: "4 Anlagen über OPC-UA-Server bereitstellen", desc: "Isolierte IEC-62541-Server (Ports 4840–4843) mit Temperatur, Vibration, Zykluszeit und Stückzahlen.", deliverable: "Namespace urn:viraldi:stamping:*" }
            },
            {
                img: "./assets/vigilia/miniature_p1.jpg",
                pt: { tag: "02 // GATEWAY", short: "Edge PLC", title: "Ponte de convergência OT/IT em trilho DIN", desc: "Gateway lê ETH0 (OPC UA), normaliza as tags e protege a rede OT com ACLs e publicação segura em ETH1.", deliverable: "line_01_gw / line_02_gw • LWT armado" },
                en: { tag: "02 // GATEWAY", short: "Edge PLC", title: "DIN-rail OT/IT convergence bridge", desc: "Intermediate gateway reads ETH0 (OPC UA), normalizes tags, and protects the OT network with ACLs and ETH1 uplink.", deliverable: "line_01_gw / line_02_gw • LWT armed" },
                es: { tag: "02 // GATEWAY", short: "Edge PLC", title: "Puente de convergencia OT/IT en riel DIN", desc: "El gateway lee ETH0 (OPC UA), normaliza etiquetas y protege la red OT con ACLs hacia ETH1.", deliverable: "line_01_gw / line_02_gw • LWT activo" },
                de: { tag: "02 // GATEWAY", short: "Edge PLC", title: "DIN-Rail-Konvergenzbrücke OT/IT", desc: "Das Gateway liest ETH0 (OPC UA), normalisiert Tags und schützt das OT-Netz per ACL auf ETH1.", deliverable: "line_01_gw / line_02_gw • LWT aktiv" }
            },
            {
                img: "./assets/vigilia/miniature_p2.png",
                pt: { tag: "03 // PROTOCOLO", short: "Sparkplug B", title: "Payload binário Protobuf leve no fio", desc: "Sparkplug B v3.0 (~182 B por frame) com certificados DBIRTH, DDATA e queda instantânea via DDEATH/NDEATH.", deliverable: "Tópicos spBv1.0/viraldi_stamping/#" },
                en: { tag: "03 // PROTOCOL", short: "Sparkplug B", title: "Lightweight binary Protobuf wire payload", desc: "Sparkplug B v3.0 (~182 B/frame) featuring DBIRTH, DDATA, and instant drop detection via DDEATH/NDEATH.", deliverable: "Topics spBv1.0/viraldi_stamping/#" },
                es: { tag: "03 // PROTOCOLO", short: "Sparkplug B", title: "Carga binaria Protobuf ligera", desc: "Sparkplug B v3.0 (~182 B por trama) con certificados DBIRTH, DDATA y detección DDEATH/NDEATH.", deliverable: "Tópicos spBv1.0/viraldi_stamping/#" },
                de: { tag: "03 // PROTOKOLL", short: "Sparkplug B", title: "Schlanke binäre Protobuf-Nutzlast", desc: "Sparkplug B v3.0 (~182 B/Frame) mit DBIRTH, DDATA und sofortiger Ausfallerkennung per DDEATH/NDEATH.", deliverable: "Topics spBv1.0/viraldi_stamping/#" }
            },
            {
                img: "./assets/vigilia/miniature_p3.jpg",
                pt: { tag: "04 // ANALYTICS", short: "OEE & ML", title: "Detecção multivariada Z-Score e paradas", desc: "Cálculo ao vivo de OEE (Disponibilidade × Performance × Qualidade) e desvios antes que virem falha crítica.", deliverable: "Score Z-Score + Override de auditoria" },
                en: { tag: "04 // ANALYTICS", short: "OEE & ML", title: "Multivariate Z-Score drift & downtime", desc: "Live OEE calculation (Availability × Performance × Quality) catching anomalies before critical breakdown.", deliverable: "Z-Score Model + Audit override" },
                es: { tag: "04 // ANALÍTICA", short: "OEE & ML", title: "Detección multivariada Z-Score y paradas", desc: "Cálculo OEE en tiempo real detectando anomalías antes de una falla crítica.", deliverable: "Modelo Z-Score + Auditoría" },
                de: { tag: "04 // ANALYSE", short: "OEE & ML", title: "Multivariate Z-Score-Erkennung & Stillstände", desc: "Live-OEE-Berechnung (Verfügbarkeit × Leistung × Qualität) zur Früherkennung vor Totalausfall.", deliverable: "Z-Score-Modell + Audit-Override" }
            },
            {
                img: "./assets/vigilia/miniature_p4.jpg",
                pt: { tag: "05 // IHM WEB", short: "Dashboard", title: "Painel multi-idioma com 4 abas operacionais", desc: "Interface unificada de Telemetria, OEE & ML, Digital Twin e Gateway HMI com controle de sessão.", deliverable: "Plataforma completa PT/EN/ES/DE" },
                en: { tag: "05 // WEB HMI", short: "Dashboard", title: "Multi-language 4-tab operational HMI", desc: "Unified Telemetry, OEE & ML, Digital Twin, and Gateway HMI interface with session auth.", deliverable: "Full PT/EN/ES/DE platform" },
                es: { tag: "05 // HMI WEB", short: "Dashboard", title: "Panel multi-idioma con 4 pestañas", desc: "Interfaz unificada de Telemetría, OEE & ML, Gemelo Digital y Gateway HMI.", deliverable: "Plataforma completa PT/EN/ES/DE" },
                de: { tag: "05 // WEB-HMI", short: "Dashboard", title: "Mehrsprachige 4-Tab-HMI-Oberfläche", desc: "Einheitliches Dashboard für Telemetrie, OEE & ML, Digital Twin und Gateway-HMI.", deliverable: "Plattform in PT/EN/ES/DE" }
            }
        ]
    },
    praescio: {
        label: "PRAESCIO",
        icon: "fa-brain",
        steps: [
            {
                img: "./assets/praescio/cover.jpg",
                pt: { tag: "01 // CONCEITO", short: "Ideia", title: "Survival horror industrial com IA adaptativa", desc: "Jogo 2D top-down onde o inimigo coleta hábitos reais do jogador para antecipar rotas e emboscadas.", deliverable: "GDD + Base Python & Pygame" },
                en: { tag: "01 // CONCEPT", short: "Idea", title: "Industrial survival horror with adaptive AI", desc: "2D top-down game where the hunter learns actual player habits to anticipate routes and ambushes.", deliverable: "GDD + Python & Pygame core" },
                es: { tag: "01 // CONCEPTO", short: "Idea", title: "Survival horror industrial con IA adaptativa", desc: "Juego 2D top-down donde el enemigo aprende tus hábitos reales para anticipar rutas.", deliverable: "GDD + Base Python & Pygame" },
                de: { tag: "01 // KONZEPT", short: "Idee", title: "Industrie-Survival-Horror mit adaptiver KI", desc: "2D-Top-Down-Spiel, bei dem der Gegner echte Gewohnheiten lernt, um Routen vorherzusehen.", deliverable: "GDD + Python & Pygame-Basis" }
            },
            {
                img: "./assets/praescio/miniature_p1.jpg",
                pt: { tag: "02 // MAPA & LUZ", short: "Cenário", title: "Setores críticos e iluminação dinâmica", desc: "Complexo industrial com gerador G1, câmeras CFTV, dutos de ventilação e feixe de lanterna com tensão visual.", deliverable: "Mapa 2D top-down + HUD imersivo" },
                en: { tag: "02 // MAP & LIGHT", short: "World", title: "Critical sectors & dynamic lighting", desc: "Industrial facility featuring Generator G1, CCTV room, air vents, and dynamic flashlight cone.", deliverable: "2D top-down map + Immersive HUD" },
                es: { tag: "02 // MAPA Y LUZ", short: "Escenario", title: "Sectores críticos e iluminación dinámica", desc: "Complejo industrial con generador G1, cámaras CCTV, ductos y linterna dinámica.", deliverable: "Mapa 2D + HUD inmersivo" },
                de: { tag: "02 // KARTE & LICHT", short: "Szenario", title: "Kritische Sektoren & dynamisches Licht", desc: "Industrieanlage mit Generator G1, CCTV-Raum, Lüftungsschächten und Taschenlampenkegel.", deliverable: "2D-Top-Down-Karte + HUD" }
            },
            {
                img: "./assets/praescio/miniature_p2.jpg",
                pt: { tag: "03 // TELEMETRIA", short: "Sensores", title: "Captura comportamental em tempo real", desc: "Instrumentação das decisões do jogador formando vetores contínuos de telemetria comportamental.", deliverable: "Buffer de eventos em memória volátil" },
                en: { tag: "03 // TELEMETRY", short: "Sensors", title: "Real-time behavioral capture", desc: "Instrumenting player choices (flashlight, generator, vents, CCTV) into continuous telemetry vectors.", deliverable: "Volatile memory event buffer" },
                es: { tag: "03 // TELEMETRÍA", short: "Sensores", title: "Captura conductual en tiempo real", desc: "Instrumentación de decisiones del jugador formando vectores continuos de telemetría.", deliverable: "Buffer de eventos volátil" },
                de: { tag: "03 // TELEMETRIE", short: "Sensoren", title: "Echtzeit-Verhaltenserfassung", desc: "Erfassung aller Spieleraktionen als kontinuierliche Telemetrievektoren.", deliverable: "Flüchtiger Event-Speicherpuffer" }
            },
            {
                img: "./assets/praescio/miniature_p3.jpg",
                pt: { tag: "04 // DUAL-AI", short: "MLP", title: "Rede Neural recalculando contra-ataques", desc: "O preditor ajusta pesos a cada ação, elevando a probabilidade de emboscadas nos setores mais frequentados.", deliverable: "Simulador interativo no Sandbox" },
                en: { tag: "04 // DUAL-AI", short: "MLP", title: "Neural Net recalculating counter-moves", desc: "The predictor shifts weights after each action, increasing ambush odds in overused sectors.", deliverable: "Interactive Sandbox Simulator" },
                es: { tag: "04 // DUAL-AI", short: "MLP", title: "Red Neuronal recalculando emboscadas", desc: "El predictor ajusta pesos tras cada acción, aumentando la amenaza en sectores repetidos.", deliverable: "Simulador interactivo en Sandbox" },
                de: { tag: "04 // DUAL-AI", short: "MLP", title: "Neuronales Netz berechnet Gegenmaßnahmen", desc: "Der Prädiktor passt Gewichte nach jeder Aktion an und erhöht Hinterhalt-Chancen.", deliverable: "Interaktiver Sandbox-Simulator" }
            },
            {
                img: "./assets/praescio/miniature_p4.jpg",
                pt: { tag: "05 // RELEASE", short: "Build", title: "Publicação contínua no GitHub Releases", desc: "Versão jogável com botão direto de instalação no portfólio enquanto novas mecânicas evoluem.", deliverable: "Builds públicas no GitHub Releases" },
                en: { tag: "05 // RELEASE", short: "Build", title: "Continuous builds on GitHub Releases", desc: "Playable release linked directly to the Install button while new mechanics keep evolving.", deliverable: "Public GitHub Releases builds" },
                es: { tag: "05 // RELEASE", short: "Build", title: "Publicación continua en GitHub Releases", desc: "Versión jugable con botón de instalación directa mientras siguen las mejoras.", deliverable: "Builds públicas en GitHub Releases" },
                de: { tag: "05 // RELEASE", short: "Build", title: "Laufende Builds auf GitHub Releases", desc: "Spielbare Version direkt über den Install-Button verlinkt.", deliverable: "Öffentliche GitHub-Releases" }
            }
        ]
    },
    engine_monitoring: {
        label: "Motor MQTT",
        icon: "fa-microchip",
        steps: [
            {
                img: "./assets/engine_monitoring/cover.jpg",
                pt: { tag: "01 // ESCOPO", short: "Problema", title: "Supervisão de motor industrial no CentroWEG", desc: "Monitorar temperatura e vibração em bancada para identificar sobrecarga antes da falha.", deliverable: "Documentação técnica + Arquitetura IoT" },
                en: { tag: "01 // SCOPE", short: "Problem", title: "Industrial motor supervision at CentroWEG", desc: "Monitoring temperature and vibration on a test bench to catch overload before failure.", deliverable: "Technical docs + IoT Architecture" },
                es: { tag: "01 // ALCANCE", short: "Problema", title: "Supervisión de motor en CentroWEG", desc: "Monitoreo de temperatura y vibración para detectar sobrecargas antes de la falla.", deliverable: "Documentación técnica + Arquitectura IoT" },
                de: { tag: "01 // KONZEPT", short: "Problem", title: "Industriemotor-Überwachung am CentroWEG", desc: "Erfassung von Temperatur und Vibration zur Früherkennung von Überlast.", deliverable: "Technische Doku + IoT-Architektur" }
            },
            {
                img: "./assets/engine_monitoring/miniature_p2.png",
                pt: { tag: "02 // HARDWARE", short: "ESP32", title: "Prototipagem eletrônica no Wokwi", desc: "Sensores, display LCD, alertas e firmware C++ no ESP32 validados em simulação.", deliverable: "Esquemático funcional + Firmware C++" },
                en: { tag: "02 // HARDWARE", short: "ESP32", title: "Electronic prototyping in Wokwi", desc: "Sensors, LCD display, alerts, and embedded C++ firmware validated in simulation.", deliverable: "Working schematic + C++ Firmware" },
                es: { tag: "02 // HARDWARE", short: "ESP32", title: "Prototipado electrónico en Wokwi", desc: "Sensores, LCD, alertas y firmware C++ en ESP32 validados en simulación.", deliverable: "Esquema funcional + Firmware C++" },
                de: { tag: "02 // HARDWARE", short: "ESP32", title: "Elektronik-Prototyping in Wokwi", desc: "Sensoren, LCD-Display, Warnungen und C++-Firmware auf ESP32 simuliert.", deliverable: "Schaltplan + C++-Firmware" }
            },
            {
                img: "./assets/engine_monitoring/miniature_p1.png",
                pt: { tag: "03 // PROTOCOLO", short: "MQTT", title: "Telemetria via broker HiveMQ", desc: "Tópicos JSON leves publicando RPM, temperatura e vibração em tempo real.", deliverable: "Tópico factory/motor01 • QoS" },
                en: { tag: "03 // PROTOCOL", short: "MQTT", title: "Telemetry over HiveMQ broker", desc: "Lightweight JSON topics streaming RPM, temperature, and vibration in real time.", deliverable: "Topic factory/motor01 • QoS" },
                es: { tag: "03 // PROTOCOLO", short: "MQTT", title: "Telemetría vía broker HiveMQ", desc: "Tópicos JSON ligeros publicando RPM, temperatura y vibración en vivo.", deliverable: "Tópico factory/motor01 • QoS" },
                de: { tag: "03 // PROTOKOLL", short: "MQTT", title: "Telemetrie über HiveMQ-Broker", desc: "Schlanke JSON-Topics für RPM, Temperatur und Vibration in Echtzeit.", deliverable: "Topic factory/motor01 • QoS" }
            },
            {
                img: "./assets/engine_monitoring/miniature_p3.png",
                pt: { tag: "04 // BACKEND", short: "Java", title: "Recepção e lógica em Java", desc: "Aplicação consumidora tratando pacotes MQTT, sinalizando estados nominais/críticos e histórico.", deliverable: "Cliente Java integrado ao broker" },
                en: { tag: "04 // BACKEND", short: "Java", title: "MQTT consumer & alert logic in Java", desc: "Backend app parsing broker packets, flagging nominal/critical states, and logging history.", deliverable: "Java broker consumer client" },
                es: { tag: "04 // BACKEND", short: "Java", title: "Consumo y lógica en Java", desc: "Aplicación consumidora tratando paquetes MQTT y estados nominal/crítico.", deliverable: "Cliente Java integrado al broker" },
                de: { tag: "04 // BACKEND", short: "Java", title: "MQTT-Verarbeitung & Alarmlogik in Java", desc: "Backend-Anwendung wertet Pakete aus und erkennt Nominal-/Kritisch-Zustände.", deliverable: "Java-MQTT-Client" }
            },
            {
                img: "./assets/engine_monitoring/miniature_p4.png",
                pt: { tag: "05 // ENTREGA", short: "Documentado", title: "Relatório técnico e simulador web", desc: "Finalizado com PDF técnico de sala de aula e reproduzido no portfólio com motor interativo ao vivo.", deliverable: "PDF no card + Lab Motor 2D/3D" },
                en: { tag: "05 // DELIVERY", short: "Documented", title: "Technical report & live web simulator", desc: "Delivered with classroom technical PDF and recreated in the portfolio with a live 2D/3D motor.", deliverable: "PDF on card + Live 2D/3D Lab" },
                es: { tag: "05 // ENTREGA", short: "Documentado", title: "Informe técnico y simulador web", desc: "Entregado con PDF técnico y recreado en el portafolio con motor interactivo.", deliverable: "PDF en tarjeta + Lab 2D/3D" },
                de: { tag: "05 // ABGABE", short: "Dokumentiert", title: "Technischer Bericht & Web-Simulator", desc: "Mit technischem PDF abgeschlossen und im Portfolio als Live-2D/3D-Motor umgesetzt.", deliverable: "PDF in Karte + Live-2D/3D-Labor" }
            }
        ]
    }
};

let activeBuildProj = "nexus";
let activeBuildStep = 0;
let buildPlayTimer = null;
let buildChapterObserver = null;

function selectBuildProject(projId, fromScroll = false) {
    if (!buildLogData[projId]) return;
    if (fromScroll && projId === activeBuildProj) return;
    // Always pause/clear active "Evoluir" timer when switching project (including via scroll!)
    stopBuildPlay();
    activeBuildProj = projId;
    activeBuildStep = 0;
    if (!fromScroll) playSfx("buildProject", projId);
    renderBuildLog(true);
    if (!fromScroll) {
        const ch = document.getElementById(`bl-ch-${projId}`);
        if (ch) ch.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
    }
}

function selectBuildStep(idx, userClick = true) {
    const proj = buildLogData[activeBuildProj];
    if (!proj) return;
    activeBuildStep = Math.max(0, Math.min(proj.steps.length - 1, idx));
    if (userClick) {
        window._blManualMode = true;
        stopBuildPlay();
        playSfx("buildStep", activeBuildStep);
    }
    renderBuildLog();
}

function stepBuildLog(delta) {
    const proj = buildLogData[activeBuildProj];
    if (!proj) return;
    selectBuildStep((activeBuildStep + delta + proj.steps.length) % proj.steps.length, true);
}

function stopBuildPlay() {
    if (buildPlayTimer) { clearInterval(buildPlayTimer); buildPlayTimer = null; }
    const ui = uiStrings[currentLang] || uiStrings.pt;
    const playBtn = document.getElementById("bl-play-btn");
    if (playBtn) playBtn.innerHTML = `<i class="fa-solid fa-play"></i> <span>${ui.blPlay || "Evoluir"}</span>`;
}

function toggleBuildPlay() {
    const ui = uiStrings[currentLang] || uiStrings.pt;
    if (buildPlayTimer) { stopBuildPlay(); playSfx("closeModal"); return; }
    const proj = buildLogData[activeBuildProj];
    if (!proj) return;
    playSfx("buildPlay");
    if (activeBuildStep >= proj.steps.length - 1) activeBuildStep = 0;
    renderBuildLog();

    const playBtn = document.getElementById("bl-play-btn");
    if (playBtn) playBtn.innerHTML = `<i class="fa-solid fa-pause"></i> <span>${ui.blPause || "Pausar"}</span>`;

    buildPlayTimer = setInterval(() => {
        if (activeBuildStep < proj.steps.length - 1) {
            activeBuildStep++;
            playSfx("buildStep", activeBuildStep);
            renderBuildLog();
        } else {
            stopBuildPlay();
            playSfx("buildDone");
        }
    }, 1750);
}

function initBuildChapterObserver() {
    if (buildChapterObserver) { buildChapterObserver.disconnect(); buildChapterObserver = null; }
    if (!("IntersectionObserver" in window)) return;
    const chapters = document.querySelectorAll("#bl-chapters-track .bl-chapter");
    if (!chapters.length) return;

    buildChapterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const pid = entry.target.getAttribute("data-bl-chapter");
                if (pid) selectBuildProject(pid, true);
            }
        });
    }, { rootMargin: "-35% 0px -35% 0px", threshold: 0.05 });

    chapters.forEach(ch => buildChapterObserver.observe(ch));
}

function renderBuildLog(animateWipe = false) {
    const orbitalEl = document.getElementById("bl-orbital-wrap");
    const mobileTabsEl = document.getElementById("bl-mobile-tabs");
    const subEl = document.getElementById("bl-subcontrols");
    const trackEl = document.getElementById("bl-chapters-track");
    if (!orbitalEl || !subEl || !trackEl) return;

    const ui = uiStrings[currentLang] || uiStrings.en;
    const ids = Object.keys(buildLogData);
    const proj = buildLogData[activeBuildProj] || buildLogData.nexus;
    const rawStep = proj.steps[activeBuildStep] || proj.steps[0];
    const step = rawStep[currentLang] || rawStep.en;

    // 1. Mobile quick-tab bar
    if (mobileTabsEl) {
        mobileTabsEl.innerHTML = ids.map(id => {
            const item = buildLogData[id];
            return `<button type="button" class="bl-ch-step-chip ${id === activeBuildProj ? "active" : ""}" onclick="selectBuildProject('${id}')"><i class="fa-solid ${item.icon}"></i> ${item.label.split("//")[0].trim()}</button>`;
        }).join("");
    }

    // 2. Orbital Mesh SVG + 7 positioned nodes + central 16:9 preview viewer
    const cx = 50, cy = 50, rx = 41, ry = 39;
    const spokes = [];
    const nodesHtml = ids.map((id, idx) => {
        const item = buildLogData[id];
        const angle = (Math.PI * 2 * idx) / ids.length - Math.PI / 2;
        const x = cx + Math.cos(angle) * rx;
        const y = cy + Math.sin(angle) * ry;
        const isOn = id === activeBuildProj;
        spokes.push(`<line class="bl-orbit-spoke ${isOn ? "is-active" : ""}" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`);
        return `
            <button type="button" class="bl-orbit-node ${isOn ? "active" : ""}" style="left:${x.toFixed(1)}%; top:${y.toFixed(1)}%;" onclick="selectBuildProject('${id}')" title="${item.label}" aria-label="${item.label}">
                <i class="fa-solid ${item.icon}"></i>
            </button>
        `;
    }).join("");

    orbitalEl.innerHTML = `
        <svg class="bl-orbital-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse class="bl-orbit-ring" cx="50" cy="50" rx="${rx}" ry="${ry}"/>
            ${spokes.join("")}
        </svg>
        ${nodesHtml}
        <div class="bl-center-viewer ${animateWipe ? "is-wiping" : ""}" id="bl-center-viewer" onclick="openImageLightbox('${rawStep.img}')">
            <img src="${rawStep.img}" alt="${step.title}" loading="lazy" decoding="async">
            <span class="bl-stage-badge">${step.tag}</span>
        </div>
    `;
    if (animateWipe) {
        requestAnimationFrame(() => {
            const v = document.getElementById("bl-center-viewer");
            if (v) v.classList.remove("is-wiping");
        });
    }

    // 3. Compact 5 sub-step controls + active step caption
    const pillsHtml = proj.steps.map((_, idx) => {
        const cls = idx === activeBuildStep ? "active" : idx < activeBuildStep ? "done" : "";
        return `<button type="button" class="bl-step-dot-btn ${cls}" onclick="selectBuildStep(${idx})" aria-label="Step ${idx + 1}">${idx + 1}</button>`;
    }).join("");

    subEl.innerHTML = `
        <div class="bl-sub-top">
            <span class="bl-phase-kicker">${proj.label} · ${ui.blStepOf || "STEP"} 0${activeBuildStep + 1} / 0${proj.steps.length}</span>
            <div class="bl-step-pills">${pillsHtml}</div>
        </div>
        <div class="bl-active-step-copy">
            <strong>${step.title}</strong>
            <p>${step.desc}</p>
            <span class="bl-deliverable-box"><i class="fa-solid fa-cube"></i> ${step.deliverable}</span>
        </div>
    `;

    // 4. Right track: 7 chapters (rendered once, then toggled active for smooth scroll!)
    if (trackEl.children.length !== ids.length) {
        trackEl.innerHTML = ids.map((id, pIdx) => {
            const item = buildLogData[id];
            const firstStep = item.steps[0][currentLang] || item.steps[0].en;
            const chipsHtml = item.steps.map((sRaw, sIdx) => {
                const s = sRaw[currentLang] || sRaw.en;
                return `<button type="button" class="bl-ch-step-chip" data-bl-chip="${id}:${sIdx}" onclick="selectBuildProject('${id}'); selectBuildStep(${sIdx}, true);">0${sIdx + 1} · ${s.short}</button>`;
            }).join("");
            return `
                <article class="bl-chapter ${id === activeBuildProj ? "is-active" : ""}" id="bl-ch-${id}" data-bl-chapter="${id}">
                    <span class="bl-ch-kicker"><i class="fa-solid ${item.icon}"></i> 0${pIdx + 1} / 0${ids.length} · ${item.label}</span>
                    <h3 class="bl-ch-title">${firstStep.title}</h3>
                    <p class="eco-detail-desc">${firstStep.desc}</p>
                    <div class="bl-ch-steps-list">${chipsHtml}</div>
                    <div class="eco-detail-actions">
                        <button type="button" class="open-card-btn" onclick="openProject('${id}')">${ui.btnInspect} <i class="fa-solid fa-arrow-right"></i></button>
                    </div>
                </article>
            `;
        }).join("");
        initBuildChapterObserver();
    } else {
        trackEl.querySelectorAll(".bl-chapter").forEach(el => {
            el.classList.toggle("is-active", el.getAttribute("data-bl-chapter") === activeBuildProj);
        });
        trackEl.querySelectorAll("[data-bl-chip]").forEach(el => {
            el.classList.toggle("active", el.getAttribute("data-bl-chip") === `${activeBuildProj}:${activeBuildStep}`);
        });
    }
}

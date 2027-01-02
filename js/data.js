const projectsData = [
    {
        id: "engine_monitoring",
        category: "iot",
        date: "Fev. 2026",
        statusKey: "statusComplete",
        icon: "fa-microchip",
        tags: ["ESP32", "C++", "Java", "MQTT", "HiveMQ", "IIoT", "Telemetria"],
        github: "https://github.com/mateusscavalheiro-afk/PROVA2_MONITORAMENTO_DE_MOTOR",
        demo: "https://wokwi.com/projects/456836244021857281",
        docs: {
            default: "./assets/engine_monitoring/Engine_Monitoring_Project.pdf"
        },
        cover: "./assets/engine_monitoring/cover.jpg",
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
        category: "ai",
        date: "Set. 2026",
        statusKey: "statusIncomplete",
        icon: "fa-brain",
        tags: ["Python", "Pygame", "Machine Learning", "Rede Neural (MLP)", "Telemetria"],
        github: "https://github.com/mateusdossantoscavalheiro-sudo/PRAESCIO.git",
        demo: "",
        install: "https://github.com/mateusdossantoscavalheiro-sudo/PRAESCIO/releases",
        docs: {
            default: ""
        },
        cover: "./assets/praescio/cover.jpg",
        images: [
            "./assets/praescio/miniature_p1.jpg",
            "./assets/praescio/miniature_p2.jpg",
            "./assets/praescio/miniature_p3.jpg",
            "./assets/praescio/miniature_p4.jpg",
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
    },
    {
        id: "vigilia",
        category: "iot",
        date: "Dez. 2026",
        statusKey: "statusComplete",
        icon: "fa-network-wired",
        tags: ["UNS", "OPC UA", "Sparkplug B", "Protobuf", "ISA-95", "OEE & ML", "Digital Twin"],
        github: "https://github.com/mateusdossantoscavalheiro-sudo/VIGILIA",
        demo: "",
        docs: {
            default: ""
        },
        cover: "./assets/vigilia/cover.jpg",
        images: [
            "./assets/vigilia/miniature_p1.jpg",
            "./assets/vigilia/miniature_p2.png",
            "./assets/vigilia/miniature_p3.jpg",
            "./assets/vigilia/miniature_p4.jpg",
            "./assets/vigilia/miniature_p5.png"
        ],
        pt: {
            title: "VIGILIA // UNS",
            subtitle: "Unified Namespace • OPC UA • Sparkplug B",
            platform: "ISA-95 • Edge Gateway • OPC UA & MQTT SpB",
            desc: "Plataforma industrial de convergência OT/IT baseada em Unified Namespace (viraldi_stamping). Integra servidores OPC UA (IEC 62541), gateway Edge DIN-Rail com Sparkplug B v3.0 (Protobuf/LWT), análise de OEE, detecção de anomalias via Z-Score multivariado, Digital Twin e controle de acesso autenticado."
        },
        en: {
            title: "VIGILIA // UNS",
            subtitle: "Unified Namespace • OPC UA • Sparkplug B",
            platform: "ISA-95 • Edge Gateway • OPC UA & MQTT SpB",
            desc: "Industrial OT/IT convergence platform built around a Unified Namespace (viraldi_stamping). Bridges OPC UA servers (IEC 62541) through a DIN-Rail Edge Gateway publishing MQTT Sparkplug B v3.0 (Protobuf/LWT), featuring live OEE & Pareto losses, multivariate Z-Score ML anomaly detection, Digital Twin, and role-based auth."
        },
        es: {
            title: "VIGILIA // UNS",
            subtitle: "Unified Namespace • OPC UA • Sparkplug B",
            platform: "ISA-95 • Edge Gateway • OPC UA & MQTT SpB",
            desc: "Plataforma industrial de convergencia OT/IT basada en Unified Namespace (viraldi_stamping). Conecta servidores OPC UA (IEC 62541) mediante Edge Gateway DIN-Rail con Sparkplug B v3.0 (Protobuf/LWT), OEE en tiempo real, detección de anomalías Z-Score, Digital Twin y autenticación."
        },
        de: {
            title: "VIGILIA // UNS",
            subtitle: "Unified Namespace • OPC UA • Sparkplug B",
            platform: "ISA-95 • Edge Gateway • OPC UA & MQTT SpB",
            desc: "Industrielle OT/IT-Konvergenzplattform auf Basis eines Unified Namespace (viraldi_stamping). Verbindet OPC-UA-Server (IEC 62541) über ein DIN-Rail-Edge-Gateway mit Sparkplug B v3.0 (Protobuf/LWT), Live-OEE, multivariater Z-Score-Anomalieerkennung, Digital Twin und Authentifizierung."
        }
    },
    {
        id: "praxis",
        category: "iot",
        date: "Dez. 2026",
        statusKey: "statusComplete",
        icon: "fa-robot",
        tags: ["MES Level 3", "C# / .NET 8", "Three.js / WebGL", "OpenCV", "FastAPI", "SQLite", "PackML", "Sparkplug B"],
        github: "https://github.com/mateusdossantoscavalheiro-sudo/PRAXIS",
        demo: "",
        docs: {
            default: ""
        },
        cover: "./assets/praxis/cover.jpg",
        images: [
            "./assets/praxis/miniature_p1.jpg",
            "./assets/praxis/miniature_p2.png",
            "./assets/praxis/miniature_p3.jpg",
            "./assets/praxis/miniature_p4.jpg",
            "./assets/praxis/miniature_p5.jpg"
        ],
        pt: {
            title: "PRAXIS // MES 3D",
            subtitle: "MES Level 3 • Digital Twin 3D • OpenCV",
            platform: "FastAPI (:8003) • C# .NET 8 (WS :5050) • Three.js (:5173) • OpenCV (:8002)",
            desc: "Contraparte de execução do VIGILIA (Viraldi Estamparia): um MES em malha fechada (ISA-95 / IEC 62443) que transforma ordens de produção em manufatura simulada. Integra OT Engine em C# a 20 Hz, supervisão PackML sobre os mesmos ativos industriais (cnc_01, conveyor_01, press_01, robot_01), Gêmeo Digital 3D sob demanda em Three.js (6-DOF IK) e inspeção óptica real via OpenCV CPU."
        },
        en: {
            title: "PRAXIS // MES 3D",
            subtitle: "MES Level 3 • 3D Digital Twin • OpenCV",
            platform: "FastAPI (:8003) • C# .NET 8 (WS :5050) • Three.js (:5173) • OpenCV (:8002)",
            desc: "Execution counterpart to VIGILIA (Viraldi Estamparia): a closed-loop MES (ISA-95 / IEC 62443) that turns production orders into simulated manufacturing. Integrates a 20 Hz C# OT Engine, PackML supervision over the same industrial assets (cnc_01, conveyor_01, press_01, robot_01), an on-demand Three.js 3D Digital Twin (6-DOF IK), and real OpenCV CPU optical inspection."
        },
        es: {
            title: "PRAXIS // MES 3D",
            subtitle: "MES Level 3 • Gemelo Digital 3D • OpenCV",
            platform: "FastAPI (:8003) • C# .NET 8 (WS :5050) • Three.js (:5173) • OpenCV (:8002)",
            desc: "Contraparte de ejecución de VIGILIA (Viraldi Estamparia): un MES en lazo cerrado (ISA-95 / IEC 62443) que convierte órdenes de producción en manufactura simulada. Integra motor OT en C# a 20 Hz, supervisión PackML sobre los mismos activos (cnc_01, conveyor_01, press_01, robot_01), Gemelo Digital 3D en Three.js (6-DOF IK) e inspección óptica real con OpenCV CPU."
        },
        de: {
            title: "PRAXIS // MES 3D",
            subtitle: "MES Level 3 • 3D Digital Twin • OpenCV",
            platform: "FastAPI (:8003) • C# .NET 8 (WS :5050) • Three.js (:5173) • OpenCV (:8002)",
            desc: "Ausführungs-Gegenstück zu VIGILIA (Viraldi Estamparia): ein geschlossenes MES (ISA-95 / IEC 62443), das Fertigungsaufträge in simulierte Produktion umwandelt. Mit 20-Hz-C#-OT-Engine, PackML-Steuerung derselben Anlagen (cnc_01, conveyor_01, press_01, robot_01), On-Demand-3D-Digital-Twin in Three.js (6-DOF IK) und echter OpenCV-CPU-Inspektion."
        }
    },
    {
        id: "aether",
        category: "iot",
        date: "Dez. 2026",
        statusKey: "statusComplete",
        icon: "fa-screwdriver-wrench",
        tags: ["CMMS", "FMEA / RPN", "MTBF / MTTR", "FastAPI", "SQLite WAL", "Sparkplug B", "Argon2id", "Docker"],
        github: "https://github.com/mateusdossantoscavalheiro-sudo/AETHER",
        demo: "",
        docs: {
            default: ""
        },
        cover: "./assets/aether/cover.jpg",
        images: [
            "./assets/aether/miniature_p1.png",
            "./assets/aether/miniature_p2.png",
            "./assets/aether/miniature_p3.png",
            "./assets/aether/miniature_p4.png",
            "./assets/aether/miniature_p5.png"
        ],
        pt: {
            title: "AETHER // CMMS",
            subtitle: "CMMS • FMEA Engine • Confiabilidade",
            platform: "Python (FastAPI) • SQLite WAL • MQTT SpB • Docker",
            desc: "Camada de manutenção e confiabilidade do ecossistema Viraldi Estamparia. Escuta anomalias de ML (score ≥ 80), falhas DDATA e quedas DDEATH do VIGILIA via Sparkplug B, abrindo Ordens de Manutenção (MWOs) priorizadas com diagnóstico FMEA/RPN, checklist técnico, controle de estoque crítico e KPIs MTBF, MTTR e Disponibilidade Inerente (Ai)."
        },
        en: {
            title: "AETHER // CMMS",
            subtitle: "CMMS • FMEA Engine • Reliability",
            platform: "Python (FastAPI) • SQLite WAL • MQTT SpB • Docker",
            desc: "Maintenance and reliability layer for the Viraldi Estamparia ecosystem. Listens to VIGILIA ML anomalies (score ≥ 80), DDATA faults, and DDEATH disconnects over Sparkplug B to auto-open prioritized Maintenance Work Orders (MWOs) with FMEA/RPN diagnostics, technician checklists, spare parts tracking, and live MTBF/MTTR/Ai KPIs."
        },
        es: {
            title: "AETHER // CMMS",
            subtitle: "CMMS • Motor FMEA • Confiabilidad",
            platform: "Python (FastAPI) • SQLite WAL • MQTT SpB • Docker",
            desc: "Capa de mantenimiento y confiabilidad del ecosistema Viraldi Estamparia. Escucha anomalías ML (score ≥ 80), fallas DDATA y desconexiones DDEATH de VIGILIA vía Sparkplug B, abriendo órdenes de mantenimiento (MWOs) priorizadas con diagnóstico FMEA/RPN, checklist técnico, inventario crítico e indicadores MTBF/MTTR/Ai."
        },
        de: {
            title: "AETHER // CMMS",
            subtitle: "CMMS • FMEA-Engine • Zuverlässigkeit",
            platform: "Python (FastAPI) • SQLite WAL • MQTT SpB • Docker",
            desc: "Instandhaltungs- und Zuverlässigkeitsschicht für das Viraldi-Estamparia-Ökosystem. Verarbeitet ML-Anomalien (Score ≥ 80), DDATA-Fehler und DDEATH-Abbrüche von VIGILIA über Sparkplug B, öffnet priorisierte Instandhaltungsaufträge (MWOs) mit FMEA/RPN-Diagnose, Checklisten, Ersatzteillager und MTBF/MTTR/Ai-Kennzahlen."
        }
    },
    {
        id: "vectis",
        category: "iot",
        date: "Dez. 2026",
        statusKey: "statusComplete",
        icon: "fa-bolt",
        tags: ["ISO 50001", "ANEEL REN 1000", "FastAPI", "MQTT Load Shed", "Power Factor", "Capacitor Bank", "SQLite WAL", "Docker"],
        github: "https://github.com/mateusdossantoscavalheiro-sudo/VECTIS",
        demo: "",
        docs: {
            default: ""
        },
        cover: "./assets/vectis/cover.jpg",
        images: [
            "./assets/vectis/miniature_p1.png",
            "./assets/vectis/miniature_p2.png",
            "./assets/vectis/miniature_p3.png",
            "./assets/vectis/miniature_p4.png",
            "./assets/vectis/miniature_p5.png"
        ],
        pt: {
            title: "VECTIS // EMS",
            subtitle: "ISO 50001 • Demanda ANEEL • Power Quality",
            platform: "Python (FastAPI) • SQLite WAL • MQTT SpB • Docker",
            desc: "Sistema de Gestão de Energia (EMS) da trinca realmente integrada Viraldi Estamparia junto a VIGILIA e AETHER. Lê os estados reais dos ativos via VIGILIA, projeta a janela de demanda de 15 min (ANEEL REN 1000/2021), calcula triângulo de potências e banco de capacitores (kVAR), executa corte/religamento seletivo automático (SHED/RESTORE via MQTT) e calcula ROI de motores IE1→IE5."
        },
        en: {
            title: "VECTIS // EMS",
            subtitle: "ISO 50001 • ANEEL Demand • Power Quality",
            platform: "Python (FastAPI) • SQLite WAL • MQTT SpB • Docker",
            desc: "Energy Management System (EMS) inside the live-integrated Viraldi Stamping trilogy alongside VIGILIA and AETHER. Syncs real machine states from VIGILIA, forecasts 15-min billing windows (ANEEL REN 1000/2021), models the power triangle & capacitor bank (kVAR), dispatches automatic MQTT load shedding (SHED/RESTORE), and computes IE1→IE5 motor ROI."
        },
        es: {
            title: "VECTIS // EMS",
            subtitle: "ISO 50001 • Demanda ANEEL • Power Quality",
            platform: "Python (FastAPI) • SQLite WAL • MQTT SpB • Docker",
            desc: "Sistema de Gestión de Energía (EMS) de la trinidad realmente integrada Viraldi Estamparia junto a VIGILIA y AETHER. Lee estados reales desde VIGILIA, proyecta la ventana de demanda de 15 min (ANEEL REN 1000/2021), modela triángulo de potencias y banco de capacitores (kVAR), ejecuta SHED/RESTORE automático vía MQTT y calcula ROI IE1→IE5."
        },
        de: {
            title: "VECTIS // EMS",
            subtitle: "ISO 50001 • ANEEL-Bedarf • Netzqualität",
            platform: "Python (FastAPI) • SQLite WAL • MQTT SpB • Docker",
            desc: "Energiemanagementsystem (EMS) der live integrierten Viraldi-Stanz-Trilogie mit VIGILIA und AETHER. Synchronisiert Anlagenzustände von VIGILIA, prognostiziert 15-Min-Lastfenster (ANEEL REN 1000/2021), simuliert Leistungsdreieck & Kondensatorbank (kVAR), schaltet Lasten per MQTT (SHED/RESTORE) und berechnet IE1→IE5-ROI."
        }
    },
    {
        id: "nexus",
        category: "iot",
        date: "Dez. 2026",
        statusKey: "statusComplete",
        icon: "fa-layer-group",
        tags: ["ISA-95 L4", "IEC 62264", "APS", "IATF 16949", "FastAPI", "SQLite WAL", "PackML ABORT", "Argon2id"],
        github: "https://github.com/mateusdossantoscavalheiro-sudo/NEXUS",
        demo: "",
        docs: {
            default: ""
        },
        cover: "./assets/nexus/cover.jpg",
        images: [
            "./assets/nexus/miniature_p1.png",
            "./assets/nexus/miniature_p2.png",
            "./assets/nexus/miniature_p3.png",
            "./assets/nexus/miniature_p4.png",
            "./assets/nexus/miniature_p5.jpg"
        ],
        pt: {
            title: "NEXUS // APS",
            subtitle: "ISA-95 L4 • Risk-Aware APS • Order Orchestrator",
            platform: "FastAPI (:8050) • SQLite WAL • Argon2id • RBAC",
            desc: "Orquestrador de pedidos Nível 4 (ISA-95 / IEC 62264 / IATF 16949) no topo da pirâmide Viraldi Estamparia. Converte contratos .txt v1/v2 (<= 64 KB) em ordens divididas por risco após leitura read-only do VIGILIA (com fallback gracioso > 1.5s), aciona 3 células 3D simultâneas no PRAXIS (PED-2026-TRIO55: 367.9s -> 189.04s, 1.95x speedup / 48.6% mais rápido), dispara retrabalho direcionado por receita (PED-2026-TRIO67: 39/39 OK, RCP-PED-2026-TRIO67) e propaga cancelamento bilateral via MQTT PackML ABORT."
        },
        en: {
            title: "NEXUS // APS",
            subtitle: "ISA-95 L4 • Risk-Aware APS • Order Orchestrator",
            platform: "FastAPI (:8050) • SQLite WAL • Argon2id • RBAC",
            desc: "Level 4 order orchestrator (ISA-95 / IEC 62264 / IATF 16949) crowning the Viraldi Stamping pyramid. Parses .txt v1/v2 contracts (<= 64 KB) into risk-aware splits using read-only VIGILIA health (graceful > 1.5s fallback), dispatches 3 simultaneous 3D cells in PRAXIS (PED-2026-TRIO55: 367.9s -> 189.04s, 1.95x speedup / 48.6% faster), drives targeted per-recipe rework (PED-2026-TRIO67: 39/39 OK, RCP-PED-2026-TRIO67), and enforces bilateral cancellation via MQTT PackML ABORT."
        },
        es: {
            title: "NEXUS // APS",
            subtitle: "ISA-95 L4 • APS por Riesgo • Orquestador",
            platform: "FastAPI (:8050) • SQLite WAL • Argon2id • RBAC",
            desc: "Orquestador de pedidos Nivel 4 (ISA-95 / IEC 62264 / IATF 16949) en la cima de Viraldi Estamparia. Convierte contratos .txt v1/v2 (<= 64 KB) en lotes divididos por riesgo consultando VIGILIA en modo read-only (fallback > 1.5s), ejecuta 3 celdas 3D simultáneas en PRAXIS (PED-2026-TRIO55: 367.9s -> 189.04s, 1.95x / 48.6% más rápido), lanza retrabajo dirigido por receta (PED-2026-TRIO67: 39/39 OK) y propaga cancelación bilateral vía MQTT PackML ABORT."
        },
        de: {
            title: "NEXUS // APS",
            subtitle: "ISA-95 L4 • Risiko-APS • Auftragsorchestrierung",
            platform: "FastAPI (:8050) • SQLite WAL • Argon2id • RBAC",
            desc: "Level-4-Auftragsorchestrierer (ISA-95 / IEC 62264 / IATF 16949) an der Spitze von Viraldi Stamping. Verarbeitet .txt-Verträge v1/v2 (<= 64 KB) mit risikobasiertem Batch-Split über Read-only-VIGILIA-Status (Fallback > 1.5s), steuert 3 gleichzeitige 3D-Zellen in PRAXIS (PED-2026-TRIO55: 367.9s -> 189.04s, 1.95x / 48.6% schneller), führt gezielte Nacharbeit pro Rezept aus (PED-2026-TRIO67: 39/39 OK) und sendet MQTT PackML ABORT bei Stornos."
        }
    },
    {
        id: "dromos",
        category: "iot",
        date: "Jan. 2027",
        statusKey: "statusComplete",
        icon: "fa-truck-fast",
        tags: ["VDA 5050", "WHCA*", "ISO 3691-4", "ISA-95", "FastAPI", "SQLite WAL", "Canvas 2D", "Argon2id"],
        github: "https://github.com/mateusdossantoscavalheiro-sudo/DROMOS",
        demo: "",
        docs: {
            default: ""
        },
        cover: "./assets/dromos/cover.jpg",
        images: [
            "./assets/dromos/miniature_p1.jpg",
            "./assets/dromos/miniature_p2.jpg",
            "./assets/dromos/miniature_p3.jpg",
            "./assets/dromos/miniature_p4.jpg",
            "./assets/dromos/miniature_p5.jpg"
        ],
        pt: {
            title: "DROMOS // AMR",
            subtitle: "VDA 5050 • 8-Dir WHCA* • Torre de Controle AMR",
            platform: "FastAPI (:8060) • HTML5 Canvas 60 FPS • SQLite WAL",
            desc: "Camada autônoma de intralogística que fecha o ecossistema Viraldi (6 sistemas). Orquestra frota AMR em malha 48x30 com pathfinding cooperativo WHCA* 8-direcional (sem deadlocks nem corte de canto ISO 3691-4), editor modular em 2 camadas, bateria LiFePO4 com resgate automático, painéis Andon ao vivo do PRAXIS (:8003) e disparo de missões reais a partir de recibos do NEXUS (:8050)."
        },
        en: {
            title: "DROMOS // AMR",
            subtitle: "VDA 5050 • 8-Dir WHCA* • AMR Control Tower",
            platform: "FastAPI (:8060) • HTML5 Canvas 60 FPS • SQLite WAL",
            desc: "Autonomous intralogistics layer completing the 6-system Viraldi ecosystem. Orchestrates an AMR fleet on a 48x30 grid using 8-directional Space-Time WHCA* pathfinding (zero deadlocks, strict ISO 3691-4 no-corner-cutting), a 2-layer map editor, LiFePO4 battery rescue physics, live PRAXIS Andon wall panels (:8003), and real dispatch triggered by NEXUS receipts (:8050)."
        },
        es: {
            title: "DROMOS // AMR",
            subtitle: "VDA 5050 • 8-Dir WHCA* • Torre de Control AMR",
            platform: "FastAPI (:8060) • HTML5 Canvas 60 FPS • SQLite WAL",
            desc: "Capa autónoma de intralogística que completa los 6 sistemas del ecosistema Viraldi. Orquesta una flota AMR en cuadrícula 48x30 con WHCA* 8-direccional (sin bloqueos, ISO 3691-4), editor en 2 capas, física de batería LiFePO4 con rescate, paneles Andon en vivo de PRAXIS (:8003) y misiones reales disparadas por recibos de NEXUS (:8050)."
        },
        de: {
            title: "DROMOS // AMR",
            subtitle: "VDA 5050 • 8-Dir WHCA* • AMR-Leitstand",
            platform: "FastAPI (:8060) • HTML5 Canvas 60 FPS • SQLite WAL",
            desc: "Autonome Intralogistik-Ebene, die das 6-System-Viraldi-Ökosystem abschließt. Steuert eine AMR-Flotte auf einem 48x30-Raster mit 8-direktionalem WHCA* (kollisionsfrei, ISO 3691-4), 2-Ebenen-Editor, LiFePO4-Akku-Rettung, Live-Andon-Tafeln von PRAXIS (:8003) und realen Fahraufträgen aus NEXUS-Belegen (:8050)."
        }
    }
];

const awardsData = [
    {
        id: "grand_prix_senai_2026",
        year: "2026",
        image: "./assets/awards/grand_prix_senai_2026.jpg",
        palette: {
            primary: "#E0533C",
            secondary: "#394A6D",
            dark: "#1E283D",
            cream: "#F2EFE9",
            cream2: "#E5E0D5"
        },
        verticalWord: "CERTIFICADO",
        logoGp: "./assets/awards/grand_prix_logo.png",
        logoTeam: "./assets/awards/sinergia_logo.png",
        logoProject: "./assets/awards/routemind_logo.png",
        teamName: "Sinergia",
        teamMembers: [
            "Claudio Litz",
            "Henrique Schorck",
            "Lais Berndt",
            "Mateus dos Santos Cavalheiro",
            "Ryhan Schütz"
        ],
        partners: ["SENAI", "PETROBRAS", "LHOIST", "SCHNEIDER ELECTRIC", "IVECO GROUP", "VALE"],
        pt: {
            pillLabel: "1º Lugar • Grand Prix SENAI",
            programTag: "SAGA SENAI DE INOVAÇÃO // NACIONAL",
            rankRibbon: "1º LUGAR NO DESAFIO",
            titleMain: "GRAND PRIX SENAI",
            titleAccent: "DE INOVAÇÃO",
            themeValue: "Robótica Colaborativa e Automação de Processos",
            desc: "Conquista coletiva do 1º lugar nacional com a equipe Sinergia, desenvolvendo o RouteMind sob desafios reais propostos por grandes indústrias.",
            dateChallenge: "13–14 Abr. 2026",
            locationIssued: "Brasília • 25 Mai. 2026",
            signer: "Diretoria Geral SENAI",
            teamHeading: "EQUIPE SINERGIA",
            teamCredit: "Vitória construída em conjunto — mérito de todos os 5 integrantes.",
            projKicker: "PROJETO VENCEDOR // VALE — PORTO DE PONTA DA MADEIRA",
            projPillars: [
                { icon: "fa-triangle-exclamation", title: "O Desafio", text: "Roteirização em tempo real para veículos pesados e equipes sob interdições ferroviárias, chuva, lama e picos de trânsito." },
                { icon: "fa-route", title: "A Solução (RouteMind)", text: "Algoritmo dinâmico (A* / Dijkstra) que pondera tipo de solo, clima, dimensões do veículo e bloqueios futuros." },
                { icon: "fa-walkie-talkie", title: "Diferencial Zero-Tela", text: "Instruções em voz via rádios TETRA (Text-to-Speech): operação mãos-livres, foco na pista e mais segurança." }
            ],
            ndaNote: "Imagens do protótipo preservadas por confidencialidade industrial."
        },
        en: {
            pillLabel: "1st Place • Grand Prix SENAI",
            programTag: "SAGA SENAI OF INNOVATION // NATIONAL",
            rankRibbon: "1ST PLACE WINNER",
            titleMain: "SENAI GRAND PRIX",
            titleAccent: "OF INNOVATION",
            themeValue: "Collaborative Robotics & Process Automation",
            desc: "Collective 1st place national victory with Team Sinergia, building RouteMind to tackle real-world challenges proposed by major industry leaders.",
            dateChallenge: "Apr 13–14, 2026",
            locationIssued: "Brasília • May 25, 2026",
            signer: "SENAI General Directorate",
            teamHeading: "TEAM SINERGIA",
            teamCredit: "A shared victory — full credit to all 5 teammates.",
            projKicker: "WINNING PROJECT // VALE — PONTA DA MADEIRA PORT",
            projPillars: [
                { icon: "fa-triangle-exclamation", title: "The Challenge", text: "Real-time routing for heavy vehicles and field teams across rail blocks, rain, mud, and peak port congestion." },
                { icon: "fa-route", title: "The Solution (RouteMind)", text: "Dynamic A* / Dijkstra routing weighted by surface type, weather, vehicle dimensions, and scheduled closures." },
                { icon: "fa-walkie-talkie", title: "Zero-Screen Voice", text: "Hands-free turn-by-turn audio over TETRA radios (Text-to-Speech), keeping drivers focused on the road." }
            ],
            ndaNote: "Prototype visuals withheld due to industrial confidentiality."
        },
        es: {
            pillLabel: "1º Lugar • Grand Prix SENAI",
            programTag: "SAGA SENAI DE INNOVACIÓN // NACIONAL",
            rankRibbon: "1º LUGAR EN EL DESAFÍO",
            titleMain: "GRAND PRIX SENAI",
            titleAccent: "DE INNOVACIÓN",
            themeValue: "Robótica Colaborativa y Automatización de Procesos",
            desc: "Victoria nacional colectiva del 1º lugar junto al equipo Sinergia, creando RouteMind para desafíos reales de grandes industrias.",
            dateChallenge: "13–14 Abr. 2026",
            locationIssued: "Brasilia • 25 May. 2026",
            signer: "Dirección General SENAI",
            teamHeading: "EQUIPO SINERGIA",
            teamCredit: "Una victoria compartida por los 5 integrantes.",
            projKicker: "PROYECTO GANADOR // VALE — PUERTO PONTA DA MADEIRA",
            projPillars: [
                { icon: "fa-triangle-exclamation", title: "El Desafío", text: "Ruteo en tiempo real para vehículos pesados bajo bloqueos ferroviarios, lluvia, barro y picos de tráfico." },
                { icon: "fa-route", title: "La Solución (RouteMind)", text: "Algoritmo dinámico (A* / Dijkstra) que evalúa suelo, clima, dimensiones del vehículo y cierres programados." },
                { icon: "fa-walkie-talkie", title: "Voz Cero-Pantalla", text: "Instrucciones por voz vía radios TETRA (Text-to-Speech): operación manos libres y mayor seguridad vial." }
            ],
            ndaNote: "Imágenes del prototipo protegidas por confidencialidad industrial."
        },
        de: {
            pillLabel: "1. Platz • Grand Prix SENAI",
            programTag: "SAGA SENAI INNOVATION // NATIONAL",
            rankRibbon: "1. PLATZ IM WETTBEWERB",
            titleMain: "GRAND PRIX SENAI",
            titleAccent: "FÜR INNOVATION",
            themeValue: "Kollaborative Robotik & Prozessautomatisierung",
            desc: "Gemeinsamer 1. Platz auf nationaler Ebene mit Team Sinergia – Entwicklung von RouteMind für reale Herausforderungen der Industrie.",
            dateChallenge: "13.–14. Apr. 2026",
            locationIssued: "Brasília • 25. Mai 2026",
            signer: "Direktion SENAI National",
            teamHeading: "TEAM SINERGIA",
            teamCredit: "Ein gemeinsamer Erfolg aller 5 Teammitglieder.",
            projKicker: "SIEGERPROJEKT // VALE — HAFEN PONTA DA MADEIRA",
            projPillars: [
                { icon: "fa-triangle-exclamation", title: "Die Herausforderung", text: "Echtzeit-Routing für Schwerfahrzeuge bei Bahnsperrungen, Regen, Schlamm und Spitzenverkehr im Hafen." },
                { icon: "fa-route", title: "Die Lösung (RouteMind)", text: "Dynamisches A* / Dijkstra-Routing nach Bodenart, Wetter, Fahrzeugmaßen und geplanten Sperrungen." },
                { icon: "fa-walkie-talkie", title: "Zero-Screen-Stimme", text: "Freihändige Sprachanweisungen über TETRA-Funk (Text-to-Speech) für maximale Fahrsicherheit." }
            ],
            ndaNote: "Prototyp-Bilder unterliegen industrieller Vertraulichkeit."
        }
    }
];

const certificatesData = [
    {
        id: "cert_gp_senai_2026",
        issuer: "SENAI NACIONAL",
        date: "Mai. 2026",
        icon: "fa-trophy",
        badgeBg: "rgba(224, 83, 60, 0.16)",
        badgeColor: "#E0533C",
        image: "./assets/awards/grand_prix_senai_2026.jpg",
        url: "",
        pt: {
            title: "1º Lugar — Grand Prix SENAI de Inovação",
            desc: "Certificação oficial pela conquista do 1º lugar na temática Robótica Colaborativa e Automação de Processos.",
            btn: "VER CERTIFICADO"
        },
        en: {
            title: "1st Place — SENAI Innovation Grand Prix",
            desc: "Official credential for winning 1st place in Collaborative Robotics & Process Automation.",
            btn: "VIEW CERTIFICATE"
        },
        es: {
            title: "1º Lugar — Grand Prix SENAI de Innovación",
            desc: "Certificación oficial por obtener el 1º lugar en Robótica Colaborativa y Automatización de Procesos.",
            btn: "VER CERTIFICADO"
        },
        de: {
            title: "1. Platz — Grand Prix SENAI für Innovation",
            desc: "Offizielles Zertifikat für den 1. Platz in Kollaborativer Robotik & Prozessautomatisierung.",
            btn: "ZERTIFIKAT ANSEHEN"
        }
    },
    {
        id: "cert_linkedin_hub",
        issuer: "LINKEDIN CREDENTIALS",
        date: "Atualizado",
        icon: "fa-brands fa-linkedin-in",
        badgeBg: "rgba(10, 102, 194, 0.16)",
        badgeColor: "#0A66C2",
        image: "",
        url: "https://www.linkedin.com/in/mateusdosscavalheiro/details/certifications/",
        pt: {
            title: "Catálogo Completo de Licenças & Certificados",
            desc: "Acesse todas as certificações técnicas, cursos complementares e credenciais verificadas diretamente no meu LinkedIn.",
            btn: "ABRIR NO LINKEDIN"
        },
        en: {
            title: "Full Licenses & Certifications Catalog",
            desc: "View all verified technical certifications, courses, and credentials directly on my LinkedIn profile.",
            btn: "OPEN ON LINKEDIN"
        },
        es: {
            title: "Catálogo Completo de Licencias y Certificados",
            desc: "Consulta todas las certificaciones técnicas y credenciales verificadas directamente en mi LinkedIn.",
            btn: "ABRIR EN LINKEDIN"
        },
        de: {
            title: "Vollständiger Zertifikatskatalog",
            desc: "Alle verifizierten Lizenzen, Kurse und technischen Zertifikate direkt auf meinem LinkedIn-Profil ansehen.",
            btn: "AUF LINKEDIN ÖFFNEN"
        }
    }
];

const skillsData = [
    {
        id: "to",
        icon: "fa-industry",
        type: "hard",
        score: 0.94,
        shortLabel: "TO / IIoT",
        names: { pt: "TO & Automação", en: "OT & Automation", es: "TO y Automatización", de: "OT & Automatisierung" },
        items: {
            pt: ["IoT Industrial (IIoT)", "Protocolo MQTT", "OPC UA & Sparkplug B", "ISA-95 & Arquitetura UNS", "MES & PackML (ISA-TR88)", "Telemetria em Tempo Real"],
            en: ["Industrial IoT (IIoT)", "MQTT Protocol", "OPC UA & Sparkplug B", "ISA-95 & UNS Architecture", "MES & PackML (ISA-TR88)", "Real-Time Telemetry"],
            es: ["IoT Industrial (IIoT)", "Protocolo MQTT", "OPC UA y Sparkplug B", "ISA-95 y Arquitectura UNS", "MES y PackML (ISA-TR88)", "Telemetría en Tiempo Real"],
            de: ["Industrielles IoT (IIoT)", "MQTT-Protokoll", "OPC UA & Sparkplug B", "ISA-95 & UNS-Architektur", "MES & PackML (ISA-TR88)", "Echtzeit-Telemetrie"]
        }
    },
    {
        id: "ti",
        icon: "fa-code",
        type: "hard",
        score: 0.95,
        shortLabel: "TI / DEV",
        names: { pt: "TI & Software", en: "IT & Software", es: "TI y Software", de: "IT & Software" },
        items: {
            pt: ["Python & FastAPI", "C# / .NET 8", "Three.js & WebGL", "OpenCV / Visão Computacional", "Machine Learning (MLP / Z-Score)", "Java & C++", "SQLite & PostgreSQL", "HTML5, CSS3 & JS", "Git & GitHub"],
            en: ["Python & FastAPI", "C# / .NET 8", "Three.js & WebGL", "OpenCV / Computer Vision", "Machine Learning (MLP / Z-Score)", "Java & C++", "SQLite & PostgreSQL", "HTML5, CSS3 & JS", "Git & GitHub"],
            es: ["Python y FastAPI", "C# / .NET 8", "Three.js y WebGL", "OpenCV / Visión Computacional", "Machine Learning (MLP / Z-Score)", "Java y C++", "SQLite y PostgreSQL", "HTML5, CSS3 y JS", "Git y GitHub"],
            de: ["Python & FastAPI", "C# / .NET 8", "Three.js & WebGL", "OpenCV / Computer Vision", "Machine Learning (MLP / Z-Score)", "Java & C++", "SQLite & PostgreSQL", "HTML5, CSS3 & JS", "Git & GitHub"]
        }
    },
    {
        id: "eletrica",
        icon: "fa-bolt",
        type: "hard",
        score: 0.89,
        shortLabel: "ELÉTRICA",
        names: { pt: "Elétrica & Embarcados", en: "Electrical & Embedded", es: "Eléctrica y Embebidos", de: "Elektrotechnik & Embedded" },
        items: {
            pt: ["ESP32 & Microcontroladores", "Sensores Industriais", "Motores Elétricos", "Eficiência Energética & ISO 50001", "Correção de FP & Capacitores (kVAR)", "ANEEL & Controle de Demanda", "Prototipagem (Wokwi)", "Leitura de Esquemas", "Robótica 6-DOF & IK"],
            en: ["ESP32 & Microcontrollers", "Industrial Sensors", "Electric Motors", "Energy Efficiency & ISO 50001", "PF Correction & Capacitors (kVAR)", "ANEEL & Demand Control", "Prototyping (Wokwi)", "Schematic Reading", "6-DOF Robotics & IK"],
            es: ["ESP32 y Microcontroladores", "Sensores Industriales", "Motores Eléctricos", "Eficiencia Energética e ISO 50001", "Corrección de FP y Capacitores (kVAR)", "ANEEL y Control de Demanda", "Prototipado (Wokwi)", "Lectura de Esquemas", "Robótica 6-DOF e IK"],
            de: ["ESP32 & Mikrocontroller", "Industriesensoren", "Elektromotoren", "Energieeffizienz & ISO 50001", "Blindleistung & Kondensatoren (kVAR)", "ANEEL & Lastmanagement", "Prototyping (Wokwi)", "Schaltplanlesen", "6-DOF-Robotik & IK"]
        }
    },
    {
        id: "gestao",
        icon: "fa-diagram-project",
        type: "hard",
        score: 0.88,
        shortLabel: "GESTÃO",
        names: { pt: "Gestão & Produto", en: "Management & Product", es: "Gestión y Producto", de: "Management & Produkt" },
        items: {
            pt: ["Documentação Técnica", "Arquitetura de Sistemas", "APS, IEC 62264 & IATF 16949", "OEE & Análise de Paradas", "CMMS, FMEA & RPN", "MTBF, MTTR & Confiabilidade", "Planejamento de Projetos", "Resolução de Problemas", "Visão de Produto"],
            en: ["Technical Documentation", "Systems Architecture", "APS, IEC 62264 & IATF 16949", "OEE & Downtime Analysis", "CMMS, FMEA & RPN", "MTBF, MTTR & Reliability", "Project Planning", "Problem Solving", "Product Vision"],
            es: ["Documentación Técnica", "Arquitectura de Sistemas", "APS, IEC 62264 e IATF 16949", "OEE y Análisis de Paradas", "CMMS, FMEA y RPN", "MTBF, MTTR y Confiabilidad", "Planificación de Proyectos", "Resolución de Problemas", "Visión de Producto"],
            de: ["Technische Dokumentation", "Systemarchitektur", "APS, IEC 62264 & IATF 16949", "OEE- & Stillstandsanalyse", "CMMS, FMEA & RPN", "MTBF, MTTR & Zuverlässigkeit", "Projektplanung", "Problemlösung", "Produktvision"]
        }
    },
    {
        id: "softskills",
        icon: "fa-comments",
        type: "soft",
        score: 0.92,
        shortLabel: "SOFT",
        names: { pt: "Soft Skills", en: "Soft Skills", es: "Habilidades Blandas", de: "Soft Skills" },
        items: {
            pt: ["Gestão de Tempo", "Criatividade", "Pensamento Analítico", "Aprendizado Contínuo", "Proatividade", "Adaptabilidade", "Comunicação Clara", "Trabalho em Equipe"],
            en: ["Time Management", "Creativity", "Analytical Thinking", "Continuous Learning", "Proactivity", "Adaptability", "Clear Communication", "Teamwork"],
            es: ["Gestión del Tiempo", "Creatividad", "Pensamiento Analítico", "Aprendizaje Continuo", "Proactividad", "Adaptabilidad", "Comunicación Clara", "Trabajo en Equipo"],
            de: ["Zeitmanagement", "Kreativität", "Analytisches Denken", "Kontinuierliches Lernen", "Proaktivität", "Anpassungsfähigkeit", "Klare Kommunikation", "Teamarbeit"]
        }
    }
];


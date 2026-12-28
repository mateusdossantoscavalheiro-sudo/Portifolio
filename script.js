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
            platform: "Python (FastAPI) • C# (.NET 8) • Three.js • OpenCV",
            desc: "Contraparte de execução do VIGILIA (Viraldi Estamparia): um MES em malha fechada (ISA-95 / IEC 62443) que transforma ordens de produção em manufatura simulada. Integra OT Engine em C# a 20 Hz, supervisão PackML sobre os mesmos ativos industriais (cnc_01, conveyor_01, press_01, robot_01), Gêmeo Digital 3D sob demanda em Three.js (6-DOF IK) e inspeção óptica real via OpenCV CPU."
        },
        en: {
            title: "PRAXIS // MES 3D",
            subtitle: "MES Level 3 • 3D Digital Twin • OpenCV",
            platform: "Python (FastAPI) • C# (.NET 8) • Three.js • OpenCV",
            desc: "Execution counterpart to VIGILIA (Viraldi Estamparia): a closed-loop MES (ISA-95 / IEC 62443) that turns production orders into simulated manufacturing. Integrates a 20 Hz C# OT Engine, PackML supervision over the same industrial assets (cnc_01, conveyor_01, press_01, robot_01), an on-demand Three.js 3D Digital Twin (6-DOF IK), and real OpenCV CPU optical inspection."
        },
        es: {
            title: "PRAXIS // MES 3D",
            subtitle: "MES Level 3 • Gemelo Digital 3D • OpenCV",
            platform: "Python (FastAPI) • C# (.NET 8) • Three.js • OpenCV",
            desc: "Contraparte de ejecución de VIGILIA (Viraldi Estamparia): un MES en lazo cerrado (ISA-95 / IEC 62443) que convierte órdenes de producción en manufactura simulada. Integra motor OT en C# a 20 Hz, supervisión PackML sobre los mismos activos (cnc_01, conveyor_01, press_01, robot_01), Gemelo Digital 3D en Three.js (6-DOF IK) e inspección óptica real con OpenCV CPU."
        },
        de: {
            title: "PRAXIS // MES 3D",
            subtitle: "MES Level 3 • 3D Digital Twin • OpenCV",
            platform: "Python (FastAPI) • C# (.NET 8) • Three.js • OpenCV",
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
        partners: ["SENAI", "PETROBRAS", "LHOIST", "SCHNEIDER ELECTRIC", "IVECO GROUP", "VALE"],
        pt: {
            pillLabel: "1º Lugar • Grand Prix SENAI",
            programTag: "SAGA SENAI DE INOVAÇÃO // NACIONAL",
            rankRibbon: "1º LUGAR NO DESAFIO",
            titleMain: "GRAND PRIX SENAI",
            titleAccent: "DE INOVAÇÃO",
            themeValue: "Robótica Colaborativa e Automação de Processos",
            desc: "Conquista do 1º lugar no desafio do Grand Prix SENAI de Inovação, desenvolvendo soluções aplicadas em robótica colaborativa e automação industrial sob desafios reais propostos por grandes indústrias.",
            dateChallenge: "13–14 Abr. 2026",
            locationIssued: "Brasília • 25 Mai. 2026",
            signer: "Chancela: Diretoria Geral SENAI"
        },
        en: {
            pillLabel: "1st Place • Grand Prix SENAI",
            programTag: "SAGA SENAI OF INNOVATION // NATIONAL",
            rankRibbon: "1ST PLACE WINNER",
            titleMain: "SENAI GRAND PRIX",
            titleAccent: "OF INNOVATION",
            themeValue: "Collaborative Robotics & Process Automation",
            desc: "1st place winner in the SENAI Innovation Grand Prix challenge, engineering applied solutions in collaborative robotics and industrial process automation backed by major industry partners.",
            dateChallenge: "Apr 13–14, 2026",
            locationIssued: "Brasília • May 25, 2026",
            signer: "Endorsed: SENAI General Directorate"
        },
        es: {
            pillLabel: "1º Lugar • Grand Prix SENAI",
            programTag: "SAGA SENAI DE INNOVACIÓN // NACIONAL",
            rankRibbon: "1º LUGAR EN EL DESAFÍO",
            titleMain: "GRAND PRIX SENAI",
            titleAccent: "DE INNOVACIÓN",
            themeValue: "Robótica Colaborativa y Automatización de Procesos",
            desc: "Ganador del 1º lugar en el desafío Grand Prix SENAI de Innovación, desarrollando soluciones en robótica colaborativa y automatización industrial junto a grandes empresas del sector.",
            dateChallenge: "13–14 Abr. 2026",
            locationIssued: "Brasilia • 25 May. 2026",
            signer: "Aval: Dirección General SENAI"
        },
        de: {
            pillLabel: "1. Platz • Grand Prix SENAI",
            programTag: "SAGA SENAI INNOVATION // NATIONAL",
            rankRibbon: "1. PLATZ IM WETTBEWERB",
            titleMain: "GRAND PRIX SENAI",
            titleAccent: "FÜR INNOVATION",
            themeValue: "Kollaborative Robotik & Prozessautomatisierung",
            desc: "1. Platz beim Grand Prix SENAI für Innovation mit praxisnahen Lösungen für kollaborative Robotik und industrielle Prozessautomatisierung in Zusammenarbeit mit führenden Industrieunternehmen.",
            dateChallenge: "13.–14. Apr. 2026",
            locationIssued: "Brasília • 25. Mai 2026",
            signer: "Direktion SENAI National"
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
            pt: ["ESP32 & Microcontroladores", "Sensores Industriais", "Motores Elétricos", "Prototipagem (Wokwi)", "Leitura de Esquemas", "Robótica 6-DOF & IK"],
            en: ["ESP32 & Microcontrollers", "Industrial Sensors", "Electric Motors", "Prototyping (Wokwi)", "Schematic Reading", "6-DOF Robotics & IK"],
            es: ["ESP32 y Microcontroladores", "Sensores Industriales", "Motores Eléctricos", "Prototipado (Wokwi)", "Lectura de Esquemas", "Robótica 6-DOF e IK"],
            de: ["ESP32 & Mikrocontroller", "Industriesensoren", "Elektromotoren", "Prototyping (Wokwi)", "Schaltplanlesen", "6-DOF-Robotik & IK"]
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
            pt: ["Documentação Técnica", "Arquitetura de Sistemas", "OEE & Análise de Paradas", "CMMS, FMEA & RPN", "MTBF, MTTR & Confiabilidade", "Planejamento de Projetos", "Resolução de Problemas", "Visão de Produto"],
            en: ["Technical Documentation", "Systems Architecture", "OEE & Downtime Analysis", "CMMS, FMEA & RPN", "MTBF, MTTR & Reliability", "Project Planning", "Problem Solving", "Product Vision"],
            es: ["Documentación Técnica", "Arquitectura de Sistemas", "OEE y Análisis de Paradas", "CMMS, FMEA y RPN", "MTBF, MTTR y Confiabilidad", "Planificación de Proyectos", "Resolución de Problemas", "Visión de Producto"],
            de: ["Technische Dokumentation", "Systemarchitektur", "OEE- & Stillstandsanalyse", "CMMS, FMEA & RPN", "MTBF, MTTR & Zuverlässigkeit", "Projektplanung", "Problemlösung", "Produktvision"]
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

const uiStrings = {
    pt: {
        headerTitle: "MATEUS",
        fabTop: "Topo",
        navAwards: "Premiações",
        navLab: "Lab Ao Vivo",
        heroBadge: "SISTEMA ONLINE • CLIQUE PARA TROCAR FRASE",
        heroSubtitle: "Engenharia aplicada, telemetria em tempo real, IoT industrial e software interativo. Pesquise ou selecione abaixo para explorar.",
        cmdPlaceholder: "Pesquise ou selecione: projetos, grand prix, praescio, motor, lab...",
        skillSearchPlaceholder: "Filtrar skill (ex: MQTT, Python, ESP32)...",
        welcomeMessages: [
            "ONDE TO, TI E DESIGN SE CONECTAM",
            "TELEMETRIA, HARDWARE & SOFTWARE",
            "ENGENHARIA INTERATIVA EM TEMPO REAL",
            "1º LUGAR NACIONAL • GRAND PRIX SENAI",
            "ROBÓTICA COLABORATIVA & AUTOMAÇÃO",
            "DO SENSOR ESP32 À REDE NEURAL",
            "SISTEMAS CIBERFÍSICOS & INDÚSTRIA 4.0",
            "MACHINE LEARNING APLICADO EM TEMPO REAL",
            "ARQUITETURA DE DADOS, MQTT & IIOT",
            "CÓDIGO LIMPO, PRECISÃO INDUSTRIAL"
        ],
        passRole: "HARDWARE • SOFTWARE • DESIGN",
        statProjects: "Projetos",
        statAwards: "1º Lugar",
        statDomains: "Áreas",
        statLangs: "Idiomas",
        awardsKicker: "CONQUISTAS & CREDENCIAIS",
        awardsTitle: "Premiações & Certificados",
        nextAwardLocked: "Próxima Conquista // Em Breve",
        themeChallengeLbl: "TEMÁTICA DO DESAFIO",
        partnersLbl: "PARCEIROS DO DESAFIO:",
        btnCelebrate: "CELEBRAR CONQUISTA",
        btnZoomCert: "AMPLIAR CERTIFICADO",
        certsKicker: "CREDENCIAIS VERIFICADAS",
        certsTitle: "Licenças & Certificados",
        btnSeeLinkedinCerts: "Ver Todos no LinkedIn",
        sidebarProjects: "PROJETOS",
        projectsGalleryTitle: "Meus Projetos",
        projectsGallerySub: "Selecione um projeto para inspecionar arquitetura, mídia e links.",
        btnProjects: "Projetos",
        btnSkills: "Habilidades",
        btnContact: "Contato",
        btnBack: "Todos os Projetos",
        btnInspect: "ABRIR PROJETO",
        skillsKicker: "COMPETÊNCIAS",
        skillsTitle: "Habilidades & Áreas",
        skillsSub: "Clique em uma habilidade para rastrear projetos conectados.",
        skillsAll: "Todas",
        hardTag: "Hard Skills",
        softTag: "Soft Skills",
        radarTag: "TELEMETRIA // RADAR",
        labTitle: "Laboratório de Telemetria Ao Vivo",
        labMotorTab: "Simulador Motor MQTT",
        labAiTab: "Preditor Neural PRAESCIO",
        labVigiliaTab: "Fluxo UNS VIGILIA",
        labVigiliaNext: "Avançar Pacote",
        vigiliaToAetherBtn: "Ver MWO no AETHER",
        labPraxisTab: "MES & Célula PRAXIS",
        labAetherTab: "CMMS & FMEA AETHER",
        aetherOpenLbl: "MWOs ABERTAS",
        aetherAvailLbl: "DISPONIBILIDADE MÉDIA (Ai)",
        aetherStockLbl: "ALERTAS ESTOQUE BAIXO",
        aetherSimFaultBtn: "Simular Falha via VIGILIA",
        praxisRecipeLbl: "Receita de Fabricação",
        praxisBatchLbl: "Tamanho do Lote (Peças)",
        praxisFaultLbl: "Injeção de Falha Simulada (%)",
        praxisDispatchBtn: "Despachar Ordem de Produção",
        praxisResetBtn: "Resetar",
        praxisBridgeBtn: "Ver Ativo no VIGILIA",
        praxisStepLbl: "CICLO ATUAL",
        praxisCompleteMsg: "ORDEM COMPLETADA — Aguardando nova ordem de produção",
        labRpm: "Rotação do Motor (RPM)",
        labLoad: "Carga Mecânica (%)",
        labCooling: "Cooler Ativo",
        labSpike: "Simular Sobrecarga",
        labSeeProject: "Ver Projeto",
        labTemp: "TEMPERATURA",
        labVib: "VIBRAÇÃO",
        labAiHint: "Simule ações nos setores abaixo e observe a Rede Neural (MLP) aprender seus hábitos em tempo real:",
        actGenerator: "Reparar Gerador (G1)",
        actCftv: "Checar Câmeras CFTV",
        actVents: "Usar Dutos",
        actFlashlight: "Correr c/ Lanterna",
        labReset: "Resetar Memória Volátil",
        aiDecisionLbl: "DECISÃO PREVISTA DA IA:",
        langTitle: "Selecione o idioma",
        contactTitle: "Vamos conversar?",
        contactSub: "Aberto para projetos, oportunidades em Engenharia/TI/TO e colaborações técnicas.",
        btnCopyEmail: "Copiar E-mail",
        gmailSub: "Enviar e-mail direto",
        whatsappSub: "Enviar mensagem",
        emailCopied: "E-mail copiado para a área de transferência!",
        dateLabel: "Criado em:",
        statusLabel: "Status:",
        platformLabel: "Plataforma:",
        statusComplete: "Completo",
        statusIncomplete: "Em desenvolvimento",
        actionLabel: "ACESSE O PROJETO:",
        btnDemo: "TESTAR",
        btnInstall: "INSTALAR",
        connectedTo: "Conectado a:",
        noProjectMatch: "Competência transversal aplicada em todos os projetos."
    },
    en: {
        headerTitle: "MATEUS",
        fabTop: "Top",
        navAwards: "Awards",
        navLab: "Live Lab",
        heroBadge: "SYSTEM ONLINE • CLICK TO CYCLE PHRASE",
        heroSubtitle: "Applied engineering, real-time telemetry, industrial IoT, and interactive software. Search or select an area below.",
        cmdPlaceholder: "Search or select: projects, grand prix, praescio, motor, lab...",
        skillSearchPlaceholder: "Filter skill (e.g. MQTT, Python, ESP32)...",
        welcomeMessages: [
            "WHERE OT, IT AND DESIGN CONNECT",
            "TELEMETRY, HARDWARE & SOFTWARE",
            "REAL-TIME INTERACTIVE ENGINEERING",
            "1ST PLACE WINNER • SENAI GRAND PRIX",
            "COLLABORATIVE ROBOTICS & AUTOMATION",
            "FROM ESP32 SENSORS TO NEURAL NETS",
            "CYBER-PHYSICAL SYSTEMS & INDUSTRY 4.0",
            "APPLIED REAL-TIME MACHINE LEARNING",
            "DATA ARCHITECTURE, MQTT & IIOT",
            "CLEAN CODE, INDUSTRIAL PRECISION"
        ],
        passRole: "HARDWARE • SOFTWARE • DESIGN",
        statProjects: "Projects",
        statAwards: "1st Place",
        statDomains: "Domains",
        statLangs: "Languages",
        awardsKicker: "HONORS & CREDENTIALS",
        awardsTitle: "Awards & Certifications",
        nextAwardLocked: "Next Achievement // Soon",
        themeChallengeLbl: "CHALLENGE THEME",
        partnersLbl: "CHALLENGE PARTNERS:",
        btnCelebrate: "CELEBRATE WIN",
        btnZoomCert: "ZOOM CERTIFICATE",
        certsKicker: "VERIFIED CREDENTIALS",
        certsTitle: "Licenses & Certifications",
        btnSeeLinkedinCerts: "View All on LinkedIn",
        sidebarProjects: "PROJECTS",
        projectsGalleryTitle: "My Projects",
        projectsGallerySub: "Select a project to inspect architecture, media, and links.",
        btnProjects: "Projects",
        btnSkills: "Skills",
        btnContact: "Contact",
        btnBack: "All Projects",
        btnInspect: "OPEN PROJECT",
        skillsKicker: "COMPETENCIES",
        skillsTitle: "Skills & Domains",
        skillsSub: "Click any skill to trace connected projects.",
        skillsAll: "All",
        hardTag: "Hard Skills",
        softTag: "Soft Skills",
        radarTag: "TELEMETRY // RADAR",
        labTitle: "Live Telemetry Sandbox",
        labMotorTab: "Motor MQTT Simulator",
        labAiTab: "PRAESCIO Neural Predictor",
        labVigiliaTab: "VIGILIA UNS Flow",
        labVigiliaNext: "Next Hop",
        vigiliaToAetherBtn: "View MWO in AETHER",
        labPraxisTab: "PRAXIS MES Cell",
        labAetherTab: "AETHER CMMS & FMEA",
        aetherOpenLbl: "OPEN MWOs",
        aetherAvailLbl: "AVG AVAILABILITY (Ai)",
        aetherStockLbl: "LOW STOCK ALERTS",
        aetherSimFaultBtn: "Simulate Fault via VIGILIA",
        praxisRecipeLbl: "Manufacturing Recipe",
        praxisBatchLbl: "Batch Size (Parts)",
        praxisFaultLbl: "Simulated Fault Injection (%)",
        praxisDispatchBtn: "Dispatch Work Order",
        praxisResetBtn: "Reset",
        praxisBridgeBtn: "View Asset in VIGILIA",
        praxisStepLbl: "CURRENT STEP",
        praxisCompleteMsg: "ORDER COMPLETED — Awaiting new work order",
        labRpm: "Motor Speed (RPM)",
        labLoad: "Mechanical Load (%)",
        labCooling: "Active Cooling",
        labSpike: "Simulate Overload",
        labSeeProject: "Open Project",
        labTemp: "TEMPERATURE",
        labVib: "VIBRATION",
        labAiHint: "Simulate player actions below and watch the Neural Net (MLP) adapt to your habits in real time:",
        actGenerator: "Repair Generator (G1)",
        actCftv: "Check CCTV Cameras",
        actVents: "Use Air Vents",
        actFlashlight: "Sprint w/ Flashlight",
        labReset: "Reset Volatile Memory",
        aiDecisionLbl: "PREDICTED AI COUNTER-MOVE:",
        langTitle: "Select language",
        contactTitle: "Let's talk?",
        contactSub: "Open to projects, Engineering/IT/OT opportunities, and technical collaborations.",
        btnCopyEmail: "Copy Email",
        gmailSub: "Send direct email",
        whatsappSub: "Send a message",
        emailCopied: "Email copied to clipboard!",
        dateLabel: "Created on:",
        statusLabel: "Status:",
        platformLabel: "Platform:",
        statusComplete: "Complete",
        statusIncomplete: "Under Development",
        actionLabel: "ACCESS PROJECT:",
        btnDemo: "DEMO",
        btnInstall: "INSTALL",
        connectedTo: "Connected to:",
        noProjectMatch: "Core competency applied across all engineering workflows."
    },
    es: {
        headerTitle: "MATEUS",
        fabTop: "Inicio",
        navAwards: "Premios",
        navLab: "Lab en Vivo",
        heroBadge: "SISTEMA EN LÍNEA • CLIC PARA CAMBIAR FRASE",
        heroSubtitle: "Ingeniería aplicada, telemetría en tiempo real, IoT industrial y software interactivo. Busca o selecciona una sección abajo.",
        cmdPlaceholder: "Busca o selecciona: proyectos, grand prix, praescio, motor, lab...",
        skillSearchPlaceholder: "Filtrar habilidad (ej: MQTT, Python, ESP32)...",
        welcomeMessages: [
            "DONDE TO, TI Y DISEÑO SE CONECTAN",
            "TELEMETRÍA, HARDWARE Y SOFTWARE",
            "INGENIERÍA INTERACTIVA EN TIEMPO REAL",
            "1º LUGAR NACIONAL • GRAND PRIX SENAI",
            "ROBÓTICA COLABORATIVA Y AUTOMATIZACIÓN",
            "DEL SENSOR ESP32 A LA RED NEURONAL",
            "SISTEMAS CIBERFÍSICOS E INDUSTRIA 4.0",
            "MACHINE LEARNING EN TIEMPO REAL",
            "ARQUITECTURA DE DATOS, MQTT E IIOT",
            "CÓDIGO LIMPIO, PRECISIÓN INDUSTRIAL"
        ],
        passRole: "HARDWARE • SOFTWARE • DISEÑO",
        statProjects: "Proyectos",
        statAwards: "1º Lugar",
        statDomains: "Áreas",
        statLangs: "Idiomas",
        awardsKicker: "LOGROS Y CREDENCIALES",
        awardsTitle: "Premios y Certificados",
        nextAwardLocked: "Próximo Logro // Pronto",
        themeChallengeLbl: "TEMÁTICA DEL DESAFÍO",
        partnersLbl: "SOCIOS DEL DESAFÍO:",
        btnCelebrate: "CELEBRAR LOGRO",
        btnZoomCert: "AMPLIAR CERTIFICADO",
        certsKicker: "CREDENCIALES VERIFICADAS",
        certsTitle: "Licencias y Certificados",
        btnSeeLinkedinCerts: "Ver Todos en LinkedIn",
        sidebarProjects: "PROYECTOS",
        projectsGalleryTitle: "Mis Proyectos",
        projectsGallerySub: "Selecciona un proyecto para ver arquitectura, medios y enlaces.",
        btnProjects: "Proyectos",
        btnSkills: "Habilidades",
        btnContact: "Contacto",
        btnBack: "Todos los Proyectos",
        btnInspect: "ABRIR PROYECTO",
        skillsKicker: "COMPETENCIAS",
        skillsTitle: "Habilidades y Áreas",
        skillsSub: "Haz clic en una habilidad para rastrear proyectos conectados.",
        skillsAll: "Todas",
        hardTag: "Hard Skills",
        softTag: "Soft Skills",
        radarTag: "TELEMETRÍA // RADAR",
        labTitle: "Laboratorio de Telemetría en Vivo",
        labMotorTab: "Simulador Motor MQTT",
        labAiTab: "Predictor Neural PRAESCIO",
        labVigiliaTab: "Flujo UNS VIGILIA",
        labVigiliaNext: "Avanzar Paquete",
        vigiliaToAetherBtn: "Ver MWO en AETHER",
        labPraxisTab: "MES y Celda PRAXIS",
        labAetherTab: "CMMS & FMEA AETHER",
        aetherOpenLbl: "MWOs ABIERTAS",
        aetherAvailLbl: "DISPONIBILIDAD MEDIA (Ai)",
        aetherStockLbl: "ALERTAS STOCK BAJO",
        aetherSimFaultBtn: "Simular Falla vía VIGILIA",
        praxisRecipeLbl: "Receta de Fabricación",
        praxisBatchLbl: "Tamaño del Lote (Piezas)",
        praxisFaultLbl: "Inyección de Falla Simulada (%)",
        praxisDispatchBtn: "Despachar Orden de Producción",
        praxisResetBtn: "Reiniciar",
        praxisBridgeBtn: "Ver Activo en VIGILIA",
        praxisStepLbl: "CICLO ACTUAL",
        praxisCompleteMsg: "ORDEN COMPLETADA — Esperando nueva orden de producción",
        labRpm: "Rotación del Motor (RPM)",
        labLoad: "Carga Mecánica (%)",
        labCooling: "Cooler Activo",
        labSpike: "Simular Sobrecarga",
        labSeeProject: "Ver Proyecto",
        labTemp: "TEMPERATURA",
        labVib: "VIBRACIÓN",
        labAiHint: "Simula acciones abajo y observa cómo la Red Neuronal (MLP) aprende tus hábitos en tiempo real:",
        actGenerator: "Reparar Generador (G1)",
        actCftv: "Ver Cámaras CCTV",
        actVents: "Usar Ductos",
        actFlashlight: "Correr con Linterna",
        labReset: "Reiniciar Memoria Volátil",
        aiDecisionLbl: "DECISIÓN PREVISTA DE LA IA:",
        langTitle: "Seleccionar idioma",
        contactTitle: "¿Hablamos?",
        contactSub: "Abierto a proyectos, oportunidades en Ingeniería/TI/TO y colaboraciones técnicas.",
        btnCopyEmail: "Copiar Correo",
        gmailSub: "Enviar correo directo",
        whatsappSub: "Enviar mensaje",
        emailCopied: "¡Correo copiado al portapapeles!",
        dateLabel: "Creado en:",
        statusLabel: "Estado:",
        platformLabel: "Plataforma:",
        statusComplete: "Completo",
        statusIncomplete: "En desarrollo",
        actionLabel: "ACCEDER AL PROYECTO:",
        btnDemo: "PROBAR",
        btnInstall: "INSTALAR",
        connectedTo: "Conectado a:",
        noProjectMatch: "Competencia transversal aplicada en todos los proyectos."
    },
    de: {
        headerTitle: "MATEUS",
        fabTop: "Oben",
        navAwards: "Auszeichnungen",
        navLab: "Live-Labor",
        heroBadge: "SYSTEM ONLINE • KLICKEN ZUM WECHSELN",
        heroSubtitle: "Angewandte Technik, Echtzeit-Telemetrie, industrielles IoT und interaktive Software. Suche oder wähle unten einen Bereich.",
        cmdPlaceholder: "Suchen oder wählen: Projekte, Grand Prix, Praescio, Motor, Labor...",
        skillSearchPlaceholder: "Skill filtern (z.B. MQTT, Python, ESP32)...",
        welcomeMessages: [
            "WO OT, IT UND DESIGN SICH VERBINDEN",
            "TELEMETRIE, HARDWARE & SOFTWARE",
            "INTERAKTIVES ECHTZEIT-ENGINEERING",
            "1. PLATZ NATIONAL • GRAND PRIX SENAI",
            "KOLLABORATIVE ROBOTIK & AUTOMATION",
            "VOM ESP32-SENSOR ZUM NEURONALEN NETZ",
            "CYBER-PHYSISCHE SYSTEME & INDUSTRIE 4.0",
            "ECHTZEIT-MACHINE-LEARNING",
            "DATENARCHITEKTUR, MQTT & IIOT",
            "SAUBERER CODE, INDUSTRIELLE PRÄZISION"
        ],
        passRole: "HARDWARE • SOFTWARE • DESIGN",
        statProjects: "Projekte",
        statAwards: "1. Platz",
        statDomains: "Bereiche",
        statLangs: "Sprachen",
        awardsKicker: "ERFOLGE & ZERTIFIKATE",
        awardsTitle: "Auszeichnungen & Zertifikate",
        nextAwardLocked: "Nächster Erfolg // Bald",
        themeChallengeLbl: "WETTBEWERBSTHEMA",
        partnersLbl: "INDUSTRIEPARTNER:",
        btnCelebrate: "ERFOLG FEIERN",
        btnZoomCert: "ZERTIFIKAT VERGRÖSSERN",
        certsKicker: "VERIFIZIERTE NACHWEISE",
        certsTitle: "Lizenzen & Zertifikate",
        btnSeeLinkedinCerts: "Alle auf LinkedIn ansehen",
        sidebarProjects: "PROJEKTE",
        projectsGalleryTitle: "Meine Projekte",
        projectsGallerySub: "Wähle ein Projekt, um Architektur, Medien und Links zu öffnen.",
        btnProjects: "Projekte",
        btnSkills: "Fähigkeiten",
        btnContact: "Kontakt",
        btnBack: "Alle Projekte",
        btnInspect: "PROJEKT ÖFFNEN",
        skillsKicker: "KOMPETENZEN",
        skillsTitle: "Fähigkeiten & Bereiche",
        skillsSub: "Klicke auf einen Skill, um verbundene Projekte zu sehen.",
        skillsAll: "Alle",
        hardTag: "Hard Skills",
        softTag: "Soft Skills",
        radarTag: "TELEMETRIE // RADAR",
        labTitle: "Live-Telemetrie-Labor",
        labMotorTab: "Motor-MQTT-Simulator",
        labAiTab: "PRAESCIO Neural-Prädiktor",
        labVigiliaTab: "VIGILIA UNS-Fluss",
        labVigiliaNext: "Nächster Schritt",
        vigiliaToAetherBtn: "MWO in AETHER ansehen",
        labPraxisTab: "PRAXIS MES-Zelle",
        labAetherTab: "AETHER CMMS & FMEA",
        aetherOpenLbl: "OFFENE MWOs",
        aetherAvailLbl: "Ø VERFÜGBARKEIT (Ai)",
        aetherStockLbl: "NIEDRIGER BESTAND",
        aetherSimFaultBtn: "Fehler über VIGILIA",
        praxisRecipeLbl: "Fertigungsrezept",
        praxisBatchLbl: "Losgröße (Teile)",
        praxisFaultLbl: "Simulierte Fehlerquote (%)",
        praxisDispatchBtn: "Fertigungsauftrag Starten",
        praxisResetBtn: "Zurücksetzen",
        praxisBridgeBtn: "Anlage in VIGILIA ansehen",
        praxisStepLbl: "AKTUELLER SCHRITT",
        praxisCompleteMsg: "AUFTRAG ABGESCHLOSSEN — Warte auf neuen Auftrag",
        labRpm: "Motordrehzahl (RPM)",
        labLoad: "Mechanische Last (%)",
        labCooling: "Kühlung Aktiv",
        labSpike: "Überlast Simulieren",
        labSeeProject: "Projekt Öffnen",
        labTemp: "TEMPERATUR",
        labVib: "VIBRATION",
        labAiHint: "Simuliere Spieleraktionen und beobachte, wie das Neuronale Netz (MLP) deine Gewohnheiten lernt:",
        actGenerator: "Generator Reparieren (G1)",
        actCftv: "CCTV-Kameras Prüfen",
        actVents: "Lüftungsschächte",
        actFlashlight: "Sprint mit Lampe",
        labReset: "Speicher Zurücksetzen",
        aiDecisionLbl: "VORHERGESAGTE KI-ENTSCHEIDUNG:",
        langTitle: "Sprache auswählen",
        contactTitle: "Reden wir?",
        contactSub: "Offen für Projekte, Engineering/IT/OT-Chancen und technische Zusammenarbeit.",
        btnCopyEmail: "E-Mail Kopieren",
        gmailSub: "Direkte E-Mail senden",
        whatsappSub: "Nachricht senden",
        emailCopied: "E-Mail in die Zwischenablage kopiert!",
        dateLabel: "Erstellt am:",
        statusLabel: "Status:",
        platformLabel: "Plattform:",
        statusComplete: "Vollständig",
        statusIncomplete: "In Entwicklung",
        actionLabel: "PROJEKT AUFRUFEN:",
        btnDemo: "TESTEN",
        btnInstall: "INSTALLIEREN",
        connectedTo: "Verbunden mit:",
        noProjectMatch: "Übergreifende Kompetenz in allen Projekten."
    }
};

const flagMap = { pt: "br", en: "us", es: "es", de: "de" };
const accentsOrder = ["volt", "cyan", "amber", "blue", "crimson", "emerald", "violet", "gold"];

let currentLang = "pt";
let currentAccent = "volt";
let welcomeIndex = 0;
let scrambleTimer = null;
let welcomeAutoTimer = null;
let fabAutoCloseTimer = null;

let activeProjectCat = "all";
let activeProjectView = "grid";
let cardImageIndices = {};

let activeAwardId = "grand_prix_senai_2026";
let awardConfettiAnim = null;

let activeSkillFilter = "all";
let skillSearchQuery = "";
let selectedSkillName = "";

let carouselInterval = null;
let currentCarouselImages = [];
let currentCarouselIndex = 0;

/* Cached Runtime Tokens (eliminates getComputedStyle inside 60fps rAF loops) */
let cachedAccentColor = "#c8ff00";
let cachedIsDark = true;
let prefersReducedMotion = false;
let canHoverSpotlight = true;
let bootCompleted = false;

/* ================= SOUND ENGINE (WEB AUDIO API, UNIQUE SFX + SCI-FI AMBIENT) ================= */
let audioMode = "off"; // "off" | "sfx" | "full" (always starts muted by default)
const SFX_VOLUME_SCALE = 2.45;  // Calibrado para ficar nítido com o PC em 28-32%
const MUSIC_MASTER_VOL = 0.72;  // Leve aumento sobre o 0.55 anterior
let audioCtx = null;
let musicMaster = null;
let musicDelay = null;
let musicTimer = null;
let musicStep = 0;

function ensureAudioContext() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) {
        audioCtx = new AudioCtor();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.04, delay = 0, freqEnd = null, filterHz = null) {
    if (audioMode === "off") return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    const targetVol = Math.min(0.24, volume * SFX_VOLUME_SCALE);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(targetVol, now + Math.min(0.014, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    if (filterHz) {
        const flt = ctx.createBiquadFilter();
        flt.type = "lowpass";
        flt.frequency.setValueAtTime(filterHz, now);
        osc.connect(flt);
        flt.connect(gain);
    } else {
        osc.connect(gain);
    }
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
}

function playSfx(kind, param = null) {
    if (audioMode === "off") return;
    switch (kind) {
        case "nav": // Scroll to section / quick jump
            playTone(320, 0.08, "sine", 0.028, 0, 480);
            break;
        case "openProject": // Opening project showcase flashcard
            playTone(392, 0.11, "triangle", 0.026, 0, 523, 1800);
            playTone(587.33, 0.16, "sine", 0.024, 0.055);
            break;
        case "closeModal": // Closing modal/drawer
            playTone(440, 0.09, "sine", 0.022, 0, 260, 1200);
            break;
        case "thumbSwap": // Miniature / carousel slide change (crisp optical click)
            playTone(1250, 0.028, "triangle", 0.024, 0, 820, 2600);
            break;
        case "zoom": // Lightbox fullscreen focus
            playTone(520, 0.07, "sine", 0.022, 0, 960);
            break;
        case "filter": // Category pills / tabs
            playTone(680, 0.042, "square", 0.012, 0, 590, 1600);
            break;
        case "viewToggle": // Grid / List switch
            playTone(500, 0.032, "triangle", 0.022, 0);
            playTone(750, 0.038, "triangle", 0.022, 0.04);
            break;
        case "skillTrace": // Radar sonar ping when clicking a skill
            playTone(1046.5, 0.22, "sine", 0.024, 0, 1020);
            playTone(1567.98, 0.18, "sine", 0.011, 0.06);
            break;
        case "theme": // Dark/Light switch
            if (param === "light") {
                playTone(360, 0.14, "sine", 0.028, 0, 720);
            } else {
                playTone(620, 0.14, "sine", 0.028, 0, 310);
            }
            break;
        case "accent": { // Musical note per accent color
            const notes = { volt: 523.25, cyan: 587.33, amber: 659.25, blue: 698.46, crimson: 783.99, emerald: 880, violet: 987.77, gold: 1046.5 };
            playTone(notes[param] || 659.25, 0.14, "sine", 0.028, 0);
            break;
        }
        case "lang": // Language selection chime
            playTone(659.25, 0.07, "sine", 0.022, 0);
            playTone(880, 0.1, "sine", 0.022, 0.06);
            break;
        case "phrase": // Hero phrase scramble swap
            playTone(900, 0.025, "square", 0.008, 0, 1200, 2200);
            playTone(1150, 0.03, "square", 0.008, 0.035, 950, 2200);
            break;
        case "fab": // Corner quick-nav toggle
            playTone(param ? 420 : 520, 0.055, "sine", 0.024, 0, param ? 640 : 340);
            break;
        case "copy": // Copy email / topic
            playTone(987.77, 0.06, "sine", 0.026, 0);
            playTone(1318.51, 0.1, "sine", 0.024, 0.055);
            break;
        case "motorToggle": // Cooling fan relay click
            playTone(param ? 340 : 480, 0.06, "triangle", 0.032, 0, param ? 580 : 220);
            break;
        case "aiAction": // PRAESCIO neural input pulse
            playTone(280, 0.09, "sawtooth", 0.015, 0, 560, 1400);
            playTone(720, 0.06, "sine", 0.018, 0.045);
            break;
        case "vigiliaHop": // VIGILIA UNS packet hop
            playTone(540, 0.05, "triangle", 0.022, 0, 740, 2200);
            break;
        case "praxisDispatch": // PRAXIS work order dispatched
            playTone(440, 0.07, "triangle", 0.028, 0);
            playTone(554.37, 0.07, "triangle", 0.028, 0.075);
            playTone(659.25, 0.12, "sine", 0.026, 0.15);
            break;
        case "ok": // Cam 4 OK inspection
            playTone(880, 0.07, "sine", 0.03, 0);
            playTone(1174.66, 0.09, "sine", 0.022, 0.05);
            break;
        case "nok": // Cam 4 NOK rejection
            playTone(250, 0.11, "triangle", 0.04, 0, 165, 900);
            break;
        case "alert": // Overload / DDEATH / Z-SPIKE
            playTone(300, 0.09, "sawtooth", 0.018, 0, 220, 1000);
            playTone(260, 0.11, "sawtooth", 0.018, 0.11, 170, 1000);
            break;
        case "praxisComplete":
        case "complete": // Order completed
            playTone(523.25, 0.13, "triangle", 0.03, 0);
            playTone(659.25, 0.15, "triangle", 0.03, 0.08);
            playTone(783.99, 0.24, "sine", 0.032, 0.16);
            break;
        case "mwoOpen": // AETHER auto-triaged MWO from VIGILIA
            playTone(587.33, 0.075, "square", 0.015, 0, 440, 1500);
            playTone(783.99, 0.095, "triangle", 0.024, 0.075);
            break;
        case "fanfare": // Grand Prix SENAI celebration
            playTone(440, 0.16, "triangle", 0.028, 0);
            playTone(554.37, 0.18, "triangle", 0.028, 0.07);
            playTone(659.25, 0.22, "triangle", 0.03, 0.14);
            playTone(880, 0.42, "sine", 0.032, 0.21);
            break;
        default:
            break;
    }
}

/* Relaxing Sci-Fi Ambient Music Sequencer (Am9 -> Fmaj7 -> Cmaj9 -> G6 with Space Echo) */
function playMusicVoice(freq, startTime, dur, type, vol, dest) {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(vol, startTime + Math.min(0.45, dur * 0.35));
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.05);
}

function startAmbientMusic() {
    const ctx = ensureAudioContext();
    if (!ctx || musicTimer) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(MUSIC_MASTER_VOL, ctx.currentTime + 0.8);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(1650, ctx.currentTime);

    // Lush space echo delay bus
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.42, ctx.currentTime);
    const fb = ctx.createGain();
    fb.gain.setValueAtTime(0.36, ctx.currentTime);
    const wet = ctx.createGain();
    wet.gain.setValueAtTime(0.42, ctx.currentTime);

    lowpass.connect(master);
    lowpass.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(wet);
    wet.connect(master);
    master.connect(ctx.destination);

    musicMaster = master;
    musicDelay = delay;
    musicStep = 0;

    // 4 relaxing cosmic chords (pad + gentle sparkling arpeggio)
    const chords = [
        { pad: [220.00, 261.63, 329.63, 493.88], arp: [440.00, 523.25, 659.25, 493.88] }, // Am9
        { pad: [174.61, 220.00, 261.63, 329.63], arp: [349.23, 440.00, 523.25, 659.25] }, // Fmaj7
        { pad: [196.00, 246.94, 293.66, 392.00], arp: [392.00, 493.88, 587.33, 659.25] }, // G6/add9
        { pad: [261.63, 329.63, 392.00, 493.88], arp: [523.25, 659.25, 587.33, 493.88] }  // Cmaj9
    ];

    const triggerStep = () => {
        if (audioMode !== "full" || !musicMaster) return;
        const barIdx = Math.floor(musicStep / 4) % chords.length;
        const noteInBar = musicStep % 4;
        const chord = chords[barIdx];
        const t = ctx.currentTime + 0.02;

        // Soft warm chord pad on beat 1 of each bar
        if (noteInBar === 0) {
            chord.pad.forEach((f, i) => {
                playMusicVoice(f, t + i * 0.04, 3.6, "sine", 0.028, lowpass);
            });
        }

        // Gentle crystalline sci-fi arpeggio note each beat
        const arpFreq = chord.arp[noteInBar];
        playMusicVoice(arpFreq, t, 1.35, "triangle", 0.022, lowpass);
        if (noteInBar === 2) {
            playMusicVoice(arpFreq * 2, t + 0.22, 0.9, "sine", 0.011, lowpass);
        }

        musicStep++;
    };

    triggerStep();
    musicTimer = setInterval(triggerStep, 920); // ~65 BPM relaxing space pulse
}

function stopAmbientMusic() {
    if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
    }
    if (!musicMaster || !audioCtx) return;
    const g = musicMaster;
    const d = musicDelay;
    musicMaster = null;
    musicDelay = null;

    const now = audioCtx.currentTime;
    g.gain.cancelScheduledValues(now);
    g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
    g.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    setTimeout(() => {
        try { g.disconnect(); } catch (e) {}
        if (d) { try { d.disconnect(); } catch (e) {} }
    }, 520);
}

function syncAudioButton() {
    const btn = document.getElementById("audio-btn");
    const icon = document.getElementById("audio-icon");
    const label = document.getElementById("audio-label");
    if (!btn || !icon || !label) return;

    btn.classList.toggle("is-active", audioMode === "sfx");
    btn.classList.toggle("is-full", audioMode === "full");

    if (audioMode === "off") {
        icon.className = "fa-solid fa-volume-xmark";
        label.textContent = "OFF";
    } else if (audioMode === "sfx") {
        icon.className = "fa-solid fa-volume-low";
        label.textContent = "SFX";
    } else {
        icon.className = "fa-solid fa-volume-high";
        label.textContent = "FULL";
    }
}

function cycleAudioMode() {
    const order = ["off", "sfx", "full"];
    audioMode = order[(order.indexOf(audioMode) + 1) % order.length];
    syncAudioButton();

    if (audioMode === "off") {
        stopAmbientMusic();
        showToast("Áudio: OFF (Mutado)");
    } else if (audioMode === "sfx") {
        stopAmbientMusic();
        ensureAudioContext();
        playSfx("vigiliaHop");
        showToast("Áudio: SFX (Efeitos exclusivos)");
    } else {
        ensureAudioContext();
        startAmbientMusic();
        playSfx("complete");
        showToast("Áudio: FULL (SFX + Ambient Sci-Fi)");
    }
}

/* Viewport & Scroll Pipeline State */
let maxScrollHeight = 1;
let viewportHeight = 800;
let heroRectLeft = 0;
let heroRectTop = 0;
let heroRectDirty = true;
let heroCanvasResizeFn = null;
const visibleKineticDividers = new Set();

function refreshThemeCache() {
    cachedIsDark = document.body.classList.contains("dark-mode");
    const raw = getComputedStyle(document.body).getPropertyValue("--accent").trim();
    if (raw) cachedAccentColor = raw;
}

function updateViewportMetrics() {
    viewportHeight = window.innerHeight || 800;
    maxScrollHeight = Math.max(1, document.documentElement.scrollHeight - viewportHeight);
    heroRectDirty = true;
}

/* ================= STATE & FAST BOOT ================= */
function saveState() {
    try {
        localStorage.setItem("portfolio_lang", currentLang);
        localStorage.setItem("portfolio_theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
        localStorage.setItem("portfolio_accent", currentAccent);
    } catch (e) {}
}

function dismissPreloader() {
    const pre = document.getElementById("preloader");
    if (pre && pre.parentNode) {
        pre.parentNode.removeChild(pre);
    }
}

function loadState() {
    if (bootCompleted) return;
    bootCompleted = true;

    prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    canHoverSpotlight = window.matchMedia ? window.matchMedia("(hover: hover)").matches : true;

    let savedLang = null;
    let savedTheme = null;
    let savedAccent = null;
    try {
        savedLang = localStorage.getItem("portfolio_lang");
        savedTheme = localStorage.getItem("portfolio_theme");
        savedAccent = localStorage.getItem("portfolio_accent");
    } catch (e) {}

    if (savedLang && uiStrings[savedLang]) currentLang = savedLang;
    if (savedAccent && accentsOrder.includes(savedAccent)) currentAccent = savedAccent;

    const themeIcon = document.getElementById("theme-icon");
    if (savedTheme === "light") {
        document.body.classList.remove("dark-mode");
        if (themeIcon) themeIcon.className = "fa-solid fa-moon";
    } else {
        document.body.classList.add("dark-mode");
        if (themeIcon) themeIcon.className = "fa-solid fa-sun";
    }

    setAccent(currentAccent, false);
    updateLanguageIndicators();
    updateUI(false);
    renderProjectsShowcase();
    renderProjectsGallery();
    renderAwardsSection();
    renderSkillsModal();

    updateViewportMetrics();
    initHudClock();
    initUnifiedEvents();
    initScrollRevealsAndKinetic();
    initHeroCanvas();
    initMotorLab();
    initAiLab();
    initVigiliaLab();
    initPraxisLab();
    initAetherLab();
    syncAudioButton();
    startWelcomeAutoCycle();

    // Safety removal of entrance curtain right after <=0.68s CSS animation finishes
    setTimeout(dismissPreloader, prefersReducedMotion ? 50 : 700);
}

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    playSfx("nav");
    const y = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top: Math.max(0, y), behavior: prefersReducedMotion ? "auto" : "smooth" });
}

function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._hideTimer);
    t._hideTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ================= ACCENT (8 COLORS FAN), THEME & LANGUAGE ================= */
function setAccent(accent, persist = true) {
    if (!accentsOrder.includes(accent)) return;
    currentAccent = accent;
    document.body.setAttribute("data-accent", accent);
    document.documentElement.setAttribute("data-init-accent", accent);
    document.querySelectorAll(".fan-swatch").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-accent-btn") === accent);
    });
    refreshThemeCache();
    drawSkillsRadar();
    if (persist) {
        playSfx("accent", accent);
        saveState();
    }
}

function toggleColorFan(e) {
    if (e) e.stopPropagation();
    const fan = document.getElementById("color-fan-popover");
    if (fan) fan.classList.toggle("open");
}

function closeColorFan() {
    const fan = document.getElementById("color-fan-popover");
    if (fan) fan.classList.remove("open");
}

function selectAccentFromFan(accent) {
    setAccent(accent);
    closeColorFan();
}

function cycleAccent() {
    const idx = (accentsOrder.indexOf(currentAccent) + 1) % accentsOrder.length;
    setAccent(accentsOrder[idx]);
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    const icon = document.getElementById("theme-icon");
    if (icon) icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    refreshThemeCache();
    drawSkillsRadar();
    playSfx("theme", isDark ? "dark" : "light");
    saveState();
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

function scrambleText(el, targetText) {
    if (!el) return;
    if (prefersReducedMotion) {
        el.textContent = targetText;
        return;
    }
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*";
    let step = 0;
    const totalSteps = 12;
    clearInterval(scrambleTimer);

    scrambleTimer = setInterval(() => {
        step++;
        const progress = step / totalSteps;
        const revealCount = Math.floor(targetText.length * progress);
        let out = "";
        for (let i = 0; i < targetText.length; i++) {
            const ch = targetText[i];
            if (ch === " " || i < revealCount) {
                out += ch;
            } else {
                out += chars[(i + step * 3) % chars.length];
            }
        }
        el.textContent = out;
        if (step >= totalSteps) {
            clearInterval(scrambleTimer);
            el.textContent = targetText;
        }
    }, 24);
}

function updateUI(animateTitle = true) {
    const ui = uiStrings[currentLang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (ui[key]) el.textContent = ui[key];
    });

    const cmdInput = document.getElementById("hero-cmd-input");
    if (cmdInput) cmdInput.placeholder = ui.cmdPlaceholder;

    const skillInput = document.getElementById("skill-search-input");
    if (skillInput) skillInput.placeholder = ui.skillSearchPlaceholder;

    const statProjects = document.getElementById("stat-projects");
    if (statProjects) statProjects.textContent = String(projectsData.length).padStart(2, "0");

    const statAwards = document.getElementById("stat-awards");
    if (statAwards) statAwards.textContent = String(awardsData.length).padStart(2, "0");

    const statDomains = document.getElementById("stat-domains");
    if (statDomains) statDomains.textContent = String(skillsData.length).padStart(2, "0");

    const titleEl = document.getElementById("welcome-title");
    if (titleEl && ui.welcomeMessages) {
        welcomeIndex = welcomeIndex % ui.welcomeMessages.length;
        const target = ui.welcomeMessages[welcomeIndex];
        if (animateTitle) scrambleText(titleEl, target);
        else titleEl.textContent = target;
    }
}

function startWelcomeAutoCycle() {
    clearInterval(welcomeAutoTimer);
    if (prefersReducedMotion) return;
    welcomeAutoTimer = setInterval(() => {
        cycleWelcomeMessage(false);
    }, 6200);
}

function cycleWelcomeMessage(manual = true) {
    const ui = uiStrings[currentLang];
    const titleEl = document.getElementById("welcome-title");
    if (!titleEl || !ui.welcomeMessages) return;
    welcomeIndex = (welcomeIndex + 1) % ui.welcomeMessages.length;
    scrambleText(titleEl, ui.welcomeMessages[welcomeIndex]);
    if (manual) {
        playSfx("phrase");
        startWelcomeAutoCycle();
    }
}

function changeLanguage(lang) {
    if (!uiStrings[lang]) return;
    currentLang = lang;
    welcomeIndex = 0;

    updateLanguageIndicators();
    updateUI(true);
    renderProjectsShowcase();
    renderProjectsGallery();
    renderAwardsSection();
    renderSkillsModal();
    renderAiBars();
    updateViewportMetrics();
    playSfx("lang");
    saveState();
    closeAllModals(true);
}

/* ================= HUD CLOCK & UNIFIED DELEGATED EVENTS (rAF) ================= */
function initHudClock() {
    const clockEl = document.getElementById("hud-clock");
    const updateClock = () => {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        if (clockEl) clockEl.textContent = `BR // ${hh}:${mm}:${ss}`;
    };
    updateClock();
    setInterval(updateClock, 1000);
}

let mouseX = 0;
let mouseY = 0;
let lastPointerTarget = null;
let pointerRafPending = false;
let scrollRafPending = false;
let resizeRafPending = false;
let activeTiltEl = null;

function initUnifiedEvents() {
    const coords = document.getElementById("hud-coords");
    const preview = document.getElementById("hover-preview");
    const progressBar = document.getElementById("scroll-progress");

    // 1. Single Delegated Mousemove Listener + Single rAF (Spotlight + 3D Tilt + HUD + List Preview)
    const flushPointerFrame = () => {
        pointerRafPending = false;

        if (coords) {
            coords.textContent = `XY: ${String(mouseX).padStart(4, "0")} · ${String(mouseY).padStart(4, "0")}`;
        }

        if (preview && preview.classList.contains("visible")) {
            const px = Math.min(window.innerWidth - 290, mouseX + 22);
            const py = Math.max(80, mouseY - 90);
            preview.style.transform = `translate3d(${px}px, ${py}px, 0) scale(1)`;
        }

        if (!canHoverSpotlight || !lastPointerTarget || typeof lastPointerTarget.closest !== "function") {
            if (activeTiltEl) {
                activeTiltEl.style.transform = "";
                activeTiltEl = null;
            }
            return;
        }

        // Delegated Spotlight CSS Variables (--mouse-x, --mouse-y)
        const spotCard = lastPointerTarget.closest(".spotlight-card");
        if (spotCard) {
            const rect = spotCard.getBoundingClientRect();
            spotCard.style.setProperty("--mouse-x", `${(mouseX - rect.left).toFixed(1)}px`);
            spotCard.style.setProperty("--mouse-y", `${(mouseY - rect.top).toFixed(1)}px`);
        }

        // Delegated 3D Tilt for elements with [data-tilt]
        const tiltTarget = !prefersReducedMotion ? lastPointerTarget.closest("[data-tilt]") : null;
        if (activeTiltEl && activeTiltEl !== tiltTarget) {
            activeTiltEl.style.transform = "";
            activeTiltEl = null;
        }
        if (tiltTarget) {
            activeTiltEl = tiltTarget;
            const tRect = tiltTarget.getBoundingClientRect();
            const maxDeg = Number(tiltTarget.getAttribute("data-tilt")) || 12;
            const nx = (mouseX - tRect.left) / (tRect.width || 1) - 0.5;
            const ny = (mouseY - tRect.top) / (tRect.height || 1) - 0.5;
            tiltTarget.style.transform = `rotateX(${(-ny * maxDeg).toFixed(2)}deg) rotateY(${(nx * (maxDeg + 2)).toFixed(2)}deg)`;
        }
    };

    window.addEventListener("mousemove", e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        lastPointerTarget = e.target;
        if (!pointerRafPending) {
            pointerRafPending = true;
            requestAnimationFrame(flushPointerFrame);
        }
    }, { passive: true });

    // 2. Single Consolidated Scroll Listener + Single rAF (GPU scaleX Progress + Kinetic Outline Text)
    const flushScrollFrame = () => {
        scrollRafPending = false;
        heroRectDirty = true;

        const scrollY = window.scrollY || window.pageYOffset || 0;
        if (progressBar) {
            const ratio = Math.min(1, Math.max(0, scrollY / maxScrollHeight));
            progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }

        if (!prefersReducedMotion && visibleKineticDividers.size > 0) {
            visibleKineticDividers.forEach(divider => {
                const rect = divider.getBoundingClientRect();
                const centerDelta = (rect.top + rect.height * 0.5 - viewportHeight * 0.5) / viewportHeight;
                const rows = divider._rows || (divider._rows = Array.from(divider.querySelectorAll(".outline-ticker-row")));
                for (let i = 0; i < rows.length; i++) {
                    const row = rows[i];
                    const dir = Number(row.getAttribute("data-kinetic-dir")) || 1;
                    const shift = centerDelta * dir * -150;
                    row.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
                }
            });
        }
    };

    window.addEventListener("scroll", () => {
        if (!scrollRafPending) {
            scrollRafPending = true;
            requestAnimationFrame(flushScrollFrame);
        }
    }, { passive: true });

    // 3. Single Consolidated Resize Listener + Single rAF
    window.addEventListener("resize", () => {
        if (!resizeRafPending) {
            resizeRafPending = true;
            requestAnimationFrame(() => {
                resizeRafPending = false;
                updateViewportMetrics();
                if (heroCanvasResizeFn) heroCanvasResizeFn();
            });
        }
    }, { passive: true });
}

/* ================= INTERSECTION OBSERVER: TITLE REVEALS & KINETIC DIVIDERS ================= */
function initScrollRevealsAndKinetic() {
    const revealEls = document.querySelectorAll("[data-reveal]");
    const dividers = document.querySelectorAll(".kinetic-divider");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealEls.forEach(el => el.classList.add("is-revealed"));
        return;
    }

    // One-shot Section Title Reveal with unobserve
    const revealObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.16, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(el => revealObs.observe(el));

    // Track only visible kinetic typography dividers for scroll parallax
    const kineticObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) visibleKineticDividers.add(entry.target);
            else visibleKineticDividers.delete(entry.target);
        });
    }, { rootMargin: "160px 0px 160px 0px" });

    dividers.forEach(div => kineticObs.observe(div));
}

/* ================= HERO TELEMETRY CANVAS & WAVE ================= */
function initHeroCanvas() {
    const canvas = document.getElementById("telemetry-canvas");
    const hero = document.getElementById("hero");
    const wavePath = document.getElementById("hero-wave-path");
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let heroVisible = true;
    let phase = 0;

    heroCanvasResizeFn = () => {
        width = hero.clientWidth;
        height = hero.clientHeight;
        canvas.width = width;
        canvas.height = height;
        heroRectDirty = true;
    };
    heroCanvasResizeFn();

    if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(entries => {
            heroVisible = entries[0].isIntersecting;
        }, { threshold: 0.05 });
        obs.observe(hero);
    }

    const step = () => {
        if (heroVisible) {
            if (heroRectDirty) {
                const rect = hero.getBoundingClientRect();
                heroRectLeft = rect.left;
                heroRectTop = rect.top;
                heroRectDirty = false;
            }

            ctx.clearRect(0, 0, width, height);
            const baseDot = cachedIsDark ? "rgba(255,255,255,0.10)" : "rgba(11,13,18,0.12)";
            const localX = mouseX - heroRectLeft;
            const localY = mouseY - heroRectTop;
            const spacing = 56;

            for (let x = 28; x < width; x += spacing) {
                for (let y = 28; y < height; y += spacing) {
                    const dx = x - localX;
                    const dy = y - localY;
                    const distSq = dx * dx + dy * dy;
                    if (canHoverSpotlight && distSq < 22500) { // 150^2
                        const dist = Math.sqrt(distSq);
                        const force = (150 - dist) / 150;
                        const ox = x + (dx / (dist || 1)) * force * 9;
                        const oy = y + (dy / (dist || 1)) * force * 9;
                        ctx.fillStyle = cachedAccentColor;
                        ctx.beginPath();
                        ctx.arc(ox, oy, 1.6 + force * 1.6, 0, Math.PI * 2);
                        ctx.fill();
                    } else {
                        ctx.fillStyle = baseDot;
                        ctx.fillRect(x, y, 2, 2);
                    }
                }
            }

            // Animate SVG wave inside 3D card
            if (!prefersReducedMotion && wavePath) {
                phase += 0.07;
                const pts = [];
                for (let x = 0; x <= 280; x += 14) {
                    const y = 24 + Math.sin(x * 0.05 + phase) * 11 + Math.cos(x * 0.09 - phase * 1.4) * 5;
                    pts.push(`${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`);
                }
                wavePath.setAttribute("d", pts.join(" "));
            }
        }
        requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

/* ================= UNIFIED HERO SEARCH & RETRACTABLE FAB ================= */
function getSearchableDestinations() {
    const ui = uiStrings[currentLang];
    return [
        { icon: "fa-layer-group", label: `01 · ${ui.btnProjects}`, tag: "SECTION", keywords: "projetos projects vitrine", run: () => scrollToSection("sec-projects") },
        { icon: "fa-trophy", label: `02 · ${ui.navAwards} — 1º Lugar Grand Prix SENAI`, tag: "AWARD", keywords: "premiacoes premios certificados senai grand prix 1 lugar", run: () => { scrollToSection("sec-awards"); setTimeout(celebrateAward, 380); } },
        { icon: "fa-bolt", label: `03 · ${ui.btnSkills}`, tag: "SECTION", keywords: "habilidades skills radar competencias", run: () => scrollToSection("sec-skills") },
        { icon: "fa-wave-square", label: `04 · ${ui.navLab}`, tag: "SANDBOX", keywords: "lab simulador mqtt neural sandbox", run: () => scrollToSection("sec-lab") },
        { icon: "fa-paper-plane", label: `05 · ${ui.btnContact}`, tag: "SECTION", keywords: "contato whatsapp linkedin email github", run: () => scrollToSection("sec-contact") },
        { icon: "fa-screwdriver-wrench", label: "AETHER // CMMS — FMEA, MTBF & Confiabilidade", tag: "PROJECT", keywords: "aether cmms fmea rpn mtbf mttr manutencao estoque docker argon2id", run: () => openProject("aether") },
        { icon: "fa-robot", label: "PRAXIS // MES 3D — Digital Twin & OpenCV", tag: "PROJECT", keywords: "praxis mes digital twin 3d three.js webgl opencv c# .net packml fastapi sqlite", run: () => openProject("praxis") },
        { icon: "fa-network-wired", label: "VIGILIA // UNS — OPC UA & Sparkplug B", tag: "PROJECT", keywords: "vigilia uns opc ua sparkplug protobuf isa-95 oee digital twin scada", run: () => openProject("vigilia") },
        { icon: "fa-brain", label: "PRAESCIO — Telemetria & Machine Learning", tag: "PROJECT", keywords: "praescio python pygame ml ia jogo", run: () => openProject("praescio") },
        { icon: "fa-microchip", label: "Monitoramento de Motor — ESP32 & MQTT", tag: "PROJECT", keywords: "motor esp32 java c++ mqtt iot", run: () => openProject("engine_monitoring") },
        { icon: "fa-copy", label: `${ui.btnCopyEmail} (mateusdossantoscavalheiro@gmail.com)`, tag: "ACTION", keywords: "copiar email gmail", run: () => copyEmail() },
        { icon: "fa-circle-half-stroke", label: "Alternar Tema (Escuro / Claro)", tag: "THEME", keywords: "tema theme dark light claro escuro", run: () => toggleTheme() }
    ];
}

function openHeroSuggestions() {
    const input = document.getElementById("hero-cmd-input");
    filterHeroSuggestions(input ? input.value : "");
}

function closeHeroSuggestions() {
    const box = document.getElementById("hero-suggestions");
    if (box) box.hidden = true;
}

function filterHeroSuggestions(query) {
    const box = document.getElementById("hero-suggestions");
    if (!box) return;
    const q = (query || "").toLowerCase().trim();
    const items = getSearchableDestinations().filter(item =>
        !q || item.label.toLowerCase().includes(q) || item.keywords.includes(q) || item.tag.toLowerCase().includes(q)
    );

    if (items.length === 0) {
        box.hidden = true;
        return;
    }

    box.innerHTML = "";
    items.forEach(item => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hero-sug-item";
        btn.innerHTML = `<i class="fa-solid ${item.icon}"></i><span>${item.label}</span><span class="hero-sug-tag">${item.tag}</span>`;
        btn.onclick = () => {
            const input = document.getElementById("hero-cmd-input");
            if (input) input.value = "";
            closeHeroSuggestions();
            item.run();
        };
        box.appendChild(btn);
    });
    box.hidden = false;
}

function handleHeroCommand(e) {
    e.preventDefault();
    const input = document.getElementById("hero-cmd-input");
    const output = document.getElementById("hero-cmd-output");
    if (!input || !output) return;

    const raw = input.value.trim();
    if (!raw) {
        openHeroSuggestions();
        return;
    }
    const cmd = raw.toLowerCase();
    closeHeroSuggestions();

    if (accentsOrder.includes(cmd)) {
        setAccent(cmd);
        output.hidden = false;
        output.textContent = `> Cor tema alterada para [${cmd.toUpperCase()}].`;
        input.value = "";
        return;
    }
    if (["pt", "en", "es", "de"].includes(cmd)) {
        changeLanguage(cmd);
        input.value = "";
        return;
    }
    if (cmd === "clear" || cmd === "cls") {
        output.hidden = true;
        input.value = "";
        return;
    }
    if (cmd === "help" || cmd === "?") {
        output.hidden = false;
        output.textContent = "> Digite ou selecione: projetos | grandprix | praescio | motor | skills | lab | contato | email | theme | volt..gold";
        input.value = "";
        return;
    }

    const match = getSearchableDestinations().find(item =>
        item.label.toLowerCase().includes(cmd) || item.keywords.split(" ").some(k => k.includes(cmd) || cmd.includes(k))
    );

    if (match) {
        output.hidden = true;
        input.value = "";
        match.run();
    } else {
        output.hidden = false;
        output.textContent = `> '${raw}' não encontrado. Clique na barra para ver as opções disponíveis.`;
        input.value = "";
    }
}

/* Compact Auto-Collapsing Floating Button */
function toggleQuickFab(e) {
    if (e) e.stopPropagation();
    const fab = document.getElementById("quick-fab");
    if (!fab) return;
    const willOpen = !fab.classList.contains("open");
    if (willOpen) {
        fab.classList.add("open");
        syncFabIcon(true);
        playSfx("fab", true);
        resetFabAutoClose();
    } else {
        playSfx("fab", false);
        closeQuickFab();
    }
}

function syncFabIcon(isOpen) {
    const icon = document.getElementById("quick-fab-icon");
    if (icon) icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-compass";
}

function resetFabAutoClose() {
    const fab = document.getElementById("quick-fab");
    if (!fab || !fab.classList.contains("open")) return;
    clearTimeout(fabAutoCloseTimer);
    fabAutoCloseTimer = setTimeout(() => {
        closeQuickFab();
    }, 3200);
}

function closeQuickFab() {
    clearTimeout(fabAutoCloseTimer);
    const fab = document.getElementById("quick-fab");
    if (fab) fab.classList.remove("open");
    syncFabIcon(false);
}

function fabGo(sectionId) {
    closeQuickFab();
    scrollToSection(sectionId);
}

/* ================= 01. PROJECTS SHOWCASE & FLASHCARD ================= */
function setProjectCategory(cat) {
    activeProjectCat = cat;
    document.querySelectorAll("#project-cat-filters .filter-pill").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-cat") === cat);
    });
    playSfx("filter");
    renderProjectsShowcase();
}

function setProjectView(mode) {
    activeProjectView = mode;
    document.getElementById("view-grid-btn").classList.toggle("active", mode === "grid");
    document.getElementById("view-list-btn").classList.toggle("active", mode === "list");
    hideHoverPreview();
    playSfx("viewToggle");
    renderProjectsShowcase();
}

function swapCardCover(projectId, imgIndex, event) {
    if (event) event.stopPropagation();
    cardImageIndices[projectId] = imgIndex;
    const p = projectsData.find(x => x.id === projectId);
    if (!p || !p.images[imgIndex]) return;

    const imgEl = document.getElementById(`cover-img-${projectId}`);
    if (imgEl) imgEl.src = p.images[imgIndex];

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
        : projectsData.filter(p => p.category === activeProjectCat);

    if (activeProjectView === "list") {
        box.className = "projects-showcase-list";
        box.innerHTML = list.map((p, i) => {
            const data = p[currentLang] || p.pt;
            const cover = (p.images && p.images[0]) || "";
            const statusTxt = ui[p.statusKey] || p.statusKey;
            return `
                <div class="track-row"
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
        const activeIdx = cardImageIndices[p.id] || 0;
        const coverSrc = (p.images && p.images[activeIdx]) || (p.images && p.images[0]) || "";
        const statusTxt = ui[p.statusKey] || p.statusKey;
        const thumbsHtml = Array.isArray(p.images) && p.images.length > 1
            ? `<div class="thumb-strip">
                ${p.images.map((src, idx) => `
                    <button class="mini-thumb-btn ${idx === activeIdx ? "active" : ""}"
                            data-thumb-for="${p.id}"
                            onclick="swapCardCover('${p.id}', ${idx}, event)"
                            aria-label="Preview ${idx + 1}">
                        <img src="${src}" alt="" loading="lazy" decoding="async">
                    </button>
                `).join("")}
               </div>`
            : "";

        const tagsHtml = (p.tags || []).map(t => `<span class="tech-tag">${t}</span>`).join("");

        return `
            <article class="showcase-card spotlight-card" id="showcase-card-${p.id}">
                <div class="showcase-cover" onclick="openProject('${p.id}')">
                    <img id="cover-img-${p.id}" src="${coverSrc}" alt="${data.title}" loading="lazy" decoding="async">
                    <div class="showcase-top-badges">
                        <span class="idx-badge">0${i + 1} // <i class="fa-solid ${p.icon}"></i></span>
                        <span class="state-badge">${statusTxt}</span>
                    </div>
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
}

function renderProjectsGallery() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = projectsData.map(p => {
        const data = p[currentLang] || p.pt;
        const coverSrc = Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : "";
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
    closeAllModals();
    openModal("projects-gallery-modal");
}

function openProject(id) {
    const idx = projectsData.findIndex(item => item.id === id);
    if (idx === -1) return;
    const p = projectsData[idx];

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
}

function setupCarousel(p) {
    clearInterval(carouselInterval);
    const mediaBox = document.getElementById("modal-media");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const dotsBox = document.getElementById("carousel-dots");

    currentCarouselImages = Array.isArray(p.images) && p.images.length > 0 ? p.images : [];
    currentCarouselIndex = 0;

    if (currentCarouselImages.length > 0) {
        mediaBox.innerHTML = `<img src="${currentCarouselImages[0]}" id="carousel-img" alt="Project preview" decoding="async" style="opacity: 1; transition: opacity 240ms ease; cursor: zoom-in;" onclick="openLightboxFromCarousel()">`;
        const showControls = currentCarouselImages.length > 1;
        prevBtn.style.display = showControls ? "inline-flex" : "none";
        nextBtn.style.display = showControls ? "inline-flex" : "none";
        renderCarouselDots();

        if (showControls && !prefersReducedMotion) {
            carouselInterval = setInterval(() => stepCarousel(1), 4800);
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
        }, 130);
    }
    renderCarouselDots();

    if (currentCarouselImages.length > 1 && !prefersReducedMotion) {
        clearInterval(carouselInterval);
        carouselInterval = setInterval(() => stepCarousel(1), 4800);
    }
}

function stepCarousel(delta) {
    playSfx("thumbSwap");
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
        playSfx("closeModal");
    }
}

/* ================= 02. AWARDS ARENA & CERTIFICATES VAULT ================= */
function selectAward(awardId) {
    if (!awardsData.some(a => a.id === awardId)) return;
    activeAwardId = awardId;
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
            ? `<button type="button" class="cert-view-btn" onclick="openImageLightbox('${c.image}')"><i class="fa-solid fa-eye"></i> ${cLoc.btn}</button>`
            : `<a href="${c.url}" target="_blank" rel="noopener noreferrer" class="cert-view-btn"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${cLoc.btn}</a>`;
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

/* ================= 03. SKILLS RADAR & MATRIX ================= */
function setSkillFilter(filterId) {
    activeSkillFilter = filterId;
    playSfx("filter");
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
    if (norm.includes("iiot") || norm.includes("iot")) ["engine_monitoring", "vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));
    if (norm.includes("mqtt")) ["engine_monitoring", "vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));
    if (norm.includes("opc") || norm.includes("sparkplug") || norm.includes("uns") || norm.includes("isa-95")) ["vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));
    if (norm.includes("mes") || norm.includes("packml")) matchIds.add("praxis");
    if (norm.includes("telemetr")) ["engine_monitoring", "praescio", "vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));

    // TI & Software
    if (norm.includes("python") || norm.includes("fastapi")) ["praescio", "vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));
    if (norm.includes("c#") || norm.includes(".net")) matchIds.add("praxis");
    if (norm.includes("three") || norm.includes("webgl")) matchIds.add("praxis");
    if (norm.includes("opencv") || norm.includes("visão") || norm.includes("vision") || norm.includes("visión")) matchIds.add("praxis");
    if (norm.includes("machine") || norm.includes("mlp") || norm.includes("z-score")) ["praescio", "vigilia"].forEach(id => matchIds.add(id));
    if (norm.includes("java") || norm.includes("c++")) matchIds.add("engine_monitoring");
    if (norm.includes("sqlite") || norm.includes("postgresql")) ["vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));
    if (norm.includes("html") || norm.includes("css") || norm.includes("git")) ["engine_monitoring", "praescio", "vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));

    // Electrical & Embedded
    if (norm.includes("esp32") || norm.includes("microcontrol") || norm.includes("mikrocontroller") || norm.includes("wokwi") || norm.includes("motor") || norm.includes("esquema") || norm.includes("schaltplan") || norm.includes("schematic")) matchIds.add("engine_monitoring");
    if (norm.includes("sensor")) ["engine_monitoring", "vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));
    if (norm.includes("6-dof") || norm.includes("robótica") || norm.includes("robotics") || norm.includes("robotik")) matchIds.add("praxis");

    // Management & Product
    if (norm.includes("document")) ["engine_monitoring", "praescio", "vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));
    if (norm.includes("arquitet") || norm.includes("architect") || norm.includes("architektur")) ["vigilia", "praxis", "aether", "praescio"].forEach(id => matchIds.add(id));
    if (norm.includes("oee") || norm.includes("parada") || norm.includes("downtime") || norm.includes("stillstand")) ["vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));
    if (norm.includes("cmms") || norm.includes("fmea") || norm.includes("mtbf") || norm.includes("confiab") || norm.includes("reliab") || norm.includes("zuverl")) matchIds.add("aether");
    if (norm.includes("planej") || norm.includes("plan") || norm.includes("resolu") || norm.includes("problem") || norm.includes("visão de produto") || norm.includes("product vision") || norm.includes("visión de producto") || norm.includes("produktvision")) {
        ["engine_monitoring", "praescio", "vigilia", "praxis", "aether"].forEach(id => matchIds.add(id));
    }

    // Soft Skills (mapped to the projects where each was actively exercised)
    if (norm.includes("gestão de tempo") || norm.includes("time management") || norm.includes("gestión del tiempo") || norm.includes("zeitmanagement")) {
        ["praescio", "vigilia", "praxis"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("criatividade") || norm.includes("creativity") || norm.includes("creatividad") || norm.includes("kreativität")) {
        ["praescio", "praxis"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("analític") || norm.includes("analytic") || norm.includes("analytisch")) {
        ["engine_monitoring", "praescio", "vigilia", "praxis"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("aprendiz") || norm.includes("learning") || norm.includes("lernen")) {
        ["engine_monitoring", "praescio", "vigilia", "praxis"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("proativ") || norm.includes("proactiv")) {
        ["vigilia", "praxis", "praescio"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("adaptab") || norm.includes("anpassung")) {
        ["praescio", "vigilia", "praxis"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("comunica") || norm.includes("communic") || norm.includes("kommunik")) {
        ["engine_monitoring", "vigilia", "praxis"].forEach(id => matchIds.add(id));
    }
    if (norm.includes("equipe") || norm.includes("team")) {
        ["engine_monitoring", "praxis"].forEach(id => matchIds.add(id));
    }

    const matched = projectsData.filter(p => matchIds.has(p.id));

    renderSkillsModal();

    if (caption) {
        if (matched.length > 0) {
            const links = matched.map(p => {
                const t = (p[currentLang] || p.pt).title;
                return `<a href="#sec-projects" onclick="openProject('${p.id}'); return false;" class="accent-txt" style="font-weight:700; text-decoration:underline;">${t}</a>`;
            }).join(" • ");
            caption.innerHTML = `<strong>[${skillText}]</strong> — ${ui.connectedTo} ${links}`;
        } else {
            caption.innerHTML = `<strong>[${skillText}]</strong> — ${ui.noProjectMatch}`;
        }
    }
}

function renderSkillsModal() {
    const tabsEl = document.getElementById("skills-tabs");
    const contentEl = document.getElementById("skills-content");
    const countEl = document.getElementById("radar-total-count");
    if (!tabsEl || !contentEl) return;

    const ui = uiStrings[currentLang];

    let totalSkills = 0;
    skillsData.forEach(c => { totalSkills += (c.items[currentLang] || c.items.pt).length; });
    if (countEl) countEl.textContent = `${totalSkills} SKILLS`;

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

    const filteredCats = activeSkillFilter === "all"
        ? skillsData
        : skillsData.filter(cat => cat.id === activeSkillFilter);

    contentEl.innerHTML = filteredCats.map(cat => {
        const title = cat.names[currentLang] || cat.names.pt;
        const rawItems = cat.items[currentLang] || cat.items.pt;
        const items = skillSearchQuery
            ? rawItems.filter(s => s.toLowerCase().includes(skillSearchQuery))
            : rawItems;

        if (items.length === 0) return "";
        const tag = cat.type === "soft" ? ui.softTag : ui.hardTag;

        return `
            <section class="skill-category-card spotlight-card">
                <div class="skill-cat-header">
                    <span class="skill-cat-icon"><i class="fa-solid ${cat.icon}"></i></span>
                    <h3 class="skill-cat-title">${title}</h3>
                    <span class="skill-cat-tag">${tag}</span>
                </div>
                <div class="skill-pills">
                    ${items.map(skill => {
                        const escaped = skill.replace(/'/g, "\\'");
                        const isSel = selectedSkillName === skill;
                        return `<button type="button" class="skill-pill ${isSel ? "selected" : ""}" onclick="inspectSkillConnection('${escaped}')">${skill}</button>`;
                    }).join("")}
                </div>
            </section>
        `;
    }).join("");

    drawSkillsRadar();
    updateViewportMetrics();
}

function drawSkillsRadar() {
    const canvas = document.getElementById("skills-radar");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2 + 4;
    const radius = 96;

    ctx.clearRect(0, 0, w, h);

    const accent = cachedAccentColor;
    const gridStroke = cachedIsDark ? "rgba(255,255,255,0.12)" : "rgba(11,13,18,0.15)";
    const labelColor = cachedIsDark ? "#cbd5e1" : "#283244";
    const n = skillsData.length;

    for (let ring = 1; ring <= 4; ring++) {
        const r = (radius / 4) * ring;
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

    for (let i = 0; i < n; i++) {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = gridStroke;
        ctx.stroke();

        const lx = cx + Math.cos(angle) * (radius + 26);
        const ly = cy + Math.sin(angle) * (radius + 20);
        const isHighlighted = activeSkillFilter === skillsData[i].id;
        ctx.fillStyle = isHighlighted ? accent : labelColor;
        ctx.fillText(skillsData[i].shortLabel, lx, ly);
    }

    ctx.beginPath();
    const pts = [];
    for (let i = 0; i < n; i++) {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const boost = activeSkillFilter === skillsData[i].id ? 1.0 : skillsData[i].score;
        const r = radius * boost;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        pts.push({ x, y, active: activeSkillFilter === skillsData[i].id });
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.save();
    ctx.globalAlpha = cachedIsDark ? 0.17 : 0.22;
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.active ? 5.5 : 3.8, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
    }
}

/* ================= 04. LIVE TELEMETRY LAB ================= */
let labMode = "motor";
let motorCooling = true;
let motorRpm = 1750;
let motorLoad = 45;
let motorTemp = 52.4;
let motorVib = 1.8;
let oscPhase = 0;
let labVisible = false;

function switchLabMode(mode) {
    labMode = mode;
    document.getElementById("lab-tab-motor").classList.toggle("active", mode === "motor");
    document.getElementById("lab-tab-ai").classList.toggle("active", mode === "ai");
    const vTab = document.getElementById("lab-tab-vigilia");
    if (vTab) vTab.classList.toggle("active", mode === "vigilia");
    const pTab = document.getElementById("lab-tab-praxis");
    if (pTab) pTab.classList.toggle("active", mode === "praxis");
    const aTab = document.getElementById("lab-tab-aether");
    if (aTab) aTab.classList.toggle("active", mode === "aether");
    document.getElementById("lab-panel-motor").hidden = mode !== "motor";
    document.getElementById("lab-panel-ai").hidden = mode !== "ai";
    const vPanel = document.getElementById("lab-panel-vigilia");
    if (vPanel) vPanel.hidden = mode !== "vigilia";
    const pPanel = document.getElementById("lab-panel-praxis");
    if (pPanel) pPanel.hidden = mode !== "praxis";
    const aPanel = document.getElementById("lab-panel-aether");
    if (aPanel) aPanel.hidden = mode !== "aether";
    if (mode === "praxis") drawPraxisCellFrame();
    if (mode === "aether") renderAetherLab();
    playSfx("filter");
}

function updateMotorLab() {
    const rpmEl = document.getElementById("rpm-slider");
    const loadEl = document.getElementById("load-slider");
    if (!rpmEl || !loadEl) return;

    motorRpm = Number(rpmEl.value);
    motorLoad = Number(loadEl.value);

    document.getElementById("rpm-val").textContent = `${motorRpm} RPM`;
    document.getElementById("load-val").textContent = `${motorLoad}%`;

    const coolingFactor = motorCooling ? 0 : 16;
    motorTemp = 26 + (motorRpm / 3600) * 34 + (motorLoad / 100) * 24 + coolingFactor;
    motorVib = 0.3 + (motorRpm / 3600) * 2.8 + Math.pow(motorLoad / 100, 2) * 3.4;

    document.getElementById("gauge-temp").textContent = `${motorTemp.toFixed(1)} °C`;
    document.getElementById("gauge-vib").textContent = `${motorVib.toFixed(2)} mm/s`;

    const badge = document.getElementById("motor-health-badge");
    if (badge) {
        if (motorTemp > 82 || motorVib > 5.0) {
            badge.className = "lab-status-badge critical";
            badge.textContent = "CRITICAL";
        } else if (motorTemp > 68 || motorVib > 3.5) {
            badge.className = "lab-status-badge warning";
            badge.textContent = "WARNING";
        } else {
            badge.className = "lab-status-badge nominal";
            badge.textContent = "NOMINAL";
        }
    }
}

function toggleMotorCooling() {
    motorCooling = !motorCooling;
    const btn = document.getElementById("cooling-btn");
    if (btn) btn.classList.toggle("active", motorCooling);
    updateMotorLab();
    pushMqttPacket();
    playSfx("motorToggle", motorCooling);
}

function triggerMotorSpike() {
    const rpmEl = document.getElementById("rpm-slider");
    const loadEl = document.getElementById("load-slider");
    if (rpmEl && loadEl) {
        rpmEl.value = 3450;
        loadEl.value = 95;
        motorCooling = false;
        const btn = document.getElementById("cooling-btn");
        if (btn) btn.classList.remove("active");
        updateMotorLab();
        pushMqttPacket("ALERT_OVERLOAD");
        playSfx("alert");
    }
}

function pushMqttPacket(flag = "TELEMETRY") {
    const stream = document.getElementById("mqtt-stream");
    if (!stream) return;
    const payload = JSON.stringify({
        rpm: motorRpm,
        tempC: Number(motorTemp.toFixed(1)),
        vib: Number(motorVib.toFixed(2)),
        fan: motorCooling ? "ON" : "OFF",
        tag: flag
    });
    const line = document.createElement("div");
    line.className = "mqtt-line";
    line.innerHTML = `<span class="mqtt-topic">[MQTT factory/motor01]</span> ${payload}`;
    stream.prepend(line);
    while (stream.children.length > 8) stream.removeChild(stream.lastChild);
}

function initMotorLab() {
    updateMotorLab();
    pushMqttPacket("BOOT_OK");

    const labSec = document.getElementById("sec-lab");
    const canvas = document.getElementById("lab-oscilloscope");
    if (!canvas || !labSec) return;
    const ctx = canvas.getContext("2d");

    if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(entries => {
            labVisible = entries[0].isIntersecting;
        }, { threshold: 0.05 });
        obs.observe(labSec);
    } else {
        labVisible = true;
    }

    setInterval(() => {
        if (labVisible && labMode === "motor") pushMqttPacket();
    }, 1800);

    const drawOsc = () => {
        if (labVisible && labMode === "motor") {
            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            ctx.strokeStyle = "rgba(255,255,255,0.06)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            ctx.lineTo(w, h / 2);
            ctx.stroke();

            const freq = 0.015 + (motorRpm / 3600) * 0.075;
            const amp = 8 + (motorLoad / 100) * 38;
            if (!prefersReducedMotion) {
                oscPhase += 0.09 + (motorRpm / 3600) * 0.22;
            }

            ctx.beginPath();
            for (let x = 0; x < w; x += 3) {
                const harmonic = Math.sin(x * freq * 2.7 - oscPhase * 1.6) * (motorVib * 2.4);
                const y = h / 2 + Math.sin(x * freq + oscPhase) * amp + harmonic;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = motorTemp > 82 ? "#ef4444" : cachedAccentColor;
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        requestAnimationFrame(drawOsc);
    };
    requestAnimationFrame(drawOsc);
}

/* Mode B: PRAESCIO Behavioral MLP Simulator */
let aiMemory = { gerador: 1, cftv: 1, dutos: 1, lanterna: 1 };
let aiEpochs = 0;

function initAiLab() {
    renderAiBars();
    pushAiLog("MLP_VOLATILE_INIT // pesos uniformes [25%]");
}

function recordPlayerAction(key) {
    if (!aiMemory[key]) return;
    aiMemory[key] += 2.2;
    aiEpochs++;

    const badge = document.getElementById("ai-state-badge");
    if (badge) {
        badge.className = aiEpochs > 3 ? "lab-status-badge critical" : "lab-status-badge warning";
        badge.textContent = `EPOCH #${aiEpochs}`;
    }

    renderAiBars();
    pushAiLog(`INPUT_EVENT(${key.toUpperCase()}) -> pesos MLP recalculados`);
    playSfx("aiAction");
}

function resetAiLab() {
    aiMemory = { gerador: 1, cftv: 1, dutos: 1, lanterna: 1 };
    aiEpochs = 0;
    const badge = document.getElementById("ai-state-badge");
    if (badge) {
        badge.className = "lab-status-badge warning";
        badge.textContent = "CALIBRATING";
    }
    renderAiBars();
    pushAiLog("MEMORY_RESET // nova partida iniciada");
}

function renderAiBars() {
    const box = document.getElementById("ai-bars");
    const decisionEl = document.getElementById("ai-decision-text");
    if (!box) return;

    const total = Object.values(aiMemory).reduce((a, b) => a + b, 0);
    const entries = [
        { key: "gerador", label: "Emboscada / Vigiando Gerador G1", move: "ARMAR CILADA NO SETOR G1" },
        { key: "cftv", label: "Sabotagem de Rede CFTV", move: "CORTAR SINAL DE CÂMERAS CFTV" },
        { key: "dutos", label: "Interceptação em Dutos", move: "BLOQUEAR SAÍDA DE DUTOS" },
        { key: "lanterna", label: "Caça por Estímulo Luminoso", move: "CAÇAR FEIXE DE LANTERNA" }
    ];

    let topEntry = entries[0];
    let topPct = 0;

    box.innerHTML = entries.map(e => {
        const pct = Math.round((aiMemory[e.key] / total) * 100);
        if (pct > topPct) {
            topPct = pct;
            topEntry = e;
        }
        const scale = Math.max(0.02, pct / 100).toFixed(3);
        return `
            <div class="ai-bar-row">
                <div class="ai-bar-top">
                    <span>${e.label}</span>
                    <strong>${pct}%</strong>
                </div>
                <div class="ai-bar-track">
                    <div class="ai-bar-fill" style="transform: scaleX(${scale});"></div>
                </div>
            </div>
        `;
    }).join("");

    if (decisionEl) {
        decisionEl.textContent = aiEpochs === 0 ? "VASCULHAR COMPLEXO (25%)" : `${topEntry.move} (${topPct}%)`;
    }
}

function pushAiLog(text) {
    const stream = document.getElementById("ai-log-stream");
    if (!stream) return;
    const line = document.createElement("div");
    line.className = "mqtt-line";
    line.innerHTML = `<span class="mqtt-topic">[DUAL-AI]</span> ${text}`;
    stream.prepend(line);
    while (stream.children.length > 8) stream.removeChild(stream.lastChild);
}

/* Mode C: VIGILIA // UNS Interactive Flow Sandbox */
const vigiliaAssets = {
    cnc_01:      { port: 4841, gw: "line_01_gw", temp: 57.24, vib: 1.58, cycle: 2768, good: 100, bad: 6, oee: 86.2, z: 31.3 },
    conveyor_01: { port: 4842, gw: "line_01_gw", temp: 37.09, vib: 0.90, cycle: 1123, good: 101, bad: 4, oee: 91.4, z: 19.8 },
    press_01:    { port: 4840, gw: "line_01_gw", temp: 51.60, vib: 2.31, cycle: 3420, good: 63,  bad: 3, oee: 79.5, z: 34.7 },
    robot_01:    { port: 4843, gw: "line_02_gw", temp: 52.60, vib: 2.29, cycle: 1940, good: 88,  bad: 2, oee: 88.9, z: 24.1 }
};

const vigiliaNodeOrder = ["opcua", "gateway", "spb", "ml"];
let vigiliaAssetId = "cnc_01";
let vigiliaEvent = "RUN";
let vigiliaNode = "opcua";

function initVigiliaLab() {
    renderVigiliaLab();
}

function selectVigiliaAsset(assetId) {
    if (!vigiliaAssets[assetId]) return;
    vigiliaAssetId = assetId;
    document.querySelectorAll(".v-asset-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-vasset") === assetId);
    });
    renderVigiliaLab();
}

function setVigiliaEvent(ev) {
    vigiliaEvent = ev;
    document.querySelectorAll(".v-ev-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-vevent") === ev);
    });
    renderVigiliaLab();
    if (ev === "DDEATH" || ev === "ANOMALY" || ev === "MICROSTOP") {
        triggerAetherFromVigilia(vigiliaAssetId, ev);
    } else {
        playSfx("vigiliaHop");
    }
}

function inspectVigiliaNode(nodeId) {
    if (!vigiliaNodeOrder.includes(nodeId)) return;
    vigiliaNode = nodeId;
    renderVigiliaLab();
    playSfx("vigiliaHop");
}

function cycleVigiliaStep() {
    const idx = (vigiliaNodeOrder.indexOf(vigiliaNode) + 1) % vigiliaNodeOrder.length;
    vigiliaNode = vigiliaNodeOrder[idx];
    renderVigiliaLab();
    playSfx("vigiliaHop");
}

function copyVigiliaTopic() {
    const el = document.getElementById("v-topic-display");
    if (!el) return;
    const text = el.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`Copiado: ${text}`);
            playSfx("copy");
        });
    }
}

function renderVigiliaLab() {
    const asset = vigiliaAssets[vigiliaAssetId];
    if (!asset) return;

    const isOffline = vigiliaEvent === "DDEATH";
    const isAnomaly = vigiliaEvent === "ANOMALY";
    const isStop = vigiliaEvent === "MICROSTOP";

    const temp = isOffline ? 0 : isAnomaly ? +(asset.temp + 24.6).toFixed(2) : isStop ? +(asset.temp - 4.1).toFixed(2) : asset.temp;
    const vib = isOffline ? 0 : isAnomaly ? +(asset.vib + 4.8).toFixed(2) : isStop ? 0.12 : asset.vib;
    const cycle = isOffline ? 0 : isAnomaly ? asset.cycle + 680 : isStop ? 0 : asset.cycle;
    const oee = isOffline ? 0 : isAnomaly ? +(asset.oee - 21.4).toFixed(1) : isStop ? +(asset.oee - 32.8).toFixed(1) : asset.oee;
    const zScore = isOffline ? 0 : isAnomaly ? 88.6 : isStop ? 54.2 : asset.z;
    const cert = isOffline ? "DDEATH" : "DDATA";

    const stage = document.getElementById("vigilia-flow-stage");
    if (stage) stage.classList.toggle("is-offline", isOffline);

    document.querySelectorAll(".v-node").forEach(n => {
        const nid = n.getAttribute("data-vnode");
        n.classList.toggle("active", nid === vigiliaNode);
        n.classList.toggle("offline", isOffline && (nid === "spb" || nid === "opcua"));
    });

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText("v-node-asset", vigiliaAssetId);
    setText("v-node-gw", asset.gw);
    setText("v-node-cert", `${cert} • Protobuf`);
    setText("v-node-oee", isOffline ? "OFFLINE" : `OEE ${oee}%`);
    setText("v-node-zscore", isOffline ? "LWT Triggered" : `Z-Score: ${zScore} / 100`);

    setText("v-kpi-oee", isOffline ? "0.0%" : `${oee}%`);
    setText("v-kpi-tv", isOffline ? "— · —" : `${temp.toFixed(1)}°C · ${vib.toFixed(2)}`);
    setText("v-kpi-z", isOffline ? "N/A" : `${zScore} / 100`);

    const badge = document.getElementById("v-state-badge");
    if (badge) {
        badge.textContent = vigiliaEvent;
        badge.className = "lab-status-badge " + (isOffline || isAnomaly ? "critical" : isStop ? "warning" : "nominal");
    }

    const opcEndpoint = `opc.tcp://127.0.0.1:${asset.port}/vigilia/${vigiliaAssetId}/`;
    const spbTopic = `spBv1.0/viraldi_stamping/${cert}/${asset.gw}/${vigiliaAssetId}`;
    const lwtTopic = `spBv1.0/viraldi_stamping/NDEATH/${asset.gw}`;
    const tsUtc = new Date().toISOString();

    let tag = "";
    let topic = "";
    let desc = "";
    let frameTitle = "";
    let frameSize = "";
    let payload = {};

    if (vigiliaNode === "opcua") {
        tag = "NODE 01 // OPC UA SERVER";
        topic = opcEndpoint;
        desc = "Servidor IEC 62541 na rede OT expondo status, produção boa/refugo, temperatura, vibração e tempo de ciclo do ativo.";
        frameTitle = "OUTBOUND IEC 62541 FRAME";
        frameSize = `PORT :${asset.port}`;
        payload = {
            endpoint: opcEndpoint,
            namespace: `urn:viraldi:stamping:${vigiliaAssetId}`,
            browse_path: `Objects/Viraldi/Stamping/Line01/${vigiliaAssetId}`,
            tags: { status: vigiliaEvent, good_parts: asset.good, bad_parts: asset.bad, temperature_c: temp, vibration_mm_s: vib, cycle_time_ms: cycle },
            ts_utc: tsUtc
        };
    } else if (vigiliaNode === "gateway") {
        tag = "NODE 02 // DIN-RAIL EDGE PLC";
        topic = `bridge://ETH0_OT -> ETH1_IT (${asset.gw})`;
        desc = "Convergência industrial: lê o nó OPC UA em ETH0, serializa em Protobuf Sparkplug B e publica em ETH1 com LWT armado.";
        frameTitle = "EDGE BRIDGE CONTEXT";
        frameSize = "ARM64 • QoS 0/1";
        payload = {
            edge_node_id: asset.gw,
            bridge: "OT_NET (OPC UA) -> IT_NET (MQTT SpB)",
            lwt_topic: lwtTopic,
            acl_status: "LOCKED",
            source_asset: vigiliaAssetId,
            certificate: cert
        };
    } else if (vigiliaNode === "spb") {
        tag = "NODE 03 // MQTT SPARKPLUG B v3.0";
        topic = spbTopic;
        desc = isOffline
            ? "Queda detectada: o broker dispara o certificado DDEATH/NDEATH via Last Will & Testament para marcar o ativo como OFFLINE."
            : "Frame binário Protobuf (~182 B no fio) publicado no Unified Namespace ISA-95 com métricas tipadas e timestamp UTC.";
        frameTitle = "DECODED PROTOBUF FRAME";
        frameSize = isOffline ? "LWT // ~64 B" : "~182 B WIRE";
        payload = {
            edge_node_id: asset.gw,
            protocol: "MQTT Sparkplug B 3.0 (Binary Protobuf)",
            topic: spbTopic,
            lwt_topic: lwtTopic,
            decoded_metrics: { status: vigiliaEvent, good_parts: asset.good, bad_parts: asset.bad, temperature_c: temp, vibration_mm_s: vib, cycle_time_ms: cycle },
            ts_utc: tsUtc
        };
    } else {
        tag = "NODE 04 // OEE & Z-SCORE ML";
        topic = `uns://viraldi_stamping/analytics/${vigiliaAssetId}`;
        desc = isAnomaly
            ? "Desvio multivariado elevado detectado (Z-Score > 80): driver principal em temperatura e vibração RMS."
            : isStop
                ? "Perda classificada no Pareto de paradas como MICROSTOP, impactando Disponibilidade e OEE global."
                : isOffline
                    ? "Ativo offline: janela de análise pausada até recebimento do próximo certificado DBIRTH."
                    : "Pipeline analítico consolidando OEE (Disponibilidade × Performance × Qualidade) e baseline Z-Score (N=220).";
        frameTitle = "OEE & ANOMALY OUTPUT";
        frameSize = isOffline ? "PAUSED" : "MODEL V1 • N=220";
        payload = {
            asset_id: vigiliaAssetId,
            global_oee_pct: oee,
            anomaly_score: zScore,
            classification: isOffline ? "OFFLINE" : isAnomaly ? "CRITICAL" : isStop ? "WARNING" : "NORMAL",
            top_driver: isAnomaly ? "temp_vib_ratio" : isStop ? "microstop_loss" : "cycle_dev_pct",
            ts_utc: tsUtc
        };
    }

    setText("v-inspector-tag", tag);
    setText("v-topic-display", topic);
    setText("v-node-desc", desc);
    setText("v-frame-title", frameTitle);
    setText("v-frame-size", frameSize);
    setText("vigilia-json-box", JSON.stringify(payload, null, 2));
}

/* Mode D: PRAXIS MES & Robotic Cell Sandbox */
const praxisRecipes = {
    "REC-FUR-01": { name: "FURAÇÃO CNC", asset: "cnc_01", machine: "CNC VTX-450MT" },
    "REC-USI-01": { name: "USINAGEM CNC", asset: "cnc_01", machine: "CNC VTX-450MT" },
    "REC-EST-01": { name: "ESTAMPAGEM",   asset: "press_01", machine: "PRESS HP-450H" }
};

let praxisRecipeId = "REC-FUR-01";
let praxisTargetQty = 5;
let praxisFaultPct = 15;
let praxisOpSeq = 31;
let praxisRunning = false;
let praxisProduced = 0;
let praxisOk = 0;
let praxisNok = 0;
let praxisStep = "IDLE"; // IDLE | LOAD | PROCESS | UNLOAD | CONVEY | COMPLETE
let praxisPhaseT = 0;
let praxisCurrentIsNok = false;
let praxisSensorFlash = 0;
let praxisSensorColor = "#22c55e";
let praxisBeltOffset = 0;
let praxisPartX = 278;
let praxisPartVisible = false;
let praxisPartCounted = false;
let praxisRafStarted = false;

function initPraxisLab() {
    updatePraxisHud();
    pushPraxisLog("MES_READY // Aguardando despacho de ordem (DCMD)");
    drawPraxisCellFrame();

    if (!praxisRafStarted) {
        praxisRafStarted = true;
        let lastTime = performance.now();
        const tick = now => {
            const dt = Math.min(0.05, (now - lastTime) / 1000);
            lastTime = now;
            if (labVisible && labMode === "praxis") {
                stepPraxisSimulation(dt);
                drawPraxisCellFrame();
            }
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }
}

function selectPraxisRecipe(recipeId) {
    if (!praxisRecipes[recipeId]) return;
    praxisRecipeId = recipeId;
    document.querySelectorAll("#praxis-recipe-bar .v-ev-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-precipe") === recipeId);
    });
    updatePraxisHud();
    drawPraxisCellFrame();
}

function selectPraxisBatch(qty) {
    praxisTargetQty = Number(qty) || 5;
    document.querySelectorAll("#praxis-batch-bar .v-ev-btn").forEach(btn => {
        btn.classList.toggle("active", Number(btn.getAttribute("data-pbatch")) === praxisTargetQty);
    });
    if (!praxisRunning) {
        praxisProduced = 0;
        praxisOk = 0;
        praxisNok = 0;
        updatePraxisHud();
    }
}

function updatePraxisFaultRate() {
    const el = document.getElementById("praxis-fault-slider");
    if (!el) return;
    praxisFaultPct = Number(el.value);
    const lbl = document.getElementById("praxis-fault-val");
    if (lbl) lbl.textContent = `${praxisFaultPct}%`;
}

function dispatchPraxisOrder() {
    if (praxisRunning) return;
    praxisRunning = true;
    praxisProduced = 0;
    praxisOk = 0;
    praxisNok = 0;
    praxisStep = "LOAD";
    praxisPhaseT = 0;
    praxisPartVisible = false;
    praxisPartCounted = false;
    praxisCurrentIsNok = Math.random() * 100 < praxisFaultPct;

    const banner = document.getElementById("praxis-complete-banner");
    if (banner) banner.hidden = true;
    const btn = document.getElementById("praxis-dispatch-btn");
    if (btn) btn.disabled = true;

    const opCode = `OP-${String(praxisOpSeq).padStart(4, "0")}`;
    pushPraxisLog(`DCMD_DISPATCH ${opCode} | ${praxisRecipeId} | Lote: ${praxisTargetQty} pçs`);
    playSfx("praxisDispatch");
    updatePraxisHud();
}

function resetPraxisLab() {
    praxisRunning = false;
    praxisProduced = 0;
    praxisOk = 0;
    praxisNok = 0;
    praxisStep = "IDLE";
    praxisPhaseT = 0;
    praxisPartVisible = false;
    praxisPartCounted = false;
    praxisSensorFlash = 0;
    const banner = document.getElementById("praxis-complete-banner");
    if (banner) banner.hidden = true;
    const btn = document.getElementById("praxis-dispatch-btn");
    if (btn) btn.disabled = false;
    updatePraxisHud();
    pushPraxisLog("CELL_RESET // PackML -> IDLE");
    drawPraxisCellFrame();
}

function jumpPraxisToVigilia() {
    const rec = praxisRecipes[praxisRecipeId];
    switchLabMode("vigilia");
    if (rec && rec.asset) {
        selectVigiliaAsset(rec.asset);
        setVigiliaEvent(praxisRunning ? "RUN" : "RUN");
        inspectVigiliaNode("spb");
    }
    showToast(`Sincronizado com ${rec ? rec.asset : "cnc_01"} no VIGILIA`);
}

function stepPraxisSimulation(dt) {
    if (praxisSensorFlash > 0) {
        praxisSensorFlash = Math.max(0, praxisSensorFlash - dt * 2.5);
    }
    if (!praxisRunning) return;

    praxisBeltOffset = (praxisBeltOffset + dt * 52) % 24;
    praxisPhaseT += dt;

    if (praxisStep === "LOAD") {
        if (praxisPhaseT >= 0.75) {
            praxisStep = "PROCESS";
            praxisPhaseT = 0;
            updatePraxisHud();
        }
    } else if (praxisStep === "PROCESS") {
        if (praxisPhaseT >= 0.85) {
            praxisStep = "UNLOAD";
            praxisPhaseT = 0;
            updatePraxisHud();
        }
    } else if (praxisStep === "UNLOAD") {
        if (praxisPhaseT >= 0.75) {
            praxisStep = "CONVEY";
            praxisPhaseT = 0;
            praxisPartVisible = true;
            praxisPartCounted = false;
            praxisPartX = 278;
            updatePraxisHud();
        }
    } else if (praxisStep === "CONVEY") {
        praxisPartX += dt * 155;
        // Optical Sensor Cam 4 trigger at x = 428
        if (!praxisPartCounted && praxisPartX >= 428) {
            praxisPartCounted = true;
            praxisProduced++;
            if (praxisCurrentIsNok) {
                praxisNok++;
                praxisSensorColor = "#ef4444";
                playSfx("nok");
            } else {
                praxisOk++;
                praxisSensorColor = "#22c55e";
                playSfx("ok");
            }
            praxisSensorFlash = 1.0;

            const opCode = `OP-${String(praxisOpSeq).padStart(4, "0")}`;
            const verdict = praxisCurrentIsNok ? "NOK" : "OK";
            pushPraxisLog(`CAM4_${verdict} ${opCode} -> ${praxisProduced}/${praxisTargetQty} pçs`);
            updatePraxisHud();
        }

        if (praxisPartX >= 522) {
            praxisPartVisible = false;
            if (praxisProduced >= praxisTargetQty) {
                // Order completed!
                praxisRunning = false;
                praxisStep = "IDLE";
                const opCode = `OP-${String(praxisOpSeq).padStart(4, "0")}`;
                praxisOpSeq++;
                const banner = document.getElementById("praxis-complete-banner");
                const completeTxt = document.getElementById("praxis-complete-text");
                const ui = uiStrings[currentLang];
                if (completeTxt) completeTxt.textContent = `${opCode} · ${ui.praxisCompleteMsg}`;
                if (banner) banner.hidden = false;
                const btn = document.getElementById("praxis-dispatch-btn");
                if (btn) btn.disabled = false;
                pushPraxisLog(`ORDER_COMPLETED ${opCode} (${praxisOk} OK / ${praxisNok} NOK)`);
                showToast(`${opCode} completada!`);
                playSfx("complete");
                updatePraxisHud();
            } else {
                praxisStep = "LOAD";
                praxisPhaseT = 0;
                praxisCurrentIsNok = Math.random() * 100 < praxisFaultPct;
                updatePraxisHud();
            }
        }
    }
}

function updatePraxisHud() {
    const opCode = `OP-${String(praxisOpSeq).padStart(4, "0")}`;
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText("praxis-op-label", `${opCode} • LOTE`);
    setText("praxis-count-val", `${praxisProduced} / ${praxisTargetQty}`);
    setText("praxis-step-val", praxisRunning ? praxisStep : "IDLE");
    setText("praxis-quality-val", `${praxisOk} OK · ${praxisNok} NOK`);

    const badge = document.getElementById("praxis-status-badge");
    if (badge) {
        badge.textContent = praxisRunning ? "EXECUTE" : "IDLE";
        badge.className = "lab-status-badge " + (praxisRunning ? "warning" : "nominal");
    }

    const fill = document.getElementById("praxis-progress-fill");
    if (fill) {
        const ratio = praxisTargetQty > 0 ? Math.min(1, praxisProduced / praxisTargetQty) : 0;
        fill.style.transform = `scaleX(${ratio.toFixed(3)})`;
    }
}

function pushPraxisLog(text) {
    const stream = document.getElementById("praxis-log-stream");
    if (!stream) return;
    const line = document.createElement("div");
    line.className = "mqtt-line";
    line.innerHTML = `<span class="mqtt-topic">[PRAXIS]</span> ${text}`;
    stream.prepend(line);
    while (stream.children.length > 8) stream.removeChild(stream.lastChild);
}

function drawPraxisCellFrame() {
    const canvas = document.getElementById("praxis-cell-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const accent = cachedAccentColor || "#c8ff00";
    const rec = praxisRecipes[praxisRecipeId];

    ctx.clearRect(0, 0, w, h);

    // Subtle floor grid
    ctx.strokeStyle = "rgba(255,255,255,0.045)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 28) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath(); ctx.moveTo(16, 152); ctx.lineTo(w - 16, 152); ctx.stroke();

    // 1. Machine (CNC / Press)
    const isProcessing = praxisStep === "PROCESS";
    ctx.fillStyle = "#161b26";
    ctx.strokeStyle = isProcessing ? accent : "rgba(255,255,255,0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(28, 52, 102, 100, 8);
    ctx.fill();
    ctx.stroke();

    // Machine window
    ctx.fillStyle = isProcessing ? "rgba(200,255,0,0.12)" : "#0b0f17";
    ctx.fillRect(42, 74, 74, 46);
    ctx.fillStyle = isProcessing ? accent : "#64748b";
    ctx.font = "700 9px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(rec ? rec.machine : "CNC", 79, 66);
    ctx.fillText(isProcessing ? "MACHINING" : "READY", 79, 101);

    // 2. Conveyor Belt (x: 266 -> 514)
    ctx.fillStyle = "#1c2331";
    ctx.fillRect(266, 126, 248, 16);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.strokeRect(266, 126, 248, 16);
    // Belt cleats
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    for (let bx = 266 + praxisBeltOffset; bx < 514; bx += 24) {
        ctx.beginPath(); ctx.moveTo(bx, 126); ctx.lineTo(bx, 142); ctx.stroke();
    }
    // Conveyor legs
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(290, 142); ctx.lineTo(290, 152);
    ctx.moveTo(490, 142); ctx.lineTo(490, 152);
    ctx.stroke();

    // 3. Outfeed Crate (Gitterbox)
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(514, 122, 32, 30);

    // 4. Optical Sensor Cam 4 Gantry at x = 428
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(428, 52); ctx.lineTo(428, 126);
    ctx.stroke();
    // Camera head
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = praxisSensorFlash > 0.1 ? praxisSensorColor : accent;
    ctx.lineWidth = 2;
    ctx.fillRect(412, 42, 32, 16);
    ctx.strokeRect(412, 42, 32, 16);
    // Laser beam
    ctx.strokeStyle = praxisSensorFlash > 0.1 ? praxisSensorColor : "rgba(0,229,255,0.35)";
    ctx.lineWidth = praxisSensorFlash > 0.1 ? 3 : 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(428, 58); ctx.lineTo(428, 126); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 9px 'JetBrains Mono', monospace";
    ctx.fillText("CAM 4", 428, 34);

    // 5. Moving Workpiece on Belt
    if (praxisPartVisible) {
        const py = praxisPartX > 504 ? 124 : 112;
        ctx.fillStyle = praxisPartCounted ? praxisSensorColor : accent;
        ctx.fillRect(praxisPartX - 9, py, 18, 14);
        ctx.strokeStyle = "#06080c";
        ctx.lineWidth = 1;
        ctx.strokeRect(praxisPartX - 9, py, 18, 14);
    }

    // 6. Articulated 6-Axis Robot Arm (Base at x=196, y=152)
    let j1 = -0.55; // radians from vertical up
    let j2 = 1.05;
    let holding = false;

    if (praxisStep === "LOAD") {
        const p = Math.min(1, praxisPhaseT / 0.75);
        j1 = -0.3 - p * 0.65;
        j2 = 0.8 + p * 0.35;
        holding = true;
    } else if (praxisStep === "PROCESS") {
        j1 = -0.15;
        j2 = 0.65;
    } else if (praxisStep === "UNLOAD") {
        const p = Math.min(1, praxisPhaseT / 0.75);
        j1 = -0.95 + p * 1.65;
        j2 = 1.15 - p * 0.18;
        holding = true;
    } else if (praxisStep === "CONVEY") {
        j1 = 0.15;
        j2 = 0.8;
    }

    const bx = 196;
    const by = 144;
    const L1 = 54;
    const L2 = 48;
    const ex = bx + Math.sin(j1) * L1;
    const ey = by - Math.cos(j1) * L1;
    const hx = ex + Math.sin(j1 + j2) * L2;
    const hy = ey - Math.cos(j1 + j2) * L2;

    // Robot pedestal
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(bx - 16, 138, 32, 14);

    // Arm segments (industrial orange like PRAXIS!)
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    // Joints
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 2;
    [ [bx, by], [ex, ey], [hx, hy] ].forEach(([jx, jy]) => {
        ctx.beginPath(); ctx.arc(jx, jy, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Held part in gripper
    if (holding) {
        ctx.fillStyle = accent;
        ctx.fillRect(hx - 8, hy + 2, 16, 12);
    }

    // Labels
    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 9px 'JetBrains Mono', monospace";
    ctx.fillText("ROBOT_01", bx, 168);
    ctx.fillText("CONVEYOR_01", 390, 168);
    ctx.fillText(rec ? rec.asset.toUpperCase() : "CNC_01", 79, 168);
}

/* Mode E: AETHER CMMS, FMEA & Real VIGILIA -> AETHER Auto-Triage Integration */
const aetherFmeaRules = {
    HIGH_VIB_HIGH_TEMP: {
        ruleId: "FMEA-BRG-01",
        mode: "Severe bearing wear / lubrication loss",
        cause: "Degraded bearing grease, excessive radial load, or thermal expansion.",
        rpn: 252,
        priority: "CRITICAL",
        checklist: [
            "Isolate equipment energy sources (LOTO).",
            "Measure bearing housing temperature with IR gun.",
            "Inspect grease condition and replace 6205-2RS bearing.",
            "Re-verify RMS vibration under nominal RPM."
        ]
    },
    HIGH_VIB_NORMAL_TEMP: {
        ruleId: "FMEA-MNT-02",
        mode: "Mechanical looseness or shaft misalignment",
        cause: "Loose anchor bolts, worn coupling elastomer, or unbalanced rotor.",
        rpn: 140,
        priority: "CRITICAL",
        checklist: [
            "Isolate equipment energy sources (LOTO).",
            "Torque-check baseplate and motor mounting bolts.",
            "Inspect flexible coupling insert for wear or cracking.",
            "Verify laser shaft alignment within OEM tolerance."
        ]
    },
    NETWORK_LOSS: {
        ruleId: "FMEA-NET-03",
        mode: "Sparkplug B edge disconnect (DDEATH)",
        cause: "ETH1/IT drop, broker timeout, or edge PLC power interruption.",
        rpn: 72,
        priority: "CRITICAL",
        checklist: [
            "Verify 24VDC supply on DIN-rail edge gateway.",
            "Inspect ETH0/ETH1 link LEDs and switch port.",
            "Confirm Mosquitto ACL & LWT recovery (DBIRTH)."
        ]
    },
    CYCLE_DRIFT: {
        ruleId: "FMEA-CYC-04",
        mode: "Micro-stoppage / cycle-time drift",
        cause: "Sensor debounce delay, pneumatic pressure dip, or minor sheet jam.",
        rpn: 96,
        priority: "HIGH",
        checklist: [
            "Check inductive proximity sensor (SNS-IND-M12) alignment.",
            "Inspect pneumatic solenoid valve (VLV-SOL-24V) actuation.",
            "Confirm nominal cycle time returns inside ±5% band."
        ]
    }
};

let aetherMwoSeq = 9;
let aetherOrders = [];
let aetherSelectedId = null;
let aetherParts = [
    { sku: "BLT-DRV-HTD", name: "HTD Timing Drive Belt 8M-720", qty: 1, min: 2 },
    { sku: "BRG-6205-2RS", name: "Deep Groove Ball Bearing 6205-2RS", qty: 2, min: 2 },
    { sku: "SNS-IND-M12", name: "Inductive Proximity Sensor M12 PNP", qty: 4, min: 3 },
    { sku: "VLV-SOL-24V", name: "Pneumatic Solenoid Valve 24VDC 5/2", qty: 4, min: 2 }
];

function initAetherLab() {
    // Seed 1 historical closed MWO matching real validation screenshot
    aetherOrders = [
        {
            id: "MWO-2026-0007",
            assetId: "press_01",
            source: "VIGILIA_FAULT",
            status: "CLOSED",
            signature: "HIGH_VIB_NORMAL_TEMP",
            priority: "CRITICAL",
            rpn: 140,
            score: 82.4,
            checks: [true, true, true, true],
            openedAt: "20:11:44Z"
        }
    ];
    aetherSelectedId = "MWO-2026-0007";
    pushAetherLog("MQTT_SUB spBv1.0/viraldi_stamping/{DDATA,DDEATH}/+/+ ARMED");
    renderAetherLab();
}

function triggerAetherFromVigilia(assetId, vigiliaEv) {
    let sig = "CYCLE_DRIFT";
    let src = "VIGILIA_FAULT";
    let score = 64.5;

    if (vigiliaEv === "DDEATH") {
        sig = "NETWORK_LOSS";
        src = "VIGILIA_DDEATH";
        score = 95.0;
    } else if (vigiliaEv === "ANOMALY") {
        sig = "HIGH_VIB_HIGH_TEMP";
        src = "VIGILIA_ML";
        score = 88.6;
    } else if (vigiliaEv === "MICROSTOP") {
        sig = "CYCLE_DRIFT";
        src = "VIGILIA_FAULT";
        score = 71.2;
    }

    const rule = aetherFmeaRules[sig] || aetherFmeaRules.CYCLE_DRIFT;
    const mwoId = `MWO-2026-${String(aetherMwoSeq++).padStart(4, "0")}`;
    const nowUtc = new Date().toISOString().slice(11, 19) + "Z";

    const newOrder = {
        id: mwoId,
        assetId,
        source: src,
        status: "OPEN",
        signature: sig,
        priority: rule.priority,
        rpn: rule.rpn,
        score,
        checks: rule.checklist.map(() => false),
        openedAt: nowUtc
    };

    aetherOrders.unshift(newOrder);
    aetherSelectedId = mwoId;

    pushAetherLog(`AUTO_TRIAGE ${src}(${assetId}) -> ${mwoId} [${sig} · RPN ${rule.rpn}]`);
    playSfx("mwoOpen");
    showToast(`AETHER capturou ${vigiliaEv} em ${assetId} → ${mwoId}`);
    renderAetherLab();
}

function simulateFaultFromVigiliaBridge() {
    const assets = ["press_01", "cnc_01", "conveyor_01", "robot_01"];
    const events = ["ANOMALY", "DDEATH", "MICROSTOP"];
    const asset = assets[Math.floor(Math.random() * assets.length)];
    const ev = events[Math.floor(Math.random() * events.length)];
    vigiliaAssetId = asset;
    vigiliaEvent = ev;
    document.querySelectorAll(".v-asset-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-vasset") === asset));
    document.querySelectorAll(".v-ev-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-vevent") === ev));
    renderVigiliaLab();
    triggerAetherFromVigilia(asset, ev);
}

function selectAetherMwo(mwoId) {
    aetherSelectedId = mwoId;
    playSfx("vigiliaHop");
    renderAetherLab();
}

function toggleAetherCheck(mwoId, idx) {
    const ord = aetherOrders.find(o => o.id === mwoId);
    if (!ord) return;
    ord.checks[idx] = !ord.checks[idx];
    playSfx("thumbSwap");
    renderAetherLab();
}

function transitionAetherMwo(mwoId, nextStatus) {
    const ord = aetherOrders.find(o => o.id === mwoId);
    if (!ord) return;

    const partSel = document.getElementById("aether-part-select");
    const chosenSku = partSel ? partSel.value : "";
    if (nextStatus === "CLOSED" && chosenSku) {
        const part = aetherParts.find(p => p.sku === chosenSku);
        if (part && part.qty > 0) {
            part.qty -= 1;
            pushAetherLog(`PART_DEDUCT ${chosenSku} on ${mwoId} (qty=${part.qty})`);
            if (part.qty <= part.min) {
                pushAetherLog(`LOW_STOCK_ALERT ${part.sku} (${part.qty}/${part.min})`);
            }
        }
    }

    ord.status = nextStatus;
    pushAetherLog(`TRANSITION ${mwoId} -> ${nextStatus}`);
    playSfx(nextStatus === "CLOSED" ? "complete" : "praxisDispatch");
    renderAetherLab();
}

function restockAetherPart(sku) {
    const part = aetherParts.find(p => p.sku === sku);
    if (!part) return;
    part.qty += 2;
    pushAetherLog(`RESTOCK +2 ${sku} (on_hand=${part.qty})`);
    playSfx("ok");
    renderAetherLab();
}

function pushAetherLog(text) {
    const stream = document.getElementById("aether-log-stream");
    if (!stream) return;
    const line = document.createElement("div");
    line.className = "mqtt-line";
    line.innerHTML = `<span class="mqtt-topic">[AETHER]</span> ${text}`;
    stream.prepend(line);
    while (stream.children.length > 8) stream.removeChild(stream.lastChild);
}

function renderAetherLab() {
    const openList = aetherOrders.filter(o => o.status === "OPEN");
    const progList = aetherOrders.filter(o => o.status === "IN_PROGRESS");
    const closedList = aetherOrders.filter(o => o.status === "CLOSED");
    const lowStockCount = aetherParts.filter(p => p.qty <= p.min).length;
    const availPct = Math.max(72.0, 99.0 - (openList.length * 4.8 + progList.length * 2.2));

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText("aether-kpi-open", String(openList.length + progList.length));
    setText("aether-kpi-avail", `${availPct.toFixed(1)}%`);
    setText("aether-kpi-stock", String(lowStockCount));
    setText("aether-cnt-open", String(openList.length));
    setText("aether-cnt-prog", String(progList.length));
    setText("aether-cnt-closed", String(closedList.length));

    const badge = document.getElementById("aether-open-badge");
    const activeTotal = openList.length + progList.length;
    if (badge) {
        badge.textContent = String(activeTotal);
        badge.hidden = activeTotal === 0;
    }

    const renderCards = arr => {
        if (arr.length === 0) return `<div class="aether-empty">—</div>`;
        return arr.map(o => {
            const pCls = o.priority === "CRITICAL" ? "crit" : "high";
            const selCls = o.id === aetherSelectedId ? "active" : "";
            return `
                <button type="button" class="mwo-card ${pCls} ${selCls}" onclick="selectAetherMwo('${o.id}')">
                    <div class="mwo-card-top"><span>${o.id}</span><span>RPN ${o.rpn}</span></div>
                    <strong>${o.assetId}</strong>
                    <small>${o.signature}</small>
                </button>
            `;
        }).join("");
    };

    const elOpen = document.getElementById("aether-list-open");
    const elProg = document.getElementById("aether-list-prog");
    const elClosed = document.getElementById("aether-list-closed");
    if (elOpen) elOpen.innerHTML = renderCards(openList);
    if (elProg) elProg.innerHTML = renderCards(progList);
    if (elClosed) elClosed.innerHTML = renderCards(closedList);

    // Spare parts inventory
    const partsEl = document.getElementById("aether-parts-list");
    if (partsEl) {
        partsEl.innerHTML = aetherParts.map(p => {
            const isLow = p.qty <= p.min;
            return `
                <div class="aether-part-row ${isLow ? "low" : ""}">
                    <div class="aether-part-info">
                        <strong>${p.sku}</strong>
                        <small>${p.qty} / min ${p.min} ${isLow ? "• LOW" : "• OK"}</small>
                    </div>
                    <button type="button" class="aether-restock-btn" onclick="restockAetherPart('${p.sku}')">+2</button>
                </div>
            `;
        }).join("");
    }

    // FMEA Diagnostic Drawer
    const fmeaBody = document.getElementById("aether-fmea-body");
    const rpnBadge = document.getElementById("aether-rpn-badge");
    const sel = aetherOrders.find(o => o.id === aetherSelectedId);
    if (!fmeaBody || !rpnBadge) return;

    if (!sel) {
        rpnBadge.className = "lab-status-badge nominal";
        rpnBadge.textContent = "STANDBY";
        return;
    }

    const rule = aetherFmeaRules[sel.signature] || aetherFmeaRules.CYCLE_DRIFT;
    rpnBadge.className = "lab-status-badge " + (sel.status === "CLOSED" ? "nominal" : "critical");
    rpnBadge.textContent = `${rule.ruleId} · RPN ${rule.rpn}`;

    const checklistHtml = rule.checklist.map((step, i) => `
        <label class="fmea-check-item">
            <input type="checkbox" ${sel.checks[i] ? "checked" : ""} onchange="toggleAetherCheck('${sel.id}', ${i})">
            <span>${step}</span>
        </label>
    `).join("");

    let actionHtml = "";
    if (sel.status === "OPEN") {
        actionHtml = `<div class="fmea-actions-row"><button type="button" class="fmea-btn" onclick="transitionAetherMwo('${sel.id}', 'IN_PROGRESS')">INICIAR ATENDIMENTO →</button></div>`;
    } else if (sel.status === "IN_PROGRESS") {
        const opts = aetherParts.map(p => `<option value="${p.sku}">${p.sku} (${p.qty})</option>`).join("");
        actionHtml = `
            <div class="fmea-actions-row">
                <select id="aether-part-select" class="fmea-select">
                    <option value="">Sem consumo de peça</option>
                    ${opts}
                </select>
                <button type="button" class="fmea-btn" onclick="transitionAetherMwo('${sel.id}', 'CLOSED')">FECHAR MWO ✓</button>
            </div>
        `;
    } else {
        actionHtml = `<div class="mono-tag" style="color:#4ade80; margin-top:auto;">✓ CLOSED · ${sel.source} · ${sel.openedAt}</div>`;
    }

    fmeaBody.innerHTML = `
        <div class="fmea-title">${sel.id} · ${sel.assetId} (${sel.status})</div>
        <div style="font-size:0.76rem; color:#cbd5e1;"><strong>Failure Mode:</strong> ${rule.mode}</div>
        <div style="font-size:0.74rem; color:#94a3b8;"><strong>Probable Cause:</strong> ${rule.cause}</div>
        <div class="fmea-checklist">${checklistHtml}</div>
        ${actionHtml}
    `;
}

/* ================= COPY EMAIL & MODALS ================= */
function copyEmail() {
    const email = "mateusdossantoscavalheiro@gmail.com";
    const ui = uiStrings[currentLang];
    playSfx("copy");
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast(ui.emailCopied));
    } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(ui.emailCopied);
    }
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.style.display = "flex";
}

function closeAllModals(silent = false) {
    clearInterval(carouselInterval);
    let anyOpen = false;
    document.querySelectorAll(".modal-overlay").forEach(m => {
        if (m.style.display === "flex") anyOpen = true;
        m.style.display = "none";
    });
    if (!silent && anyOpen) playSfx("closeModal");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadState);
} else {
    loadState();
}

window.addEventListener("click", e => {
    if (!e.target.closest("#color-picker-wrap")) {
        closeColorFan();
    }
    if (!e.target.closest("#quick-fab")) {
        closeQuickFab();
    }
    if (!e.target.closest("#hero-search-capsule")) {
        closeHeroSuggestions();
    }
    if (e.target.id === "lightbox-modal") {
        closeLightbox();
        return;
    }
    if (e.target.classList.contains("modal-overlay")) {
        closeAllModals();
    }
});

window.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        scrollToSection("hero");
        const heroInput = document.getElementById("hero-cmd-input");
        if (heroInput) {
            heroInput.focus();
            openHeroSuggestions();
        }
        return;
    }
    if (e.key === "Escape") {
        closeColorFan();
        closeQuickFab();
        closeHeroSuggestions();
        const lb = document.getElementById("lightbox-modal");
        if (lb && lb.style.display === "flex") {
            closeLightbox();
        } else {
            closeAllModals();
        }
    }
    const prjModal = document.getElementById("project-modal");
    if (prjModal && prjModal.style.display === "flex") {
        if (e.key === "ArrowRight") stepCarousel(1);
        if (e.key === "ArrowLeft") stepCarousel(-1);
    }
});

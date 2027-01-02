/* ================= 04. BUILD LOG — STICKY ORBITAL SCROLLYTELLING (7x5 REAL ENGINEERING STEPS, EN/PT/ES/DE) ================= */
/* Strict ISA-95 base-to-top order:
   1. engine_monitoring -> 2. praescio -> 3. vigilia -> 4. praxis -> 5. aether -> 6. vectis -> 7. nexus */

const buildLogData = {
    engine_monitoring: {
        label: "MOTOR // MQTT",
        icon: "fa-microchip",
        steps: [
            {
                mediaType: "image",
                img: "./assets/engine_monitoring/miniature_p2.png",
                en: { tag: "01 // HARDWARE", short: "ESP32 Bench", title: "Electronic prototyping in Wokwi", desc: "ESP32 wired with DHT22 temperature sensor, dual potentiometers (vibration & current), 3 status LEDs, and I2C LCD display.", deliverable: "Wokwi Schematic + Pinout Map" },
                pt: { tag: "01 // HARDWARE", short: "Bancada ESP32", title: "Prototipagem eletrônica no Wokwi", desc: "ESP32 integrado ao sensor DHT22, dois potenciômetros (vibração e corrente), 3 LEDs de estado e display LCD I2C.", deliverable: "Esquemático Wokwi + Mapa de Pinos" },
                es: { tag: "01 // HARDWARE", short: "Banco ESP32", title: "Prototipado electrónico en Wokwi", desc: "ESP32 conectado a DHT22, dos potenciómetros (vibración y corriente), 3 LEDs de estado y pantalla LCD I2C.", deliverable: "Esquema Wokwi + Mapa de Pines" },
                de: { tag: "01 // HARDWARE", short: "ESP32-Aufbau", title: "Elektronik-Prototyping in Wokwi", desc: "ESP32 mit DHT22-Sensor, zwei Potentiometern (Vibration & Strom), 3 Status-LEDs und I2C-LCD-Display.", deliverable: "Wokwi-Schaltplan + Pin-Belegung" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "C++ FIRMWARE // MQTT",
                    title: "esp32_publisher.cpp -> HiveMQ",
                    lines: [
                        "BROKER   broker.hivemq.com:1883",
                        "TOPIC    factory/motor01",
                        "PAYLOAD  \"24.0,47,20\"  // temp,vib,amp",
                        "",
                        "LCD ->   T:39.4°C  V:32%  C:31A",
                        "LED ->   GREEN=NOM | YELLOW=WARN | RED=CRIT"
                    ]
                },
                en: { tag: "02 // FIRMWARE", short: "MQTT Pub", title: "Embedded C++ & MQTT telemetry stream", desc: "ESP32 connects to Wi-Fi, samples temperature, vibration, and current, updates the LCD, and publishes CSV frames to HiveMQ.", deliverable: "C++ Firmware + Topic factory/motor01" },
                pt: { tag: "02 // FIRMWARE", short: "MQTT Pub", title: "Firmware C++ & publicação MQTT", desc: "ESP32 conecta ao Wi-Fi, lê temperatura, vibração e corrente, atualiza o LCD e publica os dados no broker HiveMQ.", deliverable: "Firmware C++ + Tópico factory/motor01" },
                es: { tag: "02 // FIRMWARE", short: "MQTT Pub", title: "Firmware C++ y publicación MQTT", desc: "El ESP32 se conecta a Wi-Fi, lee temperatura, vibración y corriente, actualiza el LCD y publica en HiveMQ.", deliverable: "Firmware C++ + Tópico factory/motor01" },
                de: { tag: "02 // FIRMWARE", short: "MQTT-Pub", title: "C++-Firmware & MQTT-Telemetrie", desc: "ESP32 verbindet sich per WLAN, erfasst Temperatur, Vibration und Strom, aktualisiert das LCD und sendet an HiveMQ.", deliverable: "C++-Firmware + Topic factory/motor01" }
            },
            {
                mediaType: "image",
                img: "./assets/engine_monitoring/miniature_p3.png",
                en: { tag: "03 // SENSING", short: "Live LCD", title: "Local readouts & threshold indicators", desc: "Real-time bench test verifying LCD telemetry (T:39.4 °C, V:32%, C:31 A) alongside immediate visual warning LEDs.", deliverable: "Calibrated Local Threshold Logic" },
                pt: { tag: "03 // LEITURA", short: "LCD ao Vivo", title: "Leitura local & alertas em LEDs", desc: "Validação em bancada exibindo T:39.4 °C, V:32% e C:31 A no LCD com acionamento imediato dos LEDs de alerta.", deliverable: "Lógica Local de Limites Calibrada" },
                es: { tag: "03 // LECTURA", short: "LCD en Vivo", title: "Lectura local y alertas por LEDs", desc: "Prueba en banco mostrando T:39.4 °C, V:32% y C:31 A en el LCD con LEDs de advertencia inmediatos.", deliverable: "Lógica Local de Umbrales Calibrada" },
                de: { tag: "03 // SENSORIK", short: "Live-LCD", title: "Lokale Anzeige & Grenzwert-LEDs", desc: "Prüfstandstest mit Echtzeitwerten (T:39.4 °C, V:32%, C:31 A) und sofortiger LED-Warnanzeige.", deliverable: "Kalibrierte Grenzwertlogik" }
            },
            {
                mediaType: "image",
                img: "./assets/engine_monitoring/miniature_p4.png",
                en: { tag: "04 // BACKEND", short: "Java Client", title: "Java MQTT consumer & critical alerts", desc: "Side-by-side integration: Wokwi streams live packets (24.0,47,20) into MonitoramentoMotor.java triggering critical vibration alarms.", deliverable: "Java Maven Consumer + Alarm Engine" },
                pt: { tag: "04 // BACKEND", short: "Cliente Java", title: "Consumo em Java & alarmes críticos", desc: "Integração lado a lado: Wokwi envia (24.0,47,20) ao MonitoramentoMotor.java disparando alerta crítico de vibração.", deliverable: "Cliente Java Maven + Motor de Alarmes" },
                es: { tag: "04 // BACKEND", short: "Cliente Java", title: "Consumo en Java y alarmas críticas", desc: "Integración lado a lado: Wokwi envía (24.0,47,20) a MonitoramentoMotor.java activando alerta crítica de vibración.", deliverable: "Cliente Java Maven + Motor de Alarmas" },
                de: { tag: "04 // BACKEND", short: "Java-Client", title: "Java-MQTT-Client & Kritikalarm", desc: "Live-Integration: Wokwi sendet (24.0,47,20) an MonitoramentoMotor.java und löst kritischen Vibrationsalarm aus.", deliverable: "Java-Maven-Client + Alarm-Engine" }
            },
            {
                mediaType: "image",
                img: "./assets/engine_monitoring/miniature_p1.png",
                en: { tag: "05 // DELIVERY", short: "Docs + Lab", title: "Technical PDF & interactive web motor", desc: "Concluded at CentroWEG with full PDF engineering documentation and recreated in this portfolio as a live 2D/3D motor lab.", deliverable: "PDF Report + Interactive Motor Lab" },
                pt: { tag: "05 // ENTREGA", short: "PDF + Lab", title: "Relatório técnico & motor web interativo", desc: "Concluído no CentroWEG com documentação PDF completa e recriado no portfólio como laboratório interativo 2D/3D.", deliverable: "Relatório PDF + Lab Motor Interativo" },
                es: { tag: "05 // ENTREGA", short: "PDF + Lab", title: "Informe técnico y motor web interactivo", desc: "Finalizado en CentroWEG con documentación PDF y recreado en este portafolio como laboratorio interactivo 2D/3D.", deliverable: "Informe PDF + Lab Motor Interactivo" },
                de: { tag: "05 // ABGABE", short: "PDF + Lab", title: "Technischer Bericht & Web-Motorlabor", desc: "Am CentroWEG mit PDF-Dokumentation abgeschlossen und hier als interaktives 2D/3D-Motorlabor umgesetzt.", deliverable: "PDF-Bericht + Interaktives Labor" }
            }
        ]
    },
    praescio: {
        label: "PRAESCIO",
        icon: "fa-brain",
        steps: [
            {
                mediaType: "image",
                img: "./assets/praescio/miniature_p1.jpg",
                en: { tag: "01 // MAP GEN", short: "4 Topologies", title: "Procedural facility maps with BFS check", desc: "Generates 4 architectural layouts (Double Grid, Perimeter Ring, Asymmetric Wing, H-Bunker) mirrored and verified reachable by BFS.", deliverable: "world/map.py + BFS Reachability Proof" },
                pt: { tag: "01 // MAPAS", short: "4 Topologias", title: "Mapas procedurais validados por BFS", desc: "Gera 4 layouts (Double Grid, Perimeter Ring, Asymmetric Wing, H-Bunker) espelhados e validados por busca em largura (BFS).", deliverable: "world/map.py + Validação BFS" },
                es: { tag: "01 // MAPAS", short: "4 Topologías", title: "Mapas procedurales validados con BFS", desc: "Genera 4 diseños (Double Grid, Perimeter Ring, Asymmetric Wing, H-Bunker) reflejados y validados por BFS.", deliverable: "world/map.py + Validación BFS" },
                de: { tag: "01 // KARTEN", short: "4 Topologien", title: "Prozedurale Karten mit BFS-Prüfung", desc: "Erzeugt 4 Layouts (Double Grid, Perimeter Ring, Asymmetric Wing, H-Bunker), gespiegelt und per BFS verifiziert.", deliverable: "world/map.py + BFS-Prüfung" }
            },
            {
                mediaType: "image",
                img: "./assets/praescio/miniature_p3.jpg",
                en: { tag: "02 // SENSES", short: "No GPS Cheat", title: "Honest raycast sight & 48 spatial SFX", desc: "The Entity never reads player coordinates: hunts rely strictly on raycast vision, flashlight cone detection, and wall-muffled sound.", deliverable: "Raycast + Acoustic Propagation + 48 SFX" },
                pt: { tag: "02 // SENTIDOS", short: "Sem GPS Cheat", title: "Visão raycast honesta & 48 SFX espaciais", desc: "A Entidade nunca lê suas coordenadas: caça apenas pelo que vê (raycast/lanterna) ou ouve (som abafado por paredes).", deliverable: "Raycast + Áudio Acústico + 48 SFX" },
                es: { tag: "02 // SENTIDOS", short: "Sin GPS Cheat", title: "Visión raycast honesta y 48 SFX espaciales", desc: "La Entidad nunca lee coordenadas: caza solo por visión raycast, cono de linterna y sonido amortiguado por muros.", deliverable: "Raycast + Propagación Acústica + 48 SFX" },
                de: { tag: "02 // SINNE", short: "Kein GPS-Cheat", title: "Ehrliches Raycast & 48 Stereo-SFX", desc: "Die Entität liest nie Koordinaten: Jagd basiert nur auf Raycast-Sicht, Lichtkegel und gedämpften Geräuschen.", deliverable: "Raycast + Akustik + 48 Stereo-SFX" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "DUAL-AI // PURE PYTHON MLP",
                    title: "brain/local_agent.py + global_agent.py",
                    lines: [
                        "INPUT (8)   SIGHT, SOUND, TRAIL, OUTAGE,",
                        "            HAB_LGT, HAB_G1, HAB_VNT, SEARCH",
                        "HIDDEN (6)  Policy Gradient Online Backprop",
                        "OUTPUT (6)  HUNT | TRACK | GUARD_G1",
                        "            CUT_ROUTE | SET_TRAP | SEARCH",
                        "PERSIST     global_memory.json (EMA Transfer)"
                    ]
                },
                en: { tag: "03 // DUAL-AI", short: "8->6->6 MLP", title: "Online Volatile AI + Global EMA Memory", desc: "Pure-Python 8->6->6 MLP learns habits mid-shift via Policy Gradient while Global AI transfers tactics into global_memory.json.", deliverable: "Zero-Dep MLP + EMA Transfer Learning" },
                pt: { tag: "03 // DUAL-AI", short: "MLP 8->6->6", title: "IA Volátil online + IA Global (EMA)", desc: "Rede neural MLP 8->6->6 em Python puro aprende hábitos via Policy Gradient enquanto a IA Global persiste em global_memory.json.", deliverable: "MLP Zero-Dep + Transfer Learning EMA" },
                es: { tag: "03 // DUAL-AI", short: "MLP 8->6->6", title: "IA Volátil online + IA Global (EMA)", desc: "Red neuronal MLP 8->6->6 en Python puro aprende hábitos con Policy Gradient y consolida memoria en global_memory.json.", deliverable: "MLP Zero-Dep + Transfer Learning EMA" },
                de: { tag: "03 // DUAL-AI", short: "MLP 8->6->6", title: "Volatile Online-KI + Globales EMA-Gedächtnis", desc: "Reines Python-MLP (8->6->6) lernt Gewohnheiten per Policy Gradient; globale KI speichert in global_memory.json.", deliverable: "Zero-Dep-MLP + EMA-Transfer-Learning" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "SHIFT LOOP // 00:00 -> 06:00 AM",
                    title: "night_manager.py & minigames.py",
                    lines: [
                        "DURATION   7m30s per night shift",
                        "TASKS (5)  Panels · Folders · Oil · Valves · Trash",
                        "HAZARDS    G1 Blackout QTE · Toxic Gas (02:00 AM)",
                        "STEALTH    1st-Person Locker · Heartbeat Rhythm",
                        "SAVES      %LOCALAPPDATA%\\PRAESCIO"
                    ]
                },
                en: { tag: "04 // GAMEPLAY", short: "Shift Loop", title: "7m30s shift, gas leaks & locker stealth", desc: "Balances 5 rotating facility tasks, Generator G1 QTE blackouts, gas mask filters, CCTV tablet, and 1st-person locker stealth.", deliverable: "night_manager.py + minigames.py" },
                pt: { tag: "04 // GAMEPLAY", short: "Ciclo Turno", title: "Turno 7m30s, gás tóxico & stealth no armário", desc: "Equilibra 5 tarefas rotativas, QTE no gerador G1, máscara de gás, tablet CFTV e stealth em 1ª pessoa no armário.", deliverable: "night_manager.py + minigames.py" },
                es: { tag: "04 // GAMEPLAY", short: "Ciclo Turno", title: "Turno 7m30s, gas tóxico y sigilo en taquilla", desc: "Equilibra 5 tareas rotativas, QTE en generador G1, máscara de gas, tablet CCTV y sigilo en primera persona.", deliverable: "night_manager.py + minigames.py" },
                de: { tag: "04 // GAMEPLAY", short: "Schicht-Loop", title: "7m30s-Schicht, Gaslecks & Spind-Stealth", desc: "Kombiniert 5 rotierende Aufgaben, Generator-G1-QTE, Gasmaske, CCTV-Tablet und Ego-Stealth im Spind.", deliverable: "night_manager.py + minigames.py" }
            },
            {
                mediaType: "image",
                img: "./assets/praescio/cover.jpg",
                en: { tag: "05 // RELEASE", short: "Win & Linux", title: "i18n, isolated saves & GitHub Releases", desc: "Shipped with EN/PT-BR/ES/DE UI, non-blocking update checker, PyInstaller Windows build, and GitHub Actions Linux binary.", deliverable: "v1.6.0 PRAESCIO.exe & PRAESCIO-linux" },
                pt: { tag: "05 // RELEASE", short: "Win & Linux", title: "i18n, saves isolados & GitHub Releases", desc: "Entregue com i18n completo, verificador de atualização, build Windows (PyInstaller) e binário Linux via GitHub Actions.", deliverable: "v1.6.0 PRAESCIO.exe & PRAESCIO-linux" },
                es: { tag: "05 // RELEASE", short: "Win & Linux", title: "i18n, guardados aislados y GitHub Releases", desc: "Publicado con i18n, verificador de actualizaciones, build Windows (PyInstaller) y binario Linux en GitHub Actions.", deliverable: "v1.6.0 PRAESCIO.exe & PRAESCIO-linux" },
                de: { tag: "05 // RELEASE", short: "Win & Linux", title: "i18n, isolierte Saves & GitHub Releases", desc: "Mit Mehrsprachigkeit, Update-Checker, PyInstaller-Windows-Build und GitHub-Actions-Linux-Binary veröffentlicht.", deliverable: "v1.6.0 PRAESCIO.exe & PRAESCIO-linux" }
            }
        ]
    },
    vigilia: {
        label: "VIGILIA // UNS",
        icon: "fa-network-wired",
        steps: [
            {
                mediaType: "image",
                img: "./assets/vigilia/miniature_p4.jpg",
                en: { tag: "01 // OT_NET", short: "OPC UA", title: "4 OPC UA asset simulators (4840-4843)", desc: "press_01, cnc_01, conveyor_01, and robot_01 expose IEC 62541 tags under urn:viraldi:stamping:* with live cycle & fault states.", deliverable: "simulator/machine_sim.py (4 Ports)" },
                pt: { tag: "01 // OT_NET", short: "OPC UA", title: "4 simuladores OPC UA (portas 4840-4843)", desc: "press_01, cnc_01, conveyor_01 e robot_01 expõem tags IEC 62541 em urn:viraldi:stamping:* com ciclo e falhas ao vivo.", deliverable: "simulator/machine_sim.py (4 Portas)" },
                es: { tag: "01 // OT_NET", short: "OPC UA", title: "4 simuladores OPC UA (puertos 4840-4843)", desc: "press_01, cnc_01, conveyor_01 y robot_01 exponen etiquetas IEC 62541 en urn:viraldi:stamping:* con fallas en vivo.", deliverable: "simulator/machine_sim.py (4 Puertos)" },
                de: { tag: "01 // OT_NET", short: "OPC UA", title: "4 OPC-UA-Simulatoren (Ports 4840-4843)", desc: "press_01, cnc_01, conveyor_01 und robot_01 liefern IEC-62541-Tags unter urn:viraldi:stamping:*.", deliverable: "simulator/machine_sim.py (4 Ports)" }
            },
            {
                mediaType: "image",
                img: "./assets/vigilia/miniature_p1.jpg",
                en: { tag: "02 // GATEWAY", short: "Sparkplug B", title: "Binary Sparkplug B Protobuf gateways", desc: "line_01_gw & line_02_gw encode OPC UA tags into ~182 B binary Protobuf frames with NBIRTH/DBIRTH/DDATA/DDEATH and armed LWT.", deliverable: "spBv1.0/viraldi_stamping/# (< 5s LWT)" },
                pt: { tag: "02 // GATEWAY", short: "Sparkplug B", title: "Edge Gateways Sparkplug B Protobuf", desc: "line_01_gw e line_02_gw convertem tags OPC UA em frames Protobuf (~182 B) com NBIRTH/DBIRTH/DDATA/DDEATH e LWT armado.", deliverable: "spBv1.0/viraldi_stamping/# (LWT < 5s)" },
                es: { tag: "02 // GATEWAY", short: "Sparkplug B", title: "Edge Gateways Sparkplug B Protobuf", desc: "line_01_gw y line_02_gw codifican OPC UA en tramas Protobuf (~182 B) con NBIRTH/DBIRTH/DDATA/DDEATH y LWT activo.", deliverable: "spBv1.0/viraldi_stamping/# (LWT < 5s)" },
                de: { tag: "02 // GATEWAY", short: "Sparkplug B", title: "Binäre Sparkplug-B-Protobuf-Gateways", desc: "line_01_gw & line_02_gw kodieren OPC UA in ~182-B-Protobuf-Frames mit NBIRTH/DBIRTH/DDATA/DDEATH und LWT.", deliverable: "spBv1.0/viraldi_stamping/# (LWT < 5s)" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "HISTORIAN // OEE & ML",
                    title: "vigilia_historian.db (SQLite WAL)",
                    lines: [
                        "PRAGMA journal_mode=WAL; busy_timeout=5000;",
                        "TABLES telemetry · asset_events · downtime",
                        "OEE    A = Trun/Tplan | P = Tideal*N/Trun",
                        "       Q = Ngood/(Ngood+Nbad)  [ISO 22400]",
                        "ML     IsolationForest / Z-Score (60s window)",
                        "OUT    anomaly_score 0..100 + TTF estimate (h)"
                    ]
                },
                en: { tag: "03 // ANALYTICS", short: "WAL + OEE/ML", title: "SQLite WAL historian, OEE & anomaly ML", desc: "Decodes Protobuf into vigilia_historian.db (WAL), computes ISO 22400 OEE + downtime Pareto, and runs IsolationForest/Z-Score.", deliverable: "oee_calculator.py + anomaly_detector.py" },
                pt: { tag: "03 // ANALYTICS", short: "WAL + OEE/ML", title: "Historian SQLite WAL, OEE & ML", desc: "Decodifica Protobuf em vigilia_historian.db (WAL), calcula OEE ISO 22400 + Pareto e roda IsolationForest/Z-Score.", deliverable: "oee_calculator.py + anomaly_detector.py" },
                es: { tag: "03 // ANALÍTICA", short: "WAL + OEE/ML", title: "Historian SQLite WAL, OEE y ML", desc: "Decodifica Protobuf en vigilia_historian.db (WAL), calcula OEE ISO 22400 + Pareto y ejecuta IsolationForest/Z-Score.", deliverable: "oee_calculator.py + anomaly_detector.py" },
                de: { tag: "03 // ANALYSE", short: "WAL + OEE/ML", title: "SQLite-WAL-Historian, OEE & ML", desc: "Dekodiert Protobuf in vigilia_historian.db (WAL), berechnet ISO-22400-OEE und IsolationForest/Z-Score.", deliverable: "oee_calculator.py + anomaly_detector.py" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "HARDENING // IEC 62443",
                    title: "vigilia_auth.db · Mosquitto ACL · HTTPS",
                    lines: [
                        "AUTH    Argon2id + SHA-256 opaque HttpOnly cookie",
                        "SETUP   BEGIN IMMEDIATE atomic first-admin lock",
                        "LIMIT   5 login attempts / min per (IP, user)",
                        "MQTT    gw_line01/02 (W) · historian_ro (R)",
                        "NET     ot_net (internal) != it_net + Cloudflare"
                    ]
                },
                en: { tag: "04 // SECURITY", short: "OT/IT Hardening", title: "Defense-in-depth auth, ACL & Purdue net", desc: "Isolates vigilia_auth.db (Argon2id, RBAC, audit_logs), Mosquitto least-privilege ACLs, Purdue Docker nets, and Cloudflare HTTPS.", deliverable: "auth.py + mosquitto/acl.conf + TLS" },
                pt: { tag: "04 // SEGURANÇA", short: "Hardening OT/IT", title: "Autenticação, ACL & isolamento Purdue", desc: "Isola vigilia_auth.db (Argon2id, RBAC, audit_logs), ACLs no Mosquitto, redes Docker ot_net/it_net e HTTPS Cloudflare.", deliverable: "auth.py + mosquitto/acl.conf + TLS" },
                es: { tag: "04 // SEGURIDAD", short: "Hardening OT/IT", title: "Auth, ACL y aislamiento Purdue", desc: "Aísla vigilia_auth.db (Argon2id, RBAC, audit_logs), ACLs en Mosquitto, redes ot_net/it_net y HTTPS Cloudflare.", deliverable: "auth.py + mosquitto/acl.conf + TLS" },
                de: { tag: "04 // SICHERHEIT", short: "OT/IT-Hardening", title: "Auth, ACL & Purdue-Netzwerktrennung", desc: "Trennt vigilia_auth.db (Argon2id, RBAC, audit_logs), Mosquitto-ACLs, Docker ot_net/it_net und Cloudflare-HTTPS.", deliverable: "auth.py + mosquitto/acl.conf + TLS" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "RESILIENCE // DDEATH < 5s",
                    title: "Sparkplug B Failure Proof (Verified)",
                    lines: [
                        "22:17:15  press_01 simulator stopped (Ctrl+C)",
                        "22:17:17  line_01_gw fires DDEATH (2s elapsed)",
                        "22:17:17  Historian logs EVENT -> OFFLINE",
                        "HUD       01 TELEMETRY | 02 OEE/ML |",
                        "          03 DIGITAL TWIN | 04 GATEWAY HMI"
                    ]
                },
                en: { tag: "05 // RESILIENCE", short: "DDEATH < 5s", title: "Verified DDEATH detection & 4-tab HUD", desc: "Killing press_01 flips the asset OFFLINE in ~2s via Sparkplug B DDEATH, persisted in SQLite and reflected across all 4 HUD tabs.", deliverable: "9-Container Stack + DDEATH Evidence" },
                pt: { tag: "05 // RESILIÊNCIA", short: "DDEATH < 5s", title: "Queda DDEATH validada & HUD de 4 abas", desc: "Ao derrubar press_01, o gateway publica DDEATH em ~2s, o Historian grava OFFLINE e o HUD atualiza instantaneamente.", deliverable: "Stack 9 Containers + Evidência DDEATH" },
                es: { tag: "05 // RESILIENCIA", short: "DDEATH < 5s", title: "Detección DDEATH validada y HUD 4 pestañas", desc: "Al detener press_01, el gateway emite DDEATH en ~2s, el Historian registra OFFLINE y el HUD se actualiza al instante.", deliverable: "Stack 9 Contenedores + Prueba DDEATH" },
                de: { tag: "05 // RESILIENZ", short: "DDEATH < 5s", title: "DDEATH-Erkennung & 4-Tab-HUD verifiziert", desc: "Nach Stopp von press_01 sendet das Gateway in ~2s DDEATH, der Historian speichert OFFLINE im 4-Tab-HUD.", deliverable: "9-Container-Stack + DDEATH-Nachweis" }
            }
        ]
    },
    praxis: {
        label: "PRAXIS // MES 3D",
        icon: "fa-robot",
        steps: [
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "ZONE 2 DMZ // MOSQUITTO :1884",
                    title: "mosquitto/config/acl.conf (IEC 62443)",
                    lines: [
                        "user praxis_mes",
                        "  W spBv1.0/viraldi_estamparia/DCMD/.../#",
                        "  R spBv1.0/viraldi_estamparia/{NBIRTH,DDATA}/#",
                        "",
                        "user praxis_ot_engine",
                        "  R .../DCMD/.../#  |  W .../{NBIRTH,DDATA}/#"
                    ]
                },
                en: { tag: "01 // DMZ BROKER", short: "ACL :1884", title: "Native Mosquitto DMZ & strict ACLs", desc: "Dedicated broker on port 1884 isolates MES command publishing (DCMD) from OT Engine telemetry (BIRTH/DEATH/DDATA).", deliverable: "mosquitto.conf + acl.conf (Port 1884)" },
                pt: { tag: "01 // BROKER DMZ", short: "ACL :1884", title: "Mosquitto local & ACL estrita", desc: "Broker dedicado na porta 1884 isola comandos do MES (DCMD) da telemetria do Motor OT (BIRTH/DEATH/DDATA).", deliverable: "mosquitto.conf + acl.conf (Porta 1884)" },
                es: { tag: "01 // BROKER DMZ", short: "ACL :1884", title: "Mosquitto local y ACL estricta", desc: "Broker dedicado en el puerto 1884 que aísla comandos MES (DCMD) de telemetría OT (BIRTH/DEATH/DDATA).", deliverable: "mosquitto.conf + acl.conf (Puerto 1884)" },
                de: { tag: "01 // DMZ-BROKER", short: "ACL :1884", title: "Lokaler Mosquitto & strikte ACLs", desc: "Dedizierter Broker auf Port 1884 trennt MES-Befehle (DCMD) von OT-Telemetrie (BIRTH/DEATH/DDATA).", deliverable: "mosquitto.conf + acl.conf (Port 1884)" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "ZONE 1 OT // C# .NET 8",
                    title: "CellSimulator.cs + TwinWebSocketHub.cs",
                    lines: [
                        "CELLS   FURACAO · USINAGEM · ESTAMPAGEM",
                        "LOOP    PeriodicTimer 50ms (20 Hz WS :5050)",
                        "STATE   PackML IDLE->STARTING->EXECUTE->IDLE",
                        "QUEUE   Per-process FIFO + MICRO_STOP MTBF",
                        "RULE    20 Hz stays local; MES gets DDATA only"
                    ]
                },
                en: { tag: "02 // OT ENGINE", short: "C# 20 Hz", title: "Headless C# (.NET 8) PackML engine", desc: "Runs all 3 cells concurrently at 20 Hz with FIFO queues, asset micro-stoppages, and local WebSocket streaming on :5050.", deliverable: "PraxisOtEngine + ws://127.0.0.1:5050" },
                pt: { tag: "02 // MOTOR OT", short: "C# 20 Hz", title: "Motor OT headless em C# (.NET 8)", desc: "Roda as 3 células em paralelo a 20 Hz com filas FIFO, micro-paradas realistas e WebSocket local na porta 5050.", deliverable: "PraxisOtEngine + ws://127.0.0.1:5050" },
                es: { tag: "02 // MOTOR OT", short: "C# 20 Hz", title: "Motor OT headless en C# (.NET 8)", desc: "Ejecuta las 3 celdas en paralelo a 20 Hz con colas FIFO, micro-paradas y WebSocket local en el puerto 5050.", deliverable: "PraxisOtEngine + ws://127.0.0.1:5050" },
                de: { tag: "02 // OT-ENGINE", short: "C# 20 Hz", title: "Headless C# (.NET 8) PackML-Engine", desc: "Führt alle 3 Zellen parallel mit 20 Hz, FIFO-Warteschlange, Mikro-Stopps und WebSocket auf :5050 aus.", deliverable: "PraxisOtEngine + ws://127.0.0.1:5050" }
            },
            {
                mediaType: "image",
                img: "./assets/praxis/miniature_p2.png",
                en: { tag: "03 // MES CORE", short: "MES :8003", title: "FastAPI MES, OEE & serial genealogy", desc: "SQLite WAL stores work orders, serial_units, and execution_events. Blocks /local-admin externally (403 on CF-Connecting-IP).", deliverable: "MES Core :8003 + Work Order History" },
                pt: { tag: "03 // MES CORE", short: "MES :8003", title: "MES FastAPI, OEE & genealogia por SN", desc: "SQLite WAL grava work_orders, serial_units e execution_events. Bloqueia /local-admin externamente (403).", deliverable: "MES Core :8003 + Histórico de OPs" },
                es: { tag: "03 // MES CORE", short: "MES :8003", title: "MES FastAPI, OEE y genealogía por SN", desc: "SQLite WAL guarda work_orders, serial_units y execution_events. Bloquea /local-admin externamente (403).", deliverable: "MES Core :8003 + Historial de OPs" },
                de: { tag: "03 // MES-CORE", short: "MES :8003", title: "FastAPI-MES, OEE & Serien-Genealogie", desc: "SQLite WAL speichert work_orders, serial_units & execution_events. Blockiert /local-admin extern (403).", deliverable: "MES-Core :8003 + Auftragshistorie" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "COMPUTER VISION // OPENCV CPU",
                    title: "vision-service-python/vision_api.py :8002",
                    lines: [
                        "INPUT   Cam 4 WebGLRenderTarget 320x240 PNG",
                        "ROUTE   POST http://127.0.0.1:8002/inspect",
                        "ALGO    HoughCircles · Canny · Contour Area",
                        "LATENCY < 100 ms CPU (zero CUDA/PyTorch)",
                        "BACKUP  500 ms timeout -> SYNTHETIC_FALLBACK"
                    ]
                },
                en: { tag: "04 // VISION", short: "OpenCV :8002", title: "CPU geometric inspection + fallback", desc: "OpenCV inspects Cam 4 frames in < 100 ms returning OK/NOK and defect bounding boxes; background cells never stall.", deliverable: "REAL_OPENCV + SYNTHETIC_FALLBACK" },
                pt: { tag: "04 // VISÃO", short: "OpenCV :8002", title: "Inspeção geométrica em CPU + fallback", desc: "OpenCV analisa frames da Cam 4 em < 100 ms retornando OK/NOK e defeito; células em background nunca travam.", deliverable: "REAL_OPENCV + SYNTHETIC_FALLBACK" },
                es: { tag: "04 // VISIÓN", short: "OpenCV :8002", title: "Inspección geométrica CPU + fallback", desc: "OpenCV evalúa frames de Cam 4 en < 100 ms devolviendo OK/NOK; las celdas en segundo plano nunca se bloquean.", deliverable: "REAL_OPENCV + SYNTHETIC_FALLBACK" },
                de: { tag: "04 // VISION", short: "OpenCV :8002", title: "CPU-Geometrieprüfung + Fallback", desc: "OpenCV prüft Cam-4-Frames in < 100 ms auf OK/NOK; Hintergrundzellen blockieren dank Fallback niemals.", deliverable: "REAL_OPENCV + SYNTHETIC_FALLBACK" }
            },
            {
                mediaType: "image",
                img: "./assets/praxis/miniature_p1.jpg",
                en: { tag: "05 // 3D TWIN", short: "Three.js :5173", title: "Single-WebGL 3D cell & 6-DOF IK robot", desc: "Analytical 6-DOF robot arm, 4 camera rigs (Cam 3 Robot POV shown), 15 metallic workpiece models, and full dispose() on exit.", deliverable: "360° Factory Hall + Single WebGL" },
                pt: { tag: "05 // GÊMEO 3D", short: "Three.js :5173", title: "Célula 3D WebGL único & robô 6-DOF IK", desc: "Braço 6-DOF com cinemática inversa, 4 câmeras (Cam 3 Robot POV), 15 variações de peça e dispose() completo ao sair.", deliverable: "Galpão 360° + WebGL Único" },
                es: { tag: "05 // GEMELO 3D", short: "Three.js :5173", title: "Celda 3D WebGL único y robot 6-DOF IK", desc: "Brazo 6-DOF con IK analítica, 4 cámaras (Cam 3 Robot POV), 15 piezas metálicas y dispose() completo al salir.", deliverable: "Nave 360° + WebGL Único" },
                de: { tag: "05 // 3D-TWIN", short: "Three.js :5173", title: "Single-WebGL-3D-Zelle & 6-DOF-IK-Roboter", desc: "Analytischer 6-DOF-Roboterarm, 4 Kameras (Cam 3 Robot POV), 15 Werkstücke und dispose() beim Verlassen.", deliverable: "360°-Werkhalle + Single WebGL" }
            }
        ]
    },
    aether: {
        label: "AETHER // CMMS",
        icon: "fa-screwdriver-wrench",
        steps: [
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "CMMS FOUNDATION // PORT :8040",
                    title: "aether_cmms.db & aether_auth.db (WAL)",
                    lines: [
                        "TABLES  assets · fmea_rules · spare_parts",
                        "        maintenance_orders · mwo_parts_used",
                        "ROLES   admin · engineer · technician · viewer",
                        "AUTH    Argon2id + SHA-256 cookie + audit_logs",
                        "SETUP   BEGIN IMMEDIATE one-time admin lock"
                    ]
                },
                en: { tag: "01 // FOUNDATION", short: "CMMS DB", title: "Isolated CMMS schema & hardened auth", desc: "Dual SQLite WAL databases separate maintenance orders, FMEA rules, and spare parts from Argon2id RBAC authentication.", deliverable: "engine/db.py + dashboard/auth.py" },
                pt: { tag: "01 // FUNDAÇÃO", short: "Banco CMMS", title: "Schema CMMS isolado & auth blindada", desc: "Dois bancos SQLite WAL separam ordens de manutenção, regras FMEA e peças da autenticação Argon2id/RBAC.", deliverable: "engine/db.py + dashboard/auth.py" },
                es: { tag: "01 // BASE", short: "BD CMMS", title: "Esquema CMMS aislado y auth segura", desc: "Dos bases SQLite WAL separan órdenes MWO, reglas FMEA y repuestos de la autenticación Argon2id/RBAC.", deliverable: "engine/db.py + dashboard/auth.py" },
                de: { tag: "01 // BASIS", short: "CMMS-DB", title: "Isoliertes CMMS-Schema & Auth", desc: "Zwei SQLite-WAL-Datenbanken trennen MWOs, FMEA-Regeln und Ersatzteile von Argon2id-RBAC.", deliverable: "engine/db.py + dashboard/auth.py" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "AUTO-TRIAGE // SPARKPLUG B",
                    title: "uns/viraldi_stamping/aether/mwo/{asset}",
                    lines: [
                        "SUB  spBv1.0/viraldi_stamping/DDATA/+/+",
                        "     spBv1.0/viraldi_stamping/DDEATH/+/+",
                        "     uns/viraldi_stamping/ml/anomaly/+",
                        "",
                        "RULE Cooldown dedup -> auto MWO (CRITICAL)",
                        "EX   press_01 FAULT -> MWO-2026-0007 (RPN 140)"
                    ]
                },
                en: { tag: "02 // AUTO-TRIAGE", short: "MQTT Bridge", title: "Automated fault-to-MWO triage pipeline", desc: "Subscribes to VIGILIA FAULT, DDEATH, and anomaly >= 80 frames, deduplicates bursts, and auto-opens prioritized MWOs.", deliverable: "engine/mqtt_bridge.py + Cooldown" },
                pt: { tag: "02 // TRIAGEM", short: "Ponte MQTT", title: "Triagem automática de falhas em MWOs", desc: "Assina FAULT, DDEATH e anomalia >= 80 do VIGILIA, evita duplicidade por cooldown e abre MWOs priorizadas.", deliverable: "engine/mqtt_bridge.py + Cooldown" },
                es: { tag: "02 // TRIAJE", short: "Puente MQTT", title: "Triaje automático de fallas en MWOs", desc: "Escucha FAULT, DDEATH y anomalía >= 80 de VIGILIA, aplica cooldown anti-duplicados y abre MWOs.", deliverable: "engine/mqtt_bridge.py + Cooldown" },
                de: { tag: "02 // TRIAGE", short: "MQTT-Bridge", title: "Automatische Fehler-zu-MWO-Triage", desc: "Abonniert FAULT, DDEATH & Anomalie >= 80, vermeidet Duplikate per Cooldown und erstellt MWOs.", deliverable: "engine/mqtt_bridge.py + Cooldown" }
            },
            {
                mediaType: "image",
                img: "./assets/aether/miniature_p5.png",
                en: { tag: "03 // FMEA / RPN", short: "Diagnostics", title: "Interactive FMEA drawer & LOTO steps", desc: "MWO-2026-0007 matched FMEA-MNT-02 (RPN 140, S x O x D) with probable cause, checkable LOTO checklist, and spare part selector.", deliverable: "fmea_engine.py + Checklist Drawer" },
                pt: { tag: "03 // FMEA / RPN", short: "Diagnóstico", title: "Painel FMEA & checklist técnico LOTO", desc: "MWO-2026-0007 associou FMEA-MNT-02 (RPN 140, S x O x D) com causa provável, checklist LOTO e consumo de peças.", deliverable: "fmea_engine.py + Painel Checklist" },
                es: { tag: "03 // FMEA / RPN", short: "Diagnóstico", title: "Panel FMEA y checklist técnico LOTO", desc: "MWO-2026-0007 activó FMEA-MNT-02 (RPN 140, S x O x D) con causa probable, checklist LOTO y repuestos.", deliverable: "fmea_engine.py + Panel Checklist" },
                de: { tag: "03 // FMEA / RPN", short: "Diagnose", title: "FMEA-Drawer & LOTO-Checkliste", desc: "MWO-2026-0007 traf FMEA-MNT-02 (RPN 140, S x O x D) mit Ursache, LOTO-Checkliste und Ersatzteilwahl.", deliverable: "fmea_engine.py + Checklisten-Drawer" }
            },
            {
                mediaType: "image",
                img: "./assets/aether/miniature_p2.png",
                en: { tag: "04 // RELIABILITY", short: "MTBF / MTTR", title: "Availability scorecard & stock alerts", desc: "Calculates live MTBF, MTTR, and Inherent Availability (Ai = MTBF/(MTBF+MTTR)) vs 98% target plus LOW_STOCK alerts.", deliverable: "reliability_calc.py + SKU Deduction" },
                pt: { tag: "04 // CONFIABILIDADE", short: "MTBF / MTTR", title: "Scorecard Ai% & alerta de estoque baixo", desc: "Calcula MTBF, MTTR e Disponibilidade Inerente (Ai) frente à meta de 98% e sinaliza peças abaixo do mínimo.", deliverable: "reliability_calc.py + Baixa SKU" },
                es: { tag: "04 // CONFIABILIDAD", short: "MTBF / MTTR", title: "Scorecard Ai% y alertas de stock bajo", desc: "Calcula MTBF, MTTR y Disponibilidad Inherente (Ai) frente al 98% y alerta repuestos bajo mínimo.", deliverable: "reliability_calc.py + Baja SKU" },
                de: { tag: "04 // ZUVERLÄSSIGKEIT", short: "MTBF / MTTR", title: "Ai%-Scorecard & Mindestbestandswarnung", desc: "Berechnet MTBF, MTTR und Verfügbarkeit (Ai) gegen 98%-Ziel inkl. LOW_STOCK-Ersatzteilwarnungen.", deliverable: "reliability_calc.py + SKU-Abbuchung" }
            },
            {
                mediaType: "image",
                img: "./assets/ecosystem/triple_cnc_fault.jpg",
                en: { tag: "05 // LIVE TRIO", short: "cnc_01 Fault", title: "VIGILIA + VECTIS + AETHER synchronized", desc: "Live cnc_01 FAULT dropped power in VECTIS (0.9 kW) while AETHER auto-opened MWO-2026-0022 (RPN 140) in real time.", deliverable: "End-to-End 3-System Validation" },
                pt: { tag: "05 // TRINCA VIVA", short: "Falha cnc_01", title: "VIGILIA + VECTIS + AETHER em sincronia", desc: "Falha real em cnc_01 derrubou a carga no VECTIS (0.9 kW) e abriu automaticamente MWO-2026-0022 (RPN 140) no AETHER.", deliverable: "Validação Real de 3 Sistemas" },
                es: { tag: "05 // TRÍO REAL", short: "Falla cnc_01", title: "VIGILIA + VECTIS + AETHER sincronizados", desc: "Falla real en cnc_01 bajó la carga en VECTIS (0.9 kW) y abrió MWO-2026-0022 (RPN 140) en AETHER.", deliverable: "Validación Real de 3 Sistemas" },
                de: { tag: "05 // LIVE-TRIO", short: "cnc_01-Fault", title: "VIGILIA + VECTIS + AETHER synchron", desc: "Ein echter cnc_01-FAULT senkte VECTIS auf 0.9 kW und öffnete automatisch MWO-2026-0022 (RPN 140).", deliverable: "Echte 3-System-Validierung" }
            }
        ]
    },
    vectis: {
        label: "VECTIS // EMS",
        icon: "fa-bolt",
        steps: [
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "EMS FOUNDATION // PORT :8001",
                    title: "vectis_energy.db & vectis_auth.db (WAL)",
                    lines: [
                        "TABLES  energy_assets · power_telemetry",
                        "        demand_windows · shed_events",
                        "ASSETS  press(75kW) · cnc(37kW) · conv(11kW)",
                        "TIERS   CRITICAL · HIGH · SHEDDABLE (IE1-IE5)",
                        "TESTS   20/20 pytest passing · Docker Compose"
                    ]
                },
                en: { tag: "01 // FOUNDATION", short: "EMS CRUD", title: "ISO 50001 substation schema & RBAC", desc: "Dual SQLite WAL databases model IE1-IE5 motor assets, criticality tiers, 15-min billing windows, and shed audit logs.", deliverable: "Full Assets CRUD + 20/20 pytest" },
                pt: { tag: "01 // FUNDAÇÃO", short: "CRUD EMS", title: "Schema ISO 50001 & RBAC elétrico", desc: "Dois bancos SQLite WAL modelam motores IE1-IE5, criticidade, janelas de 15 min e auditoria de corte de carga.", deliverable: "CRUD de Ativos + 20/20 pytest" },
                es: { tag: "01 // BASE", short: "CRUD EMS", title: "Esquema ISO 50001 y RBAC eléctrico", desc: "Dos bases SQLite WAL modelan motores IE1-IE5, criticidad, ventanas de 15 min y auditoría de cortes.", deliverable: "CRUD de Activos + 20/20 pytest" },
                de: { tag: "01 // BASIS", short: "EMS-CRUD", title: "ISO-50001-Schema & Elektro-RBAC", desc: "Zwei SQLite-WAL-DBs modellieren IE1-IE5-Motoren, Prioritäten, 15-Min-Fenster und Audit-Logs.", deliverable: "Anlagen-CRUD + 20/20 pytest" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "POWER QUALITY // THREE-PHASE",
                    title: "Triangle & Capacitor Bank Sizing",
                    lines: [
                        "S  = sqrt(3) * V_L * I_L / 1000   [kVA]",
                        "P  = S * cos(phi)                 [kW]",
                        "Q  = sqrt(S^2 - P^2)              [kVAR]",
                        "",
                        "Qc = P * (tan(acos(PF1)) - tan(acos(PF2)))",
                        "TARGET  cos(phi) >= 0.92 (0.96 Auto-Size)"
                    ]
                },
                en: { tag: "02 // PHYSICS", short: "P/Q/S & kVAR", title: "Power triangle & capacitor sizing", desc: "Computes real three-phase P, Q, S, PF, and THD_i, sizing kVAR capacitor banks live to avoid reactive energy fees.", deliverable: "Dual-Layer SVG Triangle + 0-120 kVAR" },
                pt: { tag: "02 // FÍSICA", short: "P/Q/S & kVAR", title: "Triângulo de potência & banco kVAR", desc: "Calcula P, Q, S, FP e THD_i trifásicos em tempo real, dimensionando capacitores para evitar cobrança de reativo.", deliverable: "Triângulo SVG Duplo + 0-120 kVAR" },
                es: { tag: "02 // FÍSICA", short: "P/Q/S y kVAR", title: "Triángulo de potencia y banco kVAR", desc: "Calcula P, Q, S, FP y THD_i trifásicos, dimensionando capacitores para evitar penalizaciones reactivas.", deliverable: "Triángulo SVG Doble + 0-120 kVAR" },
                de: { tag: "02 // PHYSIK", short: "P/Q/S & kVAR", title: "Leistungsdreieck & kVAR-Kompensation", desc: "Berechnet P, Q, S, cos(phi) und THD_i und dimensioniert Kondensatorbänke gegen Blindstromstrafen.", deliverable: "Dual-Layer-SVG + 0-120 kVAR" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "ANEEL REN 1000/2021 // 15 MIN",
                    title: "demand_controller.py & efficiency_roi.py",
                    lines: [
                        "D_proj = 4 * (E(t) + P_inst * (15 - t) / 60)",
                        "BAND   5% contract tolerance (GREEN / BLUE)",
                        "FINE   (D - D_contract) * T_d * 2  [> 105%]",
                        "UFER   Reactive excess alert if PF < 0.92",
                        "ROI    E_saved = P_m * (1/n1 - 1/n2) * H_op"
                    ]
                },
                en: { tag: "03 // FORECAST", short: "ANEEL 15m", title: "15-min demand overrun & IE2->IE5 ROI", desc: "Projects end-of-window demand against contracted kW, computes 2x overrun penalties, and models motor upgrade payback.", deliverable: "REN 1000/2021 Engine + CO2 ROI" },
                pt: { tag: "03 // PREVISÃO", short: "ANEEL 15m", title: "Projeção 15 min & ROI IE2->IE5", desc: "Projeta a demanda ao fim da janela de 15 min, calcula multa de 2x acima de 105% e payback da troca de motores.", deliverable: "Motor REN 1000/2021 + ROI CO2" },
                es: { tag: "03 // PRONÓSTICO", short: "ANEEL 15m", title: "Proyección 15 min y ROI IE2->IE5", desc: "Proyecta la demanda al final de los 15 min, calcula multa 2x y payback al migrar motores IE2->IE5.", deliverable: "Motor REN 1000/2021 + ROI CO2" },
                de: { tag: "03 // PROGNOSE", short: "ANEEL 15m", title: "15-Min-Prognose & IE2->IE5-ROI", desc: "Prognostiziert den 15-Min-Bedarf, berechnet 2x-Strafen und Amortisation neuer IE4/IE5-Motoren.", deliverable: "REN-1000/2021-Engine + CO2-ROI" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "BIDIRECTIONAL GATE // MQTT QoS 1",
                    title: "uns/viraldi_stamping/vectis/loadshed/{id}",
                    lines: [
                        "IN   ../VIGILIA/vigilia_historian.db?mode=ro",
                        "     Stale heartbeat > 30s -> OFFLINE (0 kW)",
                        "OUT  {\"action\":\"SHED\",\"asset\":\"conveyor_01\",",
                        "      \"kw_relieved\":11.2,\"projected_kw\":146.2}",
                        "RULE Auto-RESTORE below threshold - 10%"
                    ]
                },
                en: { tag: "04 // LOAD SHED", short: "RO + SHED", title: "Read-only VIGILIA gate & hysteresis", desc: "Reads VIGILIA strictly read-only with 30s heartbeat check; publishes SHED at >= 92% and auto-RESTORE after 10% hysteresis.", deliverable: "Zero-Write RO Sync + MQTT SHED" },
                pt: { tag: "04 // ALÍVIO", short: "RO + SHED", title: "Gate VIGILIA RO & corte por histerese", desc: "Lê o VIGILIA em modo read-only (timeout 30s); publica SHED em >= 92% e RESTORE automático após 10% de histerese.", deliverable: "Sync RO Zero-Escrita + MQTT SHED" },
                es: { tag: "04 // CORTE", short: "RO + SHED", title: "Gate VIGILIA RO e histéresis 10%", desc: "Lee VIGILIA en solo lectura (timeout 30s); envía SHED en >= 92% y RESTORE automático tras 10% de histéresis.", deliverable: "Sync RO + MQTT SHED/RESTORE" },
                de: { tag: "04 // LASTABWURF", short: "RO + SHED", title: "Read-only-Gate & 10%-Hysterese", desc: "Liest VIGILIA nur lesend (30s-Timeout); sendet SHED ab 92% und automatisches RESTORE nach 10% Hysterese.", deliverable: "RO-Sync + MQTT SHED/RESTORE" }
            },
            {
                mediaType: "image",
                img: "./assets/ecosystem/triple_conveyor_fault.jpg",
                en: { tag: "05 // LIVE TRIO", short: "conv_01 Fault", title: "Bidirectional SHED & fault cascade", desc: "conveyor_01 FAULT dropped draw to 0.3 kW in VECTIS while AETHER opened MWO-2026-0023; RESTORE resumed RUN 27s later.", deliverable: "Validated Live Trio & Auto-RESTORE" },
                pt: { tag: "05 // TRINCA VIVA", short: "Falha conv_01", title: "Cascata de falha & SHED/RESTORE", desc: "Falha em conveyor_01 derrubou a carga para 0.3 kW no VECTIS e abriu MWO-2026-0023 no AETHER; RESTORE religou 27s depois.", deliverable: "Trinca Real & Auto-RESTORE" },
                es: { tag: "05 // TRÍO REAL", short: "Falla conv_01", title: "Cascada de falla y SHED/RESTORE", desc: "Falla en conveyor_01 bajó la carga a 0.3 kW y abrió MWO-2026-0023 en AETHER; RESTORE reactivó 27s después.", deliverable: "Trío Real y Auto-RESTORE" },
                de: { tag: "05 // LIVE-TRIO", short: "conv_01-Fault", title: "Fehlerkaskade & SHED/RESTORE", desc: "conveyor_01-FAULT senkte VECTIS auf 0.3 kW und öffnete MWO-2026-0023; RESTORE lief 27s später.", deliverable: "Live-Trio & Auto-RESTORE" }
            }
        ]
    },
    nexus: {
        label: "NEXUS // APS",
        icon: "fa-layer-group",
        steps: [
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "CONTRACT v2 // PORT :8050",
                    title: "examples/order_v2_trio_all3.txt (<= 64 KB)",
                    lines: [
                        "ORDER_ID=PED-2026-TRIO",
                        "CUSTOMER=Viraldi Integrated Line",
                        "SPLIT_POLICY=SINGLE  |  MAX_REWORK_CYCLES=2",
                        "ITEMS=PART-A100:REC-FUR-01:8,",
                        "      PART-B200:REC-USI-01:6,",
                        "      PART-C300:REC-EST-01:12"
                    ]
                },
                en: { tag: "01 // CONTRACT", short: ".txt v1/v2", title: "Auth, WAL DB & strict .txt parser", desc: "Argon2id/RBAC baseline with UTF-8 KEY=VALUE allowlist parser (<= 64 KB) accepting single v1 or multi-process v2 orders.", deliverable: "Strict Parser + nexus_erp.db (WAL)" },
                pt: { tag: "01 // CONTRATO", short: ".txt v1/v2", title: "Auth, SQLite WAL & parser .txt v1/v2", desc: "Base Argon2id/RBAC com parser estrito KEY=VALUE (<= 64 KB) para pedidos simples (v1) e multiprocesso (v2).", deliverable: "Parser Estrito + nexus_erp.db (WAL)" },
                es: { tag: "01 // CONTRATO", short: ".txt v1/v2", title: "Auth, SQLite WAL y parser .txt v1/v2", desc: "Base Argon2id/RBAC con parser estricto KEY=VALUE (<= 64 KB) para pedidos simples (v1) y multiproceso (v2).", deliverable: "Parser Estricto + nexus_erp.db (WAL)" },
                de: { tag: "01 // VERTRAG", short: ".txt v1/v2", title: "Auth, SQLite WAL & strikter .txt-Parser", desc: "Argon2id/RBAC-Basis mit striktem KEY=VALUE-Parser (<= 64 KB) für Einzel- (v1) und Mehrprozessaufträge (v2).", deliverable: "Strikter Parser + nexus_erp.db (WAL)" }
            },
            {
                mediaType: "image",
                img: "./assets/nexus/miniature_p4.png",
                en: { tag: "02 // ADVISOR", short: "RO Risk Split", title: "VigiliaAdvisor RO & risk-aware split", desc: "Mirrors VIGILIA assets read-only (fallback > 1.5s). High risk splits PED-2026-0042 (20 pcs) into max 10 pcs/OP batches.", deliverable: "Graceful > 1.5s Fallback + Split" },
                pt: { tag: "02 // ADVISOR", short: "Split Risco", title: "VigiliaAdvisor RO & split por risco", desc: "Espelha ativos do VIGILIA em read-only (fallback > 1.5s). Sob risco alto, divide PED-2026-0042 em lotes de até 10 pçs.", deliverable: "Fallback > 1.5s + Split Automático" },
                es: { tag: "02 // ADVISOR", short: "Split Riesgo", title: "VigiliaAdvisor RO y split por riesgo", desc: "Refleja activos de VIGILIA en solo lectura (fallback > 1.5s). Riesgo alto divide PED-2026-0042 en lotes de 10.", deliverable: "Fallback > 1.5s + Split Automático" },
                de: { tag: "02 // ADVISOR", short: "Risiko-Split", title: "VigiliaAdvisor RO & Risiko-Splitting", desc: "Spiegelt VIGILIA-Anlagen read-only (Fallback > 1.5s). Hohes Risiko teilt PED-2026-0042 in max. 10-Stück-Lose.", deliverable: "Fallback > 1.5s + Auto-Split" }
            },
            {
                mediaType: "image",
                img: "./assets/ecosystem/nexus_trio55_3cells.jpg",
                en: { tag: "03 // PARALLEL", short: "3x 3D Cells", title: "3 simultaneous 3D cells (1.95x speedup)", desc: "One v2 file (PED-2026-TRIO55) launched drilling, machining & stamping concurrently in PRAXIS: 367.9s -> 189.04s wall-clock.", deliverable: "1.95x Speedup / 48.6% Faster" },
                pt: { tag: "03 // PARALELO", short: "3x Células 3D", title: "3 células 3D simultâneas (1.95x)", desc: "Um único .txt v2 (PED-2026-TRIO55) acionou furação, usinagem e estampagem juntas no PRAXIS: 367.9s -> 189.04s.", deliverable: "1.95x Speedup / 48.6% mais rápido" },
                es: { tag: "03 // PARALELO", short: "3x Celdas 3D", title: "3 celdas 3D simultáneas (1.95x)", desc: "Un solo .txt v2 (PED-2026-TRIO55) lanzó perforado, mecanizado y estampado en paralelo: 367.9s -> 189.04s.", deliverable: "1.95x Speedup / 48.6% más rápido" },
                de: { tag: "03 // PARALLEL", short: "3x 3D-Zellen", title: "3 parallele 3D-Zellen (1.95x Speedup)", desc: "Ein v2-Auftrag (PED-2026-TRIO55) startete alle 3 Zellen gleichzeitig in PRAXIS: 367.9s -> 189.04s.", deliverable: "1.95x Speedup / 48.6% schneller" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "GOVERNANCE // IATF 16949",
                    title: "Edit & Mid-Run Cancel -> PackML ABORT",
                    lines: [
                        "PUT  /api/v1/orders/{id}         // pre-dispatch",
                        "POST /api/v1/orders/{id}/cancel  // reason req.",
                        "1.   Delete QUEUED sibling OPs first (no race)",
                        "2.   PRAXIS fires MQTT PackML ABORT",
                        "EX   OP-0053 -> ABORTED (PRIORITY_CHANGE)"
                    ]
                },
                en: { tag: "04 // GOVERNANCE", short: "PackML ABORT", title: "Bilateral cancel with MQTT PackML ABORT", desc: "Pre-dispatch edits and mid-run cancellation with mandatory reasons halt active PRAXIS cells cleanly (OP-0053 ABORTED).", deliverable: "Mandatory Reason + audit_logs" },
                pt: { tag: "04 // GOVERNANÇA", short: "PackML ABORT", title: "Cancelamento bilateral PackML ABORT", desc: "Edição pré-despacho e cancelamento em execução com motivo obrigatório param a célula no PRAXIS (OP-0053 ABORTED).", deliverable: "Motivo Obrigatório + audit_logs" },
                es: { tag: "04 // GOBIERNO", short: "PackML ABORT", title: "Cancelación bilateral PackML ABORT", desc: "Edición y cancelación en ejecución con motivo obligatorio detienen la celda en PRAXIS (OP-0053 ABORTED).", deliverable: "Motivo Obligatorio + audit_logs" },
                de: { tag: "04 // GOVERNANCE", short: "PackML ABORT", title: "Bilaterales Storno per PackML ABORT", desc: "Änderungen und Stornos im Lauf mit Pflichtgrund stoppen PRAXIS-Zellen sauber (OP-0053 ABORTED).", deliverable: "Pflichtgrund + audit_logs" }
            },
            {
                mediaType: "image",
                img: "./assets/nexus/miniature_p3.png",
                en: { tag: "05 // REWORK", short: "39 / 39 OK", title: "Order Tracker, rework & receipt engine", desc: "Tracks child OPs & immutable receipts (PED-2026-0042 20/20 OK). On TRIO67, 4 NOK spawned only OP-0057/0058 -> 39/39 OK.", deliverable: "Receipt RCP-PED-2026-TRIO67" },
                pt: { tag: "05 // RETRABALHO", short: "39 / 39 OK", title: "Order Tracker, retrabalho & recibos", desc: "Acompanha OPs filhas e recibos (PED-2026-0042 20/20 OK). No TRIO67, 4 NOK geraram apenas OP-0057/0058 -> 39/39 OK.", deliverable: "Recibo RCP-PED-2026-TRIO67" },
                es: { tag: "05 // RETRABAJO", short: "39 / 39 OK", title: "Order Tracker, retrabajo y recibos", desc: "Rastrea OPs hijas y recibos (PED-2026-0042 20/20 OK). En TRIO67, 4 NOK crearon solo OP-0057/0058 -> 39/39 OK.", deliverable: "Recibo RCP-PED-2026-TRIO67" },
                de: { tag: "05 // NACHARBEIT", short: "39 / 39 OK", title: "Order Tracker, Nacharbeit & Belege", desc: "Verfolgt Unteraufträge & Belege (PED-2026-0042 20/20 OK). Bei TRIO67 führten 4 NOK zu OP-0057/0058 -> 39/39 OK.", deliverable: "Beleg RCP-PED-2026-TRIO67" }
            }
        ]
    },
    dromos: {
        label: "DROMOS // AMR",
        icon: "fa-truck-fast",
        steps: [
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "PIVOT // 3D -> 2D CONTROL TOWER",
                    title: "48x30 Orthographic Grid & Offscreen Cache",
                    lines: [
                        "PIVOT    3D overhead -> 2D top-down SCADA/WMS",
                        "GRID     48 x 30 tiles (64x64 sprite cache)",
                        "PERF     Zero shadowBlur · Locked 60 FPS",
                        "LAYERS   base_grid (FLOOR/WALL) + overlays",
                        "STYLE    Industrial White Matte · Dark/Light"
                    ]
                },
                en: { tag: "01 // PIVOT", short: "2D Tower", title: "Pivot from 3D to 2D Control Tower", desc: "Moved from noisy 3D to a crisp 48x30 orthographic Control Tower with offscreen static caching locked at 60 FPS.", deliverable: "60 FPS Canvas + 2-Layer Schema" },
                pt: { tag: "01 // PIVÔ", short: "Torre 2D", title: "Pivô do 3D para Torre de Controle 2D", desc: "Migrou de 3D pesado para uma Torre 2D 48x30 com cache offscreen estático cravado em 60 FPS.", deliverable: "Canvas 60 FPS + Schema 2 Camadas" },
                es: { tag: "01 // PIVOTE", short: "Torre 2D", title: "Pivote de 3D a Torre de Control 2D", desc: "Pasó de 3D pesado a una Torre 2D 48x30 con caché offscreen estático fijo en 60 FPS.", deliverable: "Canvas 60 FPS + Esquema 2 Capas" },
                de: { tag: "01 // PIVOT", short: "2D-Leitstand", title: "Wechsel von 3D zu 2D-Leitstand", desc: "Statt überladenem 3D ein klarer 48x30-Leitstand mit Offscreen-Cache und konstanten 60 FPS.", deliverable: "60-FPS-Canvas + 2-Ebenen-Schema" }
            },
            {
                mediaType: "blueprint",
                blueprint: {
                    badge: "PATHFINDING // 8-DIR WHCA*",
                    title: "engine/whca_planner.py (ISO 3691-4)",
                    lines: [
                        "TABLE    3D (x, y, t) reservation window",
                        "MOVE     Cardinal 1.0 | Diagonal sqrt(2)",
                        "HEUR     Octile distance + reverse-Dijkstra",
                        "SAFETY   Strict no-corner-cutting + ONE_WAY",
                        "FLEET    Ignore parked IDLE/CHARGING AMRs"
                    ]
                },
                en: { tag: "02 // WHCA*", short: "8-Dir Path", title: "8-Directional WHCA* & ISO 3691-4", desc: "Cooperative space-time reservations prevent collisions, deadlocks, and X-crossings with Octile heuristics and no corner cutting.", deliverable: "Zero-Deadlock Cooperative Router" },
                pt: { tag: "02 // WHCA*", short: "Rota 8-Dir", title: "WHCA* 8-Direcional & ISO 3691-4", desc: "Reservas espaço-tempo evitam colisões, deadlocks e cruzamentos em X com heurística Octile e sem corte de canto.", deliverable: "Roteador Cooperativo Sem Deadlock" },
                es: { tag: "02 // WHCA*", short: "Ruta 8-Dir", title: "WHCA* 8-Direccional e ISO 3691-4", desc: "Reservas espacio-tiempo evitan colisiones, bloqueos y cruces en X con heurística Octile sin cortar esquinas.", deliverable: "Enrutador Cooperativo Sin Bloqueos" },
                de: { tag: "02 // WHCA*", short: "8-Dir-Route", title: "8-Direktionales WHCA* & ISO 3691-4", desc: "Raum-Zeit-Reservierungen verhindern Kollisionen, Deadlocks und X-Kreuzungen mit Octile-Heuristik.", deliverable: "Kollisionsfreier Flottenrouter" }
            },
            {
                mediaType: "image",
                img: "./assets/dromos/miniature_p2.jpg",
                en: { tag: "03 // EDITOR", short: "2-Layer Map", title: "Modular 2-layer Layout Editor", desc: "Split Blocks/Areas & Elements picker with sprite thumbnails, axis rack extension, BFS topology check, and strict placement rules.", deliverable: "3 Presets + BFS Topology Gate" },
                pt: { tag: "03 // EDITOR", short: "Mapa 2 Cam.", title: "Editor modular de layout em 2 camadas", desc: "Seletor separado de Áreas e Elementos com sprites, extensão por eixo, validação BFS e regras estritas de posicionamento.", deliverable: "3 Presets + Validador BFS" },
                es: { tag: "03 // EDITOR", short: "Mapa 2 Capas", title: "Editor modular de layout en 2 capas", desc: "Selector separado de Áreas y Elementos con sprites, extensión por eje, validación BFS y reglas estrictas.", deliverable: "3 Presets + Validador BFS" },
                de: { tag: "03 // EDITOR", short: "2-Ebenen", title: "Modularer 2-Ebenen-Layout-Editor", desc: "Getrennte Auswahl für Zonen und Elemente mit Sprites, Achsenerweiterung, BFS-Prüfung und strengen Platzierungsregeln.", deliverable: "3 Presets + BFS-Topologie-Gate" }
            },
            {
                mediaType: "image",
                img: "./assets/dromos/miniature_p3.jpg",
                en: { tag: "04 // VDA 5050", short: "LiDAR & VDA", title: "VDA 5050 Inspector & LiFePO4 physics", desc: "Standardized JSON/MQTT order & instantActions frames, 360° virtual LiDAR fields, DEAD_BATTERY rescue, and 90% charge lock.", deliverable: "VDA 5050 v2.x + Rescue Workflow" },
                pt: { tag: "04 // VDA 5050", short: "LiDAR & VDA", title: "Inspetor VDA 5050 & bateria LiFePO4", desc: "Frames JSON/MQTT (order/instantActions), campos LiDAR 360°, resgate de bateria em 0% e trava de recarga em 90%.", deliverable: "VDA 5050 v2.x + Fluxo de Resgate" },
                es: { tag: "04 // VDA 5050", short: "LiDAR y VDA", title: "Inspector VDA 5050 y batería LiFePO4", desc: "Tramas JSON/MQTT (order/instantActions), LiDAR 360°, rescate en 0% y bloqueo de carga al 90%.", deliverable: "VDA 5050 v2.x + Flujo de Rescate" },
                de: { tag: "04 // VDA 5050", short: "LiDAR & VDA", title: "VDA-5050-Inspektor & LiFePO4-Akku", desc: "Standardisierte JSON/MQTT-Frames, 360°-LiDAR-Felder, Akku-Rettung bei 0% und 90%-Ladesperre.", deliverable: "VDA 5050 v2.x + Rettungslogik" }
            },
            {
                mediaType: "image",
                img: "./assets/ecosystem/dromos_amrs_rework.jpg",
                en: { tag: "05 // LIVE TRIO", short: "45/45 + 1 RW", title: "NEXUS + PRAXIS + DROMOS closed-loop", desc: "On PED-2026-TRIO-DROMO, AMR #01 hauled the 1 NOK tote to Rework while #02/#03 pulled RAW stock next to live Andon boards.", deliverable: "Receipt RCP-PED-2026-TRIO-DROMO" },
                pt: { tag: "05 // TRIO REAL", short: "45/45 + 1 RW", title: "NEXUS + PRAXIS + DROMOS ao vivo", desc: "Em PED-2026-TRIO-DROMO, AMR #01 levou 1 caixa NOK ao Retrabalho enquanto #02/#03 puxaram matéria-prima com Andon ao vivo.", deliverable: "Recibo RCP-PED-2026-TRIO-DROMO" },
                es: { tag: "05 // TRÍO REAL", short: "45/45 + 1 RW", title: "NEXUS + PRAXIS + DROMOS en vivo", desc: "En PED-2026-TRIO-DROMO, AMR #01 llevó 1 caja NOK a Retrabajo mientras #02/#03 repusieron materia prima con Andon.", deliverable: "Recibo RCP-PED-2026-TRIO-DROMO" },
                de: { tag: "05 // LIVE-TRIO", short: "45/45 + 1 RW", title: "NEXUS + PRAXIS + DROMOS live", desc: "Bei PED-2026-TRIO-DROMO brachte AMR #01 1 NOK-Kiste zur Nacharbeit, #02/#03 holten Rohmaterial bei Live-Andon.", deliverable: "Beleg RCP-PED-2026-TRIO-DROMO" }
            }
        ]
    }
};

let activeBuildProj = "engine_monitoring";
let activeBuildStep = 0;
let buildPlayTimer = null;
let buildChapterObserver = null;
let lastRenderedBuildLang = null;

function escapeBuildHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function selectBuildProject(projId, fromScroll = false) {
    if (!buildLogData[projId]) return;
    if (fromScroll && projId === activeBuildProj) return;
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
    renderBuildLog(true);
}

function stepBuildLog(delta) {
    const proj = buildLogData[activeBuildProj];
    if (!proj) return;
    selectBuildStep((activeBuildStep + delta + proj.steps.length) % proj.steps.length, true);
}

function stopBuildPlay() {
    if (buildPlayTimer) { clearInterval(buildPlayTimer); buildPlayTimer = null; }
    const ui = uiStrings[currentLang] || uiStrings.en;
    const playBtn = document.getElementById("bl-play-btn");
    if (playBtn) playBtn.innerHTML = `<i class="fa-solid fa-play"></i> <span>${ui.blPlay || "Play Steps"}</span>`;
}

function toggleBuildPlay() {
    const ui = uiStrings[currentLang] || uiStrings.en;
    if (buildPlayTimer) { stopBuildPlay(); playSfx("closeModal"); return; }
    const proj = buildLogData[activeBuildProj];
    if (!proj) return;
    playSfx("buildPlay");
    if (activeBuildStep >= proj.steps.length - 1) activeBuildStep = 0;
    renderBuildLog(true);

    const playBtn = document.getElementById("bl-play-btn");
    if (playBtn) playBtn.innerHTML = `<i class="fa-solid fa-pause"></i> <span>${ui.blPause || "Pause"}</span>`;

    buildPlayTimer = setInterval(() => {
        if (activeBuildStep < proj.steps.length - 1) {
            activeBuildStep++;
            playSfx("buildStep", activeBuildStep);
            renderBuildLog(true);
        } else {
            stopBuildPlay();
            playSfx("buildDone");
        }
    }, 1850);
}

let blScrollTicking = false;
let blScrollBound = false;

function updateBuildScrollyProgress() {
    blScrollTicking = false;
    const track = document.getElementById("bl-chapters-track");
    if (!track) return;
    const chapters = track.querySelectorAll(".bl-chapter");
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
            bestId = ch.getAttribute("data-bl-chapter");
        }
    });

    if (bestId && bestId !== activeBuildProj) {
        selectBuildProject(bestId, true);
    }
}

function initBuildChapterObserver() {
    if (buildChapterObserver) { buildChapterObserver.disconnect(); buildChapterObserver = null; }
    if (!blScrollBound) {
        blScrollBound = true;
        const onScrollOrResize = () => {
            if (!blScrollTicking) {
                blScrollTicking = true;
                requestAnimationFrame(updateBuildScrollyProgress);
            }
        };
        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize, { passive: true });
    }
    requestAnimationFrame(updateBuildScrollyProgress);
}

function renderBuildCenterMedia(rawStep, step, ui, animateWipe) {
    const wipeCls = animateWipe ? "is-wiping" : "";
    if (rawStep.mediaType === "blueprint" && rawStep.blueprint) {
        const bp = rawStep.blueprint;
        const codeText = bp.lines.map(escapeBuildHtml).join("\n");
        return `
            <div class="bl-center-viewer is-blueprint ${wipeCls}" id="bl-center-viewer">
                <div class="bl-bp-head">
                    <span class="bl-bp-badge"><i class="fa-solid fa-diagram-project"></i> ${escapeBuildHtml(bp.badge)}</span>
                    <span class="bl-bp-kind">${ui.blBlueprintTag || "BLUEPRINT"}</span>
                </div>
                <div class="bl-bp-title">${escapeBuildHtml(bp.title)}</div>
                <pre class="bl-bp-code">${codeText}</pre>
                <div class="bl-bp-foot">
                    <span>${escapeBuildHtml(step.tag)}</span>
                    <span class="bl-bp-deliv"><i class="fa-solid fa-cube"></i> ${escapeBuildHtml(step.deliverable)}</span>
                </div>
            </div>
        `;
    }

    return `
        <div class="bl-center-viewer is-image ${wipeCls}" id="bl-center-viewer" onclick="openImageLightbox('${rawStep.img}')" title="${escapeBuildHtml(ui.blZoomHint || "Click to enlarge")}">
            <img src="${rawStep.img}" alt="${escapeBuildHtml(step.title)}" loading="lazy" decoding="async">
            <span class="bl-stage-badge">${escapeBuildHtml(step.tag)}</span>
            <span class="bl-kind-pill"><i class="fa-regular fa-image"></i> ${ui.blImageTag || "REAL PROOF"}</span>
        </div>
    `;
}

function renderBuildLog(animateWipe = false) {
    const orbitalEl = document.getElementById("bl-orbital-wrap");
    const mobileTabsEl = document.getElementById("bl-mobile-tabs");
    const subEl = document.getElementById("bl-subcontrols");
    const trackEl = document.getElementById("bl-chapters-track");
    if (!orbitalEl || !subEl || !trackEl) return;

    const ui = uiStrings[currentLang] || uiStrings.en;
    const ids = Object.keys(buildLogData);
    const proj = buildLogData[activeBuildProj] || buildLogData.engine_monitoring;
    const rawStep = proj.steps[activeBuildStep] || proj.steps[0];
    const step = rawStep[currentLang] || rawStep.en;

    // Update Play/Pause button label to stay synced with active language
    const playBtn = document.getElementById("bl-play-btn");
    if (playBtn && !buildPlayTimer) {
        playBtn.innerHTML = `<i class="fa-solid fa-play"></i> <span>${ui.blPlay || "Play Steps"}</span>`;
    }

    // 1. Mobile quick-tab bar
    if (mobileTabsEl) {
        mobileTabsEl.innerHTML = ids.map((id, idx) => {
            const item = buildLogData[id];
            return `<button type="button" class="bl-ch-step-chip ${id === activeBuildProj ? "active" : ""}" onclick="selectBuildProject('${id}')"><i class="fa-solid ${item.icon}"></i> 0${idx + 1} · ${item.label.split("//")[0].trim()}</button>`;
        }).join("");
    }

    // 2. Orbital Mesh SVG + 7 ordered nodes + central 16:9 media viewer (image or blueprint)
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
            <button type="button" class="bl-orbit-node ${isOn ? "active" : ""}" style="left:${x.toFixed(1)}%; top:${y.toFixed(1)}%;" onclick="selectBuildProject('${id}')" title="0${idx + 1} · ${item.label}" aria-label="${item.label}">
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
        ${renderBuildCenterMedia(rawStep, step, ui, animateWipe)}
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
            <strong>${escapeBuildHtml(step.title)}</strong>
            <p>${escapeBuildHtml(step.desc)}</p>
            <span class="bl-deliverable-box"><i class="fa-solid fa-cube"></i> ${escapeBuildHtml(step.deliverable)}</span>
        </div>
    `;

    // 4. Right track: 7 chapters (rebuild when count OR language changes)
    if (trackEl.children.length !== ids.length || lastRenderedBuildLang !== currentLang) {
        lastRenderedBuildLang = currentLang;
        trackEl.innerHTML = ids.map((id, pIdx) => {
            const item = buildLogData[id];
            const firstStep = item.steps[0][currentLang] || item.steps[0].en;
            const chipsHtml = item.steps.map((sRaw, sIdx) => {
                const s = sRaw[currentLang] || sRaw.en;
                const isBp = sRaw.mediaType === "blueprint";
                const miniIcon = isBp ? "fa-diagram-project" : "fa-image";
                const activeChip = id === activeBuildProj && sIdx === activeBuildStep ? "active" : "";
                return `<button type="button" class="bl-ch-step-chip ${activeChip}" data-bl-chip="${id}:${sIdx}" onclick="selectBuildProject('${id}'); selectBuildStep(${sIdx}, true);"><i class="fa-solid ${miniIcon}"></i> 0${sIdx + 1} · ${escapeBuildHtml(s.short)}</button>`;
            }).join("");
            return `
                <article class="bl-chapter ${id === activeBuildProj ? "is-active" : ""}" id="bl-ch-${id}" data-bl-chapter="${id}">
                    <span class="bl-ch-kicker"><i class="fa-solid ${item.icon}"></i> 0${pIdx + 1} / 0${ids.length} · ${item.label}</span>
                    <h3 class="bl-ch-title">${escapeBuildHtml(firstStep.title)}</h3>
                    <p class="eco-detail-desc">${escapeBuildHtml(firstStep.desc)}</p>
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

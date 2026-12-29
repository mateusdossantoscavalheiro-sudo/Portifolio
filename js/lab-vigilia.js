/* ================= 06C. VIGILIA // UNS — LIVE ANIMATED OT->IT PIPELINE CANVAS ================= */
const vigiliaAssets = {
    cnc_01:      { port: 4841, gw: "line_01_gw", temp: 57.24, vib: 1.58, cycle: 2768, good: 100, bad: 6, oee: 86.2, z: 31.3, label: "CNC_01", yIdx: 0 },
    conveyor_01: { port: 4842, gw: "line_01_gw", temp: 37.09, vib: 0.90, cycle: 1123, good: 101, bad: 4, oee: 91.4, z: 19.8, label: "CONV_01", yIdx: 1 },
    press_01:    { port: 4840, gw: "line_01_gw", temp: 51.60, vib: 2.31, cycle: 3420, good: 63,  bad: 3, oee: 79.5, z: 34.7, label: "PRESS_01", yIdx: 2 },
    robot_01:    { port: 4843, gw: "line_02_gw", temp: 52.60, vib: 2.29, cycle: 1940, good: 88,  bad: 2, oee: 88.9, z: 24.1, label: "ROBOT_01", yIdx: 3 }
};

const vigiliaNodeOrder = ["opcua", "gateway", "spb", "ml"];
let vigiliaAssetId = "cnc_01";
let vigiliaEvent = "RUN";
let vigiliaNode = "opcua";
let vigiliaRafStarted = false;

function initVigiliaLab() {
    renderVigiliaLab();
    if (!vigiliaRafStarted) {
        vigiliaRafStarted = true;
        const loop = now => {
            if (labVisible && labMode === "vigilia") {
                drawVigiliaPipelineCanvas(now);
            }
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }
}

function selectVigiliaAsset(assetId) {
    if (!vigiliaAssets[assetId]) return;
    vigiliaAssetId = assetId;
    document.querySelectorAll(".v-asset-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-vasset") === assetId);
    });
    playSfx("vigiliaAsset", assetId);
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
        playSfx("vigiliaEvent", ev);
    }
    if (typeof syncLabDockStatuses === "function") syncLabDockStatuses();
}

function inspectVigiliaNode(nodeId) {
    if (!vigiliaNodeOrder.includes(nodeId)) return;
    vigiliaNode = nodeId;
    renderVigiliaLab();
    playSfx("vigiliaHop", vigiliaNodeOrder.indexOf(nodeId));
}

function cycleVigiliaStep() {
    const idx = (vigiliaNodeOrder.indexOf(vigiliaNode) + 1) % vigiliaNodeOrder.length;
    vigiliaNode = vigiliaNodeOrder[idx];
    renderVigiliaLab();
    playSfx("vigiliaHop", idx);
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

function drawVigiliaPipelineCanvas(now) {
    const canvas = document.getElementById("vigilia-pipeline-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const accent = cachedAccentColor || "#c8ff00";
    const t = now * 0.001;

    ctx.fillStyle = "#080b10";
    ctx.fillRect(0, 0, w, h);

    // Subtle schematic grid
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }

    const isOff = vigiliaEvent === "DDEATH";
    const isAnom = vigiliaEvent === "ANOMALY";
    const isStop = vigiliaEvent === "MICROSTOP";
    const activeCol = isOff ? "#ef4444" : isAnom ? "#f97316" : isStop ? "#facc15" : accent;

    const gwX = 320, gwY = h / 2;
    const brkX = 530, brkY = h / 2;
    const mlX = 720, mlY = h / 2;

    // 1. Draw the 4 OT Assets on the left + wires into DIN-Rail Gateway
    const assetList = Object.entries(vigiliaAssets);
    assetList.forEach(([id, a], idx) => {
        const ax = 90;
        const ay = 34 + idx * 42;
        const isSel = id === vigiliaAssetId;
        const col = isSel ? activeCol : "#334155";

        // Wire path OT -> Gateway
        ctx.strokeStyle = isSel ? (isOff ? "rgba(239,68,68,0.45)" : col) : "rgba(100,116,139,0.28)";
        ctx.lineWidth = isSel ? 2.4 : 1.2;
        if (isSel && isOff) ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(ax + 58, ay);
        ctx.bezierCurveTo(ax + 125, ay, gwX - 110, gwY, gwX - 58, gwY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated packet dot along selected or idle wires
        if (!(isSel && isOff)) {
            const speed = isSel ? (isAnom ? 1.4 : isStop ? 0.28 : 0.78) : 0.32;
            const u = (t * speed + idx * 0.23) % 1;
            const px = (1 - u) * (1 - u) * (1 - u) * (ax + 58)
                     + 3 * (1 - u) * (1 - u) * u * (ax + 125)
                     + 3 * (1 - u) * u * u * (gwX - 110)
                     + u * u * u * (gwX - 58);
            const py = (1 - u) * (1 - u) * (1 - u) * ay
                     + 3 * (1 - u) * (1 - u) * u * ay
                     + 3 * (1 - u) * u * u * gwY
                     + u * u * u * gwY;
            ctx.fillStyle = isSel ? col : "#38bdf8";
            ctx.beginPath();
            ctx.arc(px, py, isSel ? 4.2 : 2.2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Red X showing broken link on DDEATH
            const mx = (ax + 58 + gwX - 58) / 2;
            const my = (ay + gwY) / 2;
            ctx.strokeStyle = "#ef4444";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(mx - 6, my - 6); ctx.lineTo(mx + 6, my + 6);
            ctx.moveTo(mx + 6, my - 6); ctx.lineTo(mx - 6, my + 6);
            ctx.stroke();
        }

        // Asset card pill
        ctx.fillStyle = isSel ? "rgba(255,255,255,0.07)" : "#0f141e";
        ctx.strokeStyle = col;
        ctx.lineWidth = isSel ? 2 : 1;
        ctx.beginPath();
        ctx.roundRect(ax - 58, ay - 14, 116, 28, 7);
        ctx.fill();
        ctx.stroke();

        // Status LED
        ctx.fillStyle = isSel ? col : "#22c55e";
        ctx.beginPath();
        ctx.arc(ax - 44, ay, 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isSel ? "#f8fafc" : "#94a3b8";
        ctx.font = "700 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "left";
        ctx.fillText(a.label, ax - 34, ay + 3);
        ctx.fillStyle = "#64748b";
        ctx.textAlign = "right";
        ctx.fillText(`:${a.port}`, ax + 50, ay + 3);
    });

    // 2. Wire: Gateway -> Sparkplug B Broker -> ML Ring
    const drawBus = (x1, x2, label, speed, col) => {
        ctx.strokeStyle = col;
        ctx.globalAlpha = isOff ? 0.35 : 0.75;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(x1, h / 2); ctx.lineTo(x2, h / 2); ctx.stroke();
        ctx.globalAlpha = 1;

        for (let p = 0; p < 2; p++) {
            const u = (t * speed + p * 0.5) % 1;
            const px = x1 + (x2 - x1) * u;
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(px, h / 2, isAnom ? 5 : 4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#94a3b8";
        ctx.font = "700 8px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(label, (x1 + x2) / 2, h / 2 - 12);
    };

    drawBus(gwX + 58, brkX - 52, isOff ? "LWT / DDEATH" : "PROTOBUF ~182B", isAnom ? 1.5 : 0.7, activeCol);
    drawBus(brkX + 52, mlX - 54, isOff ? "PAUSED" : "DDATA STREAM", isOff ? 0.25 : 0.9, isOff ? "#ef4444" : activeCol);

    // 3. DIN-Rail Edge Gateway node
    ctx.fillStyle = "#131926";
    ctx.strokeStyle = vigiliaNode === "gateway" ? accent : "#475569";
    ctx.lineWidth = vigiliaNode === "gateway" ? 2.4 : 1.5;
    ctx.beginPath();
    ctx.roundRect(gwX - 58, gwY - 36, 116, 72, 10);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 9px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("EDGE PLC", gwX, gwY - 8);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "700 8px 'JetBrains Mono', monospace";
    ctx.fillText(vigiliaAssets[vigiliaAssetId].gw, gwX, gwY + 6);
    // Blinking RX/TX LEDs
    for (let l = 0; l < 4; l++) {
        ctx.fillStyle = Math.sin(now * 0.012 + l * 1.3) > 0 ? activeCol : "#1e293b";
        ctx.fillRect(gwX - 24 + l * 13, gwY + 18, 7, 4);
    }

    // 4. Sparkplug B Broker node
    ctx.fillStyle = "#131926";
    ctx.strokeStyle = vigiliaNode === "spb" ? accent : (isOff ? "#ef4444" : "#475569");
    ctx.lineWidth = vigiliaNode === "spb" ? 2.4 : 1.5;
    ctx.beginPath();
    ctx.roundRect(brkX - 52, brkY - 32, 104, 64, 10);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 9px 'JetBrains Mono', monospace";
    ctx.fillText("SPARKPLUG B", brkX, brkY - 5);
    ctx.fillStyle = isOff ? "#ef4444" : activeCol;
    ctx.font = "700 8px 'JetBrains Mono', monospace";
    ctx.fillText(isOff ? "DDEATH LWT" : "MOSQUITTO", brkX, brkY + 10);

    // 5. Animated OEE / Z-Score Ring on right
    const curAsset = vigiliaAssets[vigiliaAssetId];
    const oeeVal = isOff ? 0 : isAnom ? curAsset.oee - 21.4 : isStop ? curAsset.oee - 32.8 : curAsset.oee;
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(mlX, mlY, 42, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = activeCol;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(mlX, mlY, 42, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * Math.max(0.02, oeeVal / 100)));
    ctx.stroke();
    ctx.lineCap = "butt";

    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 13px 'JetBrains Mono', monospace";
    ctx.fillText(isOff ? "OFF" : `${oeeVal.toFixed(0)}%`, mlX, mlY + 2);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 8px 'JetBrains Mono', monospace";
    ctx.fillText(isAnom ? "Z-SPIKE!" : "LIVE OEE", mlX, mlY + 16);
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

    const ui = uiStrings[currentLang] || uiStrings.pt;
    let tag = "", topic = "", desc = "", frameTitle = "", frameSize = "", payload = {};

    if (vigiliaNode === "opcua") {
        tag = "NODE 01 // OPC UA SERVER";
        topic = opcEndpoint;
        desc = ui.vigDescOpcua;
        frameTitle = "OUTBOUND IEC 62541 FRAME";
        frameSize = `PORT :${asset.port}`;
        payload = { endpoint: opcEndpoint, namespace: `urn:viraldi:stamping:${vigiliaAssetId}`, tags: { status: vigiliaEvent, good_parts: asset.good, bad_parts: asset.bad, temperature_c: temp, vibration_mm_s: vib, cycle_time_ms: cycle }, ts_utc: tsUtc };
    } else if (vigiliaNode === "gateway") {
        tag = "NODE 02 // DIN-RAIL EDGE PLC";
        topic = `bridge://ETH0_OT -> ETH1_IT (${asset.gw})`;
        desc = ui.vigDescGw;
        frameTitle = "EDGE BRIDGE CONTEXT";
        frameSize = "ARM64 • QoS 0/1";
        payload = { edge_node_id: asset.gw, bridge: "OT_NET (OPC UA) -> IT_NET (MQTT SpB)", lwt_topic: lwtTopic, acl_status: "LOCKED", source_asset: vigiliaAssetId, certificate: cert };
    } else if (vigiliaNode === "spb") {
        tag = "NODE 03 // MQTT SPARKPLUG B v3.0";
        topic = spbTopic;
        desc = isOffline ? ui.vigDescSpbOff : ui.vigDescSpbOn;
        frameTitle = "DECODED PROTOBUF FRAME";
        frameSize = isOffline ? "LWT // ~64 B" : "~182 B WIRE";
        payload = { edge_node_id: asset.gw, protocol: "MQTT Sparkplug B 3.0 (Binary Protobuf)", topic: spbTopic, lwt_topic: lwtTopic, decoded_metrics: { status: vigiliaEvent, good_parts: asset.good, bad_parts: asset.bad, temperature_c: temp, vibration_mm_s: vib, cycle_time_ms: cycle }, ts_utc: tsUtc };
    } else {
        tag = "NODE 04 // OEE & Z-SCORE ML";
        topic = `uns://viraldi_stamping/analytics/${vigiliaAssetId}`;
        desc = isAnomaly ? ui.vigDescMlAnom : isStop ? ui.vigDescMlStop : isOffline ? ui.vigDescMlOff : ui.vigDescMlRun;
        frameTitle = "OEE & ANOMALY OUTPUT";
        frameSize = isOffline ? "PAUSED" : "MODEL V1 • N=220";
        payload = { asset_id: vigiliaAssetId, global_oee_pct: oee, anomaly_score: zScore, classification: isOffline ? "OFFLINE" : isAnomaly ? "CRITICAL" : isStop ? "WARNING" : "NORMAL", top_driver: isAnomaly ? "temp_vib_ratio" : isStop ? "microstop_loss" : "cycle_dev_pct", ts_utc: tsUtc };
    }

    setText("v-inspector-tag", tag);
    setText("v-topic-display", topic);
    setText("v-node-desc", desc);
    setText("v-frame-title", frameTitle);
    setText("v-frame-size", frameSize);
    setText("vigilia-json-box", JSON.stringify(payload, null, 2));
}

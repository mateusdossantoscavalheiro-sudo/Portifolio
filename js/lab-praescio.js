/* ================= 06B. PRAESCIO DUAL-AI — LIVE MAINTAINER VS MONSTER SCENARIO ================= */
let aiMemory = { gerador: 1, cftv: 1, dutos: 1, lanterna: 1 };
let aiEpochs = 0;
let aiActiveSector = "gerador";
let aiStreak = 0;
let aiAnimRaf = false;
let aiMonsterPos = { x: 465, y: 120 };
let aiPlayerPos = { x: 110, y: 80 };
let aiThreatGlow = 0;

const praescioSectors = {
    gerador:  { x: 105, y: 72,  mx: 162, my: 76,  label: "GERADOR G1",   icon: "G1" },
    cftv:     { x: 425, y: 66,  mx: 372, my: 70,  label: "SALA CFTV",    icon: "CAM" },
    dutos:    { x: 115, y: 170, mx: 172, my: 166, label: "DUTOS DE AR",  icon: "AIR" },
    lanterna: { x: 418, y: 168, mx: 360, my: 162, label: "CORREDOR",     icon: "LUX" }
};

function initAiLab() {
    renderAiBars();
    pushAiLog("MLP_VOLATILE_INIT // pesos uniformes [25%]");
    if (!aiAnimRaf) {
        aiAnimRaf = true;
        const loop = now => {
            if (labVisible && labMode === "ai") {
                drawPraescioScene(now);
            }
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }
}

function recordPlayerAction(key) {
    if (!aiMemory[key]) return;
    if (aiActiveSector === key) aiStreak++;
    else { aiActiveSector = key; aiStreak = 1; }

    aiMemory[key] += 2.2;
    aiEpochs++;

    const badge = document.getElementById("ai-state-badge");
    if (badge) {
        const isDanger = getSectorThreatPct(key) >= 48;
        badge.className = isDanger ? "lab-status-badge critical" : aiEpochs > 2 ? "lab-status-badge warning" : "lab-status-badge nominal";
        badge.textContent = isDanger ? `AMBUSH! #${aiEpochs}` : `EPOCH #${aiEpochs}`;
    }

    renderAiBars();
    pushAiLog(`INPUT(${key.toUpperCase()}) -> ameaça ${getSectorThreatPct(key)}% · Monstro se aproximando`);
    playSfx("aiAction", key);
}

function resetAiLab() {
    aiMemory = { gerador: 1, cftv: 1, dutos: 1, lanterna: 1 };
    aiEpochs = 0;
    aiStreak = 0;
    aiActiveSector = "gerador";
    aiMonsterPos = { x: 465, y: 120 };
    const badge = document.getElementById("ai-state-badge");
    if (badge) {
        badge.className = "lab-status-badge warning";
        badge.textContent = "CALIBRATING";
    }
    renderAiBars();
    pushAiLog("MEMORY_RESET // nova partida iniciada");
    playSfx("aiReset");
}

function getSectorThreatPct(key) {
    const total = Object.values(aiMemory).reduce((a, b) => a + b, 0);
    return Math.round(((aiMemory[key] || 1) / total) * 100);
}

function renderAiBars() {
    const box = document.getElementById("ai-bars");
    const decisionEl = document.getElementById("ai-decision-text");
    if (!box) return;

    const ui = uiStrings[currentLang] || uiStrings.pt;
    const total = Object.values(aiMemory).reduce((a, b) => a + b, 0);
    const entries = [
        { key: "gerador",  label: ui.barGen || "Gerador G1",     move: ui.moveGen || "EMBOSCADA NO GERADOR G1" },
        { key: "cftv",     label: ui.barCftv || "Rede CFTV",     move: ui.moveCftv || "CORTAR SINAL CFTV" },
        { key: "dutos",    label: ui.barDucts || "Dutos de Ar",  move: ui.moveDucts || "BLOQUEAR SAÍDA DOS DUTOS" },
        { key: "lanterna", label: ui.barLight || "Lanterna",     move: ui.moveLight || "CAÇAR PELA LANTERNA" }
    ];

    let topEntry = entries[0];
    let topPct = 0;
    box.innerHTML = entries.map(e => {
        const pct = Math.round((aiMemory[e.key] / total) * 100);
        if (pct > topPct) { topPct = pct; topEntry = e; }
        const scale = Math.max(0.03, pct / 100).toFixed(3);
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

function drawPraescioScene(now) {
    const canvas = document.getElementById("praescio-scene-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const accent = cachedAccentColor || "#c8ff00";
    const sec = praescioSectors[aiActiveSector] || praescioSectors.gerador;
    const threatPct = getSectorThreatPct(aiActiveSector); // 25..90%
    const closeness = aiEpochs === 0 ? 0.08 : Math.min(0.96, Math.max(0.14, (threatPct - 18) / 55));

    // Smooth dark industrial complex floor
    ctx.fillStyle = "#080b10";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for (let gy = 0; gy < h; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

    // Corridor partition walls
    ctx.strokeStyle = "rgba(148,163,184,0.22)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w / 2, 16); ctx.lineTo(w / 2, 82);
    ctx.moveTo(w / 2, 148); ctx.lineTo(w / 2, h - 16);
    ctx.moveTo(190, h / 2); ctx.lineTo(w - 190, h / 2);
    ctx.stroke();

    const ui = uiStrings[currentLang] || uiStrings.pt;
    const secLabels = { gerador: ui.sectorGen, cftv: ui.sectorCftv, dutos: ui.sectorDucts, lanterna: ui.sectorLight };

    // Draw the 4 Sector Rooms
    Object.entries(praescioSectors).forEach(([id, s]) => {
        const isAct = id === aiActiveSector;
        const pct = getSectorThreatPct(id);
        ctx.fillStyle = isAct ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.025)";
        ctx.strokeStyle = isAct ? (closeness > 0.65 ? "#ef4444" : accent) : "rgba(255,255,255,0.12)";
        ctx.lineWidth = isAct ? 2 : 1;
        ctx.beginPath();
        ctx.roundRect(s.x - 62, s.y - 34, 124, 68, 10);
        ctx.fill();
        ctx.stroke();

        // Sector icon box
        ctx.fillStyle = isAct ? accent : "#475569";
        ctx.font = "700 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "left";
        ctx.fillText(secLabels[id] || s.label, s.x - 52, s.y - 18);
        ctx.fillStyle = pct >= 48 ? "#ef4444" : "#94a3b8";
        ctx.textAlign = "right";
        ctx.fillText(`${pct}%`, s.x + 52, s.y - 18);

        // Simple recognizable prop inside each sector
        ctx.strokeStyle = isAct ? accent : "#475569";
        ctx.lineWidth = 1.6;
        if (id === "gerador") {
            ctx.fillStyle = "#111827";
            ctx.fillRect(s.x - 42, s.y - 2, 26, 20);
            ctx.strokeRect(s.x - 42, s.y - 2, 26, 20);
            if (isAct && Math.sin(now * 0.025) > 0.2) {
                ctx.fillStyle = "#facc15";
                ctx.beginPath(); ctx.arc(s.x - 29, s.y + 8, 3, 0, Math.PI * 2); ctx.fill();
            }
        } else if (id === "cftv") {
            ctx.fillStyle = "#0f172a";
            ctx.fillRect(s.x + 12, s.y - 2, 28, 18);
            ctx.strokeRect(s.x + 12, s.y - 2, 28, 18);
        } else if (id === "dutos") {
            for (let v = 0; v < 3; v++) {
                ctx.beginPath(); ctx.moveTo(s.x - 42, s.y + v * 6); ctx.lineTo(s.x - 16, s.y + v * 6); ctx.stroke();
            }
        }
    });

    // Move Player (Manutentor) smoothly to active sector
    aiPlayerPos.x += (sec.x - aiPlayerPos.x) * 0.14;
    aiPlayerPos.y += (sec.y + 10 - aiPlayerPos.y) * 0.14;

    // Calculate Monster target position (far opposite side when low focus -> RIGHT BEHIND player when focused!)
    const farX = sec.x < w / 2 ? w - 68 : 68;
    const farY = sec.y < h / 2 ? h - 42 : 42;
    const behindOffsetX = sec.x < w / 2 ? 32 : -32;
    const targetMX = farX + (aiPlayerPos.x + behindOffsetX - farX) * closeness;
    const targetMY = farY + (aiPlayerPos.y - 6 - farY) * closeness;
    aiMonsterPos.x += (targetMX - aiMonsterPos.x) * 0.09;
    aiMonsterPos.y += (targetMY - aiMonsterPos.y) * 0.09;

    // Dynamic Flashlight Cone from Maintainer
    const coneLen = aiActiveSector === "lanterna" ? 95 : 58;
    const dir = sec.x < w / 2 ? 1 : -1;
    const coneGrad = ctx.createRadialGradient(aiPlayerPos.x, aiPlayerPos.y, 4, aiPlayerPos.x, aiPlayerPos.y, coneLen);
    coneGrad.addColorStop(0, "rgba(254, 240, 138, 0.34)");
    coneGrad.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(aiPlayerPos.x, aiPlayerPos.y);
    ctx.arc(aiPlayerPos.x, aiPlayerPos.y, coneLen, dir > 0 ? -0.45 : Math.PI - 0.45, dir > 0 ? 0.45 : Math.PI + 0.45);
    ctx.closePath();
    ctx.fill();

    // Sightline / Tracking Laser from Monster to Maintainer
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = closeness > 0.6 ? "rgba(239,68,68,0.65)" : "rgba(239,68,68,0.28)";
    ctx.lineWidth = closeness > 0.6 ? 2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(aiMonsterPos.x, aiMonsterPos.y);
    ctx.lineTo(aiPlayerPos.x, aiPlayerPos.y);
    ctx.stroke();
    ctx.restore();

    // Draw Maintainer (Hard-hat SVG-style vector silhouette)
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.arc(aiPlayerPos.x, aiPlayerPos.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#facc15"; // safety helmet
    ctx.beginPath(); ctx.arc(aiPlayerPos.x, aiPlayerPos.y - 2, 7.5, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 8px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("TEC", aiPlayerPos.x, aiPlayerPos.y + 21);

    // Monster pulsing threat ring (larger & faster when closer!)
    aiThreatGlow = 0.5 + 0.5 * Math.sin(now * (0.004 + closeness * 0.016));
    const ringR = 16 + closeness * 16 + aiThreatGlow * 6;
    ctx.strokeStyle = `rgba(239,68,68,${0.25 + closeness * 0.55})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(aiMonsterPos.x, aiMonsterPos.y, ringR, 0, Math.PI * 2);
    ctx.stroke();

    // Draw Monster (dark jagged predator + glowing red eyes)
    ctx.fillStyle = "#180a0d";
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(aiMonsterPos.x, aiMonsterPos.y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Glowing red eyes
    ctx.fillStyle = "#ff2a54";
    ctx.beginPath();
    ctx.arc(aiMonsterPos.x - 4, aiMonsterPos.y - 2, 2.3, 0, Math.PI * 2);
    ctx.arc(aiMonsterPos.x + 4, aiMonsterPos.y - 2, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fca5a5";
    ctx.font = "700 8px 'JetBrains Mono', monospace";
    ctx.fillText(closeness > 0.72 ? (ui.aiBehindTag || "ATRÁS!") : "IA", aiMonsterPos.x, aiMonsterPos.y + 23);

    // Distance HUD pill
    const distMeters = Math.max(0.8, (1 - closeness) * 18).toFixed(1);
    ctx.fillStyle = closeness > 0.65 ? "#ef4444" : "#94a3b8";
    ctx.font = "700 10px 'JetBrains Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillText(`${ui.aiDistLbl || "DISTÂNCIA DA IA:"} ${distMeters}m`, 14, h - 12);
    ctx.textAlign = "right";
    ctx.fillText(closeness > 0.72 ? ui.aiStatusAmbush : closeness > 0.42 ? ui.aiStatusClose : ui.aiStatusWatch, w - 14, h - 12);
}

function pushAiLog(text) {
    const stream = document.getElementById("ai-log-stream");
    if (!stream) return;
    const line = document.createElement("div");
    line.className = "mqtt-line";
    line.innerHTML = `<span class="mqtt-topic">[DUAL-AI]</span> ${text}`;
    stream.prepend(line);
    while (stream.children.length > 6) stream.removeChild(stream.lastChild);
}

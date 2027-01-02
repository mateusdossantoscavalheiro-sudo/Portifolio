/* ================= 06E. AETHER CMMS & FMEA + LIVE FAILING ASSET VISUALIZER ================= */
const aetherFmeaRules = {
    HIGH_VIB_HIGH_TEMP: {
        ruleId: "FMEA-BRG-01",
        mode: "Severe bearing wear / lubrication loss",
        cause: "Degraded bearing grease, excessive radial load, or thermal expansion.",
        rpn: 252,
        priority: "CRITICAL",
        hotspot: "ROLAMENTO / MANCAL",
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
        hotspot: "BASE / ACOPLAMENTO",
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
        hotspot: "PORTA ETH / GATEWAY",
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
        hotspot: "SENSOR M12 / VÁLVULA",
        checklist: [
            "Check inductive proximity sensor (SNS-IND-M12) alignment.",
            "Inspect pneumatic solenoid valve (VLV-SOL-24V) actuation.",
            "Confirm nominal cycle time returns inside ±5% band."
        ]
    }
};

let aetherMwoSeq = 9;
const AETHER_MAX_PER_COL = 5;
let aetherOrders = [];
let aetherSelectedId = null;
let aetherRafStarted = false;
let aetherUnreadCount = 0;
let aetherLatestAlert = null;
let aetherParts = [
    { sku: "BLT-DRV-HTD", name: "HTD Timing Drive Belt 8M-720", qty: 1, min: 2 },
    { sku: "BRG-6205-2RS", name: "Deep Groove Ball Bearing 6205-2RS", qty: 2, min: 2 },
    { sku: "SNS-IND-M12", name: "Inductive Proximity Sensor M12 PNP", qty: 4, min: 3 },
    { sku: "VLV-SOL-24V", name: "Pneumatic Solenoid Valve 24VDC 5/2", qty: 4, min: 2 }
];

function initAetherLab() {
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

    if (!aetherRafStarted) {
        aetherRafStarted = true;
        const loop = now => {
            if (labVisible && labMode === "aether") {
                drawAetherAssetCanvas(now);
            }
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }
}

function enforceAetherColLimit(status) {
    const inCol = aetherOrders.filter(o => o.status === status);
    while (inCol.length > AETHER_MAX_PER_COL) {
        const oldest = inCol.pop();
        const rmIdx = aetherOrders.findIndex(o => o.id === oldest.id);
        if (rmIdx !== -1) aetherOrders.splice(rmIdx, 1);
    }
}

function triggerAetherFromVigilia(assetId, vigiliaEv) {
    let sig = "CYCLE_DRIFT", src = "VIGILIA_FAULT", score = 64.5;
    if (vigiliaEv === "DDEATH") { sig = "NETWORK_LOSS"; src = "VIGILIA_DDEATH"; score = 95.0; }
    else if (vigiliaEv === "ANOMALY") { sig = "HIGH_VIB_HIGH_TEMP"; src = "VIGILIA_ML"; score = 88.6; }
    else if (vigiliaEv === "MICROSTOP") { sig = "CYCLE_DRIFT"; src = "VIGILIA_FAULT"; score = 71.2; }

    const rule = aetherFmeaRules[sig] || aetherFmeaRules.CYCLE_DRIFT;
    const mwoId = `MWO-2026-${String(aetherMwoSeq++).padStart(4, "0")}`;
    const nowUtc = new Date().toISOString().slice(11, 19) + "Z";

    aetherOrders.unshift({
        id: mwoId, assetId, source: src, status: "OPEN", signature: sig,
        priority: rule.priority, rpn: rule.rpn, score,
        checks: rule.checklist.map(() => false), openedAt: nowUtc
    });
    enforceAetherColLimit("OPEN");
    aetherSelectedId = mwoId;

    pushAetherLog(`AUTO_TRIAGE ${src}(${assetId}) -> ${mwoId} [${sig} · RPN ${rule.rpn}]`);
    playSfx("mwoOpen");
    showToast(`AETHER capturou ${vigiliaEv} em ${assetId} → ${mwoId}`);
    if (typeof labMode !== "undefined" && labMode !== "aether") {
        aetherUnreadCount++;
        aetherLatestAlert = { mwoId, assetId, sig, rpn: rule.rpn };
        showAetherLiveBanner();
    }
    renderAetherLab();
}

function showAetherLiveBanner() {
    const banner = document.getElementById("aether-live-banner");
    const tab = document.getElementById("lab-tab-aether");
    if (tab) tab.classList.add("has-unread");
    if (!banner || !aetherLatestAlert) return;
    const ui = uiStrings[currentLang] || uiStrings.en;
    const a = aetherLatestAlert;
    banner.hidden = false;
    banner.innerHTML = `
        <span class="aether-live-banner-info">
            <i class="fa-solid fa-bell"></i>
            <span>${ui.aetherAlertTitle || "AETHER MWO OPENED"}: ${a.mwoId} · ${a.assetId} (${a.sig} · RPN ${a.rpn})</span>
        </span>
        <div class="aether-live-banner-actions">
            <button type="button" class="aether-banner-open-btn" onclick="openAetherFromAlert()">${ui.aetherAlertOpen || "Open AETHER →"}</button>
            <button type="button" class="aether-banner-close-btn" onclick="dismissAetherAlert()" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
        </div>
    `;
}

function openAetherFromAlert() {
    if (aetherLatestAlert && aetherLatestAlert.mwoId) aetherSelectedId = aetherLatestAlert.mwoId;
    dismissAetherAlert();
    if (typeof switchLabMode === "function") switchLabMode("aether");
}

function dismissAetherAlert() {
    aetherUnreadCount = 0;
    aetherLatestAlert = null;
    const banner = document.getElementById("aether-live-banner");
    if (banner) banner.hidden = true;
    const tab = document.getElementById("lab-tab-aether");
    if (tab) tab.classList.remove("has-unread");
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
    playSfx("mwoSelect");
    renderAetherLab();
}

function toggleAetherCheck(mwoId, idx) {
    const ord = aetherOrders.find(o => o.id === mwoId);
    if (!ord) return;
    ord.checks[idx] = !ord.checks[idx];
    playSfx("mwoCheck", ord.checks[idx]);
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
            if (part.qty <= part.min) pushAetherLog(`LOW_STOCK_ALERT ${part.sku} (${part.qty}/${part.min})`);
        }
    }

    ord.status = nextStatus;
    enforceAetherColLimit(nextStatus);
    pushAetherLog(`TRANSITION ${mwoId} -> ${nextStatus}`);
    playSfx(nextStatus === "CLOSED" ? "mwoClose" : "mwoStart");
    renderAetherLab();
}

function restockAetherPart(sku) {
    const part = aetherParts.find(p => p.sku === sku);
    if (!part) return;
    part.qty += 2;
    pushAetherLog(`RESTOCK +2 ${sku} (on_hand=${part.qty})`);
    playSfx("partRestock");
    renderAetherLab();
}

function pushAetherLog(text) {
    const stream = document.getElementById("aether-log-stream");
    if (!stream) return;
    const line = document.createElement("div");
    line.className = "mqtt-line";
    line.innerHTML = `<span class="mqtt-topic">[AETHER]</span> ${text}`;
    stream.prepend(line);
    while (stream.children.length > 6) stream.removeChild(stream.lastChild);
}

/* Live Failing Asset Schematic Viewport — reflects the exact MWO asset & fault! */
function drawAetherAssetCanvas(now) {
    const canvas = document.getElementById("aether-asset-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const sel = aetherOrders.find(o => o.id === aetherSelectedId) || aetherOrders[0];

    ctx.fillStyle = "#080b10";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 26) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }

    if (!sel) return;
    const rule = aetherFmeaRules[sel.signature] || aetherFmeaRules.CYCLE_DRIFT;
    const isOpen = sel.status === "OPEN";
    const isProg = sel.status === "IN_PROGRESS";
    const stateCol = isOpen ? "#ef4444" : isProg ? "#38bdf8" : "#22c55e";
    const pulse = 0.5 + 0.5 * Math.sin(now * 0.01);
    const shake = isOpen && sel.signature.includes("VIB") ? (Math.random() - 0.5) * 3.5 : 0;

    const cx = 148 + shake;
    const cy = h * 0.54 + shake * 0.6;
    let hx = cx, hy = cy;

    ctx.strokeStyle = stateCol;
    ctx.fillStyle = "#151c29";
    ctx.lineWidth = 2;

    if (sel.assetId === "cnc_01") {
        // CNC Machining Center
        ctx.beginPath(); ctx.roundRect(cx - 56, cy - 42, 112, 82, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#0b0f17"; ctx.fillRect(cx - 38, cy - 26, 54, 42);
        ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(cx - 38, cy - 26, 54, 42);
        ctx.fillStyle = "#475569"; ctx.fillRect(cx + 24, cy - 26, 22, 34); // control panel
        hx = sel.signature === "NETWORK_LOSS" ? cx + 35 : cx - 10;
        hy = sel.signature === "NETWORK_LOSS" ? cy - 20 : cy - 2;
    } else if (sel.assetId === "press_01") {
        // Hydraulic Stamping Press
        ctx.fillRect(cx - 48, cy + 24, 96, 18); ctx.strokeRect(cx - 48, cy + 24, 96, 18);
        ctx.fillRect(cx - 38, cy - 36, 10, 60); ctx.strokeRect(cx - 38, cy - 36, 10, 60);
        ctx.fillRect(cx + 28, cy - 36, 10, 60); ctx.strokeRect(cx + 28, cy - 36, 10, 60);
        ctx.fillRect(cx - 44, cy - 44, 88, 18); ctx.strokeRect(cx - 44, cy - 44, 88, 18);
        ctx.fillStyle = "#475569"; ctx.fillRect(cx - 16, cy - 26, 32, 24);
        hx = sel.signature === "HIGH_VIB_NORMAL_TEMP" ? cx + 34 : cx;
        hy = sel.signature === "HIGH_VIB_NORMAL_TEMP" ? cy + 30 : cy - 8;
    } else if (sel.assetId === "robot_01") {
        // 6-Axis Robot Arm
        ctx.fillRect(cx - 26, cy + 24, 52, 16); ctx.strokeRect(cx - 26, cy + 24, 52, 16);
        ctx.strokeStyle = isOpen ? "#f97316" : stateCol;
        ctx.lineWidth = 10; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(cx, cy + 24); ctx.lineTo(cx - 22, cy - 18); ctx.lineTo(cx + 34, cy - 30); ctx.stroke();
        ctx.lineCap = "butt";
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2;
        [[cx, cy + 24], [cx - 22, cy - 18], [cx + 34, cy - 30]].forEach(([px, py]) => {
            ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        hx = cx - 22; hy = cy - 18;
    } else {
        // Conveyor Belt
        ctx.beginPath(); ctx.roundRect(cx - 66, cy - 8, 132, 22, 11); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#64748b";
        ctx.beginPath(); ctx.moveTo(cx - 46, cy + 14); ctx.lineTo(cx - 46, cy + 38); ctx.moveTo(cx + 46, cy + 14); ctx.lineTo(cx + 46, cy + 38); ctx.stroke();
        ctx.fillStyle = "#c8ff00"; ctx.fillRect(cx - 10, cy - 22, 20, 14);
        hx = cx + 28; hy = cy - 10;
    }

    // Active Hotspot Beacon (fault / repairing / healthy)
    if (isOpen) {
        ctx.strokeStyle = `rgba(239,68,68,${0.35 + pulse * 0.6})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(hx, hy, 12 + pulse * 14, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#ef4444";
        ctx.beginPath(); ctx.arc(hx, hy, 5, 0, Math.PI * 2); ctx.fill();
    } else if (isProg) {
        // Calibration scan line sweep during repair!
        const sy = cy - 42 + ((now * 0.06) % 86);
        ctx.strokeStyle = "rgba(56,189,248,0.8)";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - 64, sy); ctx.lineTo(cx + 64, sy); ctx.stroke();
    } else {
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.stroke();
    }

    const ui = uiStrings[currentLang] || uiStrings.pt;
    const hotspotI18n = {
        pt: { HIGH_VIB_HIGH_TEMP: "ROLAMENTO / MANCAL", HIGH_VIB_NORMAL_TEMP: "BASE / ACOPLAMENTO", NETWORK_LOSS: "PORTA ETH / GATEWAY", CYCLE_DRIFT: "SENSOR M12 / VÁLVULA" },
        en: { HIGH_VIB_HIGH_TEMP: "BEARING / HOUSING", HIGH_VIB_NORMAL_TEMP: "BASE / COUPLING", NETWORK_LOSS: "ETH PORT / GATEWAY", CYCLE_DRIFT: "M12 SENSOR / VALVE" },
        es: { HIGH_VIB_HIGH_TEMP: "RODAMIENTO / CHUMACERA", HIGH_VIB_NORMAL_TEMP: "BASE / ACOPLE", NETWORK_LOSS: "PUERTO ETH / GATEWAY", CYCLE_DRIFT: "SENSOR M12 / VÁLVULA" },
        de: { HIGH_VIB_HIGH_TEMP: "LAGER / GEHÄUSE", HIGH_VIB_NORMAL_TEMP: "BASIS / KUPPLUNG", NETWORK_LOSS: "ETH-PORT / GATEWAY", CYCLE_DRIFT: "M12-SENSOR / VENTIL" }
    };
    const hsText = (hotspotI18n[currentLang] || hotspotI18n.pt)[sel.signature] || rule.hotspot;

    // Right-side Diagnostic Telemetry Readout
    ctx.textAlign = "left";
    ctx.fillStyle = stateCol;
    ctx.font = "700 10px 'JetBrains Mono', monospace";
    ctx.fillText(isOpen ? ui.aetherFaultActive : isProg ? ui.aetherMaintActive : ui.aetherHealthy, 252, 34);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 14px 'JetBrains Mono', monospace";
    ctx.fillText(sel.assetId.toUpperCase(), 252, 56);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 9px 'JetBrains Mono', monospace";
    ctx.fillText(`${ui.aetherHotspotLbl}: ${hsText}`, 252, 78);
    ctx.fillText(`${ui.aetherSourceLbl}: ${sel.source}  •  SCORE ${sel.score}`, 252, 95);
    ctx.fillStyle = stateCol;
    ctx.fillText(`${ui.aetherOrderLbl}: ${sel.id}  •  RPN ${sel.rpn}`, 252, 114);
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
    if (badge) { badge.textContent = String(activeTotal); badge.hidden = activeTotal === 0; }
    if (typeof syncLabDockStatuses === "function") syncLabDockStatuses();

    const renderCards = arr => {
        if (arr.length === 0) return `<div class="aether-empty">—</div>`;
        return arr.slice(0, AETHER_MAX_PER_COL).map(o => {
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

    const ui = uiStrings[currentLang] || uiStrings.pt;
    let actionHtml = "";
    if (sel.status === "OPEN") {
        actionHtml = `<div class="fmea-actions-row"><button type="button" class="fmea-btn" onclick="transitionAetherMwo('${sel.id}', 'IN_PROGRESS')">${ui.aetherStartBtn}</button></div>`;
    } else if (sel.status === "IN_PROGRESS") {
        const opts = aetherParts.map(p => `<option value="${p.sku}">${p.sku} (${p.qty})</option>`).join("");
        actionHtml = `
            <div class="fmea-actions-row">
                <select id="aether-part-select" class="fmea-select">
                    <option value="">${ui.aetherNoPart}</option>
                    ${opts}
                </select>
                <button type="button" class="fmea-btn" onclick="transitionAetherMwo('${sel.id}', 'CLOSED')">${ui.aetherCloseBtn}</button>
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

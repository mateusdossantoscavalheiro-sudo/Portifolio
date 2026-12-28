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
const AETHER_MAX_PER_COL = 5;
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

function enforceAetherColLimit(status) {
    const inCol = aetherOrders.filter(o => o.status === status);
    while (inCol.length > AETHER_MAX_PER_COL) {
        const oldest = inCol.pop(); // newest are unshifted to index 0
        const rmIdx = aetherOrders.findIndex(o => o.id === oldest.id);
        if (rmIdx !== -1) aetherOrders.splice(rmIdx, 1);
    }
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
    enforceAetherColLimit("OPEN");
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
    enforceAetherColLimit(nextStatus);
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


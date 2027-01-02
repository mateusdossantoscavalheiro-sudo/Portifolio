/* ================= 06F. VECTIS // EMS — 3-LINE DEMAND WINDOW, POWER TRIANGLE & AUTO-SHED ================= */
const vectisAssets = {
    press_01:    { name: "press_01",    kw: 66.0, pf: 0.84, tier: "CRITICAL",  state: "RUN" },
    cnc_01:      { name: "cnc_01",      kw: 30.3, pf: 0.92, tier: "HIGH",      state: "RUN" },
    robot_01:    { name: "robot_01",    kw: 14.4, pf: 0.93, tier: "HIGH",      state: "RUN" },
    conveyor_01: { name: "conveyor_01", kw: 9.3,  pf: 0.87, tier: "SHEDDABLE", state: "IDLE" }
};

let vectisContractKw = 130;
let vectisCapKvar = 0;
let vectisAutoShed = true;
let vectisSpikeKw = 0;
let vectisWindowMin = 3.9;
let vectisHistory = [92, 95, 91, 94, 98, 100, 102, 103.5];
let vectisRafStarted = false;
let vectisLastTick = 0;

function initVectisLab() {
    renderVectisControls();
    pushVectisLog("VIGILIA: SYNC ON · ISO 50001 / ANEEL REN 1000/2021");
    if (!vectisRafStarted) {
        vectisRafStarted = true;
        vectisLastTick = performance.now();
        const loop = now => {
            const dt = Math.min(0.2, (now - vectisLastTick) / 1000);
            vectisLastTick = now;
            if (labVisible && labMode === "vectis") {
                stepVectisSimulation(dt);
                drawVectisCharts();
            }
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }
}

function getVectisTotals() {
    let totalP = vectisSpikeKw;
    let totalQ = vectisSpikeKw * 0.42;
    let shedRelief = 0;

    Object.values(vectisAssets).forEach(a => {
        const mult = a.state === "RUN" ? 1.0 : a.state === "IDLE" ? 0.25 : a.state === "FAULT" ? 0.03 : 0.0;
        const p = a.kw * mult;
        if (a.state === "SHED") shedRelief += a.kw;
        totalP += p;
        const phi = Math.acos(Math.max(0.5, Math.min(0.999, a.pf)));
        totalQ += p * Math.tan(phi);
    });

    const netQ = Math.max(0, totalQ - vectisCapKvar);
    const totalS = Math.sqrt(totalP * totalP + netQ * netQ);
    const pfRaw = totalS > 0.1 ? totalP / (Math.sqrt(totalP * totalP + totalQ * totalQ) || 1) : 1.0;
    const pfComp = totalS > 0.1 ? totalP / totalS : 1.0;

    // 15-min rolling projection
    const avgHist = vectisHistory.reduce((s, v) => s + v, 0) / (vectisHistory.length || 1);
    const frac = Math.min(1, vectisWindowMin / 15);
    const projKw = avgHist * frac + totalP * (1 - frac);
    const tolKw = +(vectisContractKw * 1.05).toFixed(1);
    const overrunKw = Math.max(0, projKw - tolKw);
    const penaltyR = overrunKw > 0 ? (projKw - vectisContractKw) * 28.5 * 2 : 0; // ANEEL 2x overrun tariff

    // Recommended kVAR to reach PF 0.95
    const targetPhi = Math.acos(0.95);
    const recKvar = Math.max(0, totalQ - totalP * Math.tan(targetPhi));

    return { totalP, totalQ, netQ, totalS, pfRaw, pfComp, projKw, tolKw, penaltyR, shedRelief, recKvar };
}

let vectisSampleAccum = 0;
function stepVectisSimulation(dt) {
    if (vectisSpikeKw > 0) vectisSpikeKw = Math.max(0, vectisSpikeKw - dt * 5.2);
    vectisWindowMin += dt * 0.45;
    vectisSampleAccum += dt;

    if (vectisSampleAccum >= 0.45) {
        vectisSampleAccum = 0;
        const tot = getVectisTotals();
        const jitter = (Math.random() - 0.5) * 1.8;
        vectisHistory.push(Math.max(0, tot.totalP + jitter));
        if (vectisHistory.length > 26) vectisHistory.shift();

        // Auto-SHED / Auto-RESTORE with 10% hysteresis!
        const conv = vectisAssets.conveyor_01;
        if (vectisAutoShed && tot.projKw > vectisContractKw * 0.94 && conv.state === "RUN") {
            conv.state = "SHED";
            pushVectisLog(`AUTO_SHED conveyor_01 (-${conv.kw.toFixed(1)} kW) -> uns/.../vectis/loadshed/conveyor_01`);
            playSfx("vectisShed");
            renderVectisControls();
        } else if (vectisAutoShed && vectisSpikeKw < 2 && tot.projKw < vectisContractKw * 0.82 && conv.state === "SHED") {
            conv.state = "RUN";
            pushVectisLog(`AUTO_RESTORE conveyor_01 (+${conv.kw.toFixed(1)} kW) · Hysteresis OK`);
            playSfx("vectisRestore");
            renderVectisControls();
        }
        updateVectisKpis(tot);
    }

    if (vectisWindowMin >= 15.0) {
        vectisWindowMin = 0.5;
        const cur = getVectisTotals().totalP;
        vectisHistory = [cur, cur];
    }
}

function cycleVectisAssetState(id) {
    const a = vectisAssets[id];
    if (!a) return;
    const order = ["RUN", "IDLE", "FAULT", "SHED"];
    const next = order[(order.indexOf(a.state) + 1) % order.length];
    a.state = next;
    playSfx(next === "SHED" ? "vectisShed" : next === "RUN" ? "vectisRestore" : "vectisToggle", next === "RUN");
    pushVectisLog(`ASSET ${id} -> ${next} (${next === "RUN" ? a.kw : next === "IDLE" ? (a.kw * 0.25).toFixed(1) : next === "FAULT" ? (a.kw * 0.03).toFixed(1) : "0.0"} kW)`);
    renderVectisControls();
    updateVectisKpis(getVectisTotals());
}

function setVectisContract(kw) {
    vectisContractKw = Number(kw) || 130;
    document.querySelectorAll(".vc-contract-btn").forEach(b => {
        b.classList.toggle("active", Number(b.getAttribute("data-vckw")) === vectisContractKw);
    });
    playSfx("filter", "iot");
    updateVectisKpis(getVectisTotals());
}

function updateVectisCap(val) {
    vectisCapKvar = Number(val) || 0;
    const lbl = document.getElementById("vectis-cap-val");
    if (lbl) lbl.textContent = `${vectisCapKvar.toFixed(1)} kVAR`;
    playSfx("vectisCap", vectisCapKvar);
    updateVectisKpis(getVectisTotals());
}

function autoSizeVectisCap() {
    const tot = getVectisTotals();
    vectisCapKvar = Math.min(120, Math.round(tot.recKvar));
    const slider = document.getElementById("vectis-cap-slider");
    if (slider) slider.value = String(vectisCapKvar);
    const lbl = document.getElementById("vectis-cap-val");
    if (lbl) lbl.textContent = `${vectisCapKvar.toFixed(1)} kVAR`;
    playSfx("ok");
    pushVectisLog(`AUTO_SIZE CAPACITOR BANK -> ${vectisCapKvar.toFixed(1)} kVAR (target PF 0.95)`);
    updateVectisKpis(getVectisTotals());
}

function toggleVectisAutoShed() {
    vectisAutoShed = !vectisAutoShed;
    const btn = document.getElementById("vectis-auto-btn");
    if (btn) {
        btn.classList.toggle("active", vectisAutoShed);
        btn.textContent = vectisAutoShed ? "AUTO" : "ADVISORY";
    }
    playSfx("viewToggle", vectisAutoShed ? "grid" : "list");
}

function triggerVectisSpike() {
    vectisSpikeKw = 38;
    Object.values(vectisAssets).forEach(a => { if (a.state !== "FAULT") a.state = "RUN"; });
    playSfx("vectisSpike");
    pushVectisLog("PEAK_SPIKE +38 kW injected! Checking 15-min contract threshold...");
    renderVectisControls();
    updateVectisKpis(getVectisTotals());
}

function renderVectisControls() {
    const wrap = document.getElementById("vectis-assets-grid");
    if (!wrap) return;
    wrap.innerHTML = Object.values(vectisAssets).map(a => {
        const mult = a.state === "RUN" ? 1.0 : a.state === "IDLE" ? 0.25 : a.state === "FAULT" ? 0.03 : 0.0;
        const pKw = (a.kw * mult).toFixed(1);
        const cls = a.state === "RUN" ? "run" : a.state === "IDLE" ? "idle" : a.state === "FAULT" ? "fault" : "shed";
        return `
            <button type="button" class="vectis-asset-chip ${cls}" onclick="cycleVectisAssetState('${a.name}')">
                <div class="va-top"><strong>${a.name}</strong><span class="va-state">${a.state}</span></div>
                <div class="va-bot"><span>${a.tier}</span><strong>${pKw} kW</strong></div>
            </button>
        `;
    }).join("");
    if (typeof syncLabDockStatuses === "function") syncLabDockStatuses();
}

function updateVectisKpis(tot) {
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText("vc-kpi-p", `${tot.totalP.toFixed(1)} kW`);
    setText("vc-kpi-pf", tot.pfComp.toFixed(3));
    setText("vc-kpi-proj", `${tot.projKw.toFixed(1)} kW`);
    setText("vc-kpi-penalty", `R$ ${tot.penaltyR.toFixed(0)}`);
    setText("vc-kpi-shed", `${tot.shedRelief.toFixed(1)} kW`);
    setText("vectis-rec-kvar", `${tot.recKvar.toFixed(1)} kVAR`);
    setText("vectis-pf-pair", `${tot.pfRaw.toFixed(2)} → ${tot.pfComp.toFixed(2)}`);

    const badge = document.getElementById("vectis-status-badge");
    if (badge) {
        if (tot.penaltyR > 0) { badge.className = "lab-status-badge critical"; badge.textContent = "OVERRUN"; }
        else if (tot.projKw > vectisContractKw * 0.9 || tot.pfComp < 0.92) { badge.className = "lab-status-badge warning"; badge.textContent = "RISK"; }
        else { badge.className = "lab-status-badge nominal"; badge.textContent = "OK · ISO 50001"; }
    }
}

function pushVectisLog(text) {
    const stream = document.getElementById("vectis-log-stream");
    if (!stream) return;
    const line = document.createElement("div");
    line.className = "mqtt-line";
    line.innerHTML = `<span class="mqtt-topic">[VECTIS]</span> ${text}`;
    stream.prepend(line);
    while (stream.children.length > 5) stream.removeChild(stream.lastChild);
}

/* Draws the 3-Line 15-Minute Demand Window Chart + Interactive Power Triangle */
function drawVectisCharts() {
    const tot = getVectisTotals();

    // 1. 3-LINE DEMAND WINDOW CHART (crisp HiDPI 2x logical 560x180)
    const dCanvas = document.getElementById("vectis-demand-canvas");
    if (dCanvas) {
        const ctx = dCanvas.getContext("2d");
        const w = 560, h = 180;
        const dpr = dCanvas.width / w;
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const padL = 38, padR = 14, padT = 18, padB = 22;
        const cw = w - padL - padR, ch = h - padT - padB;
        const maxKw = Math.max(180, vectisContractKw * 1.32, tot.projKw * 1.12);
        const yOf = kw => padT + ch - (Math.min(maxKw, Math.max(0, kw)) / maxKw) * ch;

        ctx.fillStyle = "#080b10";
        ctx.fillRect(0, 0, w, h);

        // Grid + Y axis ticks
        ctx.strokeStyle = "rgba(255,255,255,0.06)";
        ctx.fillStyle = "#64748b";
        ctx.font = "700 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "right";
        for (let i = 0; i <= 4; i++) {
            const v = (maxKw / 4) * i;
            const y = yOf(v);
            ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
            ctx.fillText(String(Math.round(v)), padL - 6, y + 3);
        }

        // X axis labels
        ctx.textAlign = "center";
        ["0m", "5m", "10m", "15m"].forEach((lbl, idx) => {
            ctx.fillText(lbl, padL + (cw * idx) / 3, h - 7);
        });

        // LINE 1: Contract Limit Ceiling (ANEEL red dashed line + tolerance band)
        const yc = yOf(vectisContractKw);
        const yt = yOf(tot.tolKw);
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(padL, yc); ctx.lineTo(w - padR, yc); ctx.stroke();
        ctx.setLineDash([2, 4]);
        ctx.strokeStyle = "rgba(245,158,11,0.7)";
        ctx.beginPath(); ctx.moveTo(padL, yt); ctx.lineTo(w - padR, yt); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#fca5a5";
        ctx.textAlign = "left";
        ctx.fillText(`CONTRACT: ${vectisContractKw} kW (tol ${tot.tolKw})`, padL + 4, yc - 5);

        // LINE 2: Actual Integrated Consumption Curve (solid cyan with gradient area)
        const curX = padL + Math.min(1, vectisWindowMin / 15) * cw;
        const pts = vectisHistory;
        if (pts.length > 1) {
            const grad = ctx.createLinearGradient(0, padT, 0, padT + ch);
            grad.addColorStop(0, "rgba(34,211,238,0.28)");
            grad.addColorStop(1, "rgba(34,211,238,0.02)");
            ctx.beginPath();
            pts.forEach((v, i) => {
                const px = padL + ((curX - padL) * i) / (pts.length - 1);
                const py = yOf(v);
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            });
            ctx.lineTo(curX, padT + ch);
            ctx.lineTo(padL, padT + ch);
            ctx.closePath();
            ctx.fillStyle = grad;
            ctx.fill();

            ctx.beginPath();
            pts.forEach((v, i) => {
                const px = padL + ((curX - padL) * i) / (pts.length - 1);
                const py = yOf(v);
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            });
            ctx.strokeStyle = "#22d3ee";
            ctx.lineWidth = 2.4;
            ctx.stroke();
        }

        // LINE 3: Projected Demand Line (dashed emerald/volt -> red if overrun!)
        const lastP = pts[pts.length - 1] || tot.totalP;
        const projCol = tot.penaltyR > 0 ? "#ef4444" : tot.projKw > vectisContractKw * 0.9 ? "#f59e0b" : "#c8ff00";
        ctx.save();
        ctx.setLineDash([6, 4]);
        ctx.strokeStyle = projCol;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(curX, yOf(lastP));
        ctx.lineTo(w - padR, yOf(tot.projKw));
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = projCol;
        ctx.beginPath();
        ctx.arc(w - padR, yOf(tot.projKw), 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // 2. POWER TRIANGLE (crisp HiDPI 2x logical 340x122)
    const tCanvas = document.getElementById("vectis-triangle-canvas");
    if (tCanvas) {
        const ctx = tCanvas.getContext("2d");
        const w = 340, h = 122;
        const dpr = tCanvas.width / w;
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = "#080b10";
        ctx.fillRect(0, 0, w, h);

        const ox = 24, oy = h - 22;
        const maxP = 150, maxQ = 100;
        const scaleX = (w - 82) / Math.max(maxP, tot.totalP);
        const scaleY = (h - 46) / Math.max(maxQ, tot.totalQ, 20);
        const px = ox + tot.totalP * scaleX;
        const qRawY = oy - tot.totalQ * scaleY;
        const qNetY = oy - tot.netQ * scaleY;

        // Uncorrected triangle (faint orange dashed)
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = "rgba(245,158,11,0.5)";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(px, qRawY); ctx.lineTo(px, oy); ctx.stroke();
        ctx.restore();

        // Corrected triangle (solid cyan)
        ctx.fillStyle = "rgba(34,211,238,0.16)";
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(px, oy); ctx.lineTo(px, qNetY); ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.font = "700 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#c8ff00";
        ctx.fillText(`P = ${tot.totalP.toFixed(1)} kW`, (ox + px) / 2, oy + 14);
        ctx.fillStyle = "#f59e0b";
        ctx.textAlign = "left";
        ctx.fillText(`Q ${tot.netQ.toFixed(0)} kVAR`, Math.min(w - 74, px + 6), (oy + qNetY) / 2 + 3);
        ctx.fillStyle = "#38bdf8";
        ctx.fillText(`S ${tot.totalS.toFixed(1)} kVA`, ox + 4, Math.max(14, qNetY - 6));
        ctx.restore();
    }
}

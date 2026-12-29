/* ================= 06G. NEXUS // APS — INTERACTIVE ORDER ORCHESTRATOR SANDBOX ================= */
const nexusPresets = {
    v1_split: {
        id: "v1_split",
        orderId: "PED-2026-0042",
        customer: "Viraldi Automotive",
        contract: "v1 (Single Recipe)",
        rawTxt: "ORDER_ID=PED-2026-0042\nCUSTOMER=Viraldi Automotive\nSKU=PART-A100\nRECIPE_CODE=REC-FUR-01\nQUANTITY=20\nSPLIT_POLICY=AUTO\nPRIORITY=1",
        items: [{ recipe: "REC-FUR-01", label: "FURACAO (Drilling)", qty: 20, nokRate: 0 }]
    },
    v2_trio55: {
        id: "v2_trio55",
        orderId: "PED-2026-TRIO55",
        customer: "Viraldi Integrated Line",
        contract: "v2 (Multi-Process Parallel)",
        rawTxt: "ORDER_ID=PED-2026-TRIO55\nITEMS=PART-A100:REC-FUR-01:8,\n  PART-B200:REC-USI-01:6,\n  PART-C300:REC-EST-01:12\nSPLIT_POLICY=AUTO",
        items: [
            { recipe: "REC-FUR-01", label: "FURACAO (Drilling)", qty: 8, nokRate: 0 },
            { recipe: "REC-USI-01", label: "USINAGEM (Machining)", qty: 6, nokRate: 0 },
            { recipe: "REC-EST-01", label: "ESTAMPAGEM (Stamping)", qty: 12, nokRate: 0 }
        ]
    },
    v2_rework: {
        id: "v2_rework",
        orderId: "PED-2026-TRIO67",
        customer: "Viraldi QA Closed-Loop",
        contract: "v2 (Rework Recovery)",
        rawTxt: "ORDER_ID=PED-2026-TRIO67\nITEMS=PART-A100:REC-FUR-01:12,\n  PART-B200:REC-USI-01:15,\n  PART-C300:REC-EST-01:12\nMAX_REWORK_CYCLES=3",
        items: [
            { recipe: "REC-FUR-01", label: "FURACAO (Drilling)", qty: 12, nokSim: 1 },
            { recipe: "REC-USI-01", label: "USINAGEM (Machining)", qty: 15, nokSim: 3 },
            { recipe: "REC-EST-01", label: "ESTAMPAGEM (Stamping)", qty: 12, nokSim: 0 }
        ]
    }
};

let nexusPresetId = "v2_trio55";
let nexusRiskMode = "HIGH"; // "NOMINAL" | "HIGH" | "FALLBACK"
let nexusState = "IDLE";    // "IDLE" | "RUNNING" | "REWORKING" | "ABORTED" | "COMPLETED"
let nexusTimer = null;
let nexusOps = [];
let nexusReceiptText = "";

function initNexusLab() {
    renderNexusLab();
}

function selectNexusPreset(id) {
    if (!nexusPresets[id]) return;
    stopNexusTimer();
    nexusPresetId = id;
    nexusState = "IDLE";
    nexusOps = [];
    nexusReceiptText = "";
    playSfx("filter", "isa95");
    renderNexusLab();
}

function setNexusRiskMode(mode) {
    nexusRiskMode = mode;
    playSfx("vigiliaEvent", mode === "HIGH" ? "ANOMALY" : "RUN");
    renderNexusLab();
}

function stopNexusTimer() {
    if (nexusTimer) { clearInterval(nexusTimer); nexusTimer = null; }
}

function pushNexusLog(msg) {
    const stream = document.getElementById("nexus-log-stream");
    if (!stream) return;
    const line = document.createElement("div");
    line.className = "mqtt-line";
    line.innerHTML = `<span class="mqtt-topic">[NEXUS :8050]</span> ${msg}`;
    stream.prepend(line);
    while (stream.children.length > 5) stream.removeChild(stream.lastChild);
}

function dispatchNexusOrder() {
    stopNexusTimer();
    const preset = nexusPresets[nexusPresetId];
    nexusOps = [];
    nexusReceiptText = "";
    let seq = 55;

    preset.items.forEach(item => {
        if (nexusRiskMode === "HIGH" && item.qty > 10) {
            const half1 = Math.ceil(item.qty / 2);
            const half2 = item.qty - half1;
            nexusOps.push({ op: `OP-00${seq++}`, recipe: item.recipe, label: item.label, type: "PRIMARY", target: half1, done: 0, nok: 0, nokPlan: item.nokSim || 0 });
            nexusOps.push({ op: `OP-00${seq++}`, recipe: item.recipe, label: item.label, type: "PRIMARY", target: half2, done: 0, nok: 0, nokPlan: 0 });
        } else {
            nexusOps.push({ op: `OP-00${seq++}`, recipe: item.recipe, label: item.label, type: "PRIMARY", target: item.qty, done: 0, nok: 0, nokPlan: item.nokSim || 0 });
        }
    });

    nexusState = "RUNNING";
    playSfx("ecoStep", 0);
    const rationale = nexusRiskMode === "HIGH"
        ? "HIGH risk (anomaly=100.0) -> split max 10 pcs/OP"
        : nexusRiskMode === "FALLBACK"
            ? "VIGILIA >1.5s timeout -> FALLBACK / NOMINAL"
            : "NOMINAL health -> direct dispatch";
    pushNexusLog(`DISPATCH ${preset.orderId} (${nexusOps.length} OPs) · ${rationale}`);
    renderNexusLab();

    nexusTimer = setInterval(() => {
        let anyActive = false;
        let spawnedRework = false;

        nexusOps.forEach(op => {
            if (op.done < op.target) {
                anyActive = true;
                op.done = Math.min(op.target, op.done + Math.max(1, Math.ceil(op.target / 6)));
                if (op.done === op.target && op.nokPlan > 0) {
                    op.nok = op.nokPlan;
                    op.nokPlan = 0;
                    const rwOp = {
                        op: `OP-00${seq++}`,
                        recipe: op.recipe,
                        label: op.label,
                        type: "REWORK",
                        target: op.nok,
                        done: 0,
                        nok: 0,
                        nokPlan: 0
                    };
                    nexusOps.push(rwOp);
                    spawnedRework = true;
                    pushNexusLog(`AUTO_REWORK ${op.recipe} deficit=${op.nok} NOK -> ${rwOp.op}`);
                }
            }
        });

        if (spawnedRework) {
            nexusState = "REWORKING";
            playSfx("alert");
        }

        if (!anyActive && !spawnedRework) {
            stopNexusTimer();
            nexusState = "COMPLETED";
            const totalOk = nexusOps.reduce((s, o) => s + (o.done - o.nok), 0);
            const hasRw = nexusOps.some(o => o.type === "REWORK");
            nexusReceiptText = `RCP-${preset.orderId} · ${totalOk}/${totalOk} OK · ${hasRw ? "CLOSED-LOOP REWORK" : preset.id === "v2_trio55" ? "1.95× SPEEDUP (-48.6%)" : "VERIFIED"}`;
            pushNexusLog(`RECEIPT ${nexusReceiptText}`);
            playSfx("ecoDone");
        }
        renderNexusLab();
    }, 520);
}

function abortNexusOrder() {
    if (nexusState !== "RUNNING" && nexusState !== "REWORKING") return;
    stopNexusTimer();
    nexusState = "ABORTED";
    playSfx("vectisShed");
    pushNexusLog(`MQTT PackML ABORT sent to PRAXIS (Reason: PRIORITY_CHANGE)`);
    renderNexusLab();
}

function renderNexusLab() {
    const preset = nexusPresets[nexusPresetId];
    document.querySelectorAll("[data-nx-preset]").forEach(b => b.classList.toggle("active", b.getAttribute("data-nx-preset") === nexusPresetId));
    document.querySelectorAll("[data-nx-risk]").forEach(b => b.classList.toggle("active", b.getAttribute("data-nx-risk") === nexusRiskMode));

    const badge = document.getElementById("nexus-status-badge");
    if (badge) {
        badge.textContent = nexusState;
        badge.className = "lab-status-badge " + (nexusState === "ABORTED" ? "critical" : nexusState === "REWORKING" ? "warning" : "nominal");
    }

    const rawEl = document.getElementById("nexus-raw-txt");
    if (rawEl) rawEl.textContent = preset.rawTxt;

    const opsWrap = document.getElementById("nexus-ops-list");
    if (opsWrap) {
        if (nexusOps.length === 0) {
            opsWrap.innerHTML = `<div class="aether-empty">Select a .txt contract &amp; click Dispatch to PRAXIS.</div>`;
        } else {
            opsWrap.innerHTML = nexusOps.map(op => {
                const ok = op.done - op.nok;
                const pct = op.target ? Math.round((op.done / op.target) * 100) : 0;
                const rwCls = op.type === "REWORK" ? "is-rework" : "";
                return `
                    <div class="nx-op-row ${rwCls}">
                        <div class="nx-op-top">
                            <strong>${op.op} · ${op.recipe}</strong>
                            <span class="nx-op-tag">${op.type}</span>
                        </div>
                        <div class="nx-op-bar"><div class="nx-op-fill" style="transform:scaleX(${(pct / 100).toFixed(3)})"></div></div>
                        <div class="nx-op-meta"><span>${op.label}</span><span>${ok}/${op.target} OK${op.nok ? ` (${op.nok} NOK)` : ""}</span></div>
                    </div>
                `;
            }).join("");
        }
    }

    const rcpEl = document.getElementById("nexus-receipt-bar");
    if (rcpEl) {
        rcpEl.hidden = !nexusReceiptText;
        rcpEl.textContent = nexusReceiptText;
    }

    const abortBtn = document.getElementById("nexus-abort-btn");
    if (abortBtn) abortBtn.disabled = !(nexusState === "RUNNING" || nexusState === "REWORKING");

    if (typeof syncLabDockStatuses === "function") syncLabDockStatuses();
}

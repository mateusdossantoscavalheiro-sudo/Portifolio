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
    playSfx("praxisRecipe", recipeId);
    updatePraxisHud();
    drawPraxisCellFrame();
}

function selectPraxisBatch(qty) {
    praxisTargetQty = Number(qty) || 5;
    document.querySelectorAll("#praxis-batch-bar .v-ev-btn").forEach(btn => {
        btn.classList.toggle("active", Number(btn.getAttribute("data-pbatch")) === praxisTargetQty);
    });
    playSfx("praxisBatch", praxisTargetQty);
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
    playSfx("motorSlider", praxisFaultPct / 40);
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
    playSfx("praxisReset");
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
            playSfx("praxisStage", "PROCESS");
            updatePraxisHud();
        }
    } else if (praxisStep === "PROCESS") {
        if (praxisPhaseT >= 0.85) {
            praxisStep = "UNLOAD";
            praxisPhaseT = 0;
            playSfx("praxisStage", "UNLOAD");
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


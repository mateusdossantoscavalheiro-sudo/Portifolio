/* ================= 06G. DROMOS // AMR 2D CONTROL TOWER MINI-SANDBOX ================= */
const DROMOS_COLS = 16;
const DROMOS_ROWS = 9;
const DROMOS_ZONES = [
    { id: "FUR", x: 3, y: 0, w: 2, h: 1, label: "FUR", color: "#3b82f6", kind: "cell" },
    { id: "EST", x: 7, y: 0, w: 2, h: 1, label: "EST", color: "#3b82f6", kind: "cell" },
    { id: "USI", x: 11, y: 0, w: 2, h: 1, label: "USI", color: "#3b82f6", kind: "cell" },
    { id: "RAW", x: 1, y: 4, w: 2, h: 1, label: "RAW", color: "#f59e0b", kind: "raw" },
    { id: "FG", x: 13, y: 4, w: 2, h: 2, label: "FG", color: "#14b8a6", kind: "fg" },
    { id: "RWK", x: 7, y: 7, w: 2, h: 1, label: "RWK", color: "#ef4444", kind: "rwk" },
    { id: "CHG", x: 1, y: 7, w: 2, h: 1, label: "CHG", color: "#22c55e", kind: "chg" }
];
const DROMOS_WALLS = new Set(["5,4", "6,4", "9,4", "10,4"]);

let dromosCones = new Set(["8,3"]);
let dromosAutoMode = true;
let dromosLidarOn = true;
let dromosAmrs = [];
let dromosPending = [];
let dromosMissionSeq = 1;
let dromosCompletedCount = 0;
let dromosRafStarted = false;
let dromosLastTs = 0;

function initDromosLab() {
    dromosAmrs = [
        { id: "01", color: "#14b8a6", x: 2, y: 4, gx: 2, gy: 4, path: [], batt: 94, cargo: null, state: "IDLE", angle: 0, mission: null },
        { id: "02", color: "#f59e0b", x: 12, y: 1, gx: 12, gy: 1, path: [], batt: 88, cargo: null, state: "IDLE", angle: Math.PI, mission: null }
    ];
    dromosPending = [];
    dromosCompletedCount = 0;
    const canvas = document.getElementById("dromos-grid-canvas");
    if (canvas && !canvas._dromosBound) {
        canvas._dromosBound = true;
        canvas.addEventListener("click", handleDromosCanvasClick);
    }
    queueDromosMission("RAW");
    updateDromosHud();
    if (!dromosRafStarted) {
        dromosRafStarted = true;
        const tick = ts => {
            const dt = dromosLastTs ? Math.min(0.08, (ts - dromosLastTs) / 1000) : 0.016;
            dromosLastTs = ts;
            if (typeof labVisible !== "undefined" && labVisible && labMode === "dromos") {
                stepDromosSimulation(dt);
                drawDromosFrame();
            }
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }
}

function isDromosBlocked(x, y) {
    if (x < 0 || y < 0 || x >= DROMOS_COLS || y >= DROMOS_ROWS) return true;
    const key = `${x},${y}`;
    return DROMOS_WALLS.has(key) || dromosCones.has(key);
}

/* 8-Directional A* with Octile heuristic & strict ISO 3691-4 no-corner-cutting */
function findDromosPath(sx, sy, tx, ty) {
    const start = `${sx},${sy}`, goal = `${tx},${ty}`;
    if (start === goal) return [];
    const open = [{ x: sx, y: sy, g: 0, f: octile(sx, sy, tx, ty) }];
    const came = new Map(), gScore = new Map([[start, 0]]), closed = new Set();
    const dirs = [[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];

    while (open.length) {
        open.sort((a, b) => a.f - b.f);
        const cur = open.shift();
        const ck = `${cur.x},${cur.y}`;
        if (ck === goal) {
            const path = [];
            let k = ck;
            while (came.has(k)) {
                const [px, py] = k.split(",").map(Number);
                path.unshift({ x: px, y: py });
                k = came.get(k);
            }
            return path;
        }
        closed.add(ck);
        for (const [dx, dy, cost] of dirs) {
            const nx = cur.x + dx, ny = cur.y + dy, nk = `${nx},${ny}`;
            if (closed.has(nk) || (nk !== goal && isDromosBlocked(nx, ny))) continue;
            // Strict no-corner-cutting for diagonal motion
            if (dx !== 0 && dy !== 0 && (isDromosBlocked(cur.x + dx, cur.y) || isDromosBlocked(cur.x, cur.y + dy))) continue;
            const ng = cur.g + cost;
            if (ng < (gScore.get(nk) ?? Infinity)) {
                came.set(nk, ck);
                gScore.set(nk, ng);
                const ex = open.find(o => o.x === nx && o.y === ny);
                const f = ng + octile(nx, ny, tx, ty);
                if (ex) { ex.g = ng; ex.f = f; } else open.push({ x: nx, y: ny, g: ng, f });
            }
        }
    }
    return [];
}

function octile(x1, y1, x2, y2) {
    const dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1);
    return Math.max(dx, dy) + 0.414 * Math.min(dx, dy);
}

function handleDromosCanvasClick(e) {
    const canvas = e.currentTarget;
    const r = canvas.getBoundingClientRect();
    const gx = Math.floor(((e.clientX - r.left) / r.width) * DROMOS_COLS);
    const gy = Math.floor(((e.clientY - r.top) / r.height) * DROMOS_ROWS);
    const key = `${gx},${gy}`;
    if (DROMOS_WALLS.has(key)) return;
    if (DROMOS_ZONES.some(z => gx >= z.x && gx < z.x + z.w && gy >= z.y && gy < z.y + z.h)) return;
    if (dromosCones.has(key)) dromosCones.delete(key); else dromosCones.add(key);
    replanDromosFleet();
    if (typeof playSfx === "function") playSfx("partRestock");
    updateDromosHud();
}

function toggleDromosConePreset() {
    if (dromosCones.size > 0) dromosCones.clear();
    else { dromosCones.add("8,3"); dromosCones.add("5,2"); }
    replanDromosFleet();
    if (typeof playSfx === "function") playSfx("filter", "cone");
    updateDromosHud();
}

function replanDromosFleet() {
    dromosAmrs.forEach(amr => {
        if (amr.path.length) {
            const dest = amr.path[amr.path.length - 1];
            amr.path = findDromosPath(Math.round(amr.x), Math.round(amr.y), dest.x, dest.y);
        }
    });
}

function queueDromosMission(kind) {
    let pick = { x: 2, y: 4 }, drop = { x: 7, y: 0 }, cargo = "RAW", label = "RAW → EST";
    if (kind === "OK") { pick = { x: 11, y: 0 }; drop = { x: 13, y: 4 }; cargo = "OK"; label = "OK → FG"; }
    else if (kind === "NOK") { pick = { x: 11, y: 0 }; drop = { x: 7, y: 7 }; cargo = "NOK"; label = "NOK → RWK"; }
    else {
        const cells = [{ x: 3, y: 0, n: "FUR" }, { x: 7, y: 0, n: "EST" }, { x: 11, y: 0, n: "USI" }];
        const c = cells[dromosMissionSeq % cells.length];
        drop = { x: c.x, y: c.y }; label = `RAW → ${c.n}`;
    }
    dromosPending.push({ id: `M-${String(dromosMissionSeq++).padStart(3, "0")}`, pick, drop, cargo, label, stage: "PICK" });
    if (typeof playSfx === "function") playSfx("praxisDispatch");
    updateDromosHud();
}

function triggerDromosBatteryRescue() {
    const amr = dromosAmrs[0];
    if (!amr) return;
    amr.batt = 8;
    amr.cargo = null;
    if (amr.mission) { dromosPending.unshift(amr.mission); amr.mission = null; }
    amr.state = "RESCUE";
    amr.path = findDromosPath(Math.round(amr.x), Math.round(amr.y), 1, 7);
    if (typeof playSfx === "function") playSfx("alert");
    updateDromosHud();
}

function toggleDromosAutoMode() {
    dromosAutoMode = !dromosAutoMode;
    if (typeof playSfx === "function") playSfx("motorToggle");
    updateDromosHud();
}

function toggleDromosLidar() {
    dromosLidarOn = !dromosLidarOn;
    if (typeof playSfx === "function") playSfx("motorToggle");
    updateDromosHud();
}

function stepDromosSimulation(dt) {
    dromosAmrs.forEach(amr => {
        if (amr.state === "CHARGING") {
            amr.batt = Math.min(100, amr.batt + dt * 26);
            if (amr.batt >= 90) { amr.state = "IDLE"; updateDromosHud(); }
            return;
        }

        if (amr.state === "IDLE" && dromosAutoMode && dromosPending.length) {
            const m = dromosPending.shift();
            amr.mission = m;
            amr.state = "TO_PICK";
            amr.path = findDromosPath(Math.round(amr.x), Math.round(amr.y), m.pick.x, m.pick.y);
            updateDromosHud();
        }

        if (amr.path.length) {
            const target = amr.path[0];
            const dx = target.x - amr.x, dy = target.y - amr.y;
            const dist = Math.hypot(dx, dy);
            const speed = amr.state === "RESCUE" ? 2.8 : 2.35;
            if (dist > 0.01) amr.angle = Math.atan2(dy, dx);
            if (dist <= speed * dt) {
                amr.x = target.x; amr.y = target.y;
                amr.path.shift();
            } else {
                amr.x += (dx / dist) * speed * dt;
                amr.y += (dy / dist) * speed * dt;
            }
            const drain = amr.cargo ? 1.8 : 1.05;
            amr.batt = Math.max(2, amr.batt - dt * drain);
        } else if (amr.state === "RESCUE") {
            amr.state = "CHARGING";
            updateDromosHud();
        } else if (amr.state === "TO_PICK" && amr.mission) {
            amr.cargo = amr.mission.cargo;
            amr.state = "DELIVER";
            amr.path = findDromosPath(Math.round(amr.x), Math.round(amr.y), amr.mission.drop.x, amr.mission.drop.y);
            updateDromosHud();
        } else if (amr.state === "DELIVER" && amr.mission) {
            amr.cargo = null;
            amr.mission = null;
            amr.state = "IDLE";
            dromosCompletedCount++;
            updateDromosHud();
        }
    });

    if (dromosAmrs[0]) {
        const bEl = document.getElementById("dromos-kpi-batt");
        if (bEl) bEl.textContent = `${Math.round(dromosAmrs[0].batt)}%`;
    }
}

function updateDromosHud() {
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const activeCnt = dromosAmrs.filter(a => a.mission || a.state === "RESCUE" || a.state === "CHARGING").length + dromosPending.length;
    set("dromos-kpi-queue", `${activeCnt} / ${dromosCompletedCount}`);
    set("dromos-kpi-cones", String(dromosCones.size));
    if (dromosAmrs[0]) set("dromos-kpi-batt", `${Math.round(dromosAmrs[0].batt)}%`);
    const rescuing = dromosAmrs.some(a => a.state === "RESCUE" || a.state === "CHARGING");
    const stEl = document.getElementById("dromos-kpi-mode");
    if (stEl) stEl.textContent = rescuing ? "RESCUE" : dromosAutoMode ? "AUTO" : "SUPV";

    const autoBtn = document.getElementById("dromos-auto-btn");
    if (autoBtn) autoBtn.classList.toggle("active", dromosAutoMode);
    const lidBtn = document.getElementById("dromos-lidar-btn");
    if (lidBtn) lidBtn.classList.toggle("active", dromosLidarOn);
    const dockPill = document.getElementById("dock-stat-dromos");
    if (dockPill) {
        dockPill.textContent = rescuing ? "RESC" : dromosAutoMode ? "AUTO" : "SUPV";
        dockPill.className = "dock-status-pill" + (rescuing ? " is-warn" : "");
    }
}

function drawDromosFrame() {
    const canvas = document.getElementById("dromos-grid-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;
    const cw = w / DROMOS_COLS, ch = h / DROMOS_ROWS;
    const isDark = document.body.classList.contains("dark-mode");

    ctx.fillStyle = isDark ? "#0d1117" : "#edf2f7";
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= DROMOS_COLS; x++) {
        ctx.beginPath(); ctx.moveTo(x * cw, 0); ctx.lineTo(x * cw, h); ctx.stroke();
    }
    for (let y = 0; y <= DROMOS_ROWS; y++) {
        ctx.beginPath(); ctx.moveTo(0, y * ch); ctx.lineTo(w, y * ch); ctx.stroke();
    }

    // Walls
    DROMOS_WALLS.forEach(k => {
        const [wx, wy] = k.split(",").map(Number);
        ctx.fillStyle = isDark ? "#262f3f" : "#94a3b8";
        ctx.fillRect(wx * cw + 2, wy * ch + 2, cw - 4, ch - 4);
    });

    // Zones
    DROMOS_ZONES.forEach(z => {
        ctx.fillStyle = z.color + (isDark ? "28" : "22");
        ctx.strokeStyle = z.color;
        ctx.lineWidth = 1.6;
        ctx.fillRect(z.x * cw + 2, z.y * ch + 2, z.w * cw - 4, z.h * ch - 4);
        ctx.strokeRect(z.x * cw + 2, z.y * ch + 2, z.w * cw - 4, z.h * ch - 4);
        ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
        ctx.font = "700 10px 'JetBrains Mono', monospace";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(z.label, (z.x + z.w / 2) * cw, (z.y + z.h / 2) * ch);
    });

    // Safety cones
    dromosCones.forEach(k => {
        const [cx, cy] = k.split(",").map(Number);
        const px = (cx + 0.5) * cw, py = (cy + 0.5) * ch;
        ctx.fillStyle = "rgba(249,115,22,0.22)";
        ctx.beginPath(); ctx.arc(px, py, Math.min(cw, ch) * 0.42, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f97316";
        ctx.beginPath(); ctx.arc(px, py, Math.min(cw, ch) * 0.24, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px, py, Math.min(cw, ch) * 0.12, 0, Math.PI * 2); ctx.stroke();
    });

    // Planned WHCA* paths
    dromosAmrs.forEach(amr => {
        if (!amr.path.length) return;
        ctx.save();
        ctx.strokeStyle = amr.state === "RESCUE" ? "#ef4444" : amr.color;
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo((amr.x + 0.5) * cw, (amr.y + 0.5) * ch);
        amr.path.forEach(p => ctx.lineTo((p.x + 0.5) * cw, (p.y + 0.5) * ch));
        ctx.stroke();
        ctx.restore();
    });

    // AMRs
    dromosAmrs.forEach(amr => {
        const px = (amr.x + 0.5) * cw, py = (amr.y + 0.5) * ch;
        if (dromosLidarOn) {
            ctx.strokeStyle = amr.color + "44";
            ctx.fillStyle = amr.color + "12";
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(px, py, Math.min(cw, ch) * 1.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(amr.angle);
        ctx.fillStyle = "#e2e8f0";
        ctx.strokeStyle = amr.state === "RESCUE" ? "#ef4444" : amr.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-12, -9, 24, 18, 4); ctx.fill(); ctx.stroke();
        // Cargo crate
        if (amr.cargo) {
            ctx.fillStyle = amr.cargo === "NOK" ? "#ef4444" : amr.cargo === "OK" ? "#14b8a6" : "#f59e0b";
            ctx.fillRect(-5, -5, 10, 10);
        }
        // Front LED strip
        ctx.fillStyle = amr.state === "CHARGING" ? "#22c55e" : amr.state === "RESCUE" ? "#ef4444" : amr.color;
        ctx.fillRect(9, -6, 3, 12);
        ctx.restore();

        // Label + battery bar
        ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
        ctx.font = "700 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(`#${amr.id}`, px, py - 15);
    });
}

/* ================= 06A. MOTOR MQTT LAB — LIVE MOTOR VISUAL + COMPACT OSCILLOSCOPE + 3D WEBGL ================= */
let labMode = "motor";
let motorCooling = true;
let motorRpm = 1750;
let motorLoad = 45;
let motorTemp = 52.4;
let motorVib = 1.8;
let oscPhase = 0;
let motorRotorAngle = 0;
let motorFanAngle = 0;
let motorPulseT = 0;
let labVisible = false;
let motorViewMode = "iso"; // "iso" | "3d"
let m3d = null;

function updateMotorLab(fromUser = false) {
    const rpmEl = document.getElementById("rpm-slider");
    const loadEl = document.getElementById("load-slider");
    if (!rpmEl || !loadEl) return;

    motorRpm = Number(rpmEl.value);
    motorLoad = Number(loadEl.value);
    if (fromUser) playSfx("motorSlider", (motorRpm / 3600 + motorLoad / 100) * 0.5);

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
    if (typeof syncLabDockStatuses === "function") syncLabDockStatuses();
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
    motorPulseT = 1.0;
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
    while (stream.children.length > 6) stream.removeChild(stream.lastChild);
}

function setMotorViewMode(mode) {
    if (mode !== "iso" && mode !== "3d") return;
    motorViewMode = mode;
    playSfx("view3dToggle", mode);
    const bIso = document.getElementById("motor-view-iso");
    const b3d = document.getElementById("motor-view-3d");
    const wIso = document.getElementById("motor-iso-wrap");
    const w3d = document.getElementById("motor-3d-wrap");
    if (bIso) bIso.classList.toggle("active", mode === "iso");
    if (b3d) b3d.classList.toggle("active", mode === "3d");
    if (wIso) wIso.hidden = mode !== "iso";
    if (w3d) w3d.hidden = mode !== "3d";
    if (mode === "3d") bootMotor3D();
    else disposeMotor3D();
}

function disposeMotor3D() {
    if (!m3d) return;
    cancelAnimationFrame(m3d.rafId);
    try {
        m3d.renderer.dispose();
        if (m3d.renderer.domElement && m3d.renderer.domElement.parentNode) {
            m3d.renderer.domElement.parentNode.removeChild(m3d.renderer.domElement);
        }
    } catch (e) {}
    m3d = null;
}

async function bootMotor3D() {
    const mount = document.getElementById("motor-3d-mount");
    const status = document.getElementById("motor-3d-status");
    if (!mount || m3d) return;
    if (status) { status.hidden = false; status.textContent = "CARREGANDO MOTOR 3D WEBGL..."; }

    let THREE;
    try {
        THREE = await loadThreeJsLazy();
    } catch (e) {
        if (status) status.textContent = "OFFLINE — Use o modo 2D/ISO.";
        return;
    }
    if (motorViewMode !== "3d" || labMode !== "motor") return;
    if (status) status.hidden = true;

    const w = mount.clientWidth || 360;
    const h = mount.clientHeight || 200;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a10);
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 40);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xe2e8f0, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(5, 7, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0x22d3ee, 2.2, 16);
    rim.position.set(-4, 3, -4);
    scene.add(rim);

    const grid = new THREE.GridHelper(10, 14, 0x334155, 0x162032);
    grid.position.y = -1.05;
    scene.add(grid);

    const motorGroup = new THREE.Group();
    const statorMat = new THREE.MeshStandardMaterial({ color: 0x263142, metalness: 0.72, roughness: 0.34, emissive: 0x000000, emissiveIntensity: 0 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.18 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.5 });

    // Stator body + cooling fins
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 2.2, 28), statorMat);
    body.rotation.z = Math.PI / 2;
    motorGroup.add(body);
    for (let i = -4; i <= 4; i++) {
        const fin = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, 0.06, 28), statorMat);
        fin.rotation.z = Math.PI / 2;
        fin.position.x = i * 0.22;
        motorGroup.add(fin);
    }

    // Mounting feet
    const foot = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.22, 1.85), darkMat);
    foot.position.y = -0.92;
    motorGroup.add(foot);

    // Front Endbell + Spinning Drive Shaft & Keyway
    const frontBell = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.95, 0.36, 24), darkMat);
    frontBell.rotation.z = Math.PI / 2;
    frontBell.position.x = 1.28;
    motorGroup.add(frontBell);

    const shaftGroup = new THREE.Group();
    shaftGroup.position.x = 1.46;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.15, 20), steelMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.x = 0.5;
    shaftGroup.add(shaft);
    const keyway = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.1), new THREE.MeshBasicMaterial({ color: 0xc8ff00 }));
    keyway.position.set(0.55, 0.18, 0);
    shaftGroup.add(keyway);
    motorGroup.add(shaftGroup);

    // Rear Fan Shroud + Spinning Cooling Fan Blades
    const fanGroup = new THREE.Group();
    fanGroup.position.x = -1.32;
    for (let b = 0; b < 6; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 0.18), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.4, roughness: 0.35 }));
        const ang = (b / 6) * Math.PI * 2;
        blade.position.set(0, Math.cos(ang) * 0.38, Math.sin(ang) * 0.38);
        blade.rotation.x = ang;
        fanGroup.add(blade);
    }
    const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 16), steelMat);
    fanHub.rotation.z = Math.PI / 2;
    fanGroup.add(fanHub);
    motorGroup.add(fanGroup);

    const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.52, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x1e293b, side: THREE.DoubleSide, transparent: true, opacity: 0.45 }));
    shroud.rotation.z = Math.PI / 2;
    shroud.position.x = -1.32;
    motorGroup.add(shroud);

    // ESP32 Sensor Node Box mounted on top
    const espBox = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.32, 0.58), darkMat);
    espBox.position.set(0, 1.12, 0);
    motorGroup.add(espBox);
    const ledMat = new THREE.MeshBasicMaterial({ color: 0xc8ff00 });
    const espLed = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), ledMat);
    espLed.position.set(0.22, 1.29, 0.16);
    motorGroup.add(espLed);

    scene.add(motorGroup);

    m3d = {
        renderer, scene, camera, rafId: 0, motorGroup, shaftGroup, fanGroup, statorMat, ledMat,
        theta: 0.72, phi: 1.08, radius: 5.8, dragging: false, lastX: 0, lastY: 0
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", e => {
        if (!m3d) return;
        m3d.dragging = true; m3d.lastX = e.clientX; m3d.lastY = e.clientY;
        dom.style.cursor = "grabbing";
    });
    window.addEventListener("pointermove", e => {
        if (!m3d || !m3d.dragging) return;
        m3d.theta -= (e.clientX - m3d.lastX) * 0.01;
        m3d.phi = Math.max(0.35, Math.min(1.45, m3d.phi - (e.clientY - m3d.lastY) * 0.01));
        m3d.lastX = e.clientX; m3d.lastY = e.clientY;
    });
    window.addEventListener("pointerup", () => {
        if (m3d) { m3d.dragging = false; dom.style.cursor = "grab"; }
    });

    let lastT = performance.now();
    const tick = now => {
        if (!m3d) return;
        m3d.rafId = requestAnimationFrame(tick);
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;

        m3d.camera.position.set(
            m3d.radius * Math.sin(m3d.phi) * Math.sin(m3d.theta),
            m3d.radius * Math.cos(m3d.phi) * 0.85 + 0.15,
            m3d.radius * Math.sin(m3d.phi) * Math.cos(m3d.theta)
        );
        m3d.camera.lookAt(0, 0, 0);

        const spinSpeed = (motorRpm / 3600) * 18;
        m3d.shaftGroup.rotation.x += dt * spinSpeed;
        if (motorCooling) m3d.fanGroup.rotation.x += dt * 16;

        // Thermal glow shift
        if (motorTemp > 82) {
            m3d.statorMat.emissive.set(0xef4444);
            m3d.statorMat.emissiveIntensity = 0.55 + Math.sin(now * 0.015) * 0.18;
            m3d.ledMat.color.set(0xef4444);
        } else if (motorTemp > 68) {
            m3d.statorMat.emissive.set(0xf59e0b);
            m3d.statorMat.emissiveIntensity = 0.3;
            m3d.ledMat.color.set(0xf59e0b);
        } else {
            m3d.statorMat.emissive.set(0x0ea5e9);
            m3d.statorMat.emissiveIntensity = 0.08;
            m3d.ledMat.color.set(cachedAccentColor || "#c8ff00");
        }

        // Physical vibration jitter
        const jitter = (motorVib / 6.5) * 0.045;
        m3d.motorGroup.position.set(
            (Math.random() - 0.5) * jitter,
            (Math.random() - 0.5) * jitter,
            (Math.random() - 0.5) * jitter
        );

        m3d.renderer.render(scene, camera);
    };
    m3d.rafId = requestAnimationFrame(tick);
}

/* Crisp Zero-Latency Isometric Induction Motor Stage (instant frame 1!) */
function drawMotorIsoFrame(ctx, w, h, dt) {
    ctx.clearRect(0, 0, w, h);
    const accent = cachedAccentColor || "#c8ff00";
    const isCrit = motorTemp > 82 || motorVib > 5.0;
    const isWarn = !isCrit && (motorTemp > 68 || motorVib > 3.5);
    const stateCol = isCrit ? "#ef4444" : isWarn ? "#f59e0b" : accent;

    // Subtle floor grid
    ctx.strokeStyle = cachedIsDark ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.08)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 26) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for (let gy = 0; gy < h; gy += 26) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

    const vibAmp = (motorVib / 6.5) * 4.2;
    const jx = (Math.random() - 0.5) * vibAmp;
    const jy = (Math.random() - 0.5) * vibAmp;
    const cx = w * 0.5 + jx;
    const cy = h * 0.54 + jy;

    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.80, 128, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Heat wisps rising when warm/critical
    if (motorTemp > 62) {
        const intensity = Math.min(1, (motorTemp - 62) / 36);
        for (let i = 0; i < 4; i++) {
            const wx = cx - 48 + i * 32;
            const wave = Math.sin(oscPhase * 1.6 + i * 1.4) * 6;
            ctx.strokeStyle = isCrit ? `rgba(239,68,68,${0.45 * intensity})` : `rgba(245,158,11,${0.35 * intensity})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(wx, cy - 48);
            ctx.quadraticCurveTo(wx + wave, cy - 68, wx - wave * 0.6, cy - 86 - intensity * 12);
            ctx.stroke();
        }
    }

    // Mounting feet
    ctx.fillStyle = "#161c28";
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1.5;
    ctx.fillRect(cx - 72, cy + 36, 144, 14);
    ctx.strokeRect(cx - 72, cy + 36, 144, 14);

    // Rear Cooler Airflow & Fan Shroud (left side)
    motorFanAngle += dt * (motorCooling ? 14 : 0);
    if (motorCooling) {
        ctx.strokeStyle = "rgba(56,189,248,0.45)";
        ctx.lineWidth = 1.5;
        for (let i = -1; i <= 1; i++) {
            const flowX = cx - 128 + ((oscPhase * 22 + i * 18) % 24);
            ctx.beginPath();
            ctx.moveTo(flowX, cy + i * 16);
            ctx.lineTo(flowX + 14, cy + i * 16);
            ctx.stroke();
        }
    }
    ctx.fillStyle = "#1a2230";
    ctx.strokeStyle = motorCooling ? "#38bdf8" : "#64748b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 98, cy - 38, 32, 76, 8);
    ctx.fill();
    ctx.stroke();

    // Spinning fan indicator on shroud
    ctx.save();
    ctx.translate(cx - 82, cy);
    ctx.rotate(motorFanAngle);
    ctx.strokeStyle = motorCooling ? "#38bdf8" : "#475569";
    ctx.lineWidth = 2.5;
    for (let b = 0; b < 3; b++) {
        ctx.rotate((Math.PI * 2) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -18);
        ctx.stroke();
    }
    ctx.restore();

    // Finned Stator Housing (thermal tint!)
    const grad = ctx.createLinearGradient(cx, cy - 42, cx, cy + 42);
    if (isCrit) {
        grad.addColorStop(0, "#7f1d1d"); grad.addColorStop(0.5, "#ef4444"); grad.addColorStop(1, "#450a0a");
    } else if (isWarn) {
        grad.addColorStop(0, "#78350f"); grad.addColorStop(0.5, "#d97706"); grad.addColorStop(1, "#451a03");
    } else {
        grad.addColorStop(0, "#334155"); grad.addColorStop(0.45, "#1e293b"); grad.addColorStop(1, "#0f172a");
    }
    ctx.fillStyle = grad;
    ctx.strokeStyle = stateCol;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(cx - 66, cy - 42, 132, 84, 10);
    ctx.fill();
    ctx.stroke();

    // Cooling ribs
    ctx.strokeStyle = isCrit ? "rgba(254,202,202,0.35)" : "rgba(148,163,184,0.28)";
    ctx.lineWidth = 2;
    for (let ry = -30; ry <= 30; ry += 10) {
        ctx.beginPath();
        ctx.moveTo(cx - 58, cy + ry);
        ctx.lineTo(cx + 58, cy + ry);
        ctx.stroke();
    }

    // Front Endbell & Spinning Drive Shaft (right side)
    motorRotorAngle += dt * (motorRpm / 3600) * 18;
    ctx.fillStyle = "#161d29";
    ctx.strokeStyle = "#64748b";
    ctx.beginPath();
    ctx.roundRect(cx + 66, cy - 34, 22, 68, 6);
    ctx.fill();
    ctx.stroke();

    // Shaft bar
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(cx + 88, cy - 9, 44, 18);
    // Animated rotating keyway stripe
    const ky = Math.sin(motorRotorAngle) * 7;
    ctx.fillStyle = accent;
    ctx.fillRect(cx + 96, cy + ky - 2, 28, 4);

    // Spinning rotor disc end-cap
    ctx.save();
    ctx.translate(cx + 132, cy);
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = stateCol;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 8, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // ESP32 Sensor Node mounted on top + MQTT pulse rings
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = stateCol;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(cx - 28, cy - 66, 56, 24, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 8px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("ESP32", cx, cy - 51);

    if (motorPulseT > 0.05) {
        motorPulseT = Math.max(0, motorPulseT - dt * 1.4);
        const r = 10 + (1 - motorPulseT) * 44;
        ctx.strokeStyle = stateCol;
        ctx.globalAlpha = motorPulseT * 0.7;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy - 66, r, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    // Status corner readouts
    ctx.fillStyle = stateCol;
    ctx.font = "700 10px 'JetBrains Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillText(`${motorRpm} RPM · LOAD ${motorLoad}%`, 12, 18);
    ctx.textAlign = "right";
    ctx.fillText(motorCooling ? "FAN: ON" : "FAN: OFF", w - 12, 18);
}

function initMotorLab() {
    updateMotorLab();
    pushMqttPacket("BOOT_OK");

    const labSec = document.getElementById("sec-lab");
    const motorCanvas = document.getElementById("motor-iso-canvas");
    const oscCanvas = document.getElementById("lab-oscilloscope");
    if (!labSec || !oscCanvas) return;
    const oscCtx = oscCanvas.getContext("2d");
    const motorCtx = motorCanvas ? motorCanvas.getContext("2d") : null;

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

    let lastT = performance.now();
    const loop = now => {
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;

        if (labVisible && labMode === "motor") {
            if (!prefersReducedMotion) oscPhase += 0.09 + (motorRpm / 3600) * 0.22;

            if (motorCtx && motorViewMode === "iso") {
                drawMotorIsoFrame(motorCtx, motorCanvas.width, motorCanvas.height, dt);
            }

            // Compact corner oscilloscope
            const w = oscCanvas.width;
            const h = oscCanvas.height;
            oscCtx.clearRect(0, 0, w, h);
            oscCtx.strokeStyle = cachedIsDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.12)";
            oscCtx.lineWidth = 1;
            oscCtx.beginPath(); oscCtx.moveTo(0, h / 2); oscCtx.lineTo(w, h / 2); oscCtx.stroke();

            const freq = 0.025 + (motorRpm / 3600) * 0.095;
            const amp = 6 + (motorLoad / 100) * 28;
            oscCtx.beginPath();
            for (let x = 0; x < w; x += 3) {
                const harmonic = Math.sin(x * freq * 2.6 - oscPhase * 1.6) * (motorVib * 1.8);
                const y = h / 2 + Math.sin(x * freq + oscPhase) * amp + harmonic;
                if (x === 0) oscCtx.moveTo(x, y);
                else oscCtx.lineTo(x, y);
            }
            oscCtx.strokeStyle = motorTemp > 82 ? "#ef4444" : cachedAccentColor;
            oscCtx.lineWidth = 2;
            oscCtx.stroke();
        }
        requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
}

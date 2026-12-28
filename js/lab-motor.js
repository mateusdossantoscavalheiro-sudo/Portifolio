/* ================= 04. LIVE TELEMETRY LAB ================= */
let labMode = "motor";
let motorCooling = true;
let motorRpm = 1750;
let motorLoad = 45;
let motorTemp = 52.4;
let motorVib = 1.8;
let oscPhase = 0;
let labVisible = false;


function updateMotorLab() {
    const rpmEl = document.getElementById("rpm-slider");
    const loadEl = document.getElementById("load-slider");
    if (!rpmEl || !loadEl) return;

    motorRpm = Number(rpmEl.value);
    motorLoad = Number(loadEl.value);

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
    while (stream.children.length > 8) stream.removeChild(stream.lastChild);
}

function initMotorLab() {
    updateMotorLab();
    pushMqttPacket("BOOT_OK");

    const labSec = document.getElementById("sec-lab");
    const canvas = document.getElementById("lab-oscilloscope");
    if (!canvas || !labSec) return;
    const ctx = canvas.getContext("2d");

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

    const drawOsc = () => {
        if (labVisible && labMode === "motor") {
            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            ctx.strokeStyle = "rgba(255,255,255,0.06)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            ctx.lineTo(w, h / 2);
            ctx.stroke();

            const freq = 0.015 + (motorRpm / 3600) * 0.075;
            const amp = 8 + (motorLoad / 100) * 38;
            if (!prefersReducedMotion) {
                oscPhase += 0.09 + (motorRpm / 3600) * 0.22;
            }

            ctx.beginPath();
            for (let x = 0; x < w; x += 3) {
                const harmonic = Math.sin(x * freq * 2.7 - oscPhase * 1.6) * (motorVib * 2.4);
                const y = h / 2 + Math.sin(x * freq + oscPhase) * amp + harmonic;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = motorTemp > 82 ? "#ef4444" : cachedAccentColor;
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        requestAnimationFrame(drawOsc);
    };
    requestAnimationFrame(drawOsc);
}


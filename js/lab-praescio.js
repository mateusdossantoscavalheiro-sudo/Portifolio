/* Mode B: PRAESCIO Behavioral MLP Simulator */
let aiMemory = { gerador: 1, cftv: 1, dutos: 1, lanterna: 1 };
let aiEpochs = 0;

function initAiLab() {
    renderAiBars();
    pushAiLog("MLP_VOLATILE_INIT // pesos uniformes [25%]");
}

function recordPlayerAction(key) {
    if (!aiMemory[key]) return;
    aiMemory[key] += 2.2;
    aiEpochs++;

    const badge = document.getElementById("ai-state-badge");
    if (badge) {
        badge.className = aiEpochs > 3 ? "lab-status-badge critical" : "lab-status-badge warning";
        badge.textContent = `EPOCH #${aiEpochs}`;
    }

    renderAiBars();
    pushAiLog(`INPUT_EVENT(${key.toUpperCase()}) -> pesos MLP recalculados`);
    playSfx("aiAction");
}

function resetAiLab() {
    aiMemory = { gerador: 1, cftv: 1, dutos: 1, lanterna: 1 };
    aiEpochs = 0;
    const badge = document.getElementById("ai-state-badge");
    if (badge) {
        badge.className = "lab-status-badge warning";
        badge.textContent = "CALIBRATING";
    }
    renderAiBars();
    pushAiLog("MEMORY_RESET // nova partida iniciada");
}

function renderAiBars() {
    const box = document.getElementById("ai-bars");
    const decisionEl = document.getElementById("ai-decision-text");
    if (!box) return;

    const total = Object.values(aiMemory).reduce((a, b) => a + b, 0);
    const entries = [
        { key: "gerador", label: "Emboscada / Vigiando Gerador G1", move: "ARMAR CILADA NO SETOR G1" },
        { key: "cftv", label: "Sabotagem de Rede CFTV", move: "CORTAR SINAL DE CÂMERAS CFTV" },
        { key: "dutos", label: "Interceptação em Dutos", move: "BLOQUEAR SAÍDA DE DUTOS" },
        { key: "lanterna", label: "Caça por Estímulo Luminoso", move: "CAÇAR FEIXE DE LANTERNA" }
    ];

    let topEntry = entries[0];
    let topPct = 0;

    box.innerHTML = entries.map(e => {
        const pct = Math.round((aiMemory[e.key] / total) * 100);
        if (pct > topPct) {
            topPct = pct;
            topEntry = e;
        }
        const scale = Math.max(0.02, pct / 100).toFixed(3);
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

function pushAiLog(text) {
    const stream = document.getElementById("ai-log-stream");
    if (!stream) return;
    const line = document.createElement("div");
    line.className = "mqtt-line";
    line.innerHTML = `<span class="mqtt-topic">[DUAL-AI]</span> ${text}`;
    stream.prepend(line);
    while (stream.children.length > 8) stream.removeChild(stream.lastChild);
}


/* Mode C: VIGILIA // UNS Interactive Flow Sandbox */
const vigiliaAssets = {
    cnc_01:      { port: 4841, gw: "line_01_gw", temp: 57.24, vib: 1.58, cycle: 2768, good: 100, bad: 6, oee: 86.2, z: 31.3 },
    conveyor_01: { port: 4842, gw: "line_01_gw", temp: 37.09, vib: 0.90, cycle: 1123, good: 101, bad: 4, oee: 91.4, z: 19.8 },
    press_01:    { port: 4840, gw: "line_01_gw", temp: 51.60, vib: 2.31, cycle: 3420, good: 63,  bad: 3, oee: 79.5, z: 34.7 },
    robot_01:    { port: 4843, gw: "line_02_gw", temp: 52.60, vib: 2.29, cycle: 1940, good: 88,  bad: 2, oee: 88.9, z: 24.1 }
};

const vigiliaNodeOrder = ["opcua", "gateway", "spb", "ml"];
let vigiliaAssetId = "cnc_01";
let vigiliaEvent = "RUN";
let vigiliaNode = "opcua";

function initVigiliaLab() {
    renderVigiliaLab();
}

function selectVigiliaAsset(assetId) {
    if (!vigiliaAssets[assetId]) return;
    vigiliaAssetId = assetId;
    document.querySelectorAll(".v-asset-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-vasset") === assetId);
    });
    renderVigiliaLab();
}

function setVigiliaEvent(ev) {
    vigiliaEvent = ev;
    document.querySelectorAll(".v-ev-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-vevent") === ev);
    });
    renderVigiliaLab();
    if (ev === "DDEATH" || ev === "ANOMALY" || ev === "MICROSTOP") {
        triggerAetherFromVigilia(vigiliaAssetId, ev);
    } else {
        playSfx("vigiliaHop");
    }
}

function inspectVigiliaNode(nodeId) {
    if (!vigiliaNodeOrder.includes(nodeId)) return;
    vigiliaNode = nodeId;
    renderVigiliaLab();
    playSfx("vigiliaHop");
}

function cycleVigiliaStep() {
    const idx = (vigiliaNodeOrder.indexOf(vigiliaNode) + 1) % vigiliaNodeOrder.length;
    vigiliaNode = vigiliaNodeOrder[idx];
    renderVigiliaLab();
    playSfx("vigiliaHop");
}

function copyVigiliaTopic() {
    const el = document.getElementById("v-topic-display");
    if (!el) return;
    const text = el.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`Copiado: ${text}`);
            playSfx("copy");
        });
    }
}

function renderVigiliaLab() {
    const asset = vigiliaAssets[vigiliaAssetId];
    if (!asset) return;

    const isOffline = vigiliaEvent === "DDEATH";
    const isAnomaly = vigiliaEvent === "ANOMALY";
    const isStop = vigiliaEvent === "MICROSTOP";

    const temp = isOffline ? 0 : isAnomaly ? +(asset.temp + 24.6).toFixed(2) : isStop ? +(asset.temp - 4.1).toFixed(2) : asset.temp;
    const vib = isOffline ? 0 : isAnomaly ? +(asset.vib + 4.8).toFixed(2) : isStop ? 0.12 : asset.vib;
    const cycle = isOffline ? 0 : isAnomaly ? asset.cycle + 680 : isStop ? 0 : asset.cycle;
    const oee = isOffline ? 0 : isAnomaly ? +(asset.oee - 21.4).toFixed(1) : isStop ? +(asset.oee - 32.8).toFixed(1) : asset.oee;
    const zScore = isOffline ? 0 : isAnomaly ? 88.6 : isStop ? 54.2 : asset.z;
    const cert = isOffline ? "DDEATH" : "DDATA";

    const stage = document.getElementById("vigilia-flow-stage");
    if (stage) stage.classList.toggle("is-offline", isOffline);

    document.querySelectorAll(".v-node").forEach(n => {
        const nid = n.getAttribute("data-vnode");
        n.classList.toggle("active", nid === vigiliaNode);
        n.classList.toggle("offline", isOffline && (nid === "spb" || nid === "opcua"));
    });

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText("v-node-asset", vigiliaAssetId);
    setText("v-node-gw", asset.gw);
    setText("v-node-cert", `${cert} • Protobuf`);
    setText("v-node-oee", isOffline ? "OFFLINE" : `OEE ${oee}%`);
    setText("v-node-zscore", isOffline ? "LWT Triggered" : `Z-Score: ${zScore} / 100`);

    setText("v-kpi-oee", isOffline ? "0.0%" : `${oee}%`);
    setText("v-kpi-tv", isOffline ? "— · —" : `${temp.toFixed(1)}°C · ${vib.toFixed(2)}`);
    setText("v-kpi-z", isOffline ? "N/A" : `${zScore} / 100`);

    const badge = document.getElementById("v-state-badge");
    if (badge) {
        badge.textContent = vigiliaEvent;
        badge.className = "lab-status-badge " + (isOffline || isAnomaly ? "critical" : isStop ? "warning" : "nominal");
    }

    const opcEndpoint = `opc.tcp://127.0.0.1:${asset.port}/vigilia/${vigiliaAssetId}/`;
    const spbTopic = `spBv1.0/viraldi_stamping/${cert}/${asset.gw}/${vigiliaAssetId}`;
    const lwtTopic = `spBv1.0/viraldi_stamping/NDEATH/${asset.gw}`;
    const tsUtc = new Date().toISOString();

    let tag = "";
    let topic = "";
    let desc = "";
    let frameTitle = "";
    let frameSize = "";
    let payload = {};

    if (vigiliaNode === "opcua") {
        tag = "NODE 01 // OPC UA SERVER";
        topic = opcEndpoint;
        desc = "Servidor IEC 62541 na rede OT expondo status, produção boa/refugo, temperatura, vibração e tempo de ciclo do ativo.";
        frameTitle = "OUTBOUND IEC 62541 FRAME";
        frameSize = `PORT :${asset.port}`;
        payload = {
            endpoint: opcEndpoint,
            namespace: `urn:viraldi:stamping:${vigiliaAssetId}`,
            browse_path: `Objects/Viraldi/Stamping/Line01/${vigiliaAssetId}`,
            tags: { status: vigiliaEvent, good_parts: asset.good, bad_parts: asset.bad, temperature_c: temp, vibration_mm_s: vib, cycle_time_ms: cycle },
            ts_utc: tsUtc
        };
    } else if (vigiliaNode === "gateway") {
        tag = "NODE 02 // DIN-RAIL EDGE PLC";
        topic = `bridge://ETH0_OT -> ETH1_IT (${asset.gw})`;
        desc = "Convergência industrial: lê o nó OPC UA em ETH0, serializa em Protobuf Sparkplug B e publica em ETH1 com LWT armado.";
        frameTitle = "EDGE BRIDGE CONTEXT";
        frameSize = "ARM64 • QoS 0/1";
        payload = {
            edge_node_id: asset.gw,
            bridge: "OT_NET (OPC UA) -> IT_NET (MQTT SpB)",
            lwt_topic: lwtTopic,
            acl_status: "LOCKED",
            source_asset: vigiliaAssetId,
            certificate: cert
        };
    } else if (vigiliaNode === "spb") {
        tag = "NODE 03 // MQTT SPARKPLUG B v3.0";
        topic = spbTopic;
        desc = isOffline
            ? "Queda detectada: o broker dispara o certificado DDEATH/NDEATH via Last Will & Testament para marcar o ativo como OFFLINE."
            : "Frame binário Protobuf (~182 B no fio) publicado no Unified Namespace ISA-95 com métricas tipadas e timestamp UTC.";
        frameTitle = "DECODED PROTOBUF FRAME";
        frameSize = isOffline ? "LWT // ~64 B" : "~182 B WIRE";
        payload = {
            edge_node_id: asset.gw,
            protocol: "MQTT Sparkplug B 3.0 (Binary Protobuf)",
            topic: spbTopic,
            lwt_topic: lwtTopic,
            decoded_metrics: { status: vigiliaEvent, good_parts: asset.good, bad_parts: asset.bad, temperature_c: temp, vibration_mm_s: vib, cycle_time_ms: cycle },
            ts_utc: tsUtc
        };
    } else {
        tag = "NODE 04 // OEE & Z-SCORE ML";
        topic = `uns://viraldi_stamping/analytics/${vigiliaAssetId}`;
        desc = isAnomaly
            ? "Desvio multivariado elevado detectado (Z-Score > 80): driver principal em temperatura e vibração RMS."
            : isStop
                ? "Perda classificada no Pareto de paradas como MICROSTOP, impactando Disponibilidade e OEE global."
                : isOffline
                    ? "Ativo offline: janela de análise pausada até recebimento do próximo certificado DBIRTH."
                    : "Pipeline analítico consolidando OEE (Disponibilidade × Performance × Qualidade) e baseline Z-Score (N=220).";
        frameTitle = "OEE & ANOMALY OUTPUT";
        frameSize = isOffline ? "PAUSED" : "MODEL V1 • N=220";
        payload = {
            asset_id: vigiliaAssetId,
            global_oee_pct: oee,
            anomaly_score: zScore,
            classification: isOffline ? "OFFLINE" : isAnomaly ? "CRITICAL" : isStop ? "WARNING" : "NORMAL",
            top_driver: isAnomaly ? "temp_vib_ratio" : isStop ? "microstop_loss" : "cycle_dev_pct",
            ts_utc: tsUtc
        };
    }

    setText("v-inspector-tag", tag);
    setText("v-topic-display", topic);
    setText("v-node-desc", desc);
    setText("v-frame-title", frameTitle);
    setText("v-frame-size", frameSize);
    setText("vigilia-json-box", JSON.stringify(payload, null, 2));
}


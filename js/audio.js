/* ================= SOUND ENGINE V2 (UNIQUE FOLEY + STEREO AMBIENT SCI-FI) ================= */
let audioMode = "off"; // "off" | "sfx" | "full" (always starts muted by default)
const SFX_VOLUME_SCALE = 2.45;  // Calibrado para ficar nítido com o PC em 28-32%
const MUSIC_MASTER_VOL = 0.72;

let audioCtx = null;
let noiseBuffer = null;
let musicMaster = null;
let musicDelayL = null;
let musicDelayR = null;
let musicLfo = null;
let musicTimer = null;
let musicStep = 0;
let lastSliderTick = 0;

function ensureAudioContext() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) {
        audioCtx = new AudioCtor();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
    }
    if (!noiseBuffer && audioCtx) {
        const len = Math.floor(audioCtx.sampleRate * 0.4);
        noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
            data[i] = Math.random() * 2 - 1;
        }
    }
    return audioCtx;
}

function connectWithPan(node, ctx, pan = 0) {
    if (ctx.createStereoPanner && Math.abs(pan) > 0.01) {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), ctx.currentTime);
        node.connect(panner);
        panner.connect(ctx.destination);
    } else {
        node.connect(ctx.destination);
    }
}

function playTone(freq, duration, type = "sine", volume = 0.032, delay = 0, freqEnd = null, filterHz = null, pan = 0) {
    if (audioMode === "off") return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(40, freq), now);
    if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    const targetVol = Math.min(0.24, volume * SFX_VOLUME_SCALE);
    const attack = Math.min(0.012, duration * 0.24);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(targetVol, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    if (filterHz) {
        const flt = ctx.createBiquadFilter();
        flt.type = "lowpass";
        flt.frequency.setValueAtTime(filterHz, now);
        osc.connect(flt);
        flt.connect(gain);
    } else {
        osc.connect(gain);
    }
    connectWithPan(gain, ctx, pan);
    osc.start(now);
    osc.stop(now + duration + 0.04);
}

function playNoise(duration, centerHz = 1800, q = 2.2, volume = 0.02, delay = 0, pan = 0, filterType = "bandpass") {
    if (audioMode === "off") return;
    const ctx = ensureAudioContext();
    if (!ctx || !noiseBuffer) return;

    const now = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const flt = ctx.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.setValueAtTime(centerHz, now);
    flt.Q.setValueAtTime(q, now);

    const gain = ctx.createGain();
    const targetVol = Math.min(0.2, volume * SFX_VOLUME_SCALE);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(targetVol, now + Math.min(0.006, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(flt);
    flt.connect(gain);
    connectWithPan(gain, ctx, pan);
    src.start(now);
    src.stop(now + duration + 0.02);
}

/* Unique Web Audio Signature for EVERY Action & Control */
function playSfx(kind, param = null) {
    if (audioMode === "off") return;

    switch (kind) {
        /* ── Navigation & Global Chrome ── */
        case "nav": // Hydraulic telemetry jump
            playNoise(0.09, 920, 1.4, 0.011, 0, 0);
            playTone(260, 0.11, "sine", 0.022, 0, 440, 1600);
            break;
        case "brandClick": // Signature 2-note startup motif
            playTone(440, 0.09, "triangle", 0.024, 0, null, 2000, -0.15);
            playTone(659.25, 0.19, "sine", 0.022, 0.075, null, null, 0.15);
            break;
        case "colorFan": // Iris aperture pop (open vs close)
            if (param) {
                playNoise(0.04, 2400, 3.0, 0.012, 0, 0.25);
                playTone(540, 0.06, "triangle", 0.018, 0, 820, 2200, 0.25);
            } else {
                playTone(720, 0.055, "sine", 0.016, 0, 460, 1400, 0.25);
            }
            break;
        case "accent": { // Distinct pentatonic crystal note per 8 colors
            const map = {
                volt:    [523.25, 0.0],
                cyan:    [587.33, 0.12],
                amber:   [659.25, -0.12],
                blue:    [739.99, 0.18],
                crimson: [783.99, -0.18],
                emerald: [880.00, 0.22],
                violet:  [987.77, -0.22],
                gold:    [1046.50, 0.0]
            };
            const [f, pan] = map[param] || [659.25, 0];
            playTone(f, 0.15, "sine", 0.026, 0, f * 1.01, null, pan);
            playTone(f * 2, 0.10, "triangle", 0.008, 0.02, null, 3200, -pan);
            break;
        }
        case "theme": // Light sunrise fifth vs dark carbon power-down third
            if (param === "light") {
                playTone(392, 0.16, "triangle", 0.024, 0, 587.33, 2100, -0.1);
                playTone(784, 0.14, "sine", 0.012, 0.06, null, null, 0.1);
            } else {
                playTone(493.88, 0.16, "triangle", 0.024, 0, 329.63, 1200, 0.1);
                playTone(220, 0.19, "sine", 0.018, 0.05, 164.81, 800, -0.1);
            }
            break;
        case "langOpen": // Crisp mechanical detent
            playNoise(0.028, 3000, 4.0, 0.012, 0, 0.2);
            playTone(620, 0.045, "sine", 0.016, 0, 500);
            break;
        case "lang": { // Unique micro-melody per language
            const motifs = {
                pt: [523.25, 659.25],
                en: [587.33, 880.00],
                es: [493.88, 739.99],
                de: [440.00, 659.25]
            };
            const [a, b] = motifs[param] || [659.25, 880.00];
            playTone(a, 0.08, "triangle", 0.022, 0, null, 2000, -0.15);
            playTone(b, 0.12, "sine", 0.022, 0.065, null, null, 0.15);
            break;
        }
        case "audioSfxOn":
            playTone(587.33, 0.06, "triangle", 0.024, 0, 880, 2200);
            break;
        case "audioFullOn":
            playTone(440, 0.12, "sine", 0.022, 0, null, null, -0.2);
            playTone(554.37, 0.14, "sine", 0.020, 0.06, null, null, 0.0);
            playTone(659.25, 0.20, "triangle", 0.024, 0.12, null, 2400, 0.2);
            break;
        case "phrase": // Rapid data-scramble tick
            playNoise(0.032, 3400, 2.8, 0.011, 0, -0.1);
            playTone(1080, 0.028, "square", 0.007, 0, 1380, 2400, 0.1);
            playTone(860, 0.032, "square", 0.007, 0.04, 720, 2000, -0.1);
            break;
        case "fab": // Pneumatic shutter open/close
            playNoise(0.05, param ? 2000 : 1200, 2.5, 0.013, 0, 0.35);
            playTone(param ? 420 : 540, 0.065, "sine", 0.022, 0, param ? 680 : 320, null, 0.35);
            break;
        case "searchFocus": // Subtle Ctrl+K terminal cursor ping
            playTone(1174.66, 0.04, "sine", 0.012, 0, 1318.5);
            break;
        case "searchSelect": // Confirm blip
            playTone(659.25, 0.05, "triangle", 0.020, 0, null, 2200);
            playTone(987.77, 0.075, "sine", 0.018, 0.045);
            break;
        case "searchError": // Gentle low muted thud
            playTone(195, 0.09, "triangle", 0.022, 0, 150, 620);
            playTone(165, 0.10, "triangle", 0.018, 0.09, 130, 520);
            break;

        /* ── Projects, Gallery & Modals ── */
        case "openProject": // Telemetry lock-on chord
            playNoise(0.04, 1500, 2.0, 0.010, 0, 0);
            playTone(329.63, 0.14, "triangle", 0.022, 0, 440, 1600, -0.2);
            playTone(493.88, 0.18, "sine", 0.022, 0.05, null, null, 0.0);
            playTone(659.25, 0.22, "sine", 0.018, 0.095, null, null, 0.2);
            break;
        case "closeModal": // Soft reverse release
            playTone(460, 0.085, "sine", 0.018, 0, 240, 1100);
            playNoise(0.04, 900, 1.8, 0.008, 0, 0);
            break;
        case "backGallery": // Slide-back detent
            playTone(540, 0.07, "triangle", 0.018, 0, 380, 1500, -0.25);
            break;
        case "thumbSwap": // Mechanical camera shutter micro-click
            playNoise(0.022, 3600, 3.2, 0.018, 0, 0.12);
            playTone(1380, 0.024, "triangle", 0.018, 0, 740, 2800, 0.12);
            break;
        case "carouselStep": // Soft film-advance slide tick (distinct from thumbSwap)
            playNoise(0.036, 1650, 2.6, 0.014, 0, (param || 0) * 0.28);
            playTone(param > 0 ? 640 : 520, 0.055, "sine", 0.018, 0, param > 0 ? 780 : 420, null, (param || 0) * 0.28);
            break;
        case "carouselDot": { // Glass bead tap scaled by slide index
            const idx = Number(param) || 0;
            const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
            playTone(scale[idx % scale.length], 0.07, "sine", 0.02, 0, null, null, (idx - 2.5) * 0.1);
            break;
        }
        case "zoom": // Optical aperture zoom-in swell
            playNoise(0.06, 2200, 1.6, 0.010, 0, 0);
            playTone(420, 0.11, "sine", 0.022, 0, 1040);
            break;
        case "zoomClose": // Optical lens retract
            playTone(920, 0.09, "sine", 0.02, 0, 360);
            break;
        case "filter": { // Tactile membrane key (varied pitch by category)
            const pitches = { all: 620, iot: 700, ai: 780, isa95: 860 };
            const f = pitches[param] || 660;
            playNoise(0.018, 2800, 4.0, 0.010, 0, 0);
            playTone(f, 0.042, "triangle", 0.018, 0, f * 0.85, 1900);
            break;
        }
        case "viewToggle": // Dual-state mechanical switch snap
            playNoise(0.02, 3200, 3.5, 0.012, 0, param === "grid" ? -0.15 : 0.15);
            playTone(param === "grid" ? 480 : 720, 0.036, "triangle", 0.02, 0, null, 2000, param === "grid" ? -0.15 : 0.15);
            playTone(param === "grid" ? 720 : 480, 0.042, "triangle", 0.018, 0.04, null, 2000, param === "grid" ? 0.15 : -0.15);
            break;
        case "externalLink": // Outbound packet ping
            playTone(784, 0.05, "sine", 0.018, 0, 1174.66, null, 0.2);
            break;

        /* ── Ecosystem 6-System ISA-95 Pyramid Tour ── */
        case "ecoNode": {
            const nodes = {
                nexus:   { f1: 329.63, f2: 493.88, pan: -0.2 },
                praxis:  { f1: 392.00, f2: 523.25, pan: -0.35 },
                vigilia: { f1: 493.88, f2: 659.25, pan: 0.0 },
                aether:  { f1: 587.33, f2: 880.00, pan: 0.35 },
                vectis:  { f1: 440.00, f2: 659.25, pan: 0.15 },
                dromos:  { f1: 293.66, f2: 392.00, pan: -0.25 }
            };
            const n = nodes[param] || nodes.vigilia;
            playNoise(0.028, 2100, 2.8, 0.011, 0, n.pan);
            playTone(n.f1, 0.11, "triangle", 0.022, 0, null, 2000, n.pan);
            playTone(n.f2, 0.16, "sine", 0.018, 0.045, null, null, n.pan);
            break;
        }
        case "ecoNav":
            playNoise(0.018, 2900, 3.6, 0.010, 0, (Number(param) || 0) * 0.2);
            playTone(param > 0 ? 587.33 : 493.88, 0.055, "triangle", 0.018, 0, param > 0 ? 659.25 : 440, 2100);
            break;
        case "proofTab": {
            const pFreq = { all: 523.25, execution: 659.25, energy: 783.99 };
            playTone(pFreq[param] || 587.33, 0.055, "sine", 0.018, 0, null, 2200);
            break;
        }
        case "ecoStep": {
            const step = Number(param) || 0;
            const freqs = [392, 440, 523.25, 587.33, 659.25, 783.99];
            const pans = [-0.4, -0.2, 0.0, 0.15, 0.3, 0.4];
            playTone(freqs[step % 6], 0.11, "triangle", 0.024, 0, freqs[step % 6] * 1.12, 2400, pans[step % 6]);
            break;
        }
        case "ecoDone":
            playTone(523.25, 0.18, "triangle", 0.022, 0, null, 2400, -0.25);
            playTone(659.25, 0.22, "sine", 0.020, 0.07, null, null, 0.0);
            playTone(1046.5, 0.32, "sine", 0.022, 0.14, null, null, 0.25);
            break;

        /* ── Awards & Certificates ── */
        case "awardSelect":
            playTone(440, 0.09, "triangle", 0.022, 0, null, 2000, -0.1);
            playTone(659.25, 0.14, "sine", 0.02, 0.06, null, null, 0.1);
            break;
        case "fanfare": // Grand Prix SENAI celebration arpeggio
            playTone(440, 0.18, "triangle", 0.024, 0, null, 2200, -0.35);
            playTone(554.37, 0.20, "triangle", 0.024, 0.07, null, 2400, -0.12);
            playTone(659.25, 0.24, "triangle", 0.026, 0.14, null, 2600, 0.12);
            playTone(880, 0.45, "sine", 0.028, 0.21, null, null, 0.35);
            playTone(1318.51, 0.38, "sine", 0.014, 0.28, null, null, 0.0);
            break;
        case "certOpen":
            playNoise(0.03, 2600, 2.2, 0.010, 0, 0);
            playTone(698.46, 0.09, "sine", 0.02, 0);
            playTone(1046.5, 0.14, "sine", 0.018, 0.055);
            break;

        /* ── Skills Radar ── */
        case "skillTab": {
            const tabFreq = { all: 493.88, to: 523.25, ti: 587.33, eletrica: 659.25, gestao: 739.99, softskills: 880 };
            const tf = tabFreq[param] || 587.33;
            playTone(tf, 0.06, "triangle", 0.018, 0, tf * 0.96, 1800);
            break;
        }
        case "skillTrace": // Sonar radar ping + harmonic echo
            playTone(1046.5, 0.24, "sine", 0.022, 0, 1020, null, -0.15);
            playTone(1567.98, 0.20, "sine", 0.011, 0.065, null, null, 0.15);
            break;

        /* ── Interactive Labs (Unique per Lab & Control!) ── */
        case "labTab": {
            const labF = { motor: 349.23, ai: 440, vigilia: 523.25, praxis: 587.33, aether: 659.25 };
            const lf = labF[param] || 493.88;
            playNoise(0.024, 2400, 3.0, 0.012, 0, 0);
            playTone(lf, 0.08, "triangle", 0.022, 0, lf * 1.15, 2200);
            break;
        }
        case "motorSlider": {
            const now = performance.now();
            if (now - lastSliderTick < 65) return;
            lastSliderTick = now;
            const norm = Math.max(0, Math.min(1, Number(param) || 0.5));
            playTone(260 + norm * 380, 0.022, "triangle", 0.012, 0, null, 1400, -0.2);
            break;
        }
        case "motorToggle": // Authentic dual-transient relay clack
            playNoise(0.024, param ? 2600 : 1400, 3.2, 0.020, 0, -0.15);
            playTone(param ? 320 : 500, 0.065, "triangle", 0.028, 0, param ? 610 : 210, 1500, -0.15);
            playNoise(0.018, 3800, 3.5, 0.010, 0.035, -0.15);
            break;
        case "alert": // Industrial thermal/overload alarm double-pulse
            playTone(320, 0.095, "sawtooth", 0.016, 0, 230, 1050, -0.1);
            playTone(270, 0.115, "sawtooth", 0.016, 0.12, 175, 950, 0.1);
            break;
        case "aiAction": { // Unique synth blip per PRAESCIO player action
            const map = {
                gerador:  [260, 520, "sawtooth", -0.25],
                cftv:     [680, 880, "square", -0.08],
                dutos:    [180, 320, "triangle", 0.08],
                lanterna: [920, 1320, "sine", 0.25]
            };
            const [f1, f2, type, pan] = map[param] || [300, 600, "sawtooth", 0];
            if (param === "dutos") playNoise(0.09, 640, 1.8, 0.016, 0, pan);
            playTone(f1, 0.08, type, type === "sawtooth" || type === "square" ? 0.012 : 0.02, 0, f2, 1500, pan);
            break;
        }
        case "aiReset": // Memory flush downward sweep
            playTone(820, 0.18, "triangle", 0.018, 0, 180, 1600);
            playNoise(0.11, 1400, 1.5, 0.008, 0, 0);
            break;
        case "vigiliaAsset": {
            const freqs = { cnc_01: 440, conveyor_01: 493.88, press_01: 392, robot_01: 587.33 };
            const f = freqs[param] || 440;
            playTone(f, 0.055, "triangle", 0.02, 0, f * 1.08, 2200, -0.15);
            break;
        }
        case "vigiliaEvent": {
            if (param === "RUN") {
                playTone(523.25, 0.07, "sine", 0.02, 0, 659.25);
            } else if (param === "MICROSTOP") {
                playTone(392, 0.08, "triangle", 0.022, 0, 311.13, 1400);
            } else if (param === "ANOMALY") {
                playTone(620, 0.07, "sawtooth", 0.014, 0, 420, 1300);
                playTone(480, 0.09, "sawtooth", 0.014, 0.08, 320, 1100);
            } else if (param === "DDEATH") {
                playTone(260, 0.22, "sawtooth", 0.016, 0, 95, 800);
            }
            break;
        }
        case "vigiliaHop": { // Rising pitch per hop 0..3
            const hop = Number(param) || 0;
            const hopFreqs = [480, 580, 700, 860];
            playTone(hopFreqs[hop % 4], 0.055, "triangle", 0.022, 0, hopFreqs[hop % 4] * 1.18, 2400, (hop - 1.5) * 0.18);
            break;
        }
        case "praxisRecipe": // Servo calibration chirp
            playTone(540, 0.045, "triangle", 0.018, 0, 660, 2100, -0.2);
            break;
        case "praxisBatch": // Numeric counter tap
            playTone(720 + (Number(param) || 5) * 18, 0.032, "sine", 0.018, 0);
            break;
        case "praxisDispatch": // Pneumatic work-order launch
            playNoise(0.06, 1800, 2.0, 0.013, 0, -0.2);
            playTone(440, 0.065, "triangle", 0.024, 0, null, 2200, -0.2);
            playTone(554.37, 0.065, "triangle", 0.024, 0.07, null, 2200, 0.0);
            playTone(659.25, 0.12, "sine", 0.024, 0.14, null, null, 0.2);
            break;
        case "praxisReset": // Hydraulic vent hiss
            playNoise(0.14, 1100, 1.2, 0.014, 0, 0, "highpass");
            playTone(360, 0.12, "sine", 0.016, 0, 200);
            break;
        case "praxisStage": // Subtle robot servo chirp between stages
            playTone(param === "PROCESS" ? 310 : param === "UNLOAD" ? 440 : 380, 0.035, "sine", 0.01, 0, 420, 1200, -0.1);
            break;
        case "ok": // Cam 4 OK bright optical verification chime
            playTone(880, 0.065, "sine", 0.028, 0, null, null, 0.2);
            playTone(1318.51, 0.11, "sine", 0.022, 0.045, null, null, 0.28);
            break;
        case "nok": // Cam 4 NOK low damped reject buzzer
            playNoise(0.06, 600, 1.6, 0.018, 0, 0.25);
            playTone(235, 0.12, "triangle", 0.036, 0, 155, 860, 0.25);
            break;
        case "praxisComplete":
        case "complete":
            playTone(523.25, 0.13, "triangle", 0.026, 0, null, 2400, -0.2);
            playTone(659.25, 0.15, "triangle", 0.026, 0.075, null, 2400, 0.0);
            playTone(783.99, 0.24, "sine", 0.028, 0.15, null, null, 0.2);
            break;
        case "mwoOpen": // Urgent triage pager double-beep
            playTone(587.33, 0.07, "square", 0.013, 0, 440, 1500, 0.3);
            playTone(880.00, 0.095, "triangle", 0.022, 0.075, null, 2200, 0.3);
            break;
        case "mwoSelect":
            playTone(520, 0.042, "triangle", 0.018, 0, 620, 1900, 0.15);
            break;
        case "mwoCheck":
            playTone(param ? 940 : 420, 0.036, "sine", 0.02, 0, param ? 1180 : 320, null, 0.18);
            break;
        case "mwoStart":
            playTone(440, 0.07, "triangle", 0.022, 0, 587.33, 2000, 0.15);
            break;
        case "mwoClose":
            playTone(523.25, 0.10, "sine", 0.024, 0, null, null, 0.1);
            playTone(783.99, 0.18, "sine", 0.024, 0.065, null, null, 0.25);
            break;
        case "partRestock": // Warehouse barcode scan beep
            playTone(1480, 0.055, "sine", 0.02, 0, null, null, -0.2);
            playTone(1975.53, 0.075, "sine", 0.016, 0.05, null, null, -0.2);
            break;

        /* ── Contact & Clipboard ── */
        case "copy":
            playTone(987.77, 0.055, "sine", 0.024, 0, null, null, 0.1);
            playTone(1318.51, 0.11, "sine", 0.022, 0.05, null, null, 0.2);
            break;
        case "contactClick": {
            const cMap = { gmail: 659.25, whatsapp: 783.99, linkedin: 587.33, instagram: 880, github: 523.25 };
            const cf = cMap[param] || 659.25;
            playTone(cf, 0.075, "triangle", 0.02, 0, cf * 1.15, 2200);
            break;
        }
        /* ── Build Log, GitHub Feed & 3D WebGL Viewer (V7.0) ── */
        case "buildProject":
            playNoise(0.025, 2200, 2.8, 0.011, 0, -0.15);
            playTone(466.16, 0.08, "triangle", 0.02, 0, 587.33, 2100, -0.15);
            break;
        case "buildStep": {
            const stepIdx = Number(param) || 0;
            const sFreqs = [440, 493.88, 587.33, 659.25, 783.99];
            playTone(sFreqs[stepIdx % sFreqs.length], 0.09, "sine", 0.022, 0, null, null, (stepIdx - 2) * 0.14);
            break;
        }
        case "buildPlay":
            playTone(440, 0.07, "triangle", 0.02, 0, 659.25, 2200);
            playTone(880, 0.10, "sine", 0.014, 0.055);
            break;
        case "buildDone":
            playTone(523.25, 0.14, "triangle", 0.022, 0, null, 2400, -0.2);
            playTone(659.25, 0.16, "sine", 0.02, 0.07, null, null, 0);
            playTone(1046.5, 0.24, "sine", 0.02, 0.14, null, null, 0.2);
            break;
        case "ghRefresh":
            playNoise(0.05, 3200, 3.0, 0.012, 0, 0.2);
            playTone(659.25, 0.06, "sine", 0.018, 0, 987.77, null, 0.2);
            break;
        case "view3dToggle":
            playNoise(0.04, param === "3d" ? 1800 : 1200, 2.0, 0.012, 0, 0);
            playTone(param === "3d" ? 392 : 587.33, 0.10, "triangle", 0.022, 0, param === "3d" ? 784 : 349.23, 2400);
            break;
        case "camPreset":
            playNoise(0.02, 4200, 4.0, 0.012, 0, 0.15);
            playTone(param === "top" ? 880 : param === "cam4" ? 1046.5 : 739.99, 0.05, "sine", 0.016, 0);
            break;
        /* ── VECTIS EMS Lab SFX (V11.0) ── */
        case "vectisToggle":
            playNoise(0.022, param ? 2600 : 1200, 3.0, 0.014, 0, -0.15);
            playTone(param ? 523.25 : 311.13, 0.06, "triangle", 0.022, 0, param ? 698.46 : 220, 1800);
            break;
        case "vectisShed":
            playNoise(0.07, 900, 2.2, 0.016, 0, 0.2);
            playTone(440, 0.09, "sawtooth", 0.014, 0, 220, 1100, 0.2);
            playTone(329.63, 0.11, "triangle", 0.02, 0.07, 196, 950, 0.2);
            break;
        case "vectisRestore":
            playTone(349.23, 0.07, "triangle", 0.02, 0, 523.25, 2200, -0.1);
            playTone(659.25, 0.11, "sine", 0.02, 0.06, 783.99, null, 0.1);
            break;
        case "vectisCap":
            playTone(587.33 + (Number(param) || 0) * 3.2, 0.032, "sine", 0.014, 0);
            break;
        case "vectisSpike":
            playTone(620, 0.07, "sawtooth", 0.016, 0, 880, 1400);
            playTone(520, 0.10, "sawtooth", 0.016, 0.08, 320, 1100);
            break;
        default:
            break;
    }
}

/* Relaxing Evolving Sci-Fi Ambient Sequencer V2 (Am9 -> Fmaj7 -> G6/add9 -> Cmaj9, Stereo Echo + LFO Filter) */
function playMusicVoice(freq, startTime, dur, type, vol, dest, pan = 0) {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(vol, startTime + Math.min(0.55, dur * 0.36));
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    if (audioCtx.createStereoPanner && Math.abs(pan) > 0.01) {
        const p = audioCtx.createStereoPanner();
        p.pan.setValueAtTime(pan, startTime);
        osc.connect(g);
        g.connect(p);
        p.connect(dest);
    } else {
        osc.connect(g);
        g.connect(dest);
    }
    osc.start(startTime);
    osc.stop(startTime + dur + 0.06);
}

function startAmbientMusic() {
    const ctx = ensureAudioContext();
    if (!ctx || musicTimer) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(MUSIC_MASTER_VOL, ctx.currentTime + 1.0);

    // Breathing lowpass filter driven by gentle LFO (never harsh or static)
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(1180, ctx.currentTime);
    lowpass.Q.setValueAtTime(0.7, ctx.currentTime);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.075, ctx.currentTime); // ~13s breathing cycle
    lfoGain.gain.setValueAtTime(420, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);
    lfo.start();

    // Lush dual-tap stereo space echo
    const delayL = ctx.createDelay(1.2);
    const delayR = ctx.createDelay(1.2);
    delayL.delayTime.setValueAtTime(0.39, ctx.currentTime);
    delayR.delayTime.setValueAtTime(0.58, ctx.currentTime);
    const fbL = ctx.createGain();
    const fbR = ctx.createGain();
    fbL.gain.setValueAtTime(0.34, ctx.currentTime);
    fbR.gain.setValueAtTime(0.30, ctx.currentTime);
    const wet = ctx.createGain();
    wet.gain.setValueAtTime(0.36, ctx.currentTime);

    lowpass.connect(master);
    lowpass.connect(delayL);
    delayL.connect(fbL);
    fbL.connect(delayR);
    delayR.connect(fbR);
    fbR.connect(delayL);

    if (ctx.createStereoPanner) {
        const panL = ctx.createStereoPanner();
        const panR = ctx.createStereoPanner();
        panL.pan.setValueAtTime(-0.55, ctx.currentTime);
        panR.pan.setValueAtTime(0.55, ctx.currentTime);
        delayL.connect(panL);
        delayR.connect(panR);
        panL.connect(wet);
        panR.connect(wet);
    } else {
        delayL.connect(wet);
        delayR.connect(wet);
    }
    wet.connect(master);
    master.connect(ctx.destination);

    musicMaster = master;
    musicDelayL = delayL;
    musicDelayR = delayR;
    musicLfo = lfo;
    musicStep = 0;

    // 4 cinematic ambient chords + warm bass roots + sparkling arpeggios
    const chords = [
        { bass: 110.00, pad: [220.00, 261.63, 329.63, 493.88], arp: [440.00, 523.25, 659.25, 493.88] }, // Am9
        { bass: 87.31,  pad: [174.61, 220.00, 261.63, 329.63], arp: [349.23, 440.00, 523.25, 659.25] }, // Fmaj7
        { bass: 98.00,  pad: [196.00, 246.94, 293.66, 392.00], arp: [392.00, 493.88, 587.33, 659.25] }, // G6/add9
        { bass: 130.81, pad: [261.63, 329.63, 392.00, 493.88], arp: [523.25, 659.25, 587.33, 493.88] }  // Cmaj9
    ];

    const triggerStep = () => {
        if (audioMode !== "full" || !musicMaster) return;
        const barIdx = Math.floor(musicStep / 4) % chords.length;
        const noteInBar = musicStep % 4;
        const chord = chords[barIdx];
        const t = ctx.currentTime + 0.02;

        if (noteInBar === 0) {
            // Soft warm sub root + pad spread across stereo field
            playMusicVoice(chord.bass, t, 3.9, "sine", 0.032, lowpass, 0);
            chord.pad.forEach((f, i) => {
                playMusicVoice(f, t + i * 0.055, 3.75, "sine", 0.024, lowpass, (i - 1.5) * 0.25);
            });
        }

        const arpFreq = chord.arp[noteInBar];
        const arpPan = noteInBar % 2 === 0 ? -0.28 : 0.28;
        playMusicVoice(arpFreq, t, 1.45, "triangle", 0.019, lowpass, arpPan);

        // Occasional upper crystalline harmonic shimmer
        if (noteInBar === 2) {
            playMusicVoice(arpFreq * 2, t + 0.24, 1.05, "sine", 0.009, lowpass, -arpPan);
        }
        musicStep++;
    };

    triggerStep();
    musicTimer = setInterval(triggerStep, 960); // ~62.5 BPM relaxing deep-space pulse
}

function stopAmbientMusic() {
    if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
    }
    if (!musicMaster || !audioCtx) return;
    const g = musicMaster;
    const dl = musicDelayL;
    const dr = musicDelayR;
    const lfo = musicLfo;
    musicMaster = null;
    musicDelayL = null;
    musicDelayR = null;
    musicLfo = null;

    const now = audioCtx.currentTime;
    g.gain.cancelScheduledValues(now);
    g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
    g.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    setTimeout(() => {
        if (lfo) { try { lfo.stop(); lfo.disconnect(); } catch (e) {} }
        if (dl) { try { dl.disconnect(); } catch (e) {} }
        if (dr) { try { dr.disconnect(); } catch (e) {} }
        try { g.disconnect(); } catch (e) {}
    }, 520);
}

function syncAudioButton() {
    const btn = document.getElementById("audio-btn");
    const icon = document.getElementById("audio-icon");
    const label = document.getElementById("audio-label");
    if (!btn || !icon || !label) return;

    btn.classList.toggle("is-active", audioMode === "sfx");
    btn.classList.toggle("is-full", audioMode === "full");

    if (audioMode === "off") {
        icon.className = "fa-solid fa-volume-xmark";
        label.textContent = "OFF";
    } else if (audioMode === "sfx") {
        icon.className = "fa-solid fa-volume-low";
        label.textContent = "SFX";
    } else {
        icon.className = "fa-solid fa-volume-high";
        label.textContent = "FULL";
    }
}

function cycleAudioMode() {
    const order = ["off", "sfx", "full"];
    audioMode = order[(order.indexOf(audioMode) + 1) % order.length];
    syncAudioButton();

    if (audioMode === "off") {
        stopAmbientMusic();
        showToast("Áudio: OFF (Mutado)");
    } else if (audioMode === "sfx") {
        stopAmbientMusic();
        ensureAudioContext();
        playSfx("audioSfxOn");
        showToast("Áudio: SFX (55+ efeitos únicos)");
    } else {
        ensureAudioContext();
        startAmbientMusic();
        playSfx("audioFullOn");
        showToast("Áudio: FULL (SFX + Ambient Sci-Fi Stereo)");
    }
}

/* Viewport & Scroll Pipeline State */
let maxScrollHeight = 1;
let viewportHeight = 800;
let heroRectLeft = 0;
let heroRectTop = 0;
let heroRectDirty = true;
let heroCanvasResizeFn = null;
const visibleKineticDividers = new Set();

function refreshThemeCache() {
    cachedIsDark = document.body.classList.contains("dark-mode");
    const raw = getComputedStyle(document.body).getPropertyValue("--accent").trim();
    if (raw) cachedAccentColor = raw;
}

function updateViewportMetrics() {
    viewportHeight = window.innerHeight || 800;
    maxScrollHeight = Math.max(1, document.documentElement.scrollHeight - viewportHeight);
    heroRectDirty = true;
}

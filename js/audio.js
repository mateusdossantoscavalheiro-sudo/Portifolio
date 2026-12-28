/* ================= SOUND ENGINE (WEB AUDIO API, UNIQUE SFX + SCI-FI AMBIENT) ================= */
let audioMode = "off"; // "off" | "sfx" | "full" (always starts muted by default)
const SFX_VOLUME_SCALE = 2.45;  // Calibrado para ficar nítido com o PC em 28-32%
const MUSIC_MASTER_VOL = 0.72;  // Leve aumento sobre o 0.55 anterior
let audioCtx = null;
let musicMaster = null;
let musicDelay = null;
let musicTimer = null;
let musicStep = 0;

function ensureAudioContext() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) {
        audioCtx = new AudioCtor();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.04, delay = 0, freqEnd = null, filterHz = null) {
    if (audioMode === "off") return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    const targetVol = Math.min(0.24, volume * SFX_VOLUME_SCALE);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(targetVol, now + Math.min(0.014, duration * 0.25));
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
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
}

function playSfx(kind, param = null) {
    if (audioMode === "off") return;
    switch (kind) {
        case "nav": // Scroll to section / quick jump
            playTone(320, 0.08, "sine", 0.028, 0, 480);
            break;
        case "openProject": // Opening project showcase flashcard
            playTone(392, 0.11, "triangle", 0.026, 0, 523, 1800);
            playTone(587.33, 0.16, "sine", 0.024, 0.055);
            break;
        case "closeModal": // Closing modal/drawer
            playTone(440, 0.09, "sine", 0.022, 0, 260, 1200);
            break;
        case "thumbSwap": // Miniature / carousel slide change (crisp optical click)
            playTone(1250, 0.028, "triangle", 0.024, 0, 820, 2600);
            break;
        case "zoom": // Lightbox fullscreen focus
            playTone(520, 0.07, "sine", 0.022, 0, 960);
            break;
        case "filter": // Category pills / tabs
            playTone(680, 0.042, "square", 0.012, 0, 590, 1600);
            break;
        case "viewToggle": // Grid / List switch
            playTone(500, 0.032, "triangle", 0.022, 0);
            playTone(750, 0.038, "triangle", 0.022, 0.04);
            break;
        case "skillTrace": // Radar sonar ping when clicking a skill
            playTone(1046.5, 0.22, "sine", 0.024, 0, 1020);
            playTone(1567.98, 0.18, "sine", 0.011, 0.06);
            break;
        case "theme": // Dark/Light switch
            if (param === "light") {
                playTone(360, 0.14, "sine", 0.028, 0, 720);
            } else {
                playTone(620, 0.14, "sine", 0.028, 0, 310);
            }
            break;
        case "accent": { // Musical note per accent color
            const notes = { volt: 523.25, cyan: 587.33, amber: 659.25, blue: 698.46, crimson: 783.99, emerald: 880, violet: 987.77, gold: 1046.5 };
            playTone(notes[param] || 659.25, 0.14, "sine", 0.028, 0);
            break;
        }
        case "lang": // Language selection chime
            playTone(659.25, 0.07, "sine", 0.022, 0);
            playTone(880, 0.1, "sine", 0.022, 0.06);
            break;
        case "phrase": // Hero phrase scramble swap
            playTone(900, 0.025, "square", 0.008, 0, 1200, 2200);
            playTone(1150, 0.03, "square", 0.008, 0.035, 950, 2200);
            break;
        case "fab": // Corner quick-nav toggle
            playTone(param ? 420 : 520, 0.055, "sine", 0.024, 0, param ? 640 : 340);
            break;
        case "copy": // Copy email / topic
            playTone(987.77, 0.06, "sine", 0.026, 0);
            playTone(1318.51, 0.1, "sine", 0.024, 0.055);
            break;
        case "motorToggle": // Cooling fan relay click
            playTone(param ? 340 : 480, 0.06, "triangle", 0.032, 0, param ? 580 : 220);
            break;
        case "aiAction": // PRAESCIO neural input pulse
            playTone(280, 0.09, "sawtooth", 0.015, 0, 560, 1400);
            playTone(720, 0.06, "sine", 0.018, 0.045);
            break;
        case "vigiliaHop": // VIGILIA UNS packet hop
            playTone(540, 0.05, "triangle", 0.022, 0, 740, 2200);
            break;
        case "praxisDispatch": // PRAXIS work order dispatched
            playTone(440, 0.07, "triangle", 0.028, 0);
            playTone(554.37, 0.07, "triangle", 0.028, 0.075);
            playTone(659.25, 0.12, "sine", 0.026, 0.15);
            break;
        case "ok": // Cam 4 OK inspection
            playTone(880, 0.07, "sine", 0.03, 0);
            playTone(1174.66, 0.09, "sine", 0.022, 0.05);
            break;
        case "nok": // Cam 4 NOK rejection
            playTone(250, 0.11, "triangle", 0.04, 0, 165, 900);
            break;
        case "alert": // Overload / DDEATH / Z-SPIKE
            playTone(300, 0.09, "sawtooth", 0.018, 0, 220, 1000);
            playTone(260, 0.11, "sawtooth", 0.018, 0.11, 170, 1000);
            break;
        case "praxisComplete":
        case "complete": // Order completed
            playTone(523.25, 0.13, "triangle", 0.03, 0);
            playTone(659.25, 0.15, "triangle", 0.03, 0.08);
            playTone(783.99, 0.24, "sine", 0.032, 0.16);
            break;
        case "mwoOpen": // AETHER auto-triaged MWO from VIGILIA
            playTone(587.33, 0.075, "square", 0.015, 0, 440, 1500);
            playTone(783.99, 0.095, "triangle", 0.024, 0.075);
            break;
        case "fanfare": // Grand Prix SENAI celebration
            playTone(440, 0.16, "triangle", 0.028, 0);
            playTone(554.37, 0.18, "triangle", 0.028, 0.07);
            playTone(659.25, 0.22, "triangle", 0.03, 0.14);
            playTone(880, 0.42, "sine", 0.032, 0.21);
            break;
        default:
            break;
    }
}

/* Relaxing Sci-Fi Ambient Music Sequencer (Am9 -> Fmaj7 -> Cmaj9 -> G6 with Space Echo) */
function playMusicVoice(freq, startTime, dur, type, vol, dest) {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(vol, startTime + Math.min(0.45, dur * 0.35));
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.05);
}

function startAmbientMusic() {
    const ctx = ensureAudioContext();
    if (!ctx || musicTimer) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(MUSIC_MASTER_VOL, ctx.currentTime + 0.8);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(1650, ctx.currentTime);

    // Lush space echo delay bus
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.42, ctx.currentTime);
    const fb = ctx.createGain();
    fb.gain.setValueAtTime(0.36, ctx.currentTime);
    const wet = ctx.createGain();
    wet.gain.setValueAtTime(0.42, ctx.currentTime);

    lowpass.connect(master);
    lowpass.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(wet);
    wet.connect(master);
    master.connect(ctx.destination);

    musicMaster = master;
    musicDelay = delay;
    musicStep = 0;

    // 4 relaxing cosmic chords (pad + gentle sparkling arpeggio)
    const chords = [
        { pad: [220.00, 261.63, 329.63, 493.88], arp: [440.00, 523.25, 659.25, 493.88] }, // Am9
        { pad: [174.61, 220.00, 261.63, 329.63], arp: [349.23, 440.00, 523.25, 659.25] }, // Fmaj7
        { pad: [196.00, 246.94, 293.66, 392.00], arp: [392.00, 493.88, 587.33, 659.25] }, // G6/add9
        { pad: [261.63, 329.63, 392.00, 493.88], arp: [523.25, 659.25, 587.33, 493.88] }  // Cmaj9
    ];

    const triggerStep = () => {
        if (audioMode !== "full" || !musicMaster) return;
        const barIdx = Math.floor(musicStep / 4) % chords.length;
        const noteInBar = musicStep % 4;
        const chord = chords[barIdx];
        const t = ctx.currentTime + 0.02;

        // Soft warm chord pad on beat 1 of each bar
        if (noteInBar === 0) {
            chord.pad.forEach((f, i) => {
                playMusicVoice(f, t + i * 0.04, 3.6, "sine", 0.028, lowpass);
            });
        }

        // Gentle crystalline sci-fi arpeggio note each beat
        const arpFreq = chord.arp[noteInBar];
        playMusicVoice(arpFreq, t, 1.35, "triangle", 0.022, lowpass);
        if (noteInBar === 2) {
            playMusicVoice(arpFreq * 2, t + 0.22, 0.9, "sine", 0.011, lowpass);
        }

        musicStep++;
    };

    triggerStep();
    musicTimer = setInterval(triggerStep, 920); // ~65 BPM relaxing space pulse
}

function stopAmbientMusic() {
    if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
    }
    if (!musicMaster || !audioCtx) return;
    const g = musicMaster;
    const d = musicDelay;
    musicMaster = null;
    musicDelay = null;

    const now = audioCtx.currentTime;
    g.gain.cancelScheduledValues(now);
    g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
    g.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    setTimeout(() => {
        try { g.disconnect(); } catch (e) {}
        if (d) { try { d.disconnect(); } catch (e) {} }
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
        playSfx("vigiliaHop");
        showToast("Áudio: SFX (Efeitos exclusivos)");
    } else {
        ensureAudioContext();
        startAmbientMusic();
        playSfx("complete");
        showToast("Áudio: FULL (SFX + Ambient Sci-Fi)");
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


/* ================= 07. LIVE GITHUB TELEMETRY FEED (CACHED API + FALLBACK) ================= */
const GH_USER = "mateusdossantoscavalheiro-sudo";
const GH_CACHE_KEY = "portfolio_gh_telemetry_v1";
const GH_CACHE_TTL_MS = 15 * 60 * 1000;

const ghLangColors = {
    Python: "#3776ab",
    "C#": "#68217a",
    JavaScript: "#f7df1e",
    HTML: "#e34f26",
    CSS: "#264de4",
    Java: "#ed8b00",
    "C++": "#00599c",
    TypeScript: "#3178c6",
    Shell: "#22c55e"
};

const ghFallbackData = {
    source: "SNAPSHOT",
    profile: {
        login: GH_USER,
        avatar_url: "",
        public_repos: 6,
        followers: 0
    },
    repos: [
        {
            name: "AETHER",
            html_url: "https://github.com/mateusdossantoscavalheiro-sudo/AETHER",
            description: "CMMS & Reliability suite integrated to VIGILIA via MQTT Sparkplug B with FMEA/RPN engine and MTBF/MTTR KPIs.",
            language: "Python",
            stargazers_count: 0,
            updated_at: "2026-12-28T00:00:00Z"
        },
        {
            name: "PRAXIS",
            html_url: "https://github.com/mateusdossantoscavalheiro-sudo/PRAXIS",
            description: "Closed-loop MES Level 3 with 20 Hz C# OT Engine, PackML supervision, Three.js 3D Digital Twin and OpenCV.",
            language: "C#",
            stargazers_count: 0,
            updated_at: "2026-12-26T00:00:00Z"
        },
        {
            name: "VIGILIA",
            html_url: "https://github.com/mateusdossantoscavalheiro-sudo/VIGILIA",
            description: "Industrial OT/IT telemetry platform using OPC UA, DIN-rail Edge Gateway, Sparkplug B Protobuf & Z-Score ML.",
            language: "Python",
            stargazers_count: 0,
            updated_at: "2026-12-22T00:00:00Z"
        },
        {
            name: "PRAESCIO",
            html_url: "https://github.com/mateusdossantoscavalheiro-sudo/PRAESCIO",
            description: "2D top-down industrial survival horror game integrating real-time behavioral telemetry and MLP Neural Net.",
            language: "Python",
            stargazers_count: 0,
            updated_at: "2026-12-10T00:00:00Z"
        }
    ],
    events: [
        { type: "PushEvent", repo: `${GH_USER}/Portifolio`, msg: "Modularized CSS/JS + v7.0 carbon editorial upgrade", date: "2026-12-28" },
        { type: "PushEvent", repo: `${GH_USER}/AETHER`, msg: "CMMS & FMEA suite integrated with VIGILIA UNS", date: "2026-12-27" },
        { type: "PushEvent", repo: `${GH_USER}/PRAXIS`, msg: "Closed-loop MES Level 3 & 3D Digital Twin", date: "2026-12-24" },
        { type: "PushEvent", repo: `${GH_USER}/VIGILIA`, msg: "OPC UA to Sparkplug B Protobuf telemetry bridge", date: "2026-12-20" }
    ]
};

function formatRelDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso.slice(0, 10);
    const ui = uiStrings[currentLang] || uiStrings.pt;
    return d.toLocaleDateString(ui.dateLocale || "pt-BR", { day: "2-digit", month: "short" });
}

function readGhCache() {
    try {
        const raw = localStorage.getItem(GH_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (Date.now() - parsed.savedAt < GH_CACHE_TTL_MS) return parsed.data;
    } catch (e) {}
    return null;
}

function writeGhCache(data) {
    try {
        localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
    } catch (e) {}
}

function renderGithubTelemetry(data) {
    window._lastGhData = data;
    const ui = uiStrings[currentLang] || uiStrings.pt;
    const kpiRepos = document.getElementById("gh-kpi-repos");
    const kpiStars = document.getElementById("gh-kpi-stars");
    const kpiFollowers = document.getElementById("gh-kpi-followers");
    const kpiLangs = document.getElementById("gh-kpi-langs");
    const statusEl = document.getElementById("gh-status-text");
    const avatarWrap = document.getElementById("gh-avatar-wrap");
    const langBar = document.getElementById("gh-lang-bar");
    const langLegend = document.getElementById("gh-lang-legend");
    const reposGrid = document.getElementById("gh-repos-grid");
    const eventsList = document.getElementById("gh-events-list");
    if (!reposGrid || !eventsList) return;

    const repos = Array.isArray(data.repos) ? data.repos : [];
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    const langCounts = {};
    repos.forEach(r => {
        if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    });
    const langEntries = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
    const totalLangRepos = langEntries.reduce((s, [, c]) => s + c, 0) || 1;

    if (kpiRepos) kpiRepos.textContent = String(data.profile?.public_repos ?? repos.length).padStart(2, "0");
    if (kpiStars) kpiStars.textContent = String(totalStars).padStart(2, "0");
    if (kpiFollowers) kpiFollowers.textContent = String(data.profile?.followers ?? 0).padStart(2, "0");
    if (kpiLangs) kpiLangs.textContent = String(langEntries.length).padStart(2, "0");
    if (statusEl) statusEl.textContent = data.source === "LIVE" ? "LIVE API" : "CACHED / SNAPSHOT";

    if (avatarWrap && data.profile?.avatar_url) {
        avatarWrap.innerHTML = `<img class="gh-avatar" src="${data.profile.avatar_url}" alt="${GH_USER}" loading="lazy" decoding="async">`;
    }

    if (langBar && langLegend) {
        langBar.innerHTML = langEntries.map(([lang, count]) => {
            const pct = (count / totalLangRepos) * 100;
            const col = ghLangColors[lang] || "var(--accent)";
            return `<div class="gh-lang-seg" style="width:${pct.toFixed(1)}%; background:${col};" title="${lang}: ${pct.toFixed(0)}%"></div>`;
        }).join("");

        langLegend.innerHTML = langEntries.slice(0, 5).map(([lang, count]) => {
            const pct = Math.round((count / totalLangRepos) * 100);
            const col = ghLangColors[lang] || "var(--accent)";
            return `<span class="gh-lang-item"><span class="gh-lang-dot" style="background:${col};"></span>${lang} ${pct}%</span>`;
        }).join("");
    }

    reposGrid.innerHTML = repos.slice(0, 6).map(r => {
        const col = ghLangColors[r.language] || "var(--accent)";
        const desc = r.description || ui.ghFallbackDesc || "Public repository.";
        return `
            <a href="${r.html_url}" target="_blank" rel="noopener noreferrer" class="gh-repo-card spotlight-card" onclick="playSfx('externalLink')">
                <div class="gh-repo-top">
                    <strong>${r.name}</strong>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </div>
                <p class="gh-repo-desc">${desc}</p>
                <div class="gh-repo-meta">
                    ${r.language ? `<span class="gh-lang-item"><span class="gh-lang-dot" style="background:${col};"></span>${r.language}</span>` : ""}
                    <span><i class="fa-regular fa-star"></i> ${r.stargazers_count || 0}</span>
                    <span>${formatRelDate(r.updated_at)}</span>
                </div>
            </a>
        `;
    }).join("");

    const evs = Array.isArray(data.events) ? data.events : [];
    eventsList.innerHTML = evs.slice(0, 6).map(ev => {
        const shortRepo = (ev.repo || "").split("/").pop() || ev.repo;
        return `
            <div class="gh-event-row">
                <strong>[${shortRepo}]</strong> ${ev.msg}
                <div style="color:#64748b; font-size:0.62rem;">${ev.type} · ${ev.date}</div>
            </div>
        `;
    }).join("");
}

async function fetchGithubTelemetry(forceRefresh = false) {
    const btn = document.getElementById("gh-refresh-btn");
    if (forceRefresh) playSfx("ghRefresh");

    if (!forceRefresh) {
        const cached = readGhCache();
        if (cached) {
            renderGithubTelemetry(cached);
            return;
        }
    }

    if (btn) btn.classList.add("is-loading");
    try {
        const [profRes, reposRes, eventsRes] = await Promise.all([
            fetch(`https://api.github.com/users/${GH_USER}`),
            fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=10`),
            fetch(`https://api.github.com/users/${GH_USER}/events/public?per_page=8`)
        ]);

        if (!profRes.ok || !reposRes.ok) throw new Error("GitHub API rate limit or offline");
        const profile = await profRes.json();
        const reposRaw = await reposRes.json();
        const eventsRaw = eventsRes.ok ? await eventsRes.json() : [];

        const repos = (Array.isArray(reposRaw) ? reposRaw : [])
            .filter(r => !r.fork)
            .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

        const events = (Array.isArray(eventsRaw) ? eventsRaw : []).slice(0, 6).map(ev => {
            let msg = ev.type.replace("Event", "");
            if (ev.type === "PushEvent" && ev.payload?.commits?.length) {
                msg = ev.payload.commits[0].message.split("\n")[0].slice(0, 68);
            } else if (ev.type === "CreateEvent") {
                msg = `Created ${ev.payload?.ref_type || "branch"} ${ev.payload?.ref || ""}`;
            } else if (ev.type === "ReleaseEvent") {
                msg = `Published release ${ev.payload?.release?.tag_name || ""}`;
            }
            return {
                type: ev.type,
                repo: ev.repo?.name || "",
                msg,
                date: (ev.created_at || "").slice(0, 10)
            };
        });

        const payload = {
            source: "LIVE",
            profile,
            repos: repos.length ? repos : ghFallbackData.repos,
            events: events.length ? events : ghFallbackData.events
        };
        writeGhCache(payload);
        renderGithubTelemetry(payload);
        if (forceRefresh) {
            const ui = uiStrings[currentLang] || uiStrings.en;
            playSfx("ok");
            showToast(ui.ghSyncedToast || "GitHub Live synced!");
        }
    } catch (e) {
        renderGithubTelemetry(ghFallbackData);
        if (forceRefresh) {
            const ui = uiStrings[currentLang] || uiStrings.en;
            showToast(ui.ghOfflineToast || "API unavailable — showing local snapshot.");
        }
    } finally {
        if (btn) btn.classList.remove("is-loading");
    }
}

function initGithubFeed() {
    renderGithubTelemetry(ghFallbackData);
    fetchGithubTelemetry(false);
}

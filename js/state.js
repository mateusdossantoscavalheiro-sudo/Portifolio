const flagMap = { pt: "br", en: "us", es: "es", de: "de" };
const accentsOrder = ["volt", "cyan", "amber", "blue", "crimson", "emerald", "violet", "gold"];

let currentLang = "pt";
let currentAccent = "volt";
let welcomeIndex = 0;
let scrambleTimer = null;
let welcomeAutoTimer = null;
let fabAutoCloseTimer = null;

let activeProjectCat = "all";
let activeProjectView = "grid";
let cardImageIndices = {};

let activeAwardId = "grand_prix_senai_2026";
let awardConfettiAnim = null;

let activeSkillFilter = "all";
let skillSearchQuery = "";
let selectedSkillName = "";

let carouselInterval = null;
let currentCarouselImages = [];
let currentCarouselIndex = 0;

/* Cached Runtime Tokens (eliminates getComputedStyle inside 60fps rAF loops) */
let cachedAccentColor = "#c8ff00";
let cachedIsDark = true;
let prefersReducedMotion = false;
let canHoverSpotlight = true;
let bootCompleted = false;


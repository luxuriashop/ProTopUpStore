// =======================================================
// GOOGLE SHEET LIVE API URL
// =======================================================
const SHEET_API_URL = "https://script.google.com/macros/s/AKfycbzZogmbI24wB2gd0-kjfXcmg-xhWPdvvrKvv-nVVaMNHQIWfFVZ31L9fK7kpnvuMTQ/exec";

let PAYMENT_LINKS = {
  1900: "",
  3800: "",
  7500: "",
  10000: ""
};

// Optional: Kisi festival ko test karne ke liye yahan uska key likh sakte hain (e.g. "diwali", "holi", "christmas")
// Auto date-based mode ke liye isko empty "" hi rehne dein!
let FORCE_FESTIVAL = localStorage.getItem("protopup_fest") || "";
let lastFestKey = null;
let lastPacksHash = "";

// =======================================================
// AUTOMATED INDIAN FESTIVAL THEMING SYSTEM (AUTO YEAR/MONTH/DATE)
// =======================================================
const FESTIVAL_THEMES = {
  newyear: {
    icon: "🎉",
    text: "Happy New Year! Naye saal ki shuruaat top-up offers ke saath!",
    badge: "NEW YEAR",
    accent: "#ffd166",
    secondary: "#06d6a0",
    glow: "rgba(255, 209, 102, 0.35)",
    bg: "radial-gradient(circle at top right, #1b2845, #0a0d14 55%)",
    particles: ["#ffd166", "#06d6a0", "#ef476f", "#ffffff"],
    particleType: "confetti"
  },
  sankranti: {
    icon: "🪁",
    text: "Happy Makar Sankranti & Pongal! Til-gul ghya, god god bola!",
    badge: "SANKRANTI",
    accent: "#ff9f1c",
    secondary: "#2ec4b6",
    glow: "rgba(255, 159, 28, 0.35)",
    bg: "radial-gradient(circle at top right, #2c1e16, #0a0d14 55%)",
    particles: ["#ff9f1c", "#ffbf69", "#2ec4b6", "#ff595e"],
    particleType: "confetti"
  },
  republic: {
    icon: "🇮🇳",
    text: "Happy Republic Day! Proud to be Indian Gamers!",
    badge: "26 JAN",
    accent: "#ff9933",
    secondary: "#138808",
    glow: "rgba(255, 153, 51, 0.35)",
    bg: "radial-gradient(circle at top right, #1d2b24, #0a0d14 55%)",
    particles: ["#ff9933", "#ffffff", "#138808"],
    particleType: "confetti"
  },
  shivratri: {
    icon: "🕉️",
    text: "Har Har Mahadev! Happy Maha Shivratri!",
    badge: "SHIVRATRI",
    accent: "#a29bfe",
    secondary: "#6c5ce7",
    glow: "rgba(162, 155, 254, 0.35)",
    bg: "radial-gradient(circle at top right, #1e183a, #0a0d14 55%)",
    particles: ["#a29bfe", "#dfe6e9", "#74b9ff"],
    particleType: "sparkle"
  },
  holi: {
    icon: "🎨",
    text: "Happy Holi! Rang barse aur UC/Diamonds bhi!",
    badge: "HOLI SPECIAL",
    accent: "#ff2e93",
    secondary: "#00e5ff",
    glow: "rgba(255, 46, 147, 0.38)",
    bg: "radial-gradient(circle at top right, #2d1436, #0a0d14 55%)",
    particles: ["#ff2e93", "#00e5ff", "#ffde00", "#70ff00", "#ff6d00"],
    particleType: "gulal"
  },
  eid: {
    icon: "🌙",
    text: "Eid Mubarak! Khushiyon aur rewards se bhari Eid!",
    badge: "EID MUBARAK",
    accent: "#2ed573",
    secondary: "#ffd166",
    glow: "rgba(46, 213, 115, 0.35)",
    bg: "radial-gradient(circle at top right, #102a22, #0a0d14 55%)",
    particles: ["#ffd166", "#2ed573", "#ffffff"],
    particleType: "sparkle"
  },
  independence: {
    icon: "🇮🇳",
    text: "Happy Independence Day! Azadi Special Gaming Season!",
    badge: "15 AUG",
    accent: "#ff9933",
    secondary: "#138808",
    glow: "rgba(255, 153, 51, 0.35)",
    bg: "radial-gradient(circle at top right, #162920, #0a0d14 55%)",
    particles: ["#ff9933", "#ffffff", "#138808"],
    particleType: "confetti"
  },
  rakhi: {
    icon: "🧵",
    text: "Happy Raksha Bandhan! Khushiyon ka tyohaar!",
    badge: "RAKHI",
    accent: "#ff6b6b",
    secondary: "#feca57",
    glow: "rgba(255, 107, 107, 0.35)",
    bg: "radial-gradient(circle at top right, #2e1923, #0a0d14 55%)",
    particles: ["#ff6b6b", "#feca57", "#ff9ff3"],
    particleType: "sparkle"
  },
  janmashtami: {
    icon: "🦚",
    text: "Happy Janmashtami! Radhe Radhe!",
    badge: "JANMASHTAMI",
    accent: "#00d2d3",
    secondary: "#feca57",
    glow: "rgba(0, 210, 211, 0.35)",
    bg: "radial-gradient(circle at top right, #10263a, #0a0d14 55%)",
    particles: ["#00d2d3", "#feca57", "#54a0ff"],
    particleType: "sparkle"
  },
  ganesh: {
    icon: "🙏",
    text: "Ganpati Bappa Morya! Happy Ganesh Chaturthi!",
    badge: "FESTIVE",
    accent: "#ff7f50",
    secondary: "#ffd166",
    glow: "rgba(255, 127, 80, 0.38)",
    bg: "radial-gradient(circle at top right, #331914, #0a0d14 55%)",
    particles: ["#ff7f50", "#ffd166", "#ff4757"],
    particleType: "sparkle"
  },
  navratri: {
    icon: "🪔",
    text: "Happy Navratri & Dussehra! Shubh Festive Season!",
    badge: "NAVRATRI",
    accent: "#ff4757",
    secondary: "#ffa502",
    glow: "rgba(255, 71, 87, 0.38)",
    bg: "radial-gradient(circle at top right, #321324, #0a0d14 55%)",
    particles: ["#ff4757", "#ffa502", "#ffd32a"],
    particleType: "sparkle"
  },
  diwali: {
    icon: "🪔",
    text: "Happy Diwali! Roshni aur dhamakedaar offers ka tyohaar!",
    badge: "DIWALI SPECIAL",
    accent: "#ffb703",
    secondary: "#fb8500",
    glow: "rgba(255, 183, 3, 0.42)",
    bg: "radial-gradient(circle at top right, #38210d, #0a0d14 55%)",
    particles: ["#ffb703", "#ffd166", "#fb8500", "#ff4757"],
    particleType: "sparkle"
  },
  christmas: {
    icon: "🎄",
    text: "Merry Christmas! Winter Gaming Season is Live!",
    badge: "XMAS SPECIAL",
    accent: "#ff4757",
    secondary: "#2ed573",
    glow: "rgba(255, 71, 87, 0.35)",
    bg: "radial-gradient(circle at top right, #1b2838, #0a0d14 55%)",
    particles: ["#ffffff", "#dff9fb", "#ff4757", "#2ed573"],
    particleType: "snow"
  }
};

// Multi-year variable festival dates (MM-DD format) so it works automatically across years
const LUNAR_FESTIVAL_DATES = {
  2026: {
    shivratri: ["02-15"],
    holi: ["03-03", "03-04"],
    eid: ["03-20", "03-21"],
    rakhi: ["08-28"],
    janmashtami: ["09-04"],
    ganesh: ["09-14", "09-15"],
    navratri: ["10-11", "10-19", "10-20"],
    diwali: ["11-06", "11-07", "11-08", "11-09"]
  },
  2027: {
    shivratri: ["03-06"],
    holi: ["03-22", "03-23"],
    eid: ["03-09", "03-10"],
    rakhi: ["08-17"],
    janmashtami: ["08-25"],
    ganesh: ["09-04", "09-05"],
    navratri: ["09-30", "10-08", "10-09"],
    diwali: ["10-27", "10-28", "10-29", "10-30"]
  },
  2028: {
    shivratri: ["02-23"],
    holi: ["03-11", "03-12"],
    eid: ["02-26", "02-27"],
    rakhi: ["08-05"],
    janmashtami: ["08-12"],
    ganesh: ["08-23", "08-24"],
    navratri: ["09-19", "09-27", "09-28"],
    diwali: ["10-15", "10-16", "10-17", "10-18"]
  },
  2029: {
    shivratri: ["02-11"],
    holi: ["02-28", "03-01"],
    eid: ["02-14", "02-15"],
    rakhi: ["08-23"],
    janmashtami: ["09-01"],
    ganesh: ["09-11", "09-12"],
    navratri: ["10-08", "10-16", "10-17"],
    diwali: ["11-03", "11-04", "11-05", "11-06"]
  },
  2030: {
    shivratri: ["03-02"],
    holi: ["03-19", "03-20"],
    eid: ["02-04", "02-05"],
    rakhi: ["08-12"],
    janmashtami: ["08-21"],
    ganesh: ["09-01", "09-02"],
    navratri: ["09-27", "10-05", "10-06"],
    diwali: ["10-24", "10-25", "10-26", "10-27"]
  }
};

function detectActiveFestival() {
  if (FORCE_FESTIVAL && FESTIVAL_THEMES[FORCE_FESTIVAL]) {
    return FORCE_FESTIVAL;
  }

  const now = new Date();
  const year = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const mmdd = `${mm}-${dd}`;

  // Update footer year automatically
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = year;

  // Fixed annual date windows
  if (["12-31", "01-01", "01-02", "01-03"].includes(mmdd)) return "newyear";
  if (["01-13", "01-14", "01-15"].includes(mmdd)) return "sankranti";
  if (["01-25", "01-26"].includes(mmdd)) return "republic";
  if (["08-14", "08-15"].includes(mmdd)) return "independence";
  if (["12-24", "12-25", "12-26"].includes(mmdd)) return "christmas";

  // Variable lunar festival dates for current year
  const yearSchedule = LUNAR_FESTIVAL_DATES[year];
  if (yearSchedule) {
    for (const [festKey, dates] of Object.entries(yearSchedule)) {
      if (dates.includes(mmdd)) return festKey;
    }
  }

  return null;
}

function applyFestiveTheme() {
  const activeKey = detectActiveFestival();
  const banner = document.getElementById("festiveBanner");
  const root = document.documentElement;

  if (!activeKey) {
    if (banner) banner.classList.add("hidden");
    root.style.setProperty("--accent", "#ff9f1c");
    root.style.setProperty("--accent-secondary", "#ff3b5c");
    root.style.setProperty("--accent-glow", "rgba(255, 159, 28, 0.35)");
    root.style.setProperty("--bg-gradient", "radial-gradient(circle at top right, #182238, #0a0d14 55%)");
    return;
  }

  const theme = FESTIVAL_THEMES[activeKey];
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-secondary", theme.secondary);
  root.style.setProperty("--accent-glow", theme.glow);
  root.style.setProperty("--bg-gradient", theme.bg);

  // Show festive banner
  document.getElementById("festiveIcon").textContent = theme.icon;
  document.getElementById("festiveText").textContent = theme.text;
  document.getElementById("festiveBadge").textContent = theme.badge;
  if (banner) banner.classList.remove("hidden");

  // Start lightweight festive canvas animation
  startFestiveParticles(theme.particles, theme.particleType);
}

let particleRAF = null;
function startFestiveParticles(colors, type) {
  const canvas = document.getElementById("festiveCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);
  if (particleRAF) cancelAnimationFrame(particleRAF);

  const count = window.innerWidth < 600 ? 22 : 38;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: type === "gulal" ? Math.random() * 5 + 2 : Math.random() * 3.5 + 1.5,
    dx: (Math.random() - 0.5) * 0.7,
    dy: type === "sparkle" ? Math.random() * 0.5 + 0.2 : Math.random() * 1.1 + 0.4,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: Math.random() * 0.65 + 0.25
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (type === "confetti") {
        ctx.fillRect(p.x, p.y, p.r * 2.2, p.r);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      p.x += p.dx;
      p.y += p.dy;

      if (p.y > canvas.height + 10) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x > canvas.width + 10) p.x = -10;
      if (p.x < -10) p.x = canvas.width + 10;
    }
    particleRAF = requestAnimationFrame(animate);
  }
  animate();
}

// =======================================================
// PRICING & PACKS DATA
// =======================================================
const GAMES_DATA = {
  bgmi: {
    name: "BGMI",
    uidHeading: "Enter BGMI User ID",
    packHeading: "Select UC Pack",
    uidHint: "Apne BGMI profile mein jakar left side se numeric Character ID copy karein.",
    packs: [
      {
        id: "bgmi-1900",
        price: 1900,
        mainText: "3600 UC",
        bonusText: "+ 500 Bonus UC",
        isBestDeal: false,
        hook: ""
      },
      {
        id: "bgmi-3800",
        price: 3800,
        mainText: "7700 UC",
        bonusText: "+ 500 Bonus UC",
        isBestDeal: true,
        hook: "Most Popular • Maximum Value Offer!"
      },
      {
        id: "bgmi-7500",
        price: 7500,
        mainText: "16,200 UC",
        bonusText: "+ 500 Bonus UC",
        isBestDeal: false,
        hook: ""
      },
      {
        id: "bgmi-10000",
        price: 10000,
        mainText: "16,000 UC",
        bonusText: "+ 5600 Bonus UC",
        isBestDeal: false,
        hook: ""
      }
    ]
  },
  freefire: {
    name: "Free Fire",
    uidHeading: "Enter Free Fire User ID",
    packHeading: "Select Diamonds Pack",
    uidHint: "Apne Free Fire profile name ke neeche se numeric Player UID copy karein.",
    packs: [
      {
        id: "ff-1900",
        price: 1900,
        mainText: "3600 Diamonds",
        bonusText: "+ 500 Bonus",
        isBestDeal: false,
        hook: ""
      },
      {
        id: "ff-3800",
        price: 3800,
        mainText: "7700 Diamonds",
        bonusText: "+ 500 Bonus",
        isBestDeal: true,
        hook: "Most Popular • Best Value Deal!"
      },
      {
        id: "ff-7500",
        price: 7500,
        mainText: "16,200 Diamonds",
        bonusText: "+ 500 Bonus",
        isBestDeal: false,
        hook: ""
      },
      {
        id: "ff-10000",
        price: 10000,
        mainText: "16,000 Diamonds",
        bonusText: "+ 5600 Bonus",
        isBestDeal: false,
        hook: ""
      }
    ]
  }
};

// Default state (BGMI selected + ₹3800 best deal pre-selected)
let currentGame = "bgmi";
let selectedPrice = 3800;

// =======================================================
// LIVE GOOGLE SHEET SYNC (doGet)
// =======================================================
async function syncFromBot(force = false) {
  try {
    const res = await fetch(`${SHEET_API_URL}?t=${Date.now()}`, {
      cache: "no-store"
    });
    const data = await res.json();

    PAYMENT_LINKS = data.paymentLinks || {};

    // Sirf tabhi theme update karo jab festival sach mein change hua ho
    const newFest = typeof data.forceFestival === "string" ? data.forceFestival : "";
    if (force || newFest !== lastFestKey) {
      lastFestKey = newFest;
      FORCE_FESTIVAL = newFest;
      localStorage.setItem("protopup_fest", newFest);
      applyFestiveTheme();
    }

    // Sirf tabhi packs re-render karo jab packs badle hon
    if (Array.isArray(data.packs)) {
      const newHash = JSON.stringify(data.packs);
      if (force || newHash !== lastPacksHash) {
        lastPacksHash = newHash;
        GAMES_DATA.bgmi.packs = data.packs.filter(p => p.game === "bgmi");
        GAMES_DATA.freefire.packs = data.packs.filter(p => p.game === "freefire");
        renderPacks();
      }
    }
  } catch (err) {
    console.warn("Live sync retry:", err);
  }
}

function switchGame(gameKey) {
  currentGame = gameKey;
  const game = GAMES_DATA[gameKey];

  document.querySelectorAll(".game-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.game === gameKey);
  });

  document.getElementById("uid-heading").textContent = game.uidHeading;
  document.getElementById("pack-heading").textContent = game.packHeading;
  document.getElementById("uid-hint").textContent = game.uidHint;

  renderPacks();
}

function renderPacks() {
  const grid = document.getElementById("packsGrid");
  const packs = GAMES_DATA[currentGame].packs;

  if (!packs.some(p => Number(p.price) === Number(selectedPrice)) && packs.length) {
    selectedPrice = Number(packs[0].price);
  }

  // Game ke hisaab se automatic PNG icon set hoga (Future packs ke liye bhi)
  const currencyIcon = currentGame === "freefire" ? "images/diamond.png" : "images/uc.png";
  const iconAlt = currentGame === "freefire" ? "Diamonds" : "UC";

  grid.innerHTML = packs
    .map((pack) => {
      const isSelected = Number(pack.price) === Number(selectedPrice) ? "selected" : "";
      const bestDealClass = pack.isBestDeal ? "best-deal" : "";
      const badgeHTML = pack.isBestDeal
        ? `<div class="deal-badge">🔥 BEST DEAL</div>`
        : "";
      const hookHTML = pack.hook
        ? `<div class="pack-hook">${pack.hook}</div>`
        : "";

      return `
        <div class="pack-card ${bestDealClass} ${isSelected}" onclick="selectPack(${pack.price})">
          ${badgeHTML}
          <div>
            <div class="pack-title">
              <img src="${currencyIcon}" alt="${iconAlt}" class="currency-icon" />
              <span>${pack.mainText}</span>
            </div>
            <div class="pack-bonus">${pack.bonusText}</div>
            ${hookHTML}
          </div>
          <div class="pack-price">₹${Number(pack.price).toLocaleString("en-IN")}</div>
        </div>
      `;
    })
    .join("");

  updateSummary();
}

function selectPack(price) {
  selectedPrice = Number(price);
  renderPacks();
}

function updateSummary() {
  const pack = GAMES_DATA[currentGame].packs.find((p) => Number(p.price) === Number(selectedPrice));
  const summaryEl = document.getElementById("selectedPackText");
  if (pack) {
    summaryEl.textContent = `${pack.mainText} ${pack.bonusText} — ₹${Number(pack.price).toLocaleString("en-IN")}`;
  }
}

async function handleBuyNow() {
  const uidInput = document.getElementById("playerUid");
  const errorEl = document.getElementById("uid-error");
  const uid = uidInput.value.trim();

  if (!uid) {
    errorEl.textContent = "Please apna Player User ID enter karein.";
    uidInput.focus();
    return;
  }

  errorEl.textContent = "";

  const pack = GAMES_DATA[currentGame].packs.find((p) => Number(p.price) === Number(selectedPrice));
  let paymentUrl = (PAYMENT_LINKS[String(selectedPrice)] || "").trim();

  // Sirf tabhi wait karo jab background sync se link abhi tak na aayi ho
  if (!paymentUrl || paymentUrl.includes("your-payment-link")) {
    await syncFromBot(true);
    paymentUrl = (PAYMENT_LINKS[String(selectedPrice)] || "").trim();
  }

  if (!paymentUrl || paymentUrl.includes("your-payment-link")) {
    alert(`Payment link for ₹${selectedPrice} abhi Google Sheet mein set nahi hui hai.`);
    return;
  }

  // Tracking ko background mein bhejo (redirect ko bilkul block nahi karega)
  if (pack) {
    fetch(SHEET_API_URL, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "trackPurchase",
        packId: pack.id || `${currentGame}-${pack.price}`,
        game: currentGame,
        price: pack.price,
        packName: `${GAMES_DATA[currentGame].name} ${pack.mainText} (₹${pack.price})`
      })
    }).catch(() => {});
  }

  // Turant redirect!
  window.location.href = paymentUrl;
}

// Initialize store + automated festive theme + live sync
applyFestiveTheme();
renderPacks();
syncFromBot(true);
setInterval(() => syncFromBot(false), 1500);

// Jab customer Buy Now se wapas BACK aaye tab turant fresh data lao
window.addEventListener("pageshow", () => {
  syncFromBot(true);
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    syncFromBot(true);
  }
});

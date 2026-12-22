// Infinite Practice — ADHD-friendly Progression, Mastery, Audio & Visual Rewards
// Persisted in localStorage with JSON Export/Import backup.

const STORAGE_KEY = "infinite_practice_progress_v1";
export const DAILY_GOAL = 20;

export const TIERS = [
  { name: "Initiate", min: 0, color: "#00e676", glow: "rgba(0, 230, 118, 0.5)" },
  { name: "Skirmisher", min: 25, color: "#2979ff", glow: "rgba(41, 121, 255, 0.55)" },
  { name: "Vanguard", min: 100, color: "#aa44ff", glow: "rgba(170, 68, 255, 0.55)" },
  { name: "Savage", min: 250, color: "#ffab00", glow: "rgba(255, 171, 0, 0.6)" },
  { name: "Merciless", min: 500, color: "#ff1a8c", glow: "rgba(255, 26, 140, 0.6)" },
  { name: "Extinction", min: 1000, color: "#ff0018", glow: "rgba(255, 0, 24, 0.7)" }
];

// =========================================================
// HALO-INSPIRED CAREER RANK PROGRESSION (270 RANKS + HERO)
// =========================================================
export const CAREER_TIERS = [
  { id: "emerald", name: "Emerald", startXp: 0, endXp: 100000, primary: "#009e52", secondary: "#00e676", bg: "rgba(0, 110, 56, 0.44)", border: "rgba(0, 196, 102, 0.8)" },
  { id: "azure", name: "Azure", startXp: 100000, endXp: 250000, primary: "#0044cc", secondary: "#2979ff", bg: "rgba(0, 48, 155, 0.48)", border: "rgba(41, 121, 255, 0.85)" },
  { id: "violet", name: "Violet", startXp: 250000, endXp: 450000, primary: "#6a1b9a", secondary: "#aa44ff", bg: "rgba(82, 20, 145, 0.48)", border: "rgba(170, 68, 255, 0.85)" },
  { id: "amber", name: "Amber", startXp: 450000, endXp: 700000, primary: "#cc6600", secondary: "#ffab00", bg: "rgba(165, 85, 0, 0.46)", border: "rgba(255, 171, 0, 0.85)" },
  { id: "magenta", name: "Magenta", startXp: 700000, endXp: 1000000, primary: "#b8005c", secondary: "#ff1a8c", bg: "rgba(150, 0, 76, 0.48)", border: "rgba(255, 26, 140, 0.85)" },
  { id: "crimson", name: "Crimson", startXp: 1000000, endXp: 1400000, primary: "#a8000e", secondary: "#ff0018", bg: "rgba(145, 0, 12, 0.58)", border: "rgba(255, 0, 24, 0.9)" }
];

const CAREER_RANK_NAMES = [
  "Initiate", "Proficient", "Adept",
  "Skirmisher", "Gladiator", "Myrmidon", "Vanguard", "Centurion",
  "Feral", "Savage", "Ferocious", "Ravager", "Ruthless", "Merciless",
  "Predator", "Relentless", "Deadly", "Lethal", "Cataclysmic", "Extinction"
];

const MODULE_TIER_BONUS = {
  Initiate: 0,
  Skirmisher: 250,
  Vanguard: 1000,
  Savage: 2500,
  Merciless: 5000,
  Extinction: 10000
};

const TIER_RANK_GROUPS = [
  { tier: CAREER_TIERS[0], ranks: [0, 1, 2] },       // Bronze: Initiate, Proficient, Adept
  { tier: CAREER_TIERS[1], ranks: [3, 4, 5] },       // Silver: Skirmisher, Gladiator, Myrmidon
  { tier: CAREER_TIERS[2], ranks: [6, 7, 8] },       // Gold: Vanguard, Centurion, Feral
  { tier: CAREER_TIERS[3], ranks: [9, 10, 11, 12] }, // Platinum: Savage, Ferocious, Ravager, Ruthless
  { tier: CAREER_TIERS[4], ranks: [13, 14, 15] },    // Diamond: Merciless, Predator, Relentless
  { tier: CAREER_TIERS[5], ranks: [16, 17, 18, 19] } // Onyx: Deadly, Lethal, Cataclysmic, Extinction
];

export const ALL_CAREER_RANKS = (() => {
  const list = [];
  let globalIdx = 0;
  for (const group of TIER_RANK_GROUPS) {
    const { tier, ranks } = group;
    const totalGrades = ranks.length * 3;
    const span = tier.endXp - tier.startXp;
    const perGrade = span / totalGrades;
    for (let i = 0; i < ranks.length; i++) {
      const r = ranks[i];
      for (let g = 1; g <= 3; g++) {
        const subIdx = i * 3 + (g - 1);
        const minXp = Math.round(tier.startXp + subIdx * perGrade);
        const maxXp = Math.round(tier.startXp + (subIdx + 1) * perGrade);
        list.push({
          index: globalIdx++,
          tier,
          rankIndex: r,
          rankName: CAREER_RANK_NAMES[r],
          grade: g,
          label: CAREER_RANK_NAMES[r],
          subLabel: `Grade ${g}`,
          minXp,
          maxXp
        });
      }
    }
  }
  return list;
})();

export function getCareerStats(progress, allModules = []) {
  let masteryBonus = 0;
  let bronzePlusCount = 0;
  for (const mod of Object.values(progress.modules || {})) {
    const t = getTierInfo(mod.solved || 0).current.name;
    masteryBonus += MODULE_TIER_BONUS[t] || 0;
    if (t !== "Initiate") bronzePlusCount++;
  }
  const sweeps = getSectionSweeps(progress, allModules);
  masteryBonus += sweeps.sweepBonusXp;
  const careerXp = (progress.xp || 0) + masteryBonus;
  let current = ALL_CAREER_RANKS[0];
  for (let i = ALL_CAREER_RANKS.length - 1; i >= 0; i--) {
    if (careerXp >= ALL_CAREER_RANKS[i].minXp) {
      current = ALL_CAREER_RANKS[i];
      break;
    }
  }
  const next = ALL_CAREER_RANKS[current.index + 1] || null;
  const span = next ? (current.maxXp - current.minXp) : 1;
  const pct = next ? Math.min(100, Math.max(0, Math.round(((careerXp - current.minXp) / span) * 100))) : 100;
  return {
    careerXp,
    masteryBonus,
    bronzePlusCount,
    sweeps,
    current,
    next,
    pct
  };
}

export function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function defaultState() {
  return {
    version: 1,
    xp: 0,
    totalSolved: 0,
    totalAttempted: 0,
    bestStreak: 0,
    soundEnabled: true,
    days: {},
    dailyModules: {},
    modules: {}
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      ...defaultState(),
      ...parsed,
      days: parsed.days && typeof parsed.days === "object" ? parsed.days : {},
      dailyModules: parsed.dailyModules && typeof parsed.dailyModules === "object" ? parsed.dailyModules : {},
      modules: parsed.modules && typeof parsed.modules === "object" ? parsed.modules : {}
    };
  } catch {
    return defaultState();
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

// Level curve: Lvl 1 = 0..99 XP, Lvl 2 = 100..249, Lvl 3 = 250..449, etc.
export function getLevelInfo(xp) {
  let level = 1;
  let floor = 0;
  while (true) {
    const span = 100 + (level - 1) * 50;
    if (xp < floor + span) {
      return {
        level,
        currentInLevel: xp - floor,
        neededForNext: span,
        pct: Math.min(100, Math.round(((xp - floor) / span) * 100))
      };
    }
    floor += span;
    level++;
  }
}

export function getComboMultiplier(streak) {
  if (streak >= 10) return 3;
  if (streak >= 6) return 2;
  if (streak >= 3) return 1.5;
  return 1;
}

export function getVarietyMultiplier(uniqueModulesToday) {
  if (uniqueModulesToday >= 5) return 1.75;
  if (uniqueModulesToday === 4) return 1.5;
  if (uniqueModulesToday === 3) return 1.3;
  if (uniqueModulesToday === 2) return 1.15;
  return 1;
}

export function getFocusEfficiency(modTodayCountBefore) {
  if (modTodayCountBefore >= 50) return 0.35;
  if (modTodayCountBefore >= 25) return 0.6;
  return 1;
}

const SECTION_SWEEP_BONUS = {
  beginner: 5000,
  numberSense: 5000,
  advanced: 7500
};

export function getSectionSweeps(progress, allModules = []) {
  const byCat = { beginner: [], numberSense: [], advanced: [] };
  for (const m of allModules) {
    if (byCat[m.category]) byCat[m.category].push(m.id);
  }
  const swept = [];
  let sweepBonusXp = 0;
  for (const [cat, ids] of Object.entries(byCat)) {
    if (ids.length === 0) continue;
    const allBronze = ids.every(id => (progress.modules?.[id]?.solved || 0) >= 25);
    if (allBronze) {
      swept.push(cat);
      sweepBonusXp += SECTION_SWEEP_BONUS[cat] || 5000;
    }
  }
  const auraMult = 1 + swept.length * 0.1;
  return { swept, sweepBonusXp, auraMult };
}

export function getTierInfo(solved = 0) {
  let current = TIERS[0];
  let next = TIERS[1];
  for (let i = 0; i < TIERS.length; i++) {
    if (solved >= TIERS[i].min) {
      current = TIERS[i];
      next = TIERS[i + 1] || null;
    }
  }
  const prevMin = current.min;
  const pct = next ? Math.min(100, Math.round(((solved - prevMin) / (next.min - prevMin)) * 100)) : 100;
  return { current, next, pct, remaining: next ? next.min - solved : 0 };
}

export function getDailyStreak(days) {
  let streak = 0;
  const d = new Date();
  const tk = todayKey(d);
  if (!days[tk]) {
    d.setDate(d.getDate() - 1);
  }
  while (true) {
    const k = todayKey(d);
    if ((days[k] || 0) > 0) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getClosestMilestone(allModules, progress) {
  let best = null;
  for (const mod of allModules) {
    const solved = progress.modules[mod.id]?.solved || 0;
    const tier = getTierInfo(solved);
    if (!tier.next) continue;
    if (!best || tier.remaining < best.remaining) {
      best = {
        moduleId: mod.id,
        label: mod.label,
        remaining: tier.remaining,
        nextTier: tier.next.name
      };
    }
  }
  return best;
}

// =========================================================
// WEB AUDIO SYNTHESIZER (NO EXTERNAL AUDIO FILES)
// =========================================================
let audioCtx = null;
function getAudio() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(enabled, type, streak = 1) {
  if (!enabled) return;
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (type === "correct") {
    const step = Math.min(streak, 12);
    const freq = 440 * Math.pow(2, step / 18);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.09);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  } else if (type === "milestone") {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      const t = now + idx * 0.065;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  } else if (type === "incorrect") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }
}

// =========================================================
// COSMIC STARBURST PARTICLE OVERLAY (INSPIRED BY IMAGE 2)
// =========================================================
export function triggerStarburst() {
  if (typeof document === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "9999";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const colors = ["#c084fc", "#facc15", "#38bdf8", "#34d399", "#f472b6"];
  const cx = canvas.width / 2;
  const cy = canvas.height * 0.35;
  const particles = Array.from({ length: 38 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.5 + Math.random() * 6.5;
    return {
      x: cx + (Math.random() - 0.5) * 40,
      y: cy + (Math.random() - 0.5) * 20,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.2,
      size: 2 + Math.random() * 3.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    };
  });

  let frame = 0;
  function tick() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.alpha -= 0.022;
      if (p.alpha > 0) {
        alive = true;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (alive && frame < 70) {
      requestAnimationFrame(tick);
    } else {
      canvas.remove();
    }
  }
  requestAnimationFrame(tick);
}

// =========================================================
// LED DOT-MATRIX RENDERER (INSPIRED BY WEB_RAYLIB SHELL + IMAGE 1)
// =========================================================
// 5x5 center-outward spiral order (25 LEDs) so every rep lights up more of the grid
const SPIRAL_5X5 = [
  12,
  7, 8, 13, 18, 17, 16, 11, 6,
  2, 3, 4, 9, 14, 19, 24, 23, 22, 21, 20, 15, 10, 5, 0, 1
];

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function createProgressionUI({ React, jsx, jsxs, LinkComponent }) {
  const { useState, useEffect, useRef } = React;

  // Unified 5x5 Module LED Matrix (shown BOTH on the Home card AND inside the Practice HUD):
  // - 0..24 reps: lights up 1 LED per rep from the center outward in a spiral.
  // - 25+ reps: all 25 LEDs are lit and evolve into infinite animated patterns as reps grow over years!
  function ModuleLedMatrix({ solved = 0, size = 44 }) {
    const canvasRef = useRef(null);
    const tier = getTierInfo(solved);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const cols = 5, rows = 5;
      const w = canvas.width, h = canvas.height;
      const pad = Math.round(w * 0.16);
      const stepX = (w - pad * 2) / (cols - 1);
      const stepY = (h - pad * 2) / (rows - 1);
      const dotR = w >= 48 ? 2.8 : 2.3;
      const isPatternMode = solved >= 25;
      const litCount = Math.min(25, solved);
      const litSet = new Set(SPIRAL_5X5.slice(0, litCount));

      // Infinite pattern parameters derived from solved count for years of evolution
      const epoch = Math.floor(Math.max(0, solved - 25) / 50);
      const subProgress = Math.max(0, solved - 25) / 250;
      const patternType = epoch % 4; // 0: radial wave, 1: plasma, 2: spiral sweep, 3: harmonic interference
      const baseColor = tier.current.color;
      const [baseR, baseG, baseB] = hexToRgb(baseColor);

      // Subtle hue shift at Master+ (1000+) so patterns keep evolving forever
      const hueShift = solved >= 1000 ? ((solved - 1000) * 0.35) % 360 : 0;
      function getLedRgb(intensity) {
        if (hueShift === 0) return [baseR, baseG, baseB];
        const a = (hueShift * Math.PI) / 180;
        const cosA = Math.cos(a), sinA = Math.sin(a);
        const r = Math.min(255, Math.max(0, Math.round(baseR * (0.6 + 0.4 * cosA) + baseG * 0.3 * sinA)));
        const g = Math.min(255, Math.max(0, Math.round(baseG * (0.6 + 0.4 * cosA) + baseB * 0.3 * sinA)));
        const b = Math.min(255, Math.max(0, Math.round(baseB * (0.6 + 0.4 * cosA) + baseR * 0.3 * sinA)));
        return [r, g, b];
      }

      let rafId = 0;
      let lastDraw = 0;
      let isVisible = true;
      const io = typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(entries => { isVisible = entries[0]?.isIntersecting ?? true; }, { threshold: 0.01 })
        : null;
      if (io) io.observe(canvas);
      const start = performance.now();

      function draw(now) {
        const t = reduced ? 0 : (now - start) * 0.001;
        if (isVisible && !document.hidden && (reduced || now - lastDraw >= 41)) {
          lastDraw = now;
          ctx.clearRect(0, 0, w, h);

        for (let gy = 0; gy < rows; gy++) {
          for (let gx = 0; gx < cols; gx++) {
            const idx = gy * cols + gx;
            const cx = pad + gx * stepX;
            const cy = pad + gy * stepY;

            if (!isPatternMode) {
              // Phase 1 (0..24 reps): static/gently-glowing dot-by-dot fill
              const isOn = litSet.has(idx);
              const isNewest = litCount > 0 && SPIRAL_5X5[litCount - 1] === idx;
              if (isNewest) {
                const pulse = 0.8 + 0.2 * Math.sin(t * 4.0);
                ctx.shadowColor = `rgba(${baseR}, ${baseG}, ${baseB}, 0.95)`;
                ctx.shadowBlur = 7 * pulse;
                ctx.fillStyle = "#f8fafc";
              } else if (isOn) {
                ctx.shadowColor = `rgba(${baseR}, ${baseG}, ${baseB}, 0.65)`;
                ctx.shadowBlur = 4;
                ctx.fillStyle = `rgb(${baseR}, ${baseG}, ${baseB})`;
              } else {
                ctx.shadowBlur = 0;
                ctx.fillStyle = "rgba(148, 163, 184, 0.16)";
              }
            } else {
              // Phase 2 (25+ reps): all 25 LEDs alive with infinitely evolving patterns
              const dx = gx - 2.0;
              const dy = gy - 2.0;
              const dist = Math.sqrt(dx * dx + dy * dy);
              const angle = Math.atan2(dy, dx);
              const freqBoost = 1 + Math.min(2.5, subProgress * 0.25);
              let v = 0.4;

              if (patternType === 0) {
                // Radial wave from center
                const ring = 0.5 + 0.5 * Math.sin(dist * (1.6 + (epoch % 3) * 0.35) - t * 2.8 * freqBoost);
                v = 0.3 + 0.7 * Math.pow(ring, 1.8);
              } else if (patternType === 1) {
                // Organic plasma flow
                const w1 = 0.5 + 0.5 * Math.sin(gx * 0.95 - t * 2.1 * freqBoost + Math.cos(gy * 0.8 + t));
                const w2 = 0.5 + 0.5 * Math.cos(gy * 0.95 + t * 1.7 * freqBoost);
                v = 0.28 + 0.72 * w1 * w2;
              } else if (patternType === 2) {
                // Spiral sweep
                const arms = 2 + (epoch % 3);
                const sw = 0.5 + 0.5 * Math.sin(angle * arms + dist * 1.2 - t * 3.0 * freqBoost);
                v = 0.28 + 0.72 * Math.pow(sw, 1.6);
              } else {
                // Harmonic interference lattice
                const h1 = Math.sin((gx + 1) * 1.1 + t * 2.0 * freqBoost);
                const h2 = Math.cos((gy + 1) * 1.1 - t * 1.8 * freqBoost);
                v = 0.32 + 0.68 * (0.5 + 0.5 * h1 * h2);
              }

              const [r, g, b] = getLedRgb(v);
              if (v > 0.88) {
                ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.95)`;
                ctx.shadowBlur = 8;
                ctx.fillStyle = "#f8fafc";
              } else {
                ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${(0.75 * v).toFixed(2)})`;
                ctx.shadowBlur = 5 * v;
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.35 + 0.65 * v).toFixed(2)})`;
              }
            }

            ctx.beginPath();
            ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.shadowBlur = 0;
        }
        if (!reduced && (isPatternMode || litCount > 0)) {
          rafId = requestAnimationFrame(draw);
        }
      }

      rafId = requestAnimationFrame(draw);
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        if (io) io.disconnect();
      };
    }, [solved, tier.current.color, tier.current.name]);

    return jsx("canvas", {
      ref: canvasRef,
      width: size,
      height: size,
      className: "led-matrix-canvas",
      style: { width: `${size}px`, height: `${size}px` },
      "aria-hidden": "true"
    });
  }

  function ModuleProgressFooter({ moduleId, progress }) {
    const solved = progress.modules[moduleId]?.solved || 0;
    const tier = getTierInfo(solved);
    return jsxs("div", {
      className: "mt-4 pt-3 border-t border-border/50 flex items-center justify-between gap-3 w-full",
      children: [
        jsxs("div", {
          className: "flex items-center gap-2.5 min-w-0",
          children: [
            jsx(ModuleLedMatrix, { solved, size: 44 }),
            jsxs("div", {
              className: "flex flex-col min-w-0",
              children: [
                jsx("span", {
                  className: "text-xs font-mono font-bold",
                  style: { color: tier.current.color },
                  children: tier.current.name
                }),
                jsx("span", {
                  className: "text-xs font-mono text-muted-foreground",
                  children: tier.next ? `${solved} / ${tier.next.min} reps` : `${solved} reps (Max)`
                })
              ]
            })
          ]
        }),
        jsx("div", {
          className: "h-1.5 rounded-full bg-muted overflow-hidden shrink-0",
          style: { width: "4.5rem" },
          children: jsx("div", {
            className: "h-full rounded-full transition-all",
            style: { width: `${tier.pct}%`, backgroundColor: tier.current.color }
          })
        })
      ]
    });
  }

  function HomeProgressHUD({ progress, setProgress, allModules }) {
    const fileInputRef = useRef(null);
    const lvl = getLevelInfo(progress.xp);
    const today = todayKey();
    const todayCount = progress.days[today] || 0;
    const uniqueToday = Object.keys(progress.dailyModules?.[today] || {}).length;
    const varietyMult = getVarietyMultiplier(uniqueToday);
    const sweeps = getSectionSweeps(progress, allModules);
    const dailyStreak = getDailyStreak(progress.days);
    const totalDays = Object.values(progress.days).filter(v => v > 0).length;
    const closest = getClosestMilestone(allModules, progress);

    function toggleSound() {
      const next = { ...progress, soundEnabled: !progress.soundEnabled };
      saveProgress(next);
      setProgress(next);
      if (next.soundEnabled) playTone(true, "correct", 3);
    }

    function handleExport() {
      const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `infinite-practice-backup-${today}.json`;
      a.click();
      URL.revokeObjectURL(url);
    }

    function handleImport(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (typeof parsed.xp === "number") {
            const merged = {
              ...defaultState(),
              ...parsed,
              days: parsed.days && typeof parsed.days === "object" ? parsed.days : {},
              dailyModules: parsed.dailyModules && typeof parsed.dailyModules === "object" ? parsed.dailyModules : {},
              modules: parsed.modules && typeof parsed.modules === "object" ? parsed.modules : {}
            };
            saveProgress(merged);
            setProgress(merged);
            playTone(merged.soundEnabled, "milestone");
          }
        } catch {
          // ignore invalid file
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    }

    return jsxs("section", {
      className: "max-w-5xl mx-auto px-6 mb-10",
      children: [
        jsxs("div", {
          className: "bg-card border border-border rounded-3xl p-6 flex flex-col gap-6 shadow-sm",
          children: [
            // Top Row: Level + XP Bar + Controls
            jsxs("div", {
              className: "flex flex-wrap items-center justify-between gap-4",
              children: [
                jsxs("div", {
                  className: "flex items-center gap-4",
                  children: [
                    jsx(ModuleLedMatrix, {
                      solved: progress.totalSolved,
                      size: 46
                    }),
                    jsxs("div", {
                      className: "flex flex-col gap-1",
                      children: [
                        jsxs("div", {
                          className: "flex items-center gap-2.5",
                          children: [
                            jsx("span", { className: "font-mono text-lg font-bold text-foreground", children: `LVL ${lvl.level}` }),
                            jsx("span", { className: "text-xs font-mono px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold", children: `${progress.xp.toLocaleString()} XP` })
                          ]
                        }),
                        jsx("span", {
                          className: "text-xs font-mono text-muted-foreground",
                          children: `${lvl.currentInLevel} / ${lvl.neededForNext} XP to Level ${lvl.level + 1} • ${progress.totalSolved.toLocaleString()} solved`
                        })
                      ]
                    })
                  ]
                }),
                jsxs("div", {
                  className: "flex flex-wrap items-center gap-2 text-xs font-mono",
                  children: [
                    jsx("button", {
                      type: "button",
                      onClick: toggleSound,
                      className: "px-3 py-1.5 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition",
                      children: progress.soundEnabled ? "Sound: ON" : "Sound: OFF"
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: handleExport,
                      className: "px-3 py-1.5 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition",
                      children: "Export"
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: () => fileInputRef.current?.click(),
                      className: "px-3 py-1.5 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition",
                      children: "Import"
                    }),
                    jsx("input", {
                      ref: fileInputRef,
                      type: "file",
                      accept: "application/json",
                      onChange: handleImport,
                      style: { display: "none" }
                    })
                  ]
                })
              ]
            }),

            // Glowing XP Bar (Image 4 inspiration)
            jsx("div", {
              className: "xp-bar-track",
              children: jsx("div", {
                className: "xp-bar-fill",
                style: { width: `${lvl.pct}%` }
              })
            }),

            // Daily 20-Pip Matrix + Streak + Closest Milestone
            jsxs("div", {
              className: "flex flex-wrap items-center justify-between gap-4 pt-2",
              children: [
                jsxs("div", {
                  className: "flex flex-wrap items-center gap-4",
                  children: [
                    jsxs("div", {
                      className: "flex flex-col gap-1.5",
                      children: [
                        jsxs("span", {
                          className: "text-xs font-mono text-muted-foreground uppercase tracking-widest",
                          children: [`Daily Goal: ${todayCount} / ${DAILY_GOAL}`]
                        }),
                        jsx("div", {
                          className: "daily-pips",
                          children: Array.from({ length: DAILY_GOAL }, (_, idx) =>
                            jsx("span", {
                              className: `daily-pip ${idx < todayCount ? "daily-pip-on" : ""}`
                            }, idx)
                          )
                        })
                      ]
                    }),
                    jsxs("div", {
                      className: "px-3 py-1.5 rounded-xl bg-muted/50 border border-border/50 text-xs font-mono flex items-center gap-3",
                      children: [
                        jsx("span", { className: "text-amber-500 font-bold", children: `${dailyStreak}d streak` }),
                        jsx("span", { className: "text-muted-foreground", children: `${totalDays} total days` })
                      ]
                    }),
                    jsxs("div", {
                      className: "px-3 py-1.5 rounded-xl bg-muted/50 border border-border/50 text-xs font-mono flex items-center gap-2",
                      children: [
                        jsx("span", { className: "text-emerald-400 font-bold", children: `Variety: ${uniqueToday} (${varietyMult}x)` }),
                        sweeps.swept.length > 0 && jsx("span", { className: "text-primary font-bold", children: `• +${Math.round((sweeps.auraMult - 1) * 100)}% Aura` })
                      ]
                    })
                  ]
                }),
                closest && jsx(LinkComponent, {
                  href: `/practice/${closest.moduleId}`,
                  className: "text-xs font-mono px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/15 transition font-semibold",
                  children: `Next milestone: ${closest.remaining} more in ${closest.label} → ${closest.nextTier}`
                })
              ]
            })
          ]
        })
      ]
    });
  }

  function PracticeProgressHUD({ progress, setProgress, moduleId, allModules = [], sessionStreak, lastReward, toast }) {
    const lvl = getLevelInfo(progress.xp);
    const mult = getComboMultiplier(sessionStreak);
    const tk = todayKey();
    const todayCount = progress.days[tk] || 0;
    const todayMods = progress.dailyModules?.[tk] || {};
    const uniqueToday = Object.keys(todayMods).length;
    const varietyMult = getVarietyMultiplier(uniqueToday);
    const modTodayCount = todayMods[moduleId] || 0;
    const focusEff = getFocusEfficiency(modTodayCount);
    const modSolved = progress.modules[moduleId]?.solved || 0;
    const modTier = getTierInfo(modSolved);
    const comboColor = mult >= 3 ? "#34d399" : mult >= 2 ? "#c084fc" : mult >= 1.5 ? "#38bdf8" : "#818cf8";

    function toggleSound() {
      const next = { ...progress, soundEnabled: !progress.soundEnabled };
      saveProgress(next);
      setProgress(next);
      if (next.soundEnabled) playTone(true, "correct", 3);
    }

    return jsxs("div", {
      className: "w-full max-w-4xl mx-auto mb-4 sm:mb-6 flex flex-col gap-2 relative",
      children: [
        jsxs("div", {
          className: "bg-card border border-border rounded-2xl px-4 py-3 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4",
          children: [
            jsxs("div", {
              className: "flex items-center gap-3 sm:gap-4 min-w-0 sm:flex-1",
              children: [
                jsx(ModuleLedMatrix, {
                  solved: modSolved,
                  size: 44
                }),
                jsxs("div", {
                  className: "flex flex-col gap-2 min-w-0 flex-1 max-w-sm",
                  children: [
                    jsxs("div", {
                      className: "flex flex-wrap items-center gap-2 text-xs font-mono",
                      children: [
                        jsx("span", { className: "font-bold text-sm text-foreground whitespace-nowrap", children: `LVL ${lvl.level}` }),
                        jsx("span", { className: "px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold whitespace-nowrap", children: `${progress.xp.toLocaleString()} XP` }),
                        sessionStreak > 0 && jsx("span", {
                          className: "px-2.5 py-0.5 rounded-full font-bold whitespace-nowrap",
                          style: { backgroundColor: `${comboColor}22`, color: comboColor },
                          children: `${sessionStreak} streak • ${mult}x`
                        })
                      ]
                    }),
                    jsx("div", {
                      className: "xp-bar-track",
                      style: { height: "6px" },
                      children: jsx("div", {
                        className: "xp-bar-fill",
                        style: { width: `${lvl.pct}%` }
                      })
                    })
                  ]
                })
              ]
            }),
            jsxs("div", {
              className: "w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:gap-3 text-xs font-mono pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50",
              children: [
                jsx("span", {
                  className: "px-2.5 py-1 rounded-lg bg-muted/50 border border-border/50 text-emerald-400 font-semibold whitespace-nowrap",
                  children: `Variety: ${uniqueToday} (${varietyMult}x)`
                }),
                focusEff < 1 && jsx("span", {
                  className: "px-2.5 py-1 rounded-lg bg-muted/50 border border-border/50 text-amber-500 whitespace-nowrap",
                  children: `${Math.round(focusEff * 100)}% focus • Rotate`
                }),
                jsx("span", {
                  className: "px-2.5 py-1 rounded-lg bg-muted/50 border border-border/50 text-muted-foreground whitespace-nowrap",
                  children: modTier.next ? `${modSolved}/${modTier.next.min} ${modTier.next.name}` : `${modSolved} ${modTier.current.name}`
                }),
                jsx("span", {
                  className: "text-muted-foreground whitespace-nowrap",
                  children: `Today: ${todayCount}/${DAILY_GOAL}`
                }),
                jsx("button", {
                  type: "button",
                  onClick: toggleSound,
                  className: "px-2.5 py-1 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition whitespace-nowrap",
                  children: progress.soundEnabled ? "SFX On" : "SFX Off"
                })
              ]
            })
          ]
        }),
        lastReward && jsx("div", {
          key: lastReward.id,
          className: "xp-float-badge font-mono font-bold text-sm text-emerald-400",
          children: `+${lastReward.amount} XP${lastReward.mult > 1 ? ` (${lastReward.mult}x!)` : ""}`
        }),
        toast && jsx("div", {
          key: toast.id,
          className: "milestone-toast font-mono text-xs sm:text-sm font-bold text-center px-4 py-2 rounded-full bg-primary text-primary-foreground shadow-sm mx-auto",
          children: toast.text
        })
      ]
    });
  }

  function CareerEmblem({ rank }) {
    const c1 = rank.tier.primary;
    const c2 = rank.tier.secondary;
    const r = rank.rankIndex;
    const g = rank.grade;
    const children = [];

    if (r === 19) {
      // Extinction Pinnacle: Apex Wings + Laurel + Crown Star
      children.push(
        jsx("path", { d: "M6 16 L18 22 L15 28 L8 25 Z M42 16 L30 22 L33 28 L40 25 Z", fill: c1 }, "w1"),
        jsx("path", { d: "M10 26 L20 27 L17 34 L11 32 Z M38 26 L28 27 L31 34 L37 32 Z", fill: c2, opacity: "0.9" }, "w2"),
        jsx("polygon", { points: "24,8 27,17 36,17 29,22 31,31 24,26 17,31 19,22 12,17 21,17", fill: c2 }, "star")
      );
    } else if (r <= 2) {
      // Tier 1-3 (Initiate, Proficient, Adept): Diamond + inner core / bars
      children.push(
        jsx("polygon", { points: "24,10 36,24 24,38 12,24", fill: "none", stroke: c1, strokeWidth: "3" }, "d1"),
        jsx("polygon", { points: "24,17 30,24 24,31 18,24", fill: c2 }, "d2")
      );
      if (r >= 1) children.push(jsx("circle", { cx: "24", cy: "10", r: "2", fill: c2 }, "t1"));
      if (r === 2) children.push(jsx("circle", { cx: "24", cy: "38", r: "2", fill: c2 }, "t2"));
    } else if (r >= 3 && r <= 7) {
      // Tier 4-8 (Skirmisher..Centurion): Martial Chevrons + Rockers
      const chevrons = r === 3 ? 1 : r === 4 ? 2 : 3;
      for (let i = 0; i < chevrons; i++) {
        const y = 12 + i * 6;
        children.push(jsx("polyline", { points: `12,${y} 24,${y + 7} 36,${y}`, fill: "none", stroke: i === 0 ? c2 : c1, strokeWidth: "3.2", strokeLinecap: "round", strokeLinejoin: "round" }, `c${i}`));
      }
      if (r >= 6) {
        const rockers = r === 6 ? 1 : 2;
        for (let k = 0; k < rockers; k++) {
          const y = 31 + k * 4.5;
          children.push(jsx("path", { d: `M13,${y} Q24,${y + 5} 35,${y}`, fill: "none", stroke: c1, strokeWidth: "2.4", strokeLinecap: "round" }, `rk${k}`));
        }
      }
      if (r === 7) children.push(jsx("circle", { cx: "24", cy: "10", r: "2.5", fill: c2 }, "ms"));
    } else if (r >= 8 && r <= 13) {
      // Tier 9-14 (Feral..Merciless): Fang / Blade Shield + Slash Bars
      children.push(jsx("polygon", { points: "24,8 37,22 24,36 11,22", fill: "none", stroke: c1, strokeWidth: "2.8" }, "sh"));
      const bars = Math.min(3, Math.floor((r - 8) / 2) + 1);
      for (let i = 0; i < bars; i++) {
        const x = 24 - (bars - 1) * 3.5 + i * 7;
        children.push(jsx("line", { x1: x, y1: 16, x2: x, y2: 28, stroke: c2, strokeWidth: "3", strokeLinecap: "round" }, `b${i}`));
      }
      if ((r - 8) % 2 === 1) children.push(jsx("circle", { cx: "24", cy: "8", r: "2.2", fill: c2 }, "fc"));
    } else if (r >= 14 && r <= 17) {
      // Tier 15-18 (Predator..Lethal): Apex Shield + Star
      children.push(
        jsx("polygon", { points: "24,7 38,16 34,36 24,41 14,36 10,16", fill: "none", stroke: c1, strokeWidth: "2.8" }, "fsh"),
        jsx("polygon", { points: "24,13 26.5,19 33,19 28,23 30,29 24,25.5 18,29 20,23 15,19 21.5,19", fill: c2 }, "fst")
      );
      if (r >= 16) {
        children.push(jsx("polygon", { points: "24,10 35,17 32,33 24,37 16,33 13,17", fill: "none", stroke: c2, strokeWidth: "1.3", opacity: "0.7" }, "fsh2"));
      }
    } else {
      // Tier 19-20 (Cataclysmic, Extinction): Laurel Wreath + Crown Stars
      children.push(
        jsx("path", { d: "M14 34 C8 26 9 14 18 10 M34 34 C40 26 39 14 30 10", fill: "none", stroke: c1, strokeWidth: "3", strokeLinecap: "round" }, "wr"),
        jsx("polygon", { points: "24,14 26,19 31,19 27,22 28.5,27 24,24 19.5,27 21,22 17,19 22,19", fill: c2 }, "gs1")
      );
      if (r === 19) {
        children.push(
          jsx("circle", { cx: "16", cy: "25", r: "2.2", fill: c2 }, "gs2"),
          jsx("circle", { cx: "32", cy: "25", r: "2.2", fill: c2 }, "gs3")
        );
      }
    }

    // Grade pips (1..3) at bottom of emblem
    for (let i = 0; i < g; i++) {
      const gx = 24 - (g - 1) * 4 + i * 8;
      children.push(jsx("circle", { cx: gx, cy: 43, r: 1.8, fill: c2 }, `gp${i}`));
    }

    return jsx("svg", {
      viewBox: "0 0 48 48",
      width: 44,
      height: 44,
      className: "shrink-0",
      children
    });
  }

  const HOLO_VERT = `
    attribute vec2 a_pos;
    uniform vec2 u_tilt;
    uniform float u_aspect;
    varying vec2 v_p1;
    varying float v_phaseBase;
    varying float v_diag;
    void main() {
      vec2 p = a_pos * 0.5 * vec2(u_aspect, 1.0);
      v_p1 = p + u_tilt * 0.11;
      vec2 p2 = p - u_tilt * 0.07;
      v_phaseBase = p2.x * 3.5 + p2.y * 2.5 + u_tilt.x * 3.2 - u_tilt.y * 2.8;
      // 0.70710678 = 1 / sqrt(2) precomputed
      v_diag = (p2.x - p2.y) * 0.70710678 + u_tilt.x * 0.25 - u_tilt.y * 0.2;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const HOLO_FRAG = `
    precision lowp float;
    varying vec2 v_p1;
    varying float v_phaseBase;
    varying float v_diag;
    uniform float u_time;

    void main() {
      float r2 = dot(v_p1, v_p1);
      float r = sqrt(r2);
      vec2 dir = v_p1 / max(r, 0.0001);

      // Exact cos(16 * theta) via 4 double-angle squarings (zero atan/floor)
      float c2 = dir.x * dir.x - dir.y * dir.y;
      float s2 = 2.0 * dir.x * dir.y;
      float c4 = c2 * c2 - s2 * s2;
      float s4 = 2.0 * c2 * s2;
      float c8 = c4 * c4 - s4 * s4;
      float s8 = 2.0 * c4 * s4;
      float c16 = c8 * c8 - s8 * s8;

      float ringWave = 0.5 + 0.5 * cos(r * 56.0);
      float segWave = 0.5 + 0.5 * c16;
      float dots = smoothstep(0.35, 0.72, ringWave) * smoothstep(0.28, 0.7, segWave);

      float phase = r * 11.0 + v_phaseBase - u_time * 0.9;
      vec3 rainbow = 0.5 + 0.5 * cos(phase + vec3(0.0, 2.094, 4.188));

      // Polynomial specular bell instead of exp()
      float s = clamp(1.0 - v_diag * v_diag * 12.0, 0.0, 1.0);
      float sheen = s * s * 0.55;

      float edgeFade = clamp((0.85 - r) * 1.49, 0.0, 1.0);
      float centerCalm = mix(0.45, 1.0, clamp((r - 0.08) * 2.94, 0.0, 1.0));
      vec3 col = rainbow * (dots * 0.82 + 0.14) * edgeFade * centerCalm + rainbow * sheen * 0.75;
      float alpha = clamp((dots * 0.6 + sheen * 0.7 + 0.08) * edgeFade * centerCalm, 0.0, 0.75);

      gl_FragColor = vec4(col, alpha);
    }
  `;

  function HoloCurrentShader({ tiltRef }) {
    const canvasRef = useRef(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
      if (!gl) return;

      function compile(type, src) {
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          gl.deleteShader(s);
          return null;
        }
        return s;
      }

      const vs = compile(gl.VERTEX_SHADER, HOLO_VERT);
      const fs = compile(gl.FRAGMENT_SHADER, HOLO_FRAG);
      if (!vs || !fs) return;
      const prog = gl.createProgram();
      if (!prog) return;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        return;
      }

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
      gl.useProgram(prog);
      const aPos = gl.getAttribLocation(prog, "a_pos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const uTime = gl.getUniformLocation(prog, "u_time");
      const uTilt = gl.getUniformLocation(prog, "u_tilt");
      const uAspect = gl.getUniformLocation(prog, "u_aspect");

      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      let rafId = 0;
      let lastDraw = 0;
      let aspect = 0.83;
      let isVisible = true;
      const start = performance.now();

      function resize() {
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        aspect = rect.width / rect.height;
        // Cap DPR at 1.0 to spare mobile GPUs
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
        }
      }

      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      const io = typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(entries => { isVisible = entries[0]?.isIntersecting ?? true; }, { threshold: 0.01 })
        : null;
      if (io) io.observe(canvas);
      resize();

      function draw(now) {
        if (isVisible && !document.hidden && (reduced || now - lastDraw >= 33)) {
          lastDraw = now;
          const t = reduced ? 0 : (now - start) * 0.001;
          const tilt = tiltRef?.current || { x: 0, y: 0 };
          gl.uniform1f(uTime, t);
          gl.uniform2f(uTilt, tilt.x, tilt.y);
          gl.uniform1f(uAspect, aspect);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        }
        if (!reduced) {
          rafId = requestAnimationFrame(draw);
        }
      }

      rafId = requestAnimationFrame(draw);
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        ro.disconnect();
        if (io) io.disconnect();
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    }, [tiltRef]);

    return jsx("canvas", {
      ref: canvasRef,
      className: "career-holo-canvas",
      "aria-hidden": "true"
    });
  }

  function CareerRankBar({ progress, allModules = [] }) {
    const stripRef = useRef(null);
    const hoverRef = useRef({ idx: -1, nx: 0, ny: 0 });
    const holoTiltRef = useRef({ x: 0, y: 0 });
    const currentIdxRef = useRef(0);
    const [showModal, setShowModal] = useState(false);
    const career = getCareerStats(progress, allModules);
    const currentIdx = career.current.index;
    currentIdxRef.current = currentIdx;

    useEffect(() => {
      if (!showModal) return;
      const onKey = e => {
        if (e.key === "Escape") setShowModal(false);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [showModal]);

    // 2-sine-wave low-frequency idle float + Balatro-style 3D fishbowl parallax on hover
    useEffect(() => {
      const strip = stripRef.current;
      if (!strip) return;
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

      const cards = Array.from(strip.querySelectorAll(".career-rank-card"));
      const state = cards.map((el, i) => {
        // Deterministic per-card low-frequency phases & frequencies
        const seed1 = (i * 1.6180339) % (Math.PI * 2);
        const seed2 = (i * 2.7182818) % (Math.PI * 2);
        return {
          el,
          idx: Number(el.getAttribute("data-rank-idx")),
          p1: seed1,
          p2: seed2,
          f1: 0.72 + (i % 5) * 0.09,
          f2: 0.43 + (i % 7) * 0.07,
          rx: 0,
          ry: 0,
          rz: 0,
          ty: 0,
          sc: 1
        };
      });

      let rafId = 0;
      let lastTick = 0;
      const start = performance.now();

      function tick(now) {
        const hov = hoverRef.current;
        const interval = hov.idx >= 0 ? 16 : 33;
        if (!document.hidden && now - lastTick >= interval) {
          lastTick = now;
          const t = (now - start) * 0.001;
          const viewLeft = strip.scrollLeft - 140;
          const viewRight = strip.scrollLeft + strip.clientWidth + 140;

          for (const c of state) {
            const left = c.el.offsetLeft;
            if (left < viewLeft || left > viewRight) continue;

            // Two low-frequency sine waves combined for organic Balatro card sway
            const wY = Math.sin(t * c.f1 + c.p1) * 2.2 + Math.sin(t * c.f2 + c.p2) * 1.4;
            const wRz = Math.sin(t * (c.f1 * 0.8) + c.p2) * 1.35 + Math.cos(t * (c.f2 * 0.9) + c.p1) * 0.85;
            const wRx = Math.cos(t * c.f2 + c.p1) * 2.4;
            const wRy = Math.sin(t * c.f1 + c.p2) * 2.6;

            const isHovered = hov.idx === c.idx;
            const targetRx = isHovered ? -hov.ny * 16 : wRx;
            const targetRy = isHovered ? hov.nx * 18 : wRy;
            const targetRz = isHovered ? hov.nx * 2.2 : wRz;
            const targetTy = isHovered ? -6 + wY * 0.35 : wY;
            const targetSc = isHovered ? 1.07 : 1;

            const ease = isHovered ? 0.2 : 0.14;
            c.rx += (targetRx - c.rx) * ease;
            c.ry += (targetRy - c.ry) * ease;
            c.rz += (targetRz - c.rz) * ease;
            c.ty += (targetTy - c.ty) * ease;
            c.sc += (targetSc - c.sc) * ease;

            c.el.style.transform = `perspective(560px) translate3d(0, ${c.ty.toFixed(2)}px, 0) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg) rotateZ(${c.rz.toFixed(2)}deg) scale(${c.sc.toFixed(3)})`;
            if (c.idx === currentIdxRef.current) {
              holoTiltRef.current = { x: c.ry / 18, y: c.rx / 16 };
            }
            if (isHovered) {
              c.el.style.setProperty("--sheen-x", `${((hov.nx + 1) * 50).toFixed(1)}%`);
              c.el.style.setProperty("--sheen-y", `${((hov.ny + 1) * 50).toFixed(1)}%`);
              if (!c.wasHovered) {
                c.el.style.setProperty("--sheen-op", "1");
                c.wasHovered = true;
              }
            } else if (c.wasHovered) {
              c.el.style.setProperty("--sheen-op", "0");
              c.wasHovered = false;
            }
          }
        }
        rafId = requestAnimationFrame(tick);
      }

      rafId = requestAnimationFrame(tick);
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
      };
    }, []);

    useEffect(() => {
      const el = stripRef.current;
      if (!el) return;
      const activeCard = el.querySelector(`[data-rank-idx="${currentIdx}"]`);
      if (activeCard) {
        const left = activeCard.offsetLeft - el.clientWidth / 2 + activeCard.clientWidth / 2;
        el.scrollTo({ left: Math.max(0, left), behavior: "auto" });
      }
    }, [currentIdx]);

    function scrollByCards(dir) {
      const el = stripRef.current;
      if (!el) return;
      el.scrollBy({ left: dir * 320, behavior: "smooth" });
    }

    function jumpToCurrent() {
      const el = stripRef.current;
      if (!el) return;
      const activeCard = el.querySelector(`[data-rank-idx="${currentIdx}"]`);
      if (activeCard) {
        const left = activeCard.offsetLeft - el.clientWidth / 2 + activeCard.clientWidth / 2;
        el.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      }
    }

    // Render a focused window around current or full 271 ranks? 271 lightweight SVG cards renders in <4ms,
    // or we can render all 6 tier headers + all 271 ranks so scrolling ← and → lets you inspect every rank up to Onyx & Hero!
    return jsxs("section", {
      className: "max-w-5xl mx-auto px-6 mb-10",
      children: [
        jsxs("div", {
          className: "bg-card border border-border rounded-3xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm",
          children: [
            jsxs("div", {
              className: "flex flex-wrap items-center justify-between gap-3",
              children: [
                jsxs("div", {
                  className: "flex flex-wrap items-center gap-2.5 text-xs font-mono",
                  children: [
                    jsx("span", {
                      className: `px-2.5 py-1 rounded-full font-bold uppercase tracking-widest ${career.current.tier.id === "crimson" ? "career-rank-crimson-glow" : ""}`,
                      style: { backgroundColor: career.current.tier.bg, color: career.current.tier.secondary, border: `1px solid ${career.current.tier.border}` },
                      children: `${career.current.tier.name} • ${career.current.rankName} ${career.current.subLabel}`
                    }),
                    jsx("span", {
                      className: "text-muted-foreground",
                      children: career.next
                        ? `${career.careerXp.toLocaleString()} / ${career.next.minXp.toLocaleString()} Career XP`
                        : `${career.careerXp.toLocaleString()} Career XP (Pinnacle)`
                    }),
                    career.masteryBonus > 0 && jsx("span", {
                      className: "text-emerald-400 font-semibold",
                      children: `(+${career.masteryBonus.toLocaleString()} Mastery Bonus)`
                    })
                  ]
                }),
                jsxs("div", {
                  className: "flex items-center gap-2 text-xs font-mono",
                  children: [
                    jsx("button", {
                      type: "button",
                      onClick: () => setShowModal(true),
                      className: "px-2.5 py-1 rounded-lg border border-border bg-background text-primary hover:text-foreground transition font-semibold",
                      children: "All Ranks"
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: jumpToCurrent,
                      className: "px-2.5 py-1 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition",
                      children: "Current"
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: () => scrollByCards(-1),
                      "aria-label": "Previous ranks",
                      className: "px-2.5 py-1 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition",
                      children: "←"
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: () => scrollByCards(1),
                      "aria-label": "Next ranks",
                      className: "px-2.5 py-1 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition",
                      children: "→"
                    })
                  ]
                })
              ]
            }),

            // Horizontal Rank Track: <-- [Rank A] [Rank B] [Rank C] -->
            jsx("div", {
              ref: stripRef,
              className: "career-rank-strip",
              children: ALL_CAREER_RANKS.map(rank => {
                const isCurrent = rank.index === currentIdx;
                const isUnlocked = rank.index < currentIdx;
                return jsxs("div", {
                  "data-rank-idx": rank.index,
                  onPointerMove: e => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
                    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
                    hoverRef.current = { idx: rank.index, nx, ny };
                  },
                  onPointerLeave: () => {
                    if (hoverRef.current.idx === rank.index) {
                      hoverRef.current = { idx: -1, nx: 0, ny: 0 };
                    }
                  },
                  className: `career-rank-card ${isCurrent ? "career-rank-current" : isUnlocked ? "career-rank-unlocked" : "career-rank-locked"} ${rank.tier.id === "crimson" ? "career-rank-crimson-glow" : ""}`,
                  style: {
                    "--rank-bg": rank.tier.bg,
                    "--rank-border": rank.tier.border,
                    "--rank-color": rank.tier.primary
                  },
                  children: [
                    isCurrent && jsx(HoloCurrentShader, { tiltRef: holoTiltRef }),
                    jsx("div", {
                      className: "font-mono uppercase tracking-widest",
                      style: { fontSize: "10px", color: rank.tier.secondary },
                      children: rank.tier.name
                    }),
                    jsx(CareerEmblem, { rank }),
                    jsx("div", {
                      className: "text-xs font-mono font-bold text-foreground text-center leading-tight",
                      children: rank.rankName
                    }),
                    jsx("div", {
                      className: "text-xs font-mono text-muted-foreground",
                      children: rank.subLabel
                    }),
                    isCurrent && jsx("div", {
                      className: "w-full h-1 rounded-full bg-muted overflow-hidden mt-1",
                      children: jsx("div", {
                        className: "h-full rounded-full",
                        style: { width: `${career.pct}%`, backgroundColor: rank.tier.secondary }
                      })
                    })
                  ]
                }, rank.index);
              })
            })
          ]
        }),
        showModal && jsx("div", {
          className: "career-modal-backdrop",
          onClick: e => {
            if (e.target === e.currentTarget) setShowModal(false);
          },
          children: jsxs("div", {
            className: "career-modal-panel bg-card border border-border rounded-3xl p-6 flex flex-col gap-6",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "All Career Ranks",
            children: [
              jsxs("div", {
                className: "flex items-center justify-between gap-4 border-b border-border/50 pb-4",
                children: [
                  jsxs("div", {
                    className: "flex flex-col gap-1",
                    children: [
                      jsx("h2", {
                        className: "text-lg sm:text-xl font-mono font-bold text-foreground",
                        children: "Career Rank Progression"
                      }),
                      jsx("p", {
                        className: "text-xs font-mono text-muted-foreground",
                        children: `Current: ${career.current.tier.name} ${career.current.rankName} ${career.current.subLabel} • ${career.careerXp.toLocaleString()} Career XP`
                      })
                    ]
                  }),
                  jsx("button", {
                    type: "button",
                    onClick: () => setShowModal(false),
                    "aria-label": "Close all ranks popup",
                    className: "career-modal-close",
                    children: "✕"
                  })
                ]
              }),
              jsx("div", {
                className: "career-modal-body flex flex-col gap-6",
                children: CAREER_TIERS.map(tier => {
                  const tierRanks = ALL_CAREER_RANKS.filter(r => r.tier.id === tier.id);
                  return jsxs("div", {
                    className: "flex flex-col gap-3",
                    children: [
                      jsxs("div", {
                        className: "flex flex-wrap items-center justify-between gap-2",
                        children: [
                          jsx("span", {
                            className: "text-xs font-mono font-bold uppercase tracking-widest",
                            style: { color: tier.secondary },
                            children: tier.name
                          }),
                          jsx("span", {
                            className: "text-xs font-mono text-muted-foreground",
                            children: `${tier.startXp.toLocaleString()} – ${tier.endXp.toLocaleString()} Career XP`
                          })
                        ]
                      }),
                      jsx("div", {
                        className: "career-modal-grid",
                        children: tierRanks.map(rank => {
                          const isCurrent = rank.index === currentIdx;
                          const isUnlocked = rank.index < currentIdx;
                          return jsxs("div", {
                            className: `career-rank-card career-modal-card ${isCurrent ? "career-rank-current" : isUnlocked ? "career-rank-unlocked" : "career-rank-locked"} ${tier.id === "crimson" ? "career-rank-crimson-glow" : ""}`,
                            style: {
                              "--rank-bg": tier.bg,
                              "--rank-border": tier.border,
                              "--rank-color": tier.primary
                            },
                            children: [
                              isCurrent && jsx(HoloCurrentShader, { tiltRef: holoTiltRef }),
                              jsx(CareerEmblem, { rank }),
                              jsx("div", {
                                className: "text-xs font-mono font-bold text-foreground text-center leading-tight",
                                children: rank.rankName
                              }),
                              jsx("div", {
                                className: "text-xs font-mono text-muted-foreground",
                                children: rank.subLabel
                              }),
                              jsx("div", {
                                className: "font-mono text-muted-foreground",
                                style: { fontSize: "10px" },
                                children: `${rank.minXp.toLocaleString()} XP`
                              })
                            ]
                          }, rank.index);
                        })
                      })
                    ]
                  }, tier.id);
                })
              })
            ]
          })
        })
      ]
    });
  }

  return {
    ModuleProgressFooter,
    HomeProgressHUD,
    PracticeProgressHUD,
    CareerRankBar
  };
}

export function recordAttempt(prevProgress, moduleId, moduleLabel, isCorrect, prevSessionStreak, allModules = []) {
  const nextStreak = isCorrect ? prevSessionStreak + 1 : 0;
  const mult = isCorrect ? getComboMultiplier(nextStreak) : 1;
  const tk = todayKey();
  const prevDailyMods = prevProgress.dailyModules?.[tk] || {};
  const modTodayBefore = prevDailyMods[moduleId] || 0;
  const nextModToday = modTodayBefore + (isCorrect ? 1 : 0);
  const nextDailyMods = isCorrect ? { ...prevDailyMods, [moduleId]: nextModToday } : prevDailyMods;
  const varietyMult = isCorrect ? getVarietyMultiplier(Object.keys(nextDailyMods).length) : 1;
  const focusEff = isCorrect ? getFocusEfficiency(modTodayBefore) : 1;
  const sweepsBefore = getSectionSweeps(prevProgress, allModules);
  const gainedXp = isCorrect ? Math.max(1, Math.round(10 * mult * varietyMult * sweepsBefore.auraMult * focusEff)) : 0;

  const prevMod = prevProgress.modules[moduleId] || { solved: 0, attempted: 0, bestStreak: 0 };
  const prevLvl = getLevelInfo(prevProgress.xp).level;
  const prevTier = getTierInfo(prevMod.solved).current.name;
  const prevToday = prevProgress.days[tk] || 0;

  const nextSolved = prevMod.solved + (isCorrect ? 1 : 0);
  const nextXp = prevProgress.xp + gainedXp;
  const nextLvl = getLevelInfo(nextXp).level;
  const nextTier = getTierInfo(nextSolved).current.name;
  const nextToday = prevToday + (isCorrect ? 1 : 0);

  const nextProgress = {
    ...prevProgress,
    xp: nextXp,
    totalSolved: prevProgress.totalSolved + (isCorrect ? 1 : 0),
    totalAttempted: prevProgress.totalAttempted + 1,
    bestStreak: Math.max(prevProgress.bestStreak || 0, nextStreak),
    days: {
      ...prevProgress.days,
      [tk]: nextToday
    },
    dailyModules: {
      ...(prevProgress.dailyModules || {}),
      [tk]: nextDailyMods
    },
    modules: {
      ...prevProgress.modules,
      [moduleId]: {
        solved: nextSolved,
        attempted: prevMod.attempted + 1,
        bestStreak: Math.max(prevMod.bestStreak || 0, nextStreak)
      }
    }
  };

  const prevCareer = getCareerStats(prevProgress, allModules).current;
  saveProgress(nextProgress);
  const nextCareer = getCareerStats(nextProgress, allModules).current;
  const sweepsAfter = getSectionSweeps(nextProgress, allModules);

  let milestoneText = null;
  if (sweepsAfter.swept.length > sweepsBefore.swept.length) {
    milestoneText = `SECTION SWEEP! +10% Permanent XP Aura!`;
  } else if (nextCareer.index > prevCareer.index) {
    milestoneText = `RANK UP! ${nextCareer.tier.name} ${nextCareer.rankName} ${nextCareer.subLabel}`;
  } else if (nextLvl > prevLvl) {
    milestoneText = `LEVEL UP! Reached Level ${nextLvl}`;
  } else if (nextTier !== prevTier) {
    milestoneText = `${moduleLabel} → ${nextTier} Mastery!`;
  } else if (isCorrect && prevToday < DAILY_GOAL && nextToday >= DAILY_GOAL) {
    milestoneText = `Daily Goal Complete (${DAILY_GOAL}/${DAILY_GOAL})!`;
  } else if (isCorrect && nextStreak > 0 && nextStreak % 5 === 0) {
    milestoneText = `${nextStreak}x Combo Streak!`;
  }

  return {
    nextProgress,
    nextStreak,
    gainedXp,
    mult,
    varietyMult,
    focusEff,
    milestoneText
  };
}

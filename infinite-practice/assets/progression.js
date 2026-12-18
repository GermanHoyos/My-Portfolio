// Infinite Practice — ADHD-friendly Progression, Mastery, Audio & Visual Rewards
// Persisted in localStorage with JSON Export/Import backup.

const STORAGE_KEY = "infinite_practice_progress_v1";
export const DAILY_GOAL = 20;

export const TIERS = [
  { name: "Unranked", min: 0, color: "#64748b", glow: "rgba(100,116,139,0.25)" },
  { name: "Bronze", min: 25, color: "#f59e0b", glow: "rgba(245,158,11,0.45)" },
  { name: "Silver", min: 100, color: "#38bdf8", glow: "rgba(56,189,248,0.45)" },
  { name: "Gold", min: 250, color: "#facc15", glow: "rgba(250,204,21,0.55)" },
  { name: "Platinum", min: 500, color: "#c084fc", glow: "rgba(192,132,252,0.55)" },
  { name: "Master", min: 1000, color: "#34d399", glow: "rgba(52,211,153,0.6)" }
];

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
      const baseColor = tier.current.name === "Unranked" ? "#818cf8" : tier.current.color;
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
      const start = performance.now();

      function draw(now) {
        const t = reduced ? 0 : (now - start) * 0.001;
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
        if (!reduced && (isPatternMode || litCount > 0)) {
          rafId = requestAnimationFrame(draw);
        }
      }

      rafId = requestAnimationFrame(draw);
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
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
    const barColor = tier.current.name === "Unranked" && solved > 0 ? "#818cf8" : tier.current.color;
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
                  style: { color: solved > 0 && tier.current.name === "Unranked" ? "#a5b4fc" : tier.current.color },
                  children: tier.current.name
                }),
                jsx("span", {
                  className: "text-xs font-mono text-muted-foreground",
                  children: tier.next ? `${solved} / ${tier.next.min} reps` : `${solved} reps (Master)`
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
            style: { width: `${tier.pct}%`, backgroundColor: barColor }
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
            const merged = { ...defaultState(), ...parsed };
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

  function PracticeProgressHUD({ progress, setProgress, moduleId, sessionStreak, lastReward, toast }) {
    const lvl = getLevelInfo(progress.xp);
    const mult = getComboMultiplier(sessionStreak);
    const todayCount = progress.days[todayKey()] || 0;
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
      className: "w-full max-w-4xl mx-auto mb-6 flex flex-col gap-3 relative",
      children: [
        jsxs("div", {
          className: "bg-card border border-border rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4",
          children: [
            jsxs("div", {
              className: "flex items-center gap-4 min-w-0 flex-1",
              children: [
                jsx(ModuleLedMatrix, {
                  solved: modSolved,
                  size: 48
                }),
                jsxs("div", {
                  className: "flex flex-col gap-2 min-w-0 flex-1 max-w-sm",
                  children: [
                    jsxs("div", {
                      className: "flex flex-wrap items-center gap-2.5 text-xs font-mono",
                      children: [
                        jsx("span", { className: "font-bold text-sm text-foreground", children: `LVL ${lvl.level}` }),
                        jsx("span", { className: "px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold", children: `${progress.xp.toLocaleString()} XP` }),
                        sessionStreak > 0 && jsx("span", {
                          className: "px-2.5 py-0.5 rounded-full font-bold",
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
              className: "flex flex-wrap items-center gap-3 text-xs font-mono",
              children: [
                jsx("span", {
                  className: "px-2.5 py-1 rounded-lg bg-muted/50 border border-border/50 text-muted-foreground",
                  children: modTier.next ? `${modSolved}/${modTier.next.min} ${modTier.next.name}` : `${modSolved} Master`
                }),
                jsx("span", {
                  className: "text-muted-foreground",
                  children: `Today: ${todayCount}/${DAILY_GOAL}`
                }),
                jsx("button", {
                  type: "button",
                  onClick: toggleSound,
                  className: "px-3 py-1.5 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition",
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

  return {
    ModuleProgressFooter,
    HomeProgressHUD,
    PracticeProgressHUD
  };
}

export function recordAttempt(prevProgress, moduleId, moduleLabel, isCorrect, prevSessionStreak) {
  const nextStreak = isCorrect ? prevSessionStreak + 1 : 0;
  const mult = isCorrect ? getComboMultiplier(nextStreak) : 1;
  const gainedXp = isCorrect ? Math.round(10 * mult) : 0;
  const tk = todayKey();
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
    modules: {
      ...prevProgress.modules,
      [moduleId]: {
        solved: nextSolved,
        attempted: prevMod.attempted + 1,
        bestStreak: Math.max(prevMod.bestStreak || 0, nextStreak)
      }
    }
  };

  saveProgress(nextProgress);

  let milestoneText = null;
  if (nextLvl > prevLvl) {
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
    milestoneText
  };
}

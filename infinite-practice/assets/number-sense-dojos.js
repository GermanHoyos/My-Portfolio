// Number Sense Dojo Modules (ported from CRT Math Command Center)
// Self-contained ES module: receives React, JSX helpers, Button, and icons from the main bundle.

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function fracHtml(num, den, numClass = "", denClass = "") {
  return `<span class="dojo-frac"><span class="${numClass}">${num}</span><span class="${denClass}">${den}</span></span>`;
}

function expFracHtml(num, den, numClass = "", denClass = "") {
  return `<sup class="dojo-exp-frac"><span class="${numClass}">${num}</span><span class="${denClass}">${den}</span></sup>`;
}

export function createNumberSenseModules({ React, jsx, jsxs, Button, EyeIcon, CheckIcon, XIcon }) {
  const { useState, useEffect, useRef } = React;

  function GradeButtons({ onGrade }) {
    return jsxs("div", {
      className: "grid w-full max-w-xl grid-cols-2 gap-3 mx-auto",
      children: [
        jsxs(Button, {
          type: "button",
          size: "lg",
          onClick: () => onGrade(false),
          className: "h-14 rounded-full border border-rose-400/50 bg-rose-500/10 px-4 text-base text-rose-200 hover:bg-rose-500/20 sm:text-lg",
          children: [jsx(XIcon, { size: 20 }), "Incorrect"]
        }),
        jsxs(Button, {
          type: "button",
          size: "lg",
          onClick: () => onGrade(true),
          className: "h-14 rounded-full bg-emerald-400 px-4 text-base text-emerald-950 hover:bg-emerald-300 sm:text-lg",
          children: [jsx(CheckIcon, { size: 20 }), "Correct"]
        })
      ]
    });
  }

  function RevealButton({ onClick, label = "Reveal Answer" }) {
    return jsx("div", {
      className: "flex items-center justify-center py-4 w-full",
      children: jsxs(Button, {
        type: "button",
        size: "lg",
        onClick,
        className: "rounded-full px-8 gap-2 text-lg h-14",
        children: [jsx(EyeIcon, { size: 22 }), label]
      })
    });
  }

  // =========================================================
  // 1. MULTIPLICATION DOJO (1 TO 20 TABLES)
  // =========================================================
  function MultiplicationDojo({ onGrade }) {
    const [target, setTarget] = useState("11-20");
    const [maxMult, setMaxMult] = useState(12);
    const [pair, setPair] = useState(() => genPair("11-20", 12));
    const [inputVal, setInputVal] = useState("");
    const [revealed, setRevealed] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const [streak, setStreak] = useState(0);
    const inputRef = useRef(null);

    function genPair(t, m) {
      let a;
      if (t === "ALL") a = randInt(2, 20);
      else if (t === "11-20") a = randInt(11, 20);
      else a = parseInt(t, 10);
      const b = randInt(2, m);
      return { a, b, prod: a * b };
    }

    function nextQuestion(nextTarget = target, nextMax = maxMult) {
      setPair(genPair(nextTarget, nextMax));
      setInputVal("");
      setRevealed(false);
      setFeedback(null);
      setTimeout(() => inputRef.current?.focus(), 20);
    }

    function handleTargetChange(t) {
      setTarget(t);
      nextQuestion(t, maxMult);
    }

    function handleMaxChange(m) {
      setMaxMult(m);
      nextQuestion(target, m);
    }

    function getMentalTrick(a, b, prod) {
      if (a >= 11) {
        const tens = Math.floor(a / 10) * 10;
        const ones = a % 10;
        return `Mental Split: (${tens} × ${b}) + (${ones} × ${b}) = ${tens * b} + ${ones * b} = ${prod}`;
      }
      if (b >= 11) {
        const tens = Math.floor(b / 10) * 10;
        const ones = b % 10;
        return `Mental Split: (${a} × ${tens}) + (${a} × ${ones}) = ${a * tens} + ${a * ones} = ${prod}`;
      }
      return `Direct recall: ${a} × ${b} = ${prod}`;
    }

    function handleSubmit(e) {
      e.preventDefault();
      if (revealed) {
        const wasCorrect = feedback?.correct ?? null;
        if (wasCorrect !== null) {
          onGrade(wasCorrect);
        } else {
          onGrade(true);
        }
        nextQuestion();
        return;
      }
      const parsed = parseInt(inputVal, 10);
      if (Number.isNaN(parsed)) return;
      const isCorrect = parsed === pair.prod;
      setRevealed(true);
      setStreak(s => (isCorrect ? s + 1 : 0));
      setFeedback({
        correct: isCorrect,
        text: isCorrect
          ? "Correct! Press Enter or click Next."
          : `Incorrect (entered ${parsed}, off by ${Math.abs(parsed - pair.prod)})`
      });
    }

    function handleManualGrade(isCorrect) {
      setStreak(s => (isCorrect ? s + 1 : 0));
      onGrade(isCorrect);
      nextQuestion();
    }

    const modeLabel = target === "ALL" ? "ALL (2–20)" : target === "11-20" ? "11–20 ONLY" : `ONLY ${target}s TABLE`;

    return jsxs("div", {
      className: "flex flex-col items-center gap-6 w-full",
      children: [
        jsxs("div", {
          className: "w-full bg-muted/50 border border-border/50 rounded-2xl p-4 flex flex-col gap-3 text-xs",
          children: [
            jsxs("div", {
              className: "flex flex-wrap items-center justify-between gap-2",
              children: [
                jsxs("div", {
                  className: "flex flex-wrap gap-2",
                  children: [
                    jsx("button", {
                      type: "button",
                      onClick: () => handleTargetChange("ALL"),
                      className: `px-3 py-1.5 rounded-lg border font-semibold transition ${target === "ALL" ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`,
                      children: "ALL (2–20)"
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: () => handleTargetChange("11-20"),
                      className: `px-3 py-1.5 rounded-lg border font-semibold transition ${target === "11-20" ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`,
                      children: "11–20 ONLY"
                    })
                  ]
                }),
                jsxs("div", {
                  className: "flex flex-wrap items-center gap-2",
                  children: [
                    jsx("span", { className: "text-muted-foreground font-semibold", children: "MULTIPLIER:" }),
                    [12, 20].map(m =>
                      jsx("button", {
                        type: "button",
                        onClick: () => handleMaxChange(m),
                        className: `px-2.5 py-1.5 rounded-lg border font-semibold transition ${maxMult === m ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`,
                        children: `× 2–${m}`
                      }, m)
                    )
                  ]
                })
              ]
            }),
            jsxs("div", {
              className: "flex flex-col gap-2",
              children: [
                jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-widest", children: "Or lock single table:" }),
                jsx("div", {
                  className: "dojo-num-grid",
                  children: Array.from({ length: 20 }, (_, idx) => String(idx + 1)).map(num =>
                    jsx("button", {
                      type: "button",
                      onClick: () => handleTargetChange(num),
                      className: `py-1.5 rounded-lg border font-mono font-semibold transition ${target === num ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`,
                      children: num
                    }, num)
                  )
                })
              ]
            })
          ]
        }),
        jsxs("div", {
          className: "text-center flex flex-col items-center gap-2 py-2",
          children: [
            jsxs("div", {
              className: "text-xs font-mono text-primary uppercase tracking-widest",
              children: [`${modeLabel} (× 2–${maxMult})`, streak > 0 ? ` • Streak: ${streak}` : ""]
            }),
            jsxs("div", {
              className: "text-4xl md:text-6xl font-mono font-bold tracking-tight py-2",
              children: [
                jsx("span", { className: "ma", children: pair.a }),
                " × ",
                jsx("span", { className: "mb", children: pair.b }),
                " = ?"
              ]
            })
          ]
        }),
        jsxs("form", {
          onSubmit: handleSubmit,
          className: "dojo-mult-form flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md",
          children: [
            jsx("input", {
              ref: inputRef,
              type: "number",
              value: inputVal,
              onChange: e => setInputVal(e.target.value),
              placeholder: "Type answer...",
              className: "dojo-mult-input w-full bg-background border-2 border-border text-foreground text-xl font-mono font-bold text-center rounded-xl px-4 py-3 outline-none transition"
            }),
            jsx(Button, {
              type: "submit",
              size: "lg",
              className: "dojo-mult-btn w-full rounded-xl h-12 px-6",
              children: revealed ? "Next" : "Check"
            })
          ]
        }),
        trees.length > 0 && jsxs("div", {
          className: "w-full bg-muted/50 border border-border/50 rounded-2xl p-4 flex flex-col items-center gap-4",
          children: [
            // Mobile tab switcher when there are 2+ numbers
            trees.length > 1 && jsx("div", {
              className: "ft-mobile-tabs flex flex-wrap justify-center gap-2",
              children: trees.map((t, idx) => {
                const done = isTreeComplete(t);
                return jsxs("button", {
                  type: "button",
                  onClick: () => setActiveTreeIdx(idx),
                  className: `px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition ${activeTreeIdx === idx ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground"}`,
                  children: [t.val, done ? " ✓" : ""]
                }, idx);
              })
            }),
            // Desktop: all trees side-by-side; Mobile: active tabbed tree
            jsx("div", {
              className: "ft-trees-row w-full",
              children: trees.map((t, idx) =>
                jsx("div", {
                  className: `ft-tree-slot ${idx === activeTreeIdx ? "ft-tree-active" : ""}`,
                  children: jsx(FactorTreeNode, {
                    node: t,
                    onSplit: nodeId => handleSplit(idx, nodeId)
                  })
                }, `${t.val}-${idx}`)
              )
            }),
            // Whiteboard Matching / Highest Power Rows once all trees are complete
            trees.length >= 2 && trees.every(isTreeComplete) && (() => {
              const vals = trees.map(t => t.val);
              const { matchingHtml, highestHtml } = getMatchingAndHighestPower(vals);
              const gcfVal = vals.reduce((acc, n) => gcd(acc, n));
              const lcmVal = vals.reduce((acc, n) => lcm(acc, n));
              return jsxs("div", {
                className: "w-full max-w-md pt-3 border-t border-border/50 flex flex-col gap-1.5 text-center text-xs sm:text-sm font-mono",
                children: [
                  jsx("div", {
                    className: "text-foreground",
                    dangerouslySetInnerHTML: {
                      __html: `<span class="text-muted-foreground">matching = </span>${matchingHtml}${revealed ? ` <span class="text-primary font-bold">= ${gcfVal} (GCF)</span>` : ` <span class="text-muted-foreground">= ?</span>`}`
                    }
                  }),
                  jsx("div", {
                    className: "text-foreground",
                    dangerouslySetInnerHTML: {
                      __html: `<span class="text-muted-foreground">highest power = </span>${highestHtml}${revealed ? ` <span class="text-primary font-bold">= ${lcmVal} (LCM)</span>` : ` <span class="text-muted-foreground">= ?</span>`}`
                    }
                  })
                ]
              });
            })()
          ]
        }),
        !revealed
          ? jsx(RevealButton, { onClick: () => setRevealed(true) })
          : jsxs("div", {
              className: "w-full flex flex-col items-center gap-4 pt-2",
              children: [
                feedback && jsx("div", {
                  className: `text-sm font-mono font-semibold text-center ${feedback.correct ? "text-emerald-400" : "text-rose-400"}`,
                  children: feedback.text
                }),
                jsxs("div", {
                  className: "text-4xl md:text-5xl font-mono font-bold text-primary text-center",
                  children: [pair.a, " × ", pair.b, " = ", pair.prod]
                }),
                jsx("div", {
                  className: "w-full max-w-xl bg-muted/50 rounded-2xl p-6 border border-border/50 text-center font-mono text-sm md:text-base text-muted-foreground",
                  children: getMentalTrick(pair.a, pair.b, pair.prod)
                }),
                jsx(GradeButtons, { onGrade: handleManualGrade })
              ]
            })
      ]
    });
  }

  // =========================================================
  // 2. MAKE 24 / 32 / 36 CARD GAME
  // =========================================================
  function solve4Numbers(items, target) {
    if (items.length === 1) {
      return Math.abs(items[0].val - target) < 1e-6 ? items[0].expr : null;
    }
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const rest = items.filter((_, idx) => idx !== i && idx !== j);
        const a = items[i];
        const b = items[j];
        const candidates = [
          { val: a.val + b.val, expr: `(${a.expr} + ${b.expr})` },
          { val: a.val - b.val, expr: `(${a.expr} - ${b.expr})` },
          { val: b.val - a.val, expr: `(${b.expr} - ${a.expr})` },
          { val: a.val * b.val, expr: `(${a.expr} × ${b.expr})` }
        ];
        if (Math.abs(b.val) > 1e-9) candidates.push({ val: a.val / b.val, expr: `(${a.expr} ÷ ${b.expr})` });
        if (Math.abs(a.val) > 1e-9) candidates.push({ val: b.val / a.val, expr: `(${b.expr} ÷ ${a.expr})` });
        for (const cand of candidates) {
          const res = solve4Numbers([...rest, cand], target);
          if (res) return res;
        }
      }
    }
    return null;
  }

  function dealHand(target, maxCard) {
    let hand = [];
    let sol = null;
    for (let attempt = 0; attempt < 400; attempt++) {
      hand = [randInt(1, maxCard), randInt(1, maxCard), randInt(1, maxCard), randInt(1, maxCard)];
      sol = solve4Numbers(hand.map(n => ({ val: n, expr: String(n) })), target);
      if (sol) break;
    }
    if (sol && sol.startsWith("(") && sol.endsWith(")")) {
      sol = sol.slice(1, -1);
    }
    return {
      hand,
      solution: sol ? `${sol} = ${target}` : "No solution found"
    };
  }

  function Make24Dojo({ onGrade }) {
    const [target, setTarget] = useState(24);
    const [maxCard, setMaxCard] = useState(9);
    const [deal, setDeal] = useState(() => dealHand(24, 9));
    const [revealed, setRevealed] = useState(false);

    function refresh(t = target, m = maxCard) {
      setDeal(dealHand(t, m));
      setRevealed(false);
    }

    function handleGrade(isCorrect) {
      onGrade(isCorrect);
      refresh();
    }

    const cardColors = [
      "border-border text-foreground",
      "border-border text-foreground",
      "border-border text-foreground",
      "border-border text-foreground"
    ];

    return jsxs("div", {
      className: "flex flex-col items-center gap-6 w-full",
      children: [
        jsxs("div", {
          className: "w-full bg-muted/50 border border-border/50 rounded-2xl p-4 flex flex-wrap justify-between items-center gap-3 text-xs",
          children: [
            jsxs("div", {
              className: "flex flex-wrap items-center gap-2",
              children: [
                jsx("span", { className: "text-muted-foreground font-semibold", children: "TARGET:" }),
                [24, 32, 36].map(t =>
                  jsx("button", {
                    type: "button",
                    onClick: () => { setTarget(t); refresh(t, maxCard); },
                    className: `px-3 py-1.5 rounded-lg border font-semibold transition ${target === t ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`,
                    children: t === 24 ? "24 (Classic)" : String(t)
                  }, t)
                )
              ]
            }),
            jsxs("div", {
              className: "flex flex-wrap items-center gap-2",
              children: [
                jsx("span", { className: "text-muted-foreground font-semibold", children: "CARDS:" }),
                [9, 13].map(m =>
                  jsx("button", {
                    type: "button",
                    onClick: () => { setMaxCard(m); refresh(target, m); },
                    className: `px-3 py-1.5 rounded-lg border font-semibold transition ${maxCard === m ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`,
                    children: `1–${m}`
                  }, m)
                )
              ]
            })
          ]
        }),
        jsxs("div", {
          className: "text-center flex flex-col items-center gap-4 w-full",
          children: [
            jsxs("div", {
              className: "text-xs sm:text-sm font-mono font-bold uppercase tracking-widest text-muted-foreground",
              children: ["Goal: Make ", target, " using all 4 cards (+ − × ÷)"]
            }),
            jsx("div", {
              className: "dojo-cards-grid w-full max-w-md",
              children: deal.hand.map((num, idx) =>
                jsx("div", {
                  className: `dojo-card bg-background border-2 ${cardColors[idx]} rounded-2xl flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-mono font-bold shadow-sm`,
                  children: num
                }, idx)
              )
            })
          ]
        }),
        !revealed
          ? jsx(RevealButton, { onClick: () => setRevealed(true), label: "Show Solution" })
          : jsxs("div", {
              className: "w-full flex flex-col items-center gap-6 pt-2",
              children: [
                jsxs("div", {
                  className: "w-full max-w-xl bg-muted/50 rounded-2xl p-6 border border-border/50 text-center flex flex-col gap-2",
                  children: [
                    jsx("div", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "One Valid Solution" }),
                    jsx("div", { className: "text-2xl md:text-3xl font-mono font-bold text-primary", children: deal.solution }),
                    jsx("div", { className: "text-xs text-muted-foreground", children: "Multiple valid combinations may exist." })
                  ]
                }),
                jsx(GradeButtons, { onGrade: handleGrade })
              ]
            })
      ]
    });
  }

  // =========================================================
  // SHARED HTML-DRILL DOJO COMPONENT (for Reflexes, Axioms, Exponents, Logs, Trig, Graphs)
  // =========================================================
  function HtmlDrillDojo({ modes, initialMode, generator, onGrade }) {
    const [mode, setMode] = useState(initialMode);
    const [question, setQuestion] = useState(() => generator(initialMode));
    const [revealed, setRevealed] = useState(false);

    function next(m = mode) {
      setQuestion(generator(m));
      setRevealed(false);
    }

    function handleMode(m) {
      setMode(m);
      next(m);
    }

    function handleGrade(isCorrect) {
      onGrade(isCorrect);
      next();
    }

    return jsxs("div", {
      className: "flex flex-col items-center gap-6 w-full",
      children: [
        modes && modes.length > 0 && jsx("div", {
          className: "w-full bg-muted/50 border border-border/50 rounded-2xl p-4 flex flex-wrap justify-center gap-2 text-xs",
          children: modes.map(m =>
            jsx("button", {
              type: "button",
              onClick: () => handleMode(m.id),
              className: `px-3 py-1.5 rounded-lg border font-semibold transition ${mode === m.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`,
              children: m.label
            }, m.id)
          )
        }),
        jsxs("div", {
          className: "text-center flex flex-col items-center gap-3 py-2 w-full",
          children: [
            jsx("div", {
              className: "px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-semibold uppercase tracking-widest",
              children: question.cat
            }),
            jsx("div", {
              className: "text-2xl md:text-5xl font-mono font-bold leading-snug py-2 text-center max-w-full",
              dangerouslySetInnerHTML: { __html: question.prompt }
            }),
            question.hint && jsx("p", {
              className: "text-xs md:text-sm text-muted-foreground max-w-xl",
              children: question.hint
            })
          ]
        }),
        trees.length > 0 && jsxs("div", {
          className: "w-full bg-muted/50 border border-border/50 rounded-2xl p-4 flex flex-col items-center gap-4",
          children: [
            // Mobile tab switcher when there are 2+ numbers
            trees.length > 1 && jsx("div", {
              className: "ft-mobile-tabs flex flex-wrap justify-center gap-2",
              children: trees.map((t, idx) => {
                const done = isTreeComplete(t);
                return jsxs("button", {
                  type: "button",
                  onClick: () => setActiveTreeIdx(idx),
                  className: `px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition ${activeTreeIdx === idx ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground"}`,
                  children: [t.val, done ? " ✓" : ""]
                }, idx);
              })
            }),
            // Desktop: all trees side-by-side; Mobile: active tabbed tree
            jsx("div", {
              className: "ft-trees-row w-full",
              children: trees.map((t, idx) =>
                jsx("div", {
                  className: `ft-tree-slot ${idx === activeTreeIdx ? "ft-tree-active" : ""}`,
                  children: jsx(FactorTreeNode, {
                    node: t,
                    onSplit: nodeId => handleSplit(idx, nodeId)
                  })
                }, `${t.val}-${idx}`)
              )
            }),
            // Whiteboard Matching / Highest Power Rows once all trees are complete
            trees.length >= 2 && trees.every(isTreeComplete) && (() => {
              const vals = trees.map(t => t.val);
              const { matchingHtml, highestHtml } = getMatchingAndHighestPower(vals);
              const gcfVal = vals.reduce((acc, n) => gcd(acc, n));
              const lcmVal = vals.reduce((acc, n) => lcm(acc, n));
              return jsxs("div", {
                className: "w-full max-w-md pt-3 border-t border-border/50 flex flex-col gap-1.5 text-center text-xs sm:text-sm font-mono",
                children: [
                  jsx("div", {
                    className: "text-foreground",
                    dangerouslySetInnerHTML: {
                      __html: `<span class="text-muted-foreground">matching = </span>${matchingHtml}${revealed ? ` <span class="text-primary font-bold">= ${gcfVal} (GCF)</span>` : ` <span class="text-muted-foreground">= ?</span>`}`
                    }
                  }),
                  jsx("div", {
                    className: "text-foreground",
                    dangerouslySetInnerHTML: {
                      __html: `<span class="text-muted-foreground">highest power = </span>${highestHtml}${revealed ? ` <span class="text-primary font-bold">= ${lcmVal} (LCM)</span>` : ` <span class="text-muted-foreground">= ?</span>`}`
                    }
                  })
                ]
              });
            })()
          ]
        }),
        !revealed
          ? jsx(RevealButton, { onClick: () => setRevealed(true) })
          : jsxs("div", {
              className: "w-full flex flex-col items-center gap-6 pt-2",
              children: [
                jsx("div", {
                  className: "text-2xl md:text-5xl font-mono font-bold text-primary text-center max-w-full",
                  dangerouslySetInnerHTML: { __html: question.answer }
                }),
                question.steps && question.steps.length > 0 && jsxs("div", {
                  className: "w-full max-w-xl bg-muted/50 rounded-2xl p-6 border border-border/50 flex flex-col gap-3 text-sm md:text-base font-mono text-muted-foreground",
                  children: [
                    jsx("div", {
                      className: "text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1 text-center",
                      children: "Breakdown"
                    }),
                    question.steps.map((s, idx) =>
                      jsx("div", {
                        className: "leading-relaxed",
                        dangerouslySetInnerHTML: { __html: s }
                      }, idx)
                    )
                  ]
                }),
                jsx(GradeButtons, { onGrade: handleGrade })
              ]
            })
      ]
    });
  }

  // =========================================================
  // 3. NUMBER SENSE & ALGEBRA REFLEXES (5 GAMES)
  // =========================================================
  function genSignedGame() {
    const type = randInt(1, 4);
    if (type === 1) {
      const a = randInt(-18, 15);
      const b = randInt(2, 16);
      const ans = a - (-b);
      return {
        cat: "1. Signed Numbers (Double Negative)",
        prompt: `<span class="mw">${a}</span> <span class="mr">- (-${b})</span> = ?`,
        hint: "Subtracting a negative flips to addition!",
        answer: `<span class="mg">${ans}</span>`,
        steps: [
          `• Rule: a - (-b) = a + b`,
          `• Rewrite: <span class="mw">${a}</span> + <span class="mb">${b}</span> = <span class="mg">${ans}</span>`
        ]
      };
    }
    if (type === 2) {
      const base = randInt(2, 12);
      const paren = Math.random() < 0.5;
      const ans = paren ? base * base : -(base * base);
      return {
        cat: "1. Signed Numbers (Exponent Sign Trap)",
        prompt: paren ? `<span class="mb">(-${base})</span><sup class="mr">2</sup> = ?` : `<span class="mr">-</span><span class="mw">${base}</span><sup class="mr">2</sup> = ?`,
        hint: "Does the exponent apply to the negative sign or only the number?",
        answer: `<span class="mg">${ans}</span>`,
        steps: paren
          ? [`• Parentheses include the minus: (-${base})(-${base}) = <span class="mg">+${base * base}</span>`]
          : [`• No parentheses means apply exponent FIRST, then negate: -(${base} · ${base}) = <span class="mr">-${base * base}</span>`]
      };
    }
    if (type === 3) {
      const a = randInt(2, 9), b = randInt(2, 9), c = randInt(1, 12);
      const prod = a * b;
      const ans = prod + c;
      return {
        cat: "1. Signed Numbers (Multiply + Subtract)",
        prompt: `(<span class="mr">-${a}</span>)(<span class="mb">-${b}</span>) - (<span class="mc">-${c}</span>) = ?`,
        hint: "Negative × Negative = Positive. Minus a negative = Plus.",
        answer: `<span class="mg">${ans}</span>`,
        steps: [
          `• Product: (-${a})(-${b}) = <span class="ma">+${prod}</span>`,
          `• Subtract negative: ${prod} + ${c} = <span class="mg">${ans}</span>`
        ]
      };
    }
    const b = randInt(2, 12) * (Math.random() < 0.5 ? -1 : 1);
    const q = randInt(2, 12) * (Math.random() < 0.5 ? -1 : 1);
    const a = b * q;
    return {
      cat: "1. Signed Numbers (Division)",
      prompt: `${fracHtml(`<span class="mw">${a}</span>`, `<span class="mb">${b}</span>`)} = ?`,
      hint: "Same signs = Positive (+). Different signs = Negative (-).",
      answer: `<span class="mg">${q}</span>`,
      steps: [
        `• Magnitude: ${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(q)}`,
        `• Sign check: ${(a < 0) === (b < 0) ? "Same signs → Positive (+)" : "Opposite signs → Negative (-)"} → <span class="mg">${q}</span>`
      ]
    };
  }

  function genPowersGame() {
    const type = randInt(1, 4);
    if (type === 1) {
      const n = randInt(11, 20);
      return {
        cat: "2. Perfect Squares (11²–20²)",
        prompt: `<span class="mw">${n}</span><sup class="mr">2</sup> = ?`,
        hint: "Memorize 11² through 20² cold!",
        answer: `<span class="mg">${n * n}</span>`,
        steps: [`• ${n} × ${n} = (10 + ${n - 10})² = 100 + ${20 * (n - 10)} + ${(n - 10) * (n - 10)} = <span class="mg">${n * n}</span>`]
      };
    }
    if (type === 2) {
      const n = randInt(2, 10);
      if (Math.random() < 0.45) {
        const p = randInt(4, 10);
        return {
          cat: "2. Powers of 2",
          prompt: `<span class="mw">2</span><sup class="mr">${p}</sup> = ?`,
          hint: "Double from 2⁵ = 32 or 2⁸ = 256!",
          answer: `<span class="mg">${Math.pow(2, p)}</span>`,
          steps: [`• 2<sup>${p}</sup> = <span class="mg">${Math.pow(2, p)}</span> (Benchmarks: 2⁵=32, 2⁸=256, 2¹⁰=1024)`]
        };
      }
      return {
        cat: "2. Perfect Cubes (2³–10³)",
        prompt: `<span class="mw">${n}</span><sup class="mr">3</sup> = ?`,
        hint: "Multiply n × n × n.",
        answer: `<span class="mg">${n * n * n}</span>`,
        steps: [`• ${n}² × ${n} = ${n * n} × ${n} = <span class="mg">${n * n * n}</span>`]
      };
    }
    if (type === 3) {
      const cases = [
        { base: 8, num: 2, den: 3, root: 2, ans: 4 },
        { base: 27, num: 2, den: 3, root: 3, ans: 9 },
        { base: 16, num: 3, den: 4, root: 2, ans: 8 },
        { base: 16, num: 3, den: 2, root: 4, ans: 64 },
        { base: 25, num: 3, den: 2, root: 5, ans: 125 },
        { base: 32, num: 3, den: 5, root: 2, ans: 8 },
        { base: 64, num: 2, den: 3, root: 4, ans: 16 },
        { base: 81, num: 3, den: 4, root: 3, ans: 27 }
      ];
      const c = pickRandom(cases);
      const neg = Math.random() < 0.4;
      const finalAns = neg ? fracHtml(1, c.ans, "mg", "ma") : `<span class="mg">${c.ans}</span>`;
      return {
        cat: "2. Fractional Exponents",
        prompt: `<span class="mw">${c.base}</span>${expFracHtml(`${neg ? "-" : ""}${c.num}`, c.den, "mr", "mb")} = ?`,
        hint: "Take the bottom ROOT first, then raise to the top POWER (flip if negative!).",
        answer: finalAns,
        steps: [
          `• Root first: <sup class="mb">${c.den}</sup>√${c.base} = <span class="mc">${c.root}</span>`,
          `• Raise to power: <span class="mc">${c.root}</span><sup class="mr">${c.num}</sup> = <span class="ma">${c.ans}</span>${neg ? ` → negative exponent flips it to ${finalAns}` : ""}`
        ]
      };
    }
    const k = randInt(2, 7);
    const p = pickRandom([2, 3, 5, 6, 7]);
    const inside = k * k * p;
    return {
      cat: "2. Simplify Square Root",
      prompt: `Simplify: √(<span class="ma">${inside}</span>)`,
      hint: "Pull out the largest perfect square factor!",
      answer: `<span class="mg">${k}√${p}</span>`,
      steps: [`• Split perfect square: √(<span class="mr">${k * k}</span> · <span class="mb">${p}</span>) = √${k * k} · √${p} = <span class="mg">${k}√${p}</span>`]
    };
  }

  function genDivisibilityGame() {
    const n = randInt(120, 2400);
    const checks = [2, 3, 4, 5, 6, 8, 9, 11];
    const hits = checks.filter(d => n % d === 0);
    const digitSum = String(n).split("").reduce((a, b) => a + Number(b), 0);
    const last2 = n % 100;
    const digits = String(n).split("").map(Number);
    const altSum = digits.reduce((acc, d, i) => acc + (i % 2 === 0 ? d : -d), 0);
    return {
      cat: "3. Divisibility Radar",
      prompt: `Which of <span class="mc">{2, 3, 4, 5, 6, 8, 9, 11}</span> divide evenly into <span class="ma">${n}</span>?`,
      hint: "Use last digits (2,4,5,8), digit sum (3,9), combo (6), and alternating sum (11).",
      answer: hits.length ? `<span class="mg">${hits.join(", ")}</span>` : `<span class="mr">NONE of those!</span>`,
      steps: [
        `• Even / 5: Ends in ${n % 10} → ÷2: ${n % 2 === 0 ? "<span class='mg'>YES</span>" : "no"}, ÷5: ${n % 5 === 0 ? "<span class='mg'>YES</span>" : "no"}`,
        `• Digit Sum (÷3, ÷9): Sum = ${digitSum} → ÷3: ${n % 3 === 0 ? "<span class='mg'>YES</span>" : "no"}, ÷9: ${n % 9 === 0 ? "<span class='mg'>YES</span>" : "no"} (÷6 = ÷2 & ÷3: ${n % 6 === 0 ? "<span class='mg'>YES</span>" : "no"})`,
        `• Last 2 / 3 Digits: Last 2 = ${last2} (÷4: ${n % 4 === 0 ? "<span class='mg'>YES</span>" : "no"}), Last 3 = ${n % 1000} (÷8: ${n % 8 === 0 ? "<span class='mg'>YES</span>" : "no"})`,
        `• Alternating Sum (÷11): ${altSum} → ÷11: ${n % 11 === 0 ? "<span class='mg'>YES</span>" : "no"}`
      ]
    };
  }

  function genFactorPairsGame() {
    let r1 = randInt(-12, 12);
    let r2 = randInt(-12, 12);
    if (r1 === 0) r1 = 3;
    if (r2 === 0) r2 = -4;
    const prod = r1 * r2;
    const sum = r1 + r2;
    const bSign = sum >= 0 ? `+ ${sum}` : `- ${Math.abs(sum)}`;
    const cSign = prod >= 0 ? `+ ${prod}` : `- ${Math.abs(prod)}`;
    const f1 = r1 >= 0 ? `(x + ${r1})` : `(x - ${Math.abs(r1)})`;
    const f2 = r2 >= 0 ? `(x + ${r2})` : `(x - ${Math.abs(r2)})`;
    return {
      cat: "4. Factor Pair Intuition",
      prompt: `Product = <span class="mr">${prod}</span>, Sum = <span class="mb">${sum}</span><div class="text-base text-muted-foreground mt-2">(Quadratic: x² ${bSign}x ${cSign})</div>`,
      hint: "If Product is negative, signs are opposite. If positive, both match the Sum's sign!",
      answer: `<span class="mg">${r1}</span> and <span class="mg">${r2}</span>`,
      steps: [
        `• Multiply: (<span class="mg">${r1}</span>)(<span class="mg">${r2}</span>) = <span class="mr">${prod}</span>`,
        `• Add: <span class="mg">${r1}</span> + (<span class="mg">${r2}</span>) = <span class="mb">${sum}</span>`,
        `• Factored quadratic: ${f1}${f2}`
      ]
    };
  }

  function genEstimationGame() {
    if (Math.random() < 0.55) {
      const table = [
        { n: 1, d: 8, dec: "0.125", pct: "12.5%" },
        { n: 3, d: 8, dec: "0.375", pct: "37.5%" },
        { n: 5, d: 8, dec: "0.625", pct: "62.5%" },
        { n: 7, d: 8, dec: "0.875", pct: "87.5%" },
        { n: 1, d: 6, dec: "0.167", pct: "16.7%" },
        { n: 5, d: 6, dec: "0.833", pct: "83.3%" },
        { n: 1, d: 3, dec: "0.333", pct: "33.3%" },
        { n: 2, d: 3, dec: "0.667", pct: "66.7%" },
        { n: 3, d: 4, dec: "0.75", pct: "75%" },
        { n: 2, d: 5, dec: "0.40", pct: "40%" },
        { n: 3, d: 5, dec: "0.60", pct: "60%" },
        { n: 1, d: 12, dec: "0.083", pct: "8.3%" }
      ];
      const item = pickRandom(table);
      return {
        cat: "5. Fraction ↔ Decimal ↔ Percent",
        prompt: `Convert ${fracHtml(item.n, item.d, "mr", "mb")} to Decimal & Percent`,
        hint: "Use benchmark fractions (1/8 = 0.125, 1/3 ≈ 0.333, 1/6 ≈ 0.167).",
        answer: `<span class="mg">${item.dec}</span> &nbsp;|&nbsp; <span class="mc">${item.pct}</span>`,
        steps: [
          `• ${item.n} ÷ ${item.d} ≈ <span class="mg">${item.dec}</span>`,
          `• Multiply by 100 → <span class="mc">${item.pct}</span>`
        ]
      };
    }
    let n = randInt(10, 190);
    while (Number.isInteger(Math.sqrt(n))) n++;
    const low = Math.floor(Math.sqrt(n));
    const high = low + 1;
    const est = Math.sqrt(n).toFixed(1);
    return {
      cat: "5. Square Root Estimation",
      prompt: `Estimate √(<span class="ma">${n}</span>) to 1 decimal`,
      hint: "Trap it between two consecutive perfect squares!",
      answer: `<span class="mg">≈ ${est}</span>`,
      steps: [
        `• Trap between squares: ${low}² = <span class="mb">${low * low}</span> < <span class="ma">${n}</span> < <span class="mr">${high * high}</span> = ${high}²`,
        `• Exact 1-decimal estimate: <span class="mg">≈ ${est}</span>`
      ]
    };
  }

  function genNumberSenseQuestion(mode) {
    let g = mode;
    if (g === "ALL") g = pickRandom(["SIGNED", "POWERS", "DIVISIBILITY", "FACTOR_PAIRS", "ESTIMATION"]);
    if (g === "SIGNED") return genSignedGame();
    if (g === "POWERS") return genPowersGame();
    if (g === "DIVISIBILITY") return genDivisibilityGame();
    if (g === "FACTOR_PAIRS") return genFactorPairsGame();
    return genEstimationGame();
  }

  function NumberSenseReflexesDojo({ onGrade }) {
    return jsx(HtmlDrillDojo, {
      modes: [
        { id: "ALL", label: "All 5 Random" },
        { id: "SIGNED", label: "1. Signed Numbers" },
        { id: "POWERS", label: "2. Powers & Roots" },
        { id: "DIVISIBILITY", label: "3. Divisibility Radar" },
        { id: "FACTOR_PAIRS", label: "4. Factor Pairs" },
        { id: "ESTIMATION", label: "5. Frac/Dec/% & √Est" }
      ],
      initialMode: "ALL",
      generator: genNumberSenseQuestion,
      onGrade
    });
  }

  // =========================================================
  // 4. ALGEBRAIC AXIOMS DOJO (FORWARDS & BACKWARDS)
  // =========================================================
  function genAxiomQuestion(mode) {
    const dir = mode === "ALL" ? pickRandom(["FWD", "BWD"]) : mode;
    const axioms = [
      {
        name: "Commutative (Addition)",
        fwdPrompt: `<span class="mr">a</span> + <span class="mb">b</span> = ?`,
        fwdAns: `<span class="mb">b</span> + <span class="mr">a</span>`,
        bwdPrompt: `? = <span class="mb">b</span> + <span class="mr">a</span>`,
        bwdAns: `<span class="mr">a</span> + <span class="mb">b</span>`,
        rule: `<span class="mr">a</span> + <span class="mb">b</span> = <span class="mb">b</span> + <span class="mr">a</span>`
      },
      {
        name: "Commutative (Multiplication)",
        fwdPrompt: `<span class="mr">a</span><span class="mb">b</span> = ?`,
        fwdAns: `<span class="mb">b</span><span class="mr">a</span>`,
        bwdPrompt: `? = <span class="mb">b</span><span class="mr">a</span>`,
        bwdAns: `<span class="mr">a</span><span class="mb">b</span>`,
        rule: `<span class="mr">a</span><span class="mb">b</span> = <span class="mb">b</span><span class="mr">a</span>`
      },
      {
        name: "Associative (Addition)",
        fwdPrompt: `(<span class="mr">a</span> + <span class="mb">b</span>) + <span class="ma">c</span> = ?`,
        fwdAns: `<span class="mr">a</span> + (<span class="mb">b</span> + <span class="ma">c</span>)`,
        bwdPrompt: `<span class="mr">a</span> + (<span class="mb">b</span> + <span class="ma">c</span>) = ?`,
        bwdAns: `(<span class="mr">a</span> + <span class="mb">b</span>) + <span class="ma">c</span>`,
        rule: `(<span class="mr">a</span> + <span class="mb">b</span>) + <span class="ma">c</span> = <span class="mr">a</span> + (<span class="mb">b</span> + <span class="ma">c</span>)`
      },
      {
        name: "Associative (Multiplication)",
        fwdPrompt: `(<span class="mr">a</span><span class="mb">b</span>)<span class="ma">c</span> = ?`,
        fwdAns: `<span class="mr">a</span>(<span class="mb">b</span><span class="ma">c</span>)`,
        bwdPrompt: `<span class="mr">a</span>(<span class="mb">b</span><span class="ma">c</span>) = ?`,
        bwdAns: `(<span class="mr">a</span><span class="mb">b</span>)<span class="ma">c</span>`,
        rule: `(<span class="mr">a</span><span class="mb">b</span>)<span class="ma">c</span> = <span class="mr">a</span>(<span class="mb">b</span><span class="ma">c</span>)`
      },
      {
        name: "Distributive",
        fwdPrompt: `<span class="ma">a</span>(<span class="mr">b</span> + <span class="mb">c</span>) = ?`,
        fwdAns: `<span class="ma">a</span><span class="mr">b</span> + <span class="ma">a</span><span class="mb">c</span>`,
        bwdPrompt: `<span class="ma">a</span><span class="mr">b</span> + <span class="ma">a</span><span class="mb">c</span> = ?`,
        bwdAns: `<span class="ma">a</span>(<span class="mr">b</span> + <span class="mb">c</span>)`,
        rule: `<span class="ma">a</span>(<span class="mr">b</span> + <span class="mb">c</span>) = <span class="ma">a</span><span class="mr">b</span> + <span class="ma">a</span><span class="mb">c</span>`
      },
      {
        name: "Additive Identity",
        fwdPrompt: `<span class="mw">a</span> + <span class="ma">0</span> = ?`,
        fwdAns: `<span class="mw">a</span>`,
        bwdPrompt: `<span class="mw">a</span> = ? <span class="text-lg text-muted-foreground">(Additive Identity)</span>`,
        bwdAns: `<span class="mw">a</span> + <span class="ma">0</span>`,
        rule: `<span class="mw">a</span> + <span class="ma">0</span> = <span class="mw">a</span>`
      },
      {
        name: "Multiplicative Identity",
        fwdPrompt: `<span class="mw">a</span> · <span class="ma">1</span> = ?`,
        fwdAns: `<span class="mw">a</span>`,
        bwdPrompt: `<span class="mw">a</span> = ? <span class="text-lg text-muted-foreground">(Multiplicative Identity)</span>`,
        bwdAns: `<span class="mw">a</span> · <span class="ma">1</span>`,
        rule: `<span class="mw">a</span> · <span class="ma">1</span> = <span class="mw">a</span>`
      },
      {
        name: "Additive Inverse",
        fwdPrompt: `<span class="mw">a</span> + (<span class="mr">-a</span>) = ?`,
        fwdAns: `<span class="ma">0</span>`,
        bwdPrompt: `<span class="ma">0</span> = ? <span class="text-lg text-muted-foreground">(Additive Inverse)</span>`,
        bwdAns: `<span class="mw">a</span> + (<span class="mr">-a</span>)`,
        rule: `<span class="mw">a</span> + (<span class="mr">-a</span>) = <span class="ma">0</span>`
      },
      {
        name: "Multiplicative Inverse",
        fwdPrompt: `<span class="mw">a</span> · ${fracHtml("1", `<span class="mb">a</span>`)} = ?`,
        fwdAns: `<span class="ma">1</span>`,
        bwdPrompt: `<span class="ma">1</span> = ? <span class="text-lg text-muted-foreground">(Multiplicative Inverse)</span>`,
        bwdAns: `<span class="mw">a</span> · ${fracHtml("1", `<span class="mb">a</span>`)}`,
        rule: `<span class="mw">a</span> · ${fracHtml("1", `<span class="mb">a</span>`)} = <span class="ma">1</span>`
      },
      {
        name: "Zero Product",
        fwdPrompt: `<span class="mr">a</span><span class="mb">b</span> = 0 ⇔ ?`,
        fwdAns: `<span class="mr">a</span> = 0 or <span class="mb">b</span> = 0`,
        bwdPrompt: `<span class="mr">a</span> = 0 or <span class="mb">b</span> = 0 ⇔ ?`,
        bwdAns: `<span class="mr">a</span><span class="mb">b</span> = 0`,
        rule: `<span class="mr">a</span><span class="mb">b</span> = 0 ⇔ <span class="mr">a</span> = 0 or <span class="mb">b</span> = 0`
      }
    ];
    const ax = pickRandom(axioms);
    if (dir === "FWD") {
      return {
        cat: `Forwards // ${ax.name}`,
        prompt: ax.fwdPrompt,
        hint: `Complete the ${ax.name.toLowerCase()} axiom.`,
        answer: ax.fwdAns,
        steps: [`• <strong>${ax.name}:</strong> ${ax.rule}`]
      };
    }
    return {
      cat: `Backwards // ${ax.name}`,
      prompt: ax.bwdPrompt,
      hint: `Recall the ${ax.name.toLowerCase()} axiom in reverse.`,
      answer: ax.bwdAns,
      steps: [`• <strong>${ax.name}:</strong> ${ax.rule}`]
    };
  }

  function AxiomDojo({ onGrade }) {
    return jsx(HtmlDrillDojo, {
      modes: [
        { id: "ALL", label: "All 20 Random (Fwd & Bwd)" },
        { id: "FWD", label: "Forwards Only" },
        { id: "BWD", label: "Backwards Only" }
      ],
      initialMode: "ALL",
      generator: genAxiomQuestion,
      onGrade
    });
  }

  // =========================================================
  // 5. EXPONENT RULES DOJO (FORWARDS & BACKWARDS)
  // =========================================================
  function genExponentRuleQuestion(mode) {
    const dir = mode === "ALL" ? pickRandom(["FWD", "BWD"]) : mode;
    const rules = [
      {
        name: "Product Rule",
        fwdPrompt: `<span class="mw">a</span><sup class="mr">m</sup> · <span class="mw">a</span><sup class="mb">n</sup> = ?`,
        fwdAns: `<span class="mw">a</span><sup class="mr">m</sup><sup class="ma">+</sup><sup class="mb">n</sup>`,
        bwdPrompt: `<span class="mw">a</span><sup class="mr">m</sup><sup class="ma">+</sup><sup class="mb">n</sup> = ?`,
        bwdAns: `<span class="mw">a</span><sup class="mr">m</sup> · <span class="mw">a</span><sup class="mb">n</sup>`,
        rule: `<span class="mw">a</span><sup class="mr">m</sup> · <span class="mw">a</span><sup class="mb">n</sup> = <span class="mw">a</span><sup class="mr">m</sup><sup class="ma">+</sup><sup class="mb">n</sup>`
      },
      {
        name: "Quotient Rule",
        fwdPrompt: `${fracHtml(`<span class="mw">a</span><sup class="mr">m</sup>`, `<span class="mw">a</span><sup class="mb">n</sup>`)} = ?`,
        fwdAns: `<span class="mw">a</span><sup class="mr">m</sup><sup class="ma">-</sup><sup class="mb">n</sup>`,
        bwdPrompt: `<span class="mw">a</span><sup class="mr">m</sup><sup class="ma">-</sup><sup class="mb">n</sup> = ?`,
        bwdAns: `${fracHtml(`<span class="mw">a</span><sup class="mr">m</sup>`, `<span class="mw">a</span><sup class="mb">n</sup>`)}`,
        rule: `${fracHtml(`<span class="mw">a</span><sup class="mr">m</sup>`, `<span class="mw">a</span><sup class="mb">n</sup>`)} = <span class="mw">a</span><sup class="mr">m</sup><sup class="ma">-</sup><sup class="mb">n</sup>`
      },
      {
        name: "Power of a Power",
        fwdPrompt: `(<span class="mw">a</span><sup class="mr">m</sup>)<sup class="mb">n</sup> = ?`,
        fwdAns: `<span class="mw">a</span><sup class="mr">m</sup><sup class="mb">n</sup>`,
        bwdPrompt: `<span class="mw">a</span><sup class="mr">m</sup><sup class="mb">n</sup> = ?`,
        bwdAns: `(<span class="mw">a</span><sup class="mr">m</sup>)<sup class="mb">n</sup>`,
        rule: `(<span class="mw">a</span><sup class="mr">m</sup>)<sup class="mb">n</sup> = <span class="mw">a</span><sup class="mr">m</sup><sup class="mb">n</sup>`
      },
      {
        name: "Power of a Product",
        fwdPrompt: `(<span class="mr">a</span><span class="mb">b</span>)<sup class="ma">n</sup> = ?`,
        fwdAns: `<span class="mr">a</span><sup class="ma">n</sup><span class="mb">b</span><sup class="ma">n</sup>`,
        bwdPrompt: `<span class="mr">a</span><sup class="ma">n</sup><span class="mb">b</span><sup class="ma">n</sup> = ?`,
        bwdAns: `(<span class="mr">a</span><span class="mb">b</span>)<sup class="ma">n</sup>`,
        rule: `(<span class="mr">a</span><span class="mb">b</span>)<sup class="ma">n</sup> = <span class="mr">a</span><sup class="ma">n</sup><span class="mb">b</span><sup class="ma">n</sup>`
      },
      {
        name: "Power of a Quotient",
        fwdPrompt: `(${fracHtml(`<span class="mr">a</span>`, `<span class="mb">b</span>`)})<sup class="ma">n</sup> = ?`,
        fwdAns: `${fracHtml(`<span class="mr">a</span><sup class="ma">n</sup>`, `<span class="mb">b</span><sup class="ma">n</sup>`)}`,
        bwdPrompt: `${fracHtml(`<span class="mr">a</span><sup class="ma">n</sup>`, `<span class="mb">b</span><sup class="ma">n</sup>`)} = ?`,
        bwdAns: `(${fracHtml(`<span class="mr">a</span>`, `<span class="mb">b</span>`)})<sup class="ma">n</sup>`,
        rule: `(${fracHtml(`<span class="mr">a</span>`, `<span class="mb">b</span>`)})<sup class="ma">n</sup> = ${fracHtml(`<span class="mr">a</span><sup class="ma">n</sup>`, `<span class="mb">b</span><sup class="ma">n</sup>`)}`
      },
      {
        name: "Zero Exponent",
        fwdPrompt: `<span class="mw">a</span><sup class="ma">0</sup> = ?`,
        fwdAns: `<span class="mg">1</span>`,
        bwdPrompt: `<span class="mg">1</span> = ? <span class="text-lg text-muted-foreground">(Zero Exponent)</span>`,
        bwdAns: `<span class="mw">a</span><sup class="ma">0</sup>`,
        rule: `<span class="mw">a</span><sup class="ma">0</sup> = <span class="mg">1</span> (a ≠ 0)`
      },
      {
        name: "Negative Exponent",
        fwdPrompt: `<span class="mw">a</span><sup class="mr">-n</sup> = ?`,
        fwdAns: `${fracHtml("1", `<span class="mw">a</span><sup class="mr">n</sup>`)}`,
        bwdPrompt: `${fracHtml("1", `<span class="mw">a</span><sup class="mr">n</sup>`)} = ?`,
        bwdAns: `<span class="mw">a</span><sup class="mr">-n</sup>`,
        rule: `<span class="mw">a</span><sup class="mr">-n</sup> = ${fracHtml("1", `<span class="mw">a</span><sup class="mr">n</sup>`)}`
      },
      {
        name: "Negative Fraction Exponent",
        fwdPrompt: `(${fracHtml(`<span class="mr">a</span>`, `<span class="mb">b</span>`)})<sup class="ma">-n</sup> = ?`,
        fwdAns: `(${fracHtml(`<span class="mb">b</span>`, `<span class="mr">a</span>`)})<sup class="ma">n</sup> = ${fracHtml(`<span class="mb">b</span><sup class="ma">n</sup>`, `<span class="mr">a</span><sup class="ma">n</sup>`)}`,
        bwdPrompt: `(${fracHtml(`<span class="mb">b</span>`, `<span class="mr">a</span>`)})<sup class="ma">n</sup> = ? <span class="text-lg text-muted-foreground">(Negative Exp)</span>`,
        bwdAns: `(${fracHtml(`<span class="mr">a</span>`, `<span class="mb">b</span>`)})<sup class="ma">-n</sup>`,
        rule: `(${fracHtml(`<span class="mr">a</span>`, `<span class="mb">b</span>`)})<sup class="ma">-n</sup> = (${fracHtml(`<span class="mb">b</span>`, `<span class="mr">a</span>`)})<sup class="ma">n</sup>`
      },
      {
        name: "Radical / Fractional Exponent",
        fwdPrompt: `<span class="mw">a</span>${expFracHtml("m", "n", "mr", "mb")} = ?`,
        fwdAns: `<sup class="mb">n</sup>√(<span class="mw">a</span><sup class="mr">m</sup>) = (<sup class="mb">n</sup>√<span class="mw">a</span>)<sup class="mr">m</sup>`,
        bwdPrompt: `<sup class="mb">n</sup>√(<span class="mw">a</span><sup class="mr">m</sup>) = ?`,
        bwdAns: `<span class="mw">a</span>${expFracHtml("m", "n", "mr", "mb")}`,
        rule: `<span class="mw">a</span>${expFracHtml("m", "n", "mr", "mb")} = <sup class="mb">n</sup>√(<span class="mw">a</span><sup class="mr">m</sup>) = (<sup class="mb">n</sup>√<span class="mw">a</span>)<sup class="mr">m</sup>`
      }
    ];
    const r = pickRandom(rules);
    if (dir === "FWD") {
      return {
        cat: `Forwards // ${r.name}`,
        prompt: r.fwdPrompt,
        hint: `Apply the ${r.name.toLowerCase()} forwards.`,
        answer: r.fwdAns,
        steps: [`• <strong>${r.name}:</strong> ${r.rule}`]
      };
    }
    return {
      cat: `Backwards // ${r.name}`,
      prompt: r.bwdPrompt,
      hint: `Rewrite using the ${r.name.toLowerCase()} in reverse.`,
      answer: r.bwdAns,
      steps: [`• <strong>${r.name}:</strong> ${r.rule}`]
    };
  }

  function ExponentDojo({ onGrade }) {
    return jsx(HtmlDrillDojo, {
      modes: [
        { id: "ALL", label: "All 18 Random (Fwd & Bwd)" },
        { id: "FWD", label: "Forwards Only" },
        { id: "BWD", label: "Backwards Only" }
      ],
      initialMode: "ALL",
      generator: genExponentRuleQuestion,
      onGrade
    });
  }

  // =========================================================
  // 6. LOGARITHMIC RULES DOJO (FORWARDS & BACKWARDS)
  // =========================================================
  function genLogRuleQuestion(mode) {
    const dir = mode === "ALL" ? pickRandom(["FWD", "BWD"]) : mode;
    const rules = [
      {
        name: "Log ↔ Exponent Conversion",
        fwdPrompt: `<span class="mw">log<sub>a</sub></span><span class="mb">c</span> = <span class="mr">b</span> &nbsp;⇔&nbsp; ?`,
        fwdAns: `<span class="mw">a</span><sup class="mr">b</sup> = <span class="mb">c</span>`,
        bwdPrompt: `<span class="mw">a</span><sup class="mr">b</sup> = <span class="mb">c</span> &nbsp;⇔&nbsp; ?`,
        bwdAns: `<span class="mw">log<sub>a</sub></span><span class="mb">c</span> = <span class="mr">b</span>`,
        rule: `<span class="mw">log<sub>a</sub></span><span class="mb">c</span> = <span class="mr">b</span> ⇔ <span class="mw">a</span><sup class="mr">b</sup> = <span class="mb">c</span>`
      },
      {
        name: "Product Rule",
        fwdPrompt: `<span class="mw">log<sub>a</sub></span>(<span class="mr">M</span><span class="mb">N</span>) = ?`,
        fwdAns: `<span class="mw">log<sub>a</sub></span> <span class="mr">M</span> + <span class="mw">log<sub>a</sub></span> <span class="mb">N</span>`,
        bwdPrompt: `<span class="mw">log<sub>a</sub></span> <span class="mr">M</span> + <span class="mw">log<sub>a</sub></span> <span class="mb">N</span> = ?`,
        bwdAns: `<span class="mw">log<sub>a</sub></span>(<span class="mr">M</span><span class="mb">N</span>)`,
        rule: `<span class="mw">log<sub>a</sub></span>(<span class="mr">M</span><span class="mb">N</span>) = <span class="mw">log<sub>a</sub></span> <span class="mr">M</span> + <span class="mw">log<sub>a</sub></span> <span class="mb">N</span>`
      },
      {
        name: "Quotient Rule",
        fwdPrompt: `<span class="mw">log<sub>a</sub></span>(${fracHtml(`<span class="mr">M</span>`, `<span class="mb">N</span>`)}) = ?`,
        fwdAns: `<span class="mw">log<sub>a</sub></span> <span class="mr">M</span> - <span class="mw">log<sub>a</sub></span> <span class="mb">N</span>`,
        bwdPrompt: `<span class="mw">log<sub>a</sub></span> <span class="mr">M</span> - <span class="mw">log<sub>a</sub></span> <span class="mb">N</span> = ?`,
        bwdAns: `<span class="mw">log<sub>a</sub></span>(${fracHtml(`<span class="mr">M</span>`, `<span class="mb">N</span>`)})`,
        rule: `<span class="mw">log<sub>a</sub></span>(${fracHtml(`<span class="mr">M</span>`, `<span class="mb">N</span>`)}) = <span class="mw">log<sub>a</sub></span> <span class="mr">M</span> - <span class="mw">log<sub>a</sub></span> <span class="mb">N</span>`
      },
      {
        name: "Power Rule",
        fwdPrompt: `<span class="mw">log<sub>a</sub></span>(<span class="mb">M</span><sup class="mr">p</sup>) = ?`,
        fwdAns: `<span class="mr">p</span> · <span class="mw">log<sub>a</sub></span> <span class="mb">M</span>`,
        bwdPrompt: `<span class="mr">p</span> · <span class="mw">log<sub>a</sub></span> <span class="mb">M</span> = ?`,
        bwdAns: `<span class="mw">log<sub>a</sub></span>(<span class="mb">M</span><sup class="mr">p</sup>)`,
        rule: `<span class="mw">log<sub>a</sub></span>(<span class="mb">M</span><sup class="mr">p</sup>) = <span class="mr">p</span> · <span class="mw">log<sub>a</sub></span> <span class="mb">M</span>`
      },
      {
        name: "Unit Identity",
        fwdPrompt: `<span class="mw">log<sub>a</sub></span>(<span class="ma">1</span>) = ?`,
        fwdAns: `<span class="ma">0</span>`,
        bwdPrompt: `<span class="ma">0</span> = ? <span class="text-lg text-muted-foreground">(Log Unit Identity)</span>`,
        bwdAns: `<span class="mw">log<sub>a</sub></span>(<span class="ma">1</span>)`,
        rule: `<span class="mw">log<sub>a</sub></span>(<span class="ma">1</span>) = <span class="ma">0</span>`
      },
      {
        name: "Log-Base Cancellation",
        fwdPrompt: `<span class="mw">log<sub>a</sub></span>(<span class="mw">a</span><sup class="mr">x</sup>) = ?`,
        fwdAns: `<span class="mr">x</span>`,
        bwdPrompt: `<span class="mr">x</span> = ? <span class="text-lg text-muted-foreground">(Log-Base Cancellation)</span>`,
        bwdAns: `<span class="mw">log<sub>a</sub></span>(<span class="mw">a</span><sup class="mr">x</sup>)`,
        rule: `<span class="mw">log<sub>a</sub></span>(<span class="mw">a</span><sup class="mr">x</sup>) = <span class="mr">x</span>`
      },
      {
        name: "Exponential-Log Cancellation",
        fwdPrompt: `<span class="mw">a</span><sup class="mw">log<sub>a</sub></sup><sup class="mb">x</sup> = ?`,
        fwdAns: `<span class="mb">x</span>`,
        bwdPrompt: `<span class="mb">x</span> = ? <span class="text-lg text-muted-foreground">(Exp-Log Cancellation)</span>`,
        bwdAns: `<span class="mw">a</span><sup class="mw">log<sub>a</sub></sup><sup class="mb">x</sup>`,
        rule: `<span class="mw">a</span><sup class="mw">log<sub>a</sub></sup><sup class="mb">x</sup> = <span class="mb">x</span>`
      },
      {
        name: "Change of Base",
        fwdPrompt: `<span class="mw">log<sub>a</sub></span>(<span class="mb">b</span>) = ?`,
        fwdAns: `${fracHtml(`ln(<span class="mb">b</span>)`, `ln(<span class="mw">a</span>)`)}`,
        bwdPrompt: `${fracHtml(`ln(<span class="mb">b</span>)`, `ln(<span class="mw">a</span>)`)} = ?`,
        bwdAns: `<span class="mw">log<sub>a</sub></span>(<span class="mb">b</span>)`,
        rule: `<span class="mw">log<sub>a</sub></span>(<span class="mb">b</span>) = ${fracHtml(`ln(<span class="mb">b</span>)`, `ln(<span class="mw">a</span>)`)}`
      }
    ];
    const r = pickRandom(rules);
    if (dir === "FWD") {
      return {
        cat: `Forwards // ${r.name}`,
        prompt: r.fwdPrompt,
        hint: `Apply the ${r.name.toLowerCase()} forwards.`,
        answer: r.fwdAns,
        steps: [`• <strong>${r.name}:</strong> ${r.rule}`]
      };
    }
    return {
      cat: `Backwards // ${r.name}`,
      prompt: r.bwdPrompt,
      hint: `Rewrite using the ${r.name.toLowerCase()} in reverse.`,
      answer: r.bwdAns,
      steps: [`• <strong>${r.name}:</strong> ${r.rule}`]
    };
  }

  function LogDojo({ onGrade }) {
    return jsx(HtmlDrillDojo, {
      modes: [
        { id: "ALL", label: "All 16 Random (Fwd & Bwd)" },
        { id: "FWD", label: "Forwards Only" },
        { id: "BWD", label: "Backwards Only" }
      ],
      initialMode: "ALL",
      generator: genLogRuleQuestion,
      onGrade
    });
  }

  // =========================================================
  // 7. TRIGONOMETRIC RATIOS DOJO (FORWARDS & BACKWARDS)
  // =========================================================
  function genTrigRatioQuestion(mode) {
    const dir = mode === "ALL" ? pickRandom(["FWD", "BWD"]) : mode;
    const ratios = [
      {
        name: "SOH // Sine",
        fwdPrompt: `<span class="mg">sin θ</span> = ?`,
        fwdAns: `${fracHtml(`<span class="mr">opp</span>`, `<span class="mb">hyp</span>`)}`,
        bwdPrompt: `${fracHtml(`<span class="mr">opp</span>`, `<span class="mb">hyp</span>`)} = ?`,
        bwdAns: `<span class="mg">sin θ</span>`,
        rule: `<strong class="ma">SOH:</strong> <span class="mg">sin θ</span> = ${fracHtml(`<span class="mr">opp</span>`, `<span class="mb">hyp</span>`)}`
      },
      {
        name: "CAH // Cosine",
        fwdPrompt: `<span class="mg">cos θ</span> = ?`,
        fwdAns: `${fracHtml(`<span class="mc">adj</span>`, `<span class="mb">hyp</span>`)}`,
        bwdPrompt: `${fracHtml(`<span class="mc">adj</span>`, `<span class="mb">hyp</span>`)} = ?`,
        bwdAns: `<span class="mg">cos θ</span>`,
        rule: `<strong class="ma">CAH:</strong> <span class="mg">cos θ</span> = ${fracHtml(`<span class="mc">adj</span>`, `<span class="mb">hyp</span>`)}`
      },
      {
        name: "TOA // Tangent",
        fwdPrompt: `<span class="mg">tan θ</span> = ?`,
        fwdAns: `${fracHtml(`<span class="mr">opp</span>`, `<span class="mc">adj</span>`)}`,
        bwdPrompt: `${fracHtml(`<span class="mr">opp</span>`, `<span class="mc">adj</span>`)} = ?`,
        bwdAns: `<span class="mg">tan θ</span>`,
        rule: `<strong class="ma">TOA:</strong> <span class="mg">tan θ</span> = ${fracHtml(`<span class="mr">opp</span>`, `<span class="mc">adj</span>`)}`
      },
      {
        name: "Cosecant (Reciprocal)",
        fwdPrompt: `<span class="mg">csc θ</span> = ? <span class="text-lg text-muted-foreground">(Reciprocal)</span>`,
        fwdAns: `${fracHtml("1", `<span class="mg">sin θ</span>`)}`,
        bwdPrompt: `${fracHtml("1", `<span class="mg">sin θ</span>`)} = ?`,
        bwdAns: `<span class="mg">csc θ</span>`,
        rule: `<span class="mg">csc θ</span> = ${fracHtml("1", `<span class="mg">sin θ</span>`)} = ${fracHtml(`<span class="mb">hyp</span>`, `<span class="mr">opp</span>`)}`
      },
      {
        name: "Secant (Reciprocal)",
        fwdPrompt: `<span class="mg">sec θ</span> = ? <span class="text-lg text-muted-foreground">(Reciprocal)</span>`,
        fwdAns: `${fracHtml("1", `<span class="mg">cos θ</span>`)}`,
        bwdPrompt: `${fracHtml("1", `<span class="mg">cos θ</span>`)} = ?`,
        bwdAns: `<span class="mg">sec θ</span>`,
        rule: `<span class="mg">sec θ</span> = ${fracHtml("1", `<span class="mg">cos θ</span>`)} = ${fracHtml(`<span class="mb">hyp</span>`, `<span class="mc">adj</span>`)}`
      },
      {
        name: "Cotangent (Reciprocal)",
        fwdPrompt: `<span class="mg">cot θ</span> = ? <span class="text-lg text-muted-foreground">(Reciprocal)</span>`,
        fwdAns: `${fracHtml("1", `<span class="mg">tan θ</span>`)}`,
        bwdPrompt: `${fracHtml("1", `<span class="mg">tan θ</span>`)} = ?`,
        bwdAns: `<span class="mg">cot θ</span>`,
        rule: `<span class="mg">cot θ</span> = ${fracHtml("1", `<span class="mg">tan θ</span>`)} = ${fracHtml(`<span class="mc">adj</span>`, `<span class="mr">opp</span>`)}`
      },
      {
        name: "Cosecant (Sides)",
        fwdPrompt: `<span class="mg">csc θ</span> = ? <span class="text-lg text-muted-foreground">(Triangle Sides)</span>`,
        fwdAns: `${fracHtml(`<span class="mb">hyp</span>`, `<span class="mr">opp</span>`)}`,
        bwdPrompt: `${fracHtml(`<span class="mb">hyp</span>`, `<span class="mr">opp</span>`)} = ?`,
        bwdAns: `<span class="mg">csc θ</span>`,
        rule: `<span class="mg">csc θ</span> = ${fracHtml(`<span class="mb">hyp</span>`, `<span class="mr">opp</span>`)} = ${fracHtml("1", `<span class="mg">sin θ</span>`)}`
      },
      {
        name: "Secant (Sides)",
        fwdPrompt: `<span class="mg">sec θ</span> = ? <span class="text-lg text-muted-foreground">(Triangle Sides)</span>`,
        fwdAns: `${fracHtml(`<span class="mb">hyp</span>`, `<span class="mc">adj</span>`)}`,
        bwdPrompt: `${fracHtml(`<span class="mb">hyp</span>`, `<span class="mc">adj</span>`)} = ?`,
        bwdAns: `<span class="mg">sec θ</span>`,
        rule: `<span class="mg">sec θ</span> = ${fracHtml(`<span class="mb">hyp</span>`, `<span class="mc">adj</span>`)} = ${fracHtml("1", `<span class="mg">cos θ</span>`)}`
      },
      {
        name: "Cotangent (Sides)",
        fwdPrompt: `<span class="mg">cot θ</span> = ? <span class="text-lg text-muted-foreground">(Triangle Sides)</span>`,
        fwdAns: `${fracHtml(`<span class="mc">adj</span>`, `<span class="mr">opp</span>`)}`,
        bwdPrompt: `${fracHtml(`<span class="mc">adj</span>`, `<span class="mr">opp</span>`)} = ?`,
        bwdAns: `<span class="mg">cot θ</span>`,
        rule: `<span class="mg">cot θ</span> = ${fracHtml(`<span class="mc">adj</span>`, `<span class="mr">opp</span>`)} = ${fracHtml("1", `<span class="mg">tan θ</span>`)}`
      }
    ];
    const r = pickRandom(ratios);
    if (dir === "FWD") {
      return {
        cat: `Forwards // ${r.name}`,
        prompt: r.fwdPrompt,
        hint: "Recall SOH-CAH-TOA or the reciprocal pair.",
        answer: r.fwdAns,
        steps: [`• ${r.rule}`]
      };
    }
    return {
      cat: `Backwards // ${r.name}`,
      prompt: r.bwdPrompt,
      hint: "Identify which trig function matches this ratio.",
      answer: r.bwdAns,
      steps: [`• ${r.rule}`]
    };
  }

  function TrigRatiosDojo({ onGrade }) {
    return jsx(HtmlDrillDojo, {
      modes: [
        { id: "ALL", label: "All 18 Random (Fwd & Bwd)" },
        { id: "FWD", label: "Forwards Only" },
        { id: "BWD", label: "Backwards Only" }
      ],
      initialMode: "ALL",
      generator: genTrigRatioQuestion,
      onGrade
    });
  }

  // =========================================================
  // 8. PARENT GRAPHS DOJO (FORWARDS & BACKWARDS)
  // =========================================================
  function makeParentSvg(shapeMarkup) {
    return `
      <svg viewBox="-40 -40 80 80" class="dojo-graph-svg bg-background border border-border rounded-2xl">
        <line x1="-35" y1="0" x2="35" y2="0" stroke="currentColor" stroke-opacity="0.25" stroke-width="1" />
        <line x1="0" y1="-35" x2="0" y2="35" stroke="currentColor" stroke-opacity="0.25" stroke-width="1" />
        ${shapeMarkup}
      </svg>
    `;
  }

  function genGraphQuestion(mode) {
    const dir = mode === "ALL" ? pickRandom(["FWD", "BWD"]) : mode;
    const graphs = [
      {
        name: "Linear",
        eqHtml: `<span class="mg">y = x</span>`,
        svg: makeParentSvg(`<line x1="-28" y1="28" x2="28" y2="-28" stroke="#4ade80" stroke-width="2.5" />`),
        notes: "• <strong>Linear:</strong> Straight line through (0,0) with slope m = 1. Domain: (-∞, ∞), Range: (-∞, ∞)."
      },
      {
        name: "Quadratic (Parabola)",
        eqHtml: `<span class="ma">y = x²</span>`,
        svg: makeParentSvg(`<path d="M -24 -28 Q 0 28 24 -28" fill="none" stroke="#ffd700" stroke-width="2.5" />`),
        notes: "• <strong>Parabola:</strong> U-shape with vertex at (0,0), even symmetry. Domain: (-∞, ∞), Range: [0, ∞)."
      },
      {
        name: "Absolute Value",
        eqHtml: `<span class="mc">y = |x|</span>`,
        svg: makeParentSvg(`<polyline points="-28,-28 0,0 28,-28" fill="none" stroke="#22d3ee" stroke-width="2.5" />`),
        notes: "• <strong>Absolute Value:</strong> Sharp V-corner at (0,0). Domain: (-∞, ∞), Range: [0, ∞)."
      },
      {
        name: "Square Root",
        eqHtml: `<span class="mb">y = √x</span>`,
        svg: makeParentSvg(`<path d="M 0 0 Q 9 -20 30 -26" fill="none" stroke="#60a5fa" stroke-width="2.5" />`),
        notes: "• <strong>Square Root:</strong> Starts at (0,0) and curves right. Domain: [0, ∞), Range: [0, ∞)."
      },
      {
        name: "Rational (Reciprocal)",
        eqHtml: `<span class="mr">y = ${fracHtml("1", "x")}</span>`,
        svg: makeParentSvg(`<path d="M 4 -30 Q 7 -7 30 -4" fill="none" stroke="#ff5555" stroke-width="2.5" /><path d="M -30 4 Q -7 7 -4 30" fill="none" stroke="#ff5555" stroke-width="2.5" />`),
        notes: "• <strong>Reciprocal:</strong> Hyperbola in Q1 & Q3 with asymptotes at x = 0 and y = 0. Domain/Range: x ≠ 0, y ≠ 0."
      },
      {
        name: "Exponential",
        eqHtml: `<span class="mg">y = eˣ</span>`,
        svg: makeParentSvg(`<path d="M -30 -2 Q 4 -4 20 -30" fill="none" stroke="#4ade80" stroke-width="2.5" />`),
        notes: "• <strong>Exponential:</strong> Crosses (0, 1), horizontal asymptote y = 0 on left, shoots up right. Domain: (-∞, ∞), Range: (0, ∞)."
      }
    ];
    const g = pickRandom(graphs);
    if (dir === "FWD") {
      return {
        cat: `Graph → Equation // ${g.name}`,
        prompt: `<div class="flex flex-col items-center gap-3">${g.svg}<div class="text-xl font-semibold text-foreground">What parent equation is this?</div></div>`,
        hint: "Identify the parent function from its shape, anchor point, and asymptotes.",
        answer: g.eqHtml,
        steps: [g.notes]
      };
    }
    return {
      cat: `Equation → Sketch // ${g.name}`,
      prompt: `<div class="text-4xl md:text-5xl font-bold">${g.eqHtml}</div><div class="text-base text-muted-foreground mt-2">Sketch this parent graph!</div>`,
      hint: "Include the key anchor point (0,0) or (0,1) and any asymptotes.",
      answer: `<div class="flex flex-col items-center gap-3">${g.svg}<div>${g.eqHtml}</div></div>`,
      steps: [g.notes]
    };
  }

  function ParentGraphsDojo({ onGrade }) {
    return jsx(HtmlDrillDojo, {
      modes: [
        { id: "ALL", label: "All 12 Random (Fwd & Bwd)" },
        { id: "FWD", label: "Graph → Equation" },
        { id: "BWD", label: "Equation → Sketch" }
      ],
      initialMode: "ALL",
      generator: genGraphQuestion,
      onGrade
    });
  }

  // =========================================================
  // 9. LCM || GCF DOJO (GCF, LCM, LCD, PRIME)
  // =========================================================
  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function lcm(a, b) {
    return (a * b) / gcd(a, b);
  }

  function primeFactorize(n) {
    const factors = [];
    let d = 2;
    let num = n;
    while (d * d <= num) {
      while (num % d === 0) {
        factors.push(d);
        num /= d;
      }
      d++;
    }
    if (num > 1) factors.push(num);
    return factors;
  }

  function formatPrimePowers(factors) {
    const counts = {};
    factors.forEach(p => { counts[p] = (counts[p] || 0) + 1; });
    return Object.keys(counts)
      .map(Number)
      .sort((a, b) => a - b)
      .map(p => (counts[p] > 1 ? `${p}<sup>${counts[p]}</sup>` : `${p}`))
      .join(" · ");
  }

  function getAllDivisors(n) {
    const divs = [];
    for (let i = 1; i * i <= n; i++) {
      if (n % i === 0) {
        divs.push(i);
        if (i !== n / i) divs.push(n / i);
      }
    }
    return divs.sort((a, b) => a - b);
  }

  function pickPairOrTriple(diff, allowTriple = true) {
    const bases = diff === "WARMUP"
      ? [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24]
      : diff === "STANDARD"
        ? [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 54, 60]
        : [24, 36, 42, 48, 54, 60, 72, 84, 90, 96, 108, 120, 144, 180];
    const count = allowTriple && diff !== "WARMUP" && Math.random() < 0.35 ? 3 : 2;
    const picked = [];
    while (picked.length < count) {
      const candidate = pickRandom(bases);
      if (!picked.includes(candidate)) picked.push(candidate);
    }
    return picked.sort((a, b) => a - b);
  }

  function genLcmQuestion(diff) {
    const nums = pickPairOrTriple(diff, true);
    const lcmVal = nums.reduce((acc, n) => lcm(acc, n));
    const primeLines = nums.map(n => `• <strong>${n}</strong> = ${formatPrimePowers(primeFactorize(n))}`);
    const multLines = nums.map(n => {
      const steps = Math.min(6, Math.floor(lcmVal / n));
      const list = [];
      for (let k = 1; k <= steps; k++) {
        const v = n * k;
        list.push(v === lcmVal ? `<strong>[${v}]</strong>` : v);
      }
      if (Math.floor(lcmVal / n) > 6) list.push(`..., <strong>[${lcmVal}]</strong>`);
      return `• <strong>Multiples of ${n}:</strong> ${list.join(", ")}`;
    });
    return {
      cat: "LCM (Least Common Multiple)",
      prompt: `Find the LCM of ${nums.join(", ")}`,
      hint: "Tap the numbers below to build their factor trees, then take the highest power of every prime.",
      answer: `${lcmVal}`,
      treeNums: nums,
      steps: [...primeLines, ...multLines, `• <strong>First Common Multiple (LCM):</strong> ${lcmVal}`]
    };
  }

  function genGcfQuestion(diff) {
    const nums = pickPairOrTriple(diff, true);
    const gcfVal = nums.reduce((acc, n) => gcd(acc, n));
    const primeLines = nums.map(n => `• <strong>${n}</strong> = ${formatPrimePowers(primeFactorize(n))}`);
    const factorLines = nums.map(n => {
      const divs = getAllDivisors(n).map(d => (d === gcfVal ? `<strong>[${d}]</strong>` : d)).join(", ");
      return `• <strong>Factors of ${n}:</strong> ${divs}`;
    });
    return {
      cat: "GCF (Greatest Common Factor)",
      prompt: `Find the GCF of ${nums.join(", ")}`,
      hint: "Tap the numbers below to build their factor trees, then multiply the shared primes.",
      answer: `${gcfVal}`,
      treeNums: nums,
      steps: [...primeLines, ...factorLines, `• <strong>Greatest Shared Factor:</strong> ${gcfVal}`]
    };
  }

  function genLcdQuestion(diff) {
    const dens = pickPairOrTriple(diff, false);
    const d1 = dens[0], d2 = dens[1];
    let n1 = randInt(1, d1 - 1);
    let n2 = randInt(1, d2 - 1);
    n1 = Math.max(1, Math.floor(n1 / gcd(n1, d1)));
    n2 = Math.max(1, Math.floor(n2 / gcd(n2, d2)));
    const lcdVal = lcm(d1, d2);
    const m1 = lcdVal / d1;
    const m2 = lcdVal / d2;
    const isSub = Math.random() < 0.35;
    const newN1 = n1 * m1;
    const newN2 = n2 * m2;
    const rawNum = isSub ? newN1 - newN2 : newN1 + newN2;
    const g = gcd(Math.abs(rawNum), lcdVal);
    const finalNum = rawNum / g;
    const finalDen = lcdVal / g;
    const op = isSub ? "−" : "+";
    const finalAnsHtml = finalDen === 1 ? `${finalNum}` : fracHtml(finalNum, finalDen);
    return {
      cat: "LCD (Fraction Combination)",
      prompt: `Find LCD &amp; simplify: ${fracHtml(n1, d1)} ${op} ${fracHtml(n2, d2)}`,
      hint: "Factor-tree the denominators below to find the LCD, then scale and combine.",
      answer: `LCD = ${lcdVal} &nbsp;|&nbsp; ${finalAnsHtml}`,
      treeNums: [d1, d2],
      steps: [
        `• <strong>Denominators:</strong> ${d1} (${formatPrimePowers(primeFactorize(d1))}) and ${d2} (${formatPrimePowers(primeFactorize(d2))}) → LCD = ${lcdVal}`,
        `• <strong>Scale:</strong> ${fracHtml(`${n1}·${m1}`, `${d1}·${m1}`)} ${op} ${fracHtml(`${n2}·${m2}`, `${d2}·${m2}`)} = ${fracHtml(newN1, lcdVal)} ${op} ${fracHtml(newN2, lcdVal)}`,
        `• <strong>Combine:</strong> ${fracHtml(rawNum, lcdVal)}${g > 1 ? ` → reduce (÷${g}) → ${finalAnsHtml}` : ""}`
      ]
    };
  }

  function genPrimeFactorQuestion(diff) {
    const pools = {
      WARMUP: [18, 24, 28, 32, 36, 40, 42, 45, 48, 50],
      STANDARD: [54, 60, 72, 84, 90, 96, 108, 120, 144, 150],
      BOSS: [168, 180, 196, 210, 216, 240, 252, 270, 300, 360]
    };
    const n = pickRandom(pools[diff]);
    const factors = primeFactorize(n);
    return {
      cat: "Prime Factorization",
      prompt: `Prime factorization of ${n}`,
      hint: "Tap the number below to split it into prime factors.",
      answer: formatPrimePowers(factors),
      treeNums: [n],
      steps: [
        `• <strong>Factor expansion:</strong> ${n} = ${factors.join(" · ")}`,
        `• <strong>Exponent form:</strong> ${formatPrimePowers(factors)}`
      ]
    };
  }

  function isPrimeNum(n) {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) return false;
    }
    return true;
  }

  function balancedSplit(n) {
    for (let d = Math.floor(Math.sqrt(n)); d >= 2; d--) {
      if (n % d === 0) return [d, n / d];
    }
    return [1, n];
  }

  function makeRootTree(n) {
    return { id: "0", val: n, prime: isPrimeNum(n), children: null };
  }

  function splitTreeNode(node, targetId) {
    if (node.id === targetId && !node.prime && !node.children) {
      const [a, b] = balancedSplit(node.val);
      return {
        ...node,
        children: [
          { id: `${node.id}L`, val: a, prime: isPrimeNum(a), children: null },
          { id: `${node.id}R`, val: b, prime: isPrimeNum(b), children: null }
        ]
      };
    }
    if (!node.children) return node;
    return {
      ...node,
      children: [splitTreeNode(node.children[0], targetId), splitTreeNode(node.children[1], targetId)]
    };
  }

  function isTreeComplete(node) {
    if (node.prime) return true;
    if (!node.children) return false;
    return isTreeComplete(node.children[0]) && isTreeComplete(node.children[1]);
  }

  function getMatchingAndHighestPower(nums) {
    const maps = nums.map(n => {
      const m = {};
      primeFactorize(n).forEach(p => { m[p] = (m[p] || 0) + 1; });
      return m;
    });
    const allPrimes = [...new Set(maps.flatMap(m => Object.keys(m).map(Number)))].sort((a, b) => a - b);
    const matchingParts = [];
    const highestParts = [];

    for (const p of allPrimes) {
      const exps = maps.map(m => m[p] || 0);
      const minExp = Math.min(...exps);
      const maxExp = Math.max(...exps);
      if (minExp > 0) {
        matchingParts.push(minExp > 1 ? `${p}<sup>${minExp}</sup>` : `${p}`);
      }
      highestParts.push(maxExp > 1 ? `${p}<sup>${maxExp}</sup>` : `${p}`);
    }

    return {
      matchingHtml: matchingParts.length > 0 ? matchingParts.join(" · ") : "1",
      highestHtml: highestParts.join(" · ")
    };
  }

  function FactorTreeNode({ node, onSplit }) {
    const canSplit = !node.prime && !node.children;
    const isExpanded = Boolean(node.children);
    const nodeCls = node.prime
      ? "ft-node ft-node-prime"
      : isExpanded
        ? "ft-node ft-node-split"
        : "ft-node ft-node-active";

    return jsxs("div", {
      className: "ft-branch",
      children: [
        jsx("button", {
          type: "button",
          disabled: !canSplit,
          onClick: () => canSplit && onSplit(node.id),
          className: nodeCls,
          title: node.prime ? `${node.val} is prime` : canSplit ? `Tap to split ${node.val}` : String(node.val),
          children: node.val
        }),
        node.children && jsxs("div", {
          className: "ft-children-wrap",
          children: [
            jsxs("svg", {
              viewBox: "0 0 100 20",
              preserveAspectRatio: "none",
              className: "ft-lines",
              "aria-hidden": "true",
              children: [
                jsx("line", { x1: "50", y1: "0", x2: "25", y2: "20", stroke: "currentColor", strokeWidth: "2" }),
                jsx("line", { x1: "50", y1: "0", x2: "75", y2: "20", stroke: "currentColor", strokeWidth: "2" })
              ]
            }),
            jsxs("div", {
              className: "ft-children",
              children: [
                jsx(FactorTreeNode, { node: node.children[0], onSplit }),
                jsx(FactorTreeNode, { node: node.children[1], onSplit })
              ]
            })
          ]
        })
      ]
    });
  }

  function LcmGcfDojo({ onGrade }) {
    const [mode, setMode] = useState("ALL");
    const [diff, setDiff] = useState("STANDARD");
    const [question, setQuestion] = useState(() => buildQuestion("ALL", "STANDARD"));
    const [trees, setTrees] = useState(() => (question.treeNums || []).map(makeRootTree));
    const [activeTreeIdx, setActiveTreeIdx] = useState(0);
    const [revealed, setRevealed] = useState(false);

    function buildQuestion(m, d) {
      let cat = m;
      if (cat === "ALL") cat = pickRandom(["LCM", "GCF", "LCD", "PRIME"]);
      if (cat === "LCM") return genLcmQuestion(d);
      if (cat === "GCF") return genGcfQuestion(d);
      if (cat === "LCD") return genLcdQuestion(d);
      return genPrimeFactorQuestion(d);
    }

    function next(m = mode, d = diff) {
      const q = buildQuestion(m, d);
      setQuestion(q);
      setTrees((q.treeNums || []).map(makeRootTree));
      setActiveTreeIdx(0);
      setRevealed(false);
    }

    function handleSplit(treeIdx, nodeId) {
      setTrees(prev => prev.map((t, idx) => (idx === treeIdx ? splitTreeNode(t, nodeId) : t)));
    }

    function handleGrade(isCorrect) {
      onGrade(isCorrect);
      next();
    }

    return jsxs("div", {
      className: "flex flex-col items-center gap-6 w-full",
      children: [
        jsxs("div", {
          className: "w-full bg-muted/50 border border-border/50 rounded-2xl p-4 flex flex-col gap-3 text-xs",
          children: [
            jsxs("div", {
              className: "flex flex-wrap justify-center gap-2",
              children: [
                { id: "ALL", label: "All Random" },
                { id: "LCM", label: "LCM" },
                { id: "GCF", label: "GCF" },
                { id: "LCD", label: "LCD (Fractions)" },
                { id: "PRIME", label: "Prime Factorization" }
              ].map(m =>
                jsx("button", {
                  type: "button",
                  onClick: () => { setMode(m.id); next(m.id, diff); },
                  className: `px-3 py-1.5 rounded-lg border font-semibold transition ${mode === m.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`,
                  children: m.label
                }, m.id)
              )
            }),
            jsxs("div", {
              className: "flex flex-wrap justify-center items-center gap-2",
              children: [
                jsx("span", { className: "text-muted-foreground font-semibold", children: "DIFFICULTY:" }),
                [
                  { id: "WARMUP", label: "Warmup" },
                  { id: "STANDARD", label: "Standard" },
                  { id: "BOSS", label: "Boss" }
                ].map(d =>
                  jsx("button", {
                    type: "button",
                    onClick: () => { setDiff(d.id); next(mode, d.id); },
                    className: `px-3 py-1.5 rounded-lg border font-semibold transition ${diff === d.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`,
                    children: d.label
                  }, d.id)
                )
              ]
            })
          ]
        }),
        jsxs("div", {
          className: "text-center flex flex-col items-center gap-3 py-2 w-full",
          children: [
            jsx("div", {
              className: "px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-semibold uppercase tracking-widest",
              children: question.cat
            }),
            jsx("div", {
              className: "text-2xl md:text-5xl font-mono font-bold leading-snug py-2 text-center max-w-full",
              dangerouslySetInnerHTML: { __html: question.prompt }
            }),
            question.hint && jsx("p", {
              className: "text-xs md:text-sm text-muted-foreground max-w-xl",
              children: question.hint
            })
          ]
        }),
        trees.length > 0 && jsxs("div", {
          className: "w-full bg-muted/50 border border-border/50 rounded-2xl p-4 flex flex-col items-center gap-4",
          children: [
            // Mobile tab switcher when there are 2+ numbers
            trees.length > 1 && jsx("div", {
              className: "ft-mobile-tabs flex flex-wrap justify-center gap-2",
              children: trees.map((t, idx) => {
                const done = isTreeComplete(t);
                return jsxs("button", {
                  type: "button",
                  onClick: () => setActiveTreeIdx(idx),
                  className: `px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition ${activeTreeIdx === idx ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground"}`,
                  children: [t.val, done ? " ✓" : ""]
                }, idx);
              })
            }),
            // Desktop: all trees side-by-side; Mobile: active tabbed tree
            jsx("div", {
              className: "ft-trees-row w-full",
              children: trees.map((t, idx) =>
                jsx("div", {
                  className: `ft-tree-slot ${idx === activeTreeIdx ? "ft-tree-active" : ""}`,
                  children: jsx(FactorTreeNode, {
                    node: t,
                    onSplit: nodeId => handleSplit(idx, nodeId)
                  })
                }, `${t.val}-${idx}`)
              )
            }),
            // Whiteboard Matching / Highest Power Rows once all trees are complete
            trees.length >= 2 && trees.every(isTreeComplete) && (() => {
              const vals = trees.map(t => t.val);
              const { matchingHtml, highestHtml } = getMatchingAndHighestPower(vals);
              const gcfVal = vals.reduce((acc, n) => gcd(acc, n));
              const lcmVal = vals.reduce((acc, n) => lcm(acc, n));
              return jsxs("div", {
                className: "w-full max-w-md pt-3 border-t border-border/50 flex flex-col gap-1.5 text-center text-xs sm:text-sm font-mono",
                children: [
                  jsx("div", {
                    className: "text-foreground",
                    dangerouslySetInnerHTML: {
                      __html: `<span class="text-muted-foreground">matching = </span>${matchingHtml}${revealed ? ` <span class="text-primary font-bold">= ${gcfVal} (GCF)</span>` : ` <span class="text-muted-foreground">= ?</span>`}`
                    }
                  }),
                  jsx("div", {
                    className: "text-foreground",
                    dangerouslySetInnerHTML: {
                      __html: `<span class="text-muted-foreground">highest power = </span>${highestHtml}${revealed ? ` <span class="text-primary font-bold">= ${lcmVal} (LCM)</span>` : ` <span class="text-muted-foreground">= ?</span>`}`
                    }
                  })
                ]
              });
            })()
          ]
        }),
        !revealed
          ? jsx(RevealButton, { onClick: () => setRevealed(true) })
          : jsxs("div", {
              className: "w-full flex flex-col items-center gap-6 pt-2",
              children: [
                jsx("div", {
                  className: "text-2xl md:text-5xl font-mono font-bold text-primary text-center max-w-full",
                  dangerouslySetInnerHTML: { __html: question.answer }
                }),
                question.steps && question.steps.length > 0 && jsxs("div", {
                  className: "w-full max-w-xl bg-muted/50 rounded-2xl p-6 border border-border/50 flex flex-col gap-3 text-sm md:text-base font-mono text-muted-foreground",
                  children: [
                    jsx("div", {
                      className: "text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1 text-center",
                      children: "Breakdown"
                    }),
                    question.steps.map((s, idx) =>
                      jsx("div", {
                        className: "leading-relaxed",
                        dangerouslySetInnerHTML: { __html: s }
                      }, idx)
                    )
                  ]
                }),
                jsx(GradeButtons, { onGrade: handleGrade })
              ]
            })
      ]
    });
  }

  return [
    { id: "multiplicationDojo", label: "Multiplication Dojo (1–20)", category: "numberSense", component: MultiplicationDojo },
    { id: "make24Dojo", label: "24 / 32 Card Game", category: "numberSense", component: Make24Dojo },
    { id: "numberSenseReflexes", label: "Number Sense Reflexes (5 Games)", category: "numberSense", component: NumberSenseReflexesDojo },
    { id: "lcmGcfDojo", label: "LCM || GCF", category: "numberSense", component: LcmGcfDojo },
    { id: "algebraicAxiomsDojo", label: "Algebraic Axioms Dojo", category: "numberSense", component: AxiomDojo },
    { id: "exponentRulesDojo", label: "Exponent Rules Dojo", category: "numberSense", component: ExponentDojo },
    { id: "logRulesDojo", label: "Logarithmic Rules Dojo", category: "numberSense", component: LogDojo },
    { id: "trigRatiosDojo", label: "Trig Ratios Dojo", category: "numberSense", component: TrigRatiosDojo },
    { id: "parentGraphsDojo", label: "Parent Graphs Dojo", category: "numberSense", component: ParentGraphsDojo }
  ];
}

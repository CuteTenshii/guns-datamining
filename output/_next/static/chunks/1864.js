(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1864, 9676], {
    758: (e, t, r) => {
      "use strict";
      r.d(t, {
        A: () => y
      });
      var a = r(95155),
        n = r(12115);
      let i = ({
        children: e,
        fontSize: t = "clamp(2rem, 8vw, 8rem)",
        fontWeight: r = 500,
        fontFamily: i = "inherit",
        color: s = "#fff",
        enableHover: o = !0,
        baseIntensity: l = .18,
        hoverIntensity: c = .5,
        marginBottom: d = "0px"
      }) => {
        let u = (0, n.useRef)(null);
        return (0, n.useEffect)(() => {
          let a, m = !1,
            f = u.current;
          if (f) return (async () => {
            let u;
            if (document.fonts?.ready && await document.fonts.ready, m) return;
            let p = f.getContext("2d");
            if (!p) return;
            let h = "inherit" === i ? window.getComputedStyle(f).fontFamily || "sans-serif" : i,
              g = "number" == typeof t ? `${t}px` : t;
            if ("number" == typeof t) u = t;
            else {
              let e = document.createElement("span");
              e.style.fontSize = t, document.body.appendChild(e), u = parseFloat(window.getComputedStyle(e).fontSize), document.body.removeChild(e)
            }
            let x = n.Children.toArray(e).join(""),
              v = document.createElement("canvas"),
              y = v.getContext("2d");
            if (!y) return;
            y.font = `${r} ${g} ${h}`, y.textBaseline = "alphabetic";
            let b = y.measureText(x),
              w = b.actualBoundingBoxLeft ?? 0,
              j = b.actualBoundingBoxRight ?? b.width,
              _ = b.actualBoundingBoxAscent ?? u,
              S = b.actualBoundingBoxDescent ?? .2 * u,
              N = Math.ceil(w + j),
              C = Math.ceil(_ + S),
              k = N + 10;
            v.width = k, v.height = C;
            y.font = `${r} ${g} ${h}`, y.textBaseline = "alphabetic", y.fillStyle = s, y.fillText(x, 5 - w, _), f.width = k + 0, f.height = C + 0, f.style.marginLeft = "-5px", f.style.marginBottom = d, p.translate(0, 0);
            let A = 5,
              $ = 5 + N,
              M = 0 + C,
              T = !1,
              E = () => {
                if (m) return;
                p.clearRect(-30, -30, k + 60, C + 60);
                let e = T ? c : l;
                for (let t = 0; t < C; t++) {
                  let r = Math.floor(e * (Math.random() - .5) * 30);
                  p.drawImage(v, 0, t, k, 1, r, t, k, 1)
                }
                a = window.requestAnimationFrame(E)
              };
            E();
            let U = (e, t) => e >= A && e <= $ && t >= 0 && t <= M,
              P = e => {
                if (!o) return;
                let t = f.getBoundingClientRect();
                T = U(e.clientX - t.left, e.clientY - t.top)
              },
              I = () => {
                T = !1
              },
              L = e => {
                if (!o) return;
                e.preventDefault();
                let t = f.getBoundingClientRect(),
                  r = e.touches[0];
                T = U(r.clientX - t.left, r.clientY - t.top)
              },
              B = () => {
                T = !1
              };
            o && (f.addEventListener("mousemove", P), f.addEventListener("mouseleave", I), f.addEventListener("touchmove", L, {
              passive: !1
            }), f.addEventListener("touchend", B)), f.cleanupFuzzyText = () => {
              window.cancelAnimationFrame(a), o && (f.removeEventListener("mousemove", P), f.removeEventListener("mouseleave", I), f.removeEventListener("touchmove", L), f.removeEventListener("touchend", B))
            }
          })(), () => {
            m = !0, window.cancelAnimationFrame(a), f && f.cleanupFuzzyText && f.cleanupFuzzyText()
          }
        }, [e, t, r, i, s, o, l, c]), (0, a.jsx)("canvas", {
          ref: u
        })
      };
      var s = r(45911),
        o = r(63018),
        l = r(68014),
        c = r(98638);
      r(78881), s.os.registerPlugin(o.u, l.A, c.L);
      let d = ({
        text: e,
        className: t = "",
        style: r = {},
        shuffleDirection: a = "right",
        duration: i = .35,
        maxDelay: d = 0,
        ease: u = "power3.out",
        threshold: m = .1,
        rootMargin: f = "-100px",
        tag: p = "p",
        textAlign: h = "center",
        onShuffleComplete: g,
        shuffleTimes: x = 1,
        animationMode: v = "evenodd",
        loop: y = !1,
        loopDelay: b = 0,
        stagger: w = .03,
        scrambleCharset: j = "",
        colorFrom: _,
        colorTo: S,
        triggerOnce: N = !0,
        triggerOnHover: C = !0
      }) => {
        let k = (0, n.useRef)(null),
          [A, $] = (0, n.useState)(!1),
          [M, T] = (0, n.useState)(!1),
          E = (0, n.useRef)(null),
          U = (0, n.useRef)([]),
          P = (0, n.useRef)(null),
          I = (0, n.useRef)(!1),
          L = (0, n.useRef)(null);
        (0, n.useEffect)(() => {
          "fonts" in document ? "loaded" === document.fonts.status ? $(!0) : document.fonts.ready.then(() => $(!0)) : $(!0)
        }, []), (0, c.L)(() => {
          if (!k.current || !e || !A) return;
          let t = k.current,
            r = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(f || ""),
            n = r ? parseFloat(r[1]) : 0,
            c = r && r[2] || "px",
            p = 0 === n ? "" : n < 0 ? `-=${Math.abs(n)}${c}` : `+=${n}${c}`,
            h = `top ${(1-m)*100}%${p}`,
            $ = () => {
              L.current && k.current && (k.current.removeEventListener("mouseenter", L.current), L.current = null)
            },
            M = () => {
              P.current && (P.current.kill(), P.current = null), U.current.length && (U.current.forEach(e => {
                let t = e.firstElementChild,
                  r = t?.querySelector('[data-orig="1"]');
                r && e.parentNode && e.parentNode.replaceChild(r, e)
              }), U.current = []);
              try {
                E.current?.revert()
              } catch {}
              E.current = null, I.current = !1
            },
            B = () => {
              M(), E.current = new l.A(t, {
                type: "chars",
                charsClass: "shuffle-char",
                wordsClass: "shuffle-word",
                linesClass: "shuffle-line",
                smartWrap: !0,
                reduceWhiteSpace: !1
              });
              let e = E.current.chars || [];
              U.current = [];
              let r = Math.max(1, Math.floor(x)),
                n = e => e.charAt(Math.floor(Math.random() * e.length)) || "";
              e.forEach(e => {
                let t = e.parentElement;
                if (!t) return;
                var i = e.getBoundingClientRect().width;
                if (!(i += Math.floor((parseFloat(getComputedStyle(e).fontSize) - 20) / 2))) return;
                let o = document.createElement("span");
                Object.assign(o.style, {
                  display: "inline-block",
                  overflow: "hidden",
                  width: i + "px",
                  verticalAlign: "baseline"
                });
                let l = document.createElement("span");
                Object.assign(l.style, {
                  display: "inline-block",
                  whiteSpace: "nowrap",
                  willChange: "transform"
                }), t.insertBefore(o, e), o.appendChild(l);
                let c = e.cloneNode(!0);
                Object.assign(c.style, {
                  display: "inline-block",
                  width: i + "px",
                  textAlign: "center"
                }), e.setAttribute("data-orig", "1"), Object.assign(e.style, {
                  display: "inline-block",
                  width: i + "px",
                  textAlign: "center"
                }), l.appendChild(c);
                for (let t = 0; t < r; t++) {
                  let t = e.cloneNode(!0);
                  j && (t.textContent = n(j)), Object.assign(t.style, {
                    display: "inline-block",
                    width: i + "px",
                    textAlign: "center"
                  }), l.appendChild(t)
                }
                l.appendChild(e);
                let d = r + 1,
                  u = 0,
                  m = -d * i;
                if ("right" === a) {
                  let e = l.firstElementChild,
                    t = l.lastElementChild;
                  t && l.insertBefore(t, l.firstChild), e && l.appendChild(e), u = -d * i, m = 0
                }
                s.os.set(l, {
                  x: u,
                  force3D: !0
                }), _ && (l.style.color = _), l.setAttribute("data-final-x", String(m)), l.setAttribute("data-start-x", String(u)), U.current.push(o)
              })
            },
            z = () => {
              j && U.current.forEach(e => {
                let t = e.firstElementChild;
                if (!t) return;
                let r = Array.from(t.children);
                for (let e = 1; e < r.length - 1; e++) r[e].textContent = j.charAt(Math.floor(Math.random() * j.length))
              })
            },
            W = () => {
              let e = U.current.map(e => e.firstElementChild);
              if (!e.length) return;
              I.current = !0;
              let t = s.os.timeline({
                  smoothChildTiming: !0,
                  repeat: y ? -1 : 0,
                  repeatDelay: y ? b : 0,
                  onRepeat: () => {
                    j && z(), s.os.set(e, {
                      x: (e, t) => parseFloat(t.getAttribute("data-start-x") || "0")
                    }), g?.()
                  },
                  onComplete: () => {
                    I.current = !1, y || (U.current.forEach(e => {
                      let t = e.firstElementChild;
                      if (!t) return;
                      let r = t.querySelector('[data-orig="1"]');
                      r && (t.replaceChildren(r), t.style.transform = "none", t.style.willChange = "auto")
                    }), S && s.os.set(e, {
                      color: S
                    }), g?.(), R())
                  }
                }),
                r = (e, r) => {
                  t.to(e, {
                    x: (e, t) => parseFloat(t.getAttribute("data-final-x") || "0"),
                    duration: i,
                    ease: u,
                    force3D: !0,
                    stagger: "evenodd" === v ? w : 0
                  }, r), _ && S && t.to(e, {
                    color: S,
                    duration: i,
                    ease: u
                  }, r)
                };
              if ("evenodd" === v) {
                let t = e.filter((e, t) => t % 2 == 1),
                  a = e.filter((e, t) => t % 2 == 0),
                  n = i + Math.max(0, t.length - 1) * w,
                  s = t.length ? .7 * n : 0;
                t.length && r(t, 0), a.length && r(a, s)
              } else e.forEach(e => {
                let r = Math.random() * d;
                t.to(e, {
                  x: parseFloat(e.getAttribute("data-final-x") || "0"),
                  duration: i,
                  ease: u,
                  force3D: !0
                }, r), _ && S && t.fromTo(e, {
                  color: _
                }, {
                  color: S,
                  duration: i,
                  ease: u
                }, r)
              });
              P.current = t
            },
            R = () => {
              if (!C || !k.current) return;
              $();
              let e = () => {
                I.current || (B(), j && z(), W())
              };
              L.current = e, k.current.addEventListener("mouseenter", e)
            },
            F = o.u.create({
              trigger: t,
              start: h,
              once: N,
              onEnter: () => {
                B(), j && z(), W(), R(), T(!0)
              }
            });
          return () => {
            F.kill(), $(), M(), T(!1)
          }
        }, {
          dependencies: [e, i, d, u, m, f, A, a, x, v, y, b, w, j, _, S, N, C],
          scope: k
        });
        let B = {
            textAlign: h,
            ...r
          },
          z = `shuffle-parent ${M?"is-ready":""} ${t}`;
        return n.createElement(p || "p", {
          ref: k,
          className: z,
          style: B
        }, e)
      };

      function u(e) {
        return !("u" < typeof Intl) && "Segmenter" in Intl ? Array.from(new Intl.Segmenter(void 0, {
          granularity: "grapheme"
        }).segment(e), e => e.segment) : Array.from(e)
      }

      function m({
        letters: e,
        renderLetter: t
      }) {
        let r = [],
          n = [],
          i = () => {
            n.length && (r.push((0, a.jsx)("span", {
              style: {
                display: "inline-block",
                maxWidth: "100%"
              },
              children: n
            }, `word-${r.length}`)), n = [])
          };
        return e.forEach((e, a) => {
          e.trim() ? n.push(t(e, a)) : (i(), r.push(e))
        }), i(), (0, a.jsx)(a.Fragment, {
          children: r
        })
      }
      let f = "!@#$%&*<>{}[]=+/\\~?_0123456789abcdefABCDEF:;";

      function p({
        text: e,
        textColor: t,
        fontSize: r,
        fontWeight: i,
        marginBottom: s,
        loop: o = !0,
        className: l = "",
        style: c = {}
      }) {
        let d = (0, n.useMemo)(() => u(e), [e]),
          [h, g] = (0, n.useState)([]),
          x = (0, n.useRef)(!0),
          v = (0, n.useRef)(!1),
          y = (0, n.useRef)(null),
          b = (0, n.useRef)(null),
          w = (0, n.useRef)(null),
          j = (0, n.useCallback)(() => {
            b.current && (clearInterval(b.current), b.current = null), y.current && (clearTimeout(y.current), y.current = null), v.current = !1
          }, []),
          _ = (0, n.useCallback)(() => {
            let e = Math.floor(Math.random() * f.length);
            return f[e]
          }, []),
          S = (0, n.useCallback)(t => {
            if (!x.current || !e) return;
            j(), v.current = !0;
            let r = d.length,
              a = [];
            for (let e = 0; e < r; e++) d[e].trim() && a.push(e);
            if (0 === a.length) {
              g([]), v.current = !1;
              return
            }
            let n = ["hard", "micro", "scatter", "wave"].filter(e => e !== w.current),
              i = t || n[Math.floor(Math.random() * n.length)];
            w.current = i;
            let s = new Map,
              l = 35,
              c = 2500;
            if ("micro" === i) {
              let e = Math.min(a.length, .65 > Math.random() ? 1 : 2),
                t = [...a].sort(() => Math.random() - .5).slice(0, e);
              l = 30, c = 1400 + Math.floor(1600 * Math.random()), t.forEach(e => {
                let t = 4 + Math.floor(5 * Math.random());
                s.set(e, {
                  startTick: 0,
                  endTick: t
                })
              })
            } else if ("hard" === i) l = 35 + Math.floor(10 * Math.random()), c = 2800 + Math.floor(1600 * Math.random()), a.forEach(e => {
              let t = 12 + Math.floor(16 * Math.random());
              s.set(e, {
                startTick: 0,
                endTick: t
              })
            });
            else if ("scatter" === i) {
              let e = .35 + .25 * Math.random(),
                t = Math.max(1, Math.min(a.length, Math.round(a.length * e))),
                r = [...a].sort(() => Math.random() - .5).slice(0, t);
              l = 35, c = 2e3 + Math.floor(1500 * Math.random()), r.forEach(e => {
                let t = 8 + Math.floor(9 * Math.random());
                s.set(e, {
                  startTick: 0,
                  endTick: t
                })
              })
            } else {
              let e = .25 > Math.random();
              l = 32, c = 2200 + Math.floor(1400 * Math.random()), (e ? [...a].reverse() : [...a]).forEach((e, t) => {
                let r = 2 * t,
                  a = 5 + Math.floor(4 * Math.random());
                s.set(e, {
                  startTick: r,
                  endTick: r + a
                })
              })
            }
            let u = 0;
            s.forEach(e => {
              e.endTick > u && (u = e.endTick)
            });
            let m = 0;
            b.current = setInterval(() => {
              x.current && (m++, g(d.map((e, t) => {
                let r = s.get(t);
                return !r || m < r.startTick || m >= r.endTick ? null : _()
              })), m >= u && (b.current && (clearInterval(b.current), b.current = null), g([]), v.current = !1, o && x.current && (y.current = setTimeout(() => {
                x.current && S()
              }, c))))
            }, l)
          }, [e, d, o, j, _]);
        return (0, n.useEffect)(() => (x.current = !0, g([]), S(), () => {
          x.current = !1, j()
        }), [e, S, j]), (0, a.jsx)("span", {
          className: l,
          "aria-label": e,
          onMouseEnter: () => {
            !v.current && x.current && S(.5 > Math.random() ? "micro" : "scatter")
          },
          style: {
            color: t || "inherit",
            fontSize: r || "inherit",
            marginBottom: s || void 0,
            fontWeight: i,
            textShadow: "var(--colorUsernameGlow)",
            display: "inline-block",
            maxWidth: "100%",
            whiteSpace: "pre-wrap",
            fontVariantNumeric: "tabular-nums",
            cursor: "default",
            ...c
          },
          children: (0, a.jsx)(m, {
            letters: d,
            renderLetter: (e, t) => (0, a.jsxs)("span", {
              "aria-hidden": "true",
              style: {
                position: "relative",
                display: "inline-block",
                whiteSpace: "pre"
              },
              children: [(0, a.jsx)("span", {
                style: {
                  visibility: h[t] ? "hidden" : "visible"
                },
                children: e
              }), h[t] && (0, a.jsx)("span", {
                style: {
                  position: "absolute",
                  left: "50%",
                  top: 0,
                  transform: "translateX(-50%)"
                },
                children: h[t]
              })]
            }, t)
          })
        })
      }

      function h({
        text: e,
        textColor: t,
        fontSize: r = "25px",
        fontWeight: i,
        marginBottom: s,
        scale: o = 7,
        frequency: l = .02,
        fps: c = 8,
        frames: d = 5,
        octaves: u = 3
      }) {
        let m = (0, n.useId)().replace(/:/g, ""),
          [f, p] = (0, n.useState)(0),
          [g, x] = (0, n.useState)(!1);
        (0, n.useEffect)(() => x(window.matchMedia("(pointer: coarse)").matches), []);
        let v = g ? Math.min(c, 5) : c;
        (0, n.useEffect)(() => {
          if (v <= 0) return void p(0);
          let e = setInterval(() => p(e => (e + 1) % d), 1e3 / v);
          return () => clearInterval(e)
        }, [v, d]);
        let y = (0, n.useMemo)(() => Array.from({
          length: d
        }, (e, t) => ({
          id: `squiggly-${m}-${t}`,
          seed: t,
          scale: o * (t % 2 ? 1.15 : .85)
        })), [d, o, m]);
        return (0, a.jsxs)("span", {
          style: {
            display: "inline-block",
            color: t || "var(--textColor)",
            fontSize: r,
            fontWeight: i,
            textShadow: "var(--colorUsernameGlow)",
            maxWidth: "100%",
            overflowWrap: "anywhere",
            marginBottom: s || 0,
            filter: `url(#${y[f%d].id})`
          },
          children: [(0, a.jsx)("svg", {
            "aria-hidden": "true",
            width: "0",
            height: "0",
            style: {
              position: "absolute",
              overflow: "hidden",
              pointerEvents: "none"
            },
            children: (0, a.jsx)("defs", {
              children: y.map(e => (0, a.jsxs)("filter", {
                id: e.id,
                x: "-20%",
                y: "-30%",
                width: "140%",
                height: "160%",
                children: [(0, a.jsx)("feTurbulence", {
                  baseFrequency: l,
                  numOctaves: g ? 1 : u,
                  seed: e.seed,
                  result: "noise"
                }), (0, a.jsx)("feDisplacementMap", {
                  in: "SourceGraphic",
                  in2: "noise",
                  scale: e.scale
                })]
              }, e.id))
            })
          }), e]
        })
      }
      let g = (e, t) => e + Math.random() * (t - e),
        x = e => e[Math.floor(Math.random() * e.length)];

      function v({
        text: e,
        textColor: t,
        fontSize: r = "25px",
        fontWeight: i,
        marginBottom: s,
        minGap: o = 900,
        maxGap: l = 3600
      }) {
        let c = (0, n.useMemo)(() => u(e), [e]),
          d = (0, n.useRef)([]);
        return (0, n.useEffect)(() => {
          let e, t = c.map((e, t) => t).filter(e => c[e].trim());
          if (!t.length) return;
          let r = !0,
            a = new Set,
            n = -1,
            i = (e, t) => {
              let r = d.current[e];
              if (!r) return;
              let n = (() => {
                  let e = x(["stutter", "stutter", "buzz", "dying", "double"]),
                    t = [],
                    r = (e, r, a = 0) => t.push({
                      opacity: e,
                      hold: r,
                      glow: a
                    });
                  if ("stutter" === e) {
                    let e = Math.floor(g(3, 7));
                    for (let t = 0; t < e; t++) r(g(.04, .4), g(20, 90)), r(g(.7, 1), g(20, 110), 1)
                  } else if ("buzz" === e) {
                    let e = Math.floor(g(8, 16));
                    for (let t = 0; t < e; t++) r(t % 2 ? g(.75, 1) : g(.1, .5), g(12, 45), t % 2 ? 1 : 0)
                  } else if ("dying" === e) {
                    r(g(.1, .3), g(60, 140)), r(1, g(30, 70), 1), r(g(.03, .15), g(160, 380));
                    let e = Math.floor(g(2, 5));
                    for (let t = 0; t < e; t++) r(g(.6, 1), g(15, 60), 1), r(g(.05, .3), g(25, 120))
                  } else r(g(.05, .3), g(40, 90)), r(1, g(30, 80), 1), r(g(.05, .25), g(30, 70)), r(1, g(160, 320), 1), r(g(.1, .4), g(25, 60));
                  return r(1, 0), t
                })(),
                i = n.reduce((e, t) => e + t.hold, 0) || 1,
                s = 0,
                o = [];
              n.forEach(e => {
                o.push({
                  offset: Math.min(s / i, 1),
                  opacity: e.opacity,
                  textShadow: e.glow ? "0 0 10px currentColor, 0 0 22px currentColor" : "0 0 0 transparent",
                  easing: "steps(1, end)"
                }), s += e.hold
              });
              let l = r.animate(o, {
                duration: i,
                delay: t,
                fill: "none"
              });
              a.add(l), l.onfinish = l.oncancel = () => a.delete(l)
            },
            s = () => {
              if (!r) return;
              let a = x(t);
              if (t.length > 1 && a === n && (a = x(t)), n = a, i(a, 0), t.length > 2 && .22 > Math.random()) {
                let e = Math.min(Math.max(a + (.5 > Math.random() ? -1 : 1), 0), c.length - 1);
                e !== a && c[e].trim() && i(e, g(20, 120))
              }
              e = setTimeout(s, g(o, l))
            };
          return e = setTimeout(s, g(300, 900)), () => {
            r = !1, clearTimeout(e), a.forEach(e => e.cancel())
          }
        }, [c, o, l]), (0, a.jsx)("span", {
          "aria-label": e,
          style: {
            display: "inline-block",
            maxWidth: "100%",
            whiteSpace: "pre-wrap",
            color: t || "var(--textColor)",
            fontSize: r,
            fontWeight: i,
            textShadow: "var(--colorUsernameGlow)",
            marginBottom: s || 0
          },
          children: (0, a.jsx)(m, {
            letters: c,
            renderLetter: (e, t) => (0, a.jsx)("span", {
              "aria-hidden": "true",
              ref: e => {
                d.current[t] = e
              },
              style: {
                display: "inline-block"
              },
              children: e
            }, t)
          })
        })
      }

      function y({
        username: e,
        usernameEffect: t,
        textColor: r,
        fontSize: n,
        fontWeight: s,
        marginBottom: o
      }) {
        return (0, a.jsx)(a.Fragment, {
          children: "fuzzy" === t ? (0, a.jsx)(i, {
            baseIntensity: .15,
            enableHover: !1,
            color: r,
            fontSize: n || "25px",
            marginBottom: o,
            children: e
          }) : "shuffle" === t ? (0, a.jsx)(d, {
            style: {
              color: r || "var(--textColor)",
              fontSize: n || "25px",
              textTransform: "none",
              margin: 0,
              marginBottom: o || 0
            },
            tag: "p",
            text: e,
            shuffleDirection: "right",
            duration: .35,
            animationMode: "evenodd",
            shuffleTimes: 1,
            ease: "power3.out",
            stagger: .03,
            threshold: .1,
            triggerOnce: !0,
            triggerOnHover: !1,
            onShuffleComplete: void 0,
            colorFrom: void 0,
            colorTo: void 0,
            loop: !0
          }) : "squiggly" === t ? (0, a.jsx)(h, {
            text: e,
            textColor: r,
            fontSize: n || "25px",
            fontWeight: s,
            marginBottom: o
          }) : "flicker" === t ? (0, a.jsx)(v, {
            text: e,
            textColor: r,
            fontSize: n || "25px",
            fontWeight: s,
            marginBottom: o
          }) : "decrypted" === t && (0, a.jsx)(p, {
            text: e,
            textColor: r,
            fontSize: n || "25px",
            fontWeight: s,
            marginBottom: o
          })
        })
      }
    },
    1825: () => {},
    5684: e => {
      e.exports = {
        overflowText: "GUNS__0a-c73bda7f-ec73c2af-ec6abbe5",
        overflowTextContent: "GUNS__29-07f9604e-f4d8e0d9-ad473a5c",
        isScrollable: "GUNS__79-2afeb800-bb50c375-1f18c0a2",
        overflowTextPan: "GUNS__ca-92bb5fe1-ffe7fbdf-6ec087a4"
      }
    },
    7179: (e, t, r) => {
      "use strict";
      r.r(t), r.d(t, {
        Plasma: () => m,
        default: () => f
      });
      var a = r(95155),
        n = r(12115),
        i = r(22634),
        s = r(373),
        o = r(41519),
        l = r(10204),
        c = r(75709);
      r(1825);
      let d = `#version 300 es
precision highp float;
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,
        u = `#version 300 es
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform vec3 uCustomColor;
uniform float uUseCustomColor;
uniform float uSpeed;
uniform float uDirection;
uniform float uScale;
uniform float uOpacity;
uniform vec2 uMouse;
uniform float uMouseInteractive;
out vec4 fragColor;

void mainImage(out vec4 o, vec2 C) {
  vec2 center = iResolution.xy * 0.5;
  C = (C - center) / uScale + center;
  
  vec2 mouseOffset = (uMouse - center) * 0.0002;
  C += mouseOffset * length(C - center) * step(0.5, uMouseInteractive);
  
  float i, d, z, T = iTime * uSpeed * uDirection;
  vec3 O, p, S;

  for (vec2 r = iResolution.xy, Q; ++i < 60.; O += o.w/d*o.xyz) {
    p = z*normalize(vec3(C-.5*r,r.y)); 
    p.z -= 4.; 
    S = p;
    d = p.y-T;
    
    p.x += .4*(1.+p.y)*sin(d + p.x*0.1)*cos(.34*d + p.x*0.05); 
    Q = p.xz *= mat2(cos(p.y+vec4(0,11,33,0)-T)); 
    z+= d = abs(sqrt(length(Q*Q)) - .25*(5.+S.y))/3.+8e-4; 
    o = 1.+sin(S.y+p.z*.5+S.z-length(S-p)+vec4(2,1,0,8));
  }
  
  o.xyz = tanh(O/1e4);
}

bool finite1(float x){ return !(isnan(x) || isinf(x)); }
vec3 sanitize(vec3 c){
  return vec3(
    finite1(c.r) ? c.r : 0.0,
    finite1(c.g) ? c.g : 0.0,
    finite1(c.b) ? c.b : 0.0
  );
}

void main() {
  vec4 o = vec4(0.0);
  mainImage(o, gl_FragCoord.xy);
  vec3 rgb = sanitize(o.rgb);
  
  float intensity = (rgb.r + rgb.g + rgb.b) / 3.0;
  vec3 customColor = intensity * uCustomColor;
  vec3 finalColor = mix(rgb, customColor, step(0.5, uUseCustomColor));
  
  float alpha = length(rgb) * uOpacity;
  fragColor = vec4(finalColor, alpha);
}`,
        m = ({
          color: e = "#ffffff",
          speed: t = 1,
          direction: r = "forward",
          scale: m = 1,
          opacity: f = 1,
          mouseInteractive: p = !0,
          freezeAfterMs: h
        }) => {
          let g = (0, n.useRef)(null),
            x = (0, n.useRef)({
              x: 0,
              y: 0
            });
          return (0, n.useEffect)(() => {
            let a, n;
            if (!g.current) return;
            let v = g.current,
              y = () => {
                for (; v.firstChild;) v.removeChild(v.firstChild)
              },
              b = +!!e,
              w = e ? (n = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e)) ? [parseInt(n[1], 16) / 255, parseInt(n[2], 16) / 255, parseInt(n[3], 16) / 255] : [1, .5, .2] : [1, 1, 1],
              j = "reverse" === r ? -1 : 1,
              _ = new i.A({
                webgl: 2,
                alpha: !0,
                antialias: !1,
                preserveDrawingBuffer: null != h,
                dpr: window.matchMedia("(pointer: coarse)").matches ? 1 : Math.min(window.devicePixelRatio || 1, 2)
              }),
              S = _.gl,
              N = S.canvas;
            N.style.display = "block", N.style.width = "100%", N.style.height = "100%", y(), v.appendChild(N);
            let C = new s.l(S),
              k = new o.B(S, {
                vertex: d,
                fragment: u,
                uniforms: {
                  iTime: {
                    value: 0
                  },
                  iResolution: {
                    value: new Float32Array([1, 1])
                  },
                  uCustomColor: {
                    value: new Float32Array(w)
                  },
                  uUseCustomColor: {
                    value: b
                  },
                  uSpeed: {
                    value: .4 * t
                  },
                  uDirection: {
                    value: j
                  },
                  uScale: {
                    value: m
                  },
                  uOpacity: {
                    value: f
                  },
                  uMouse: {
                    value: new Float32Array([0, 0])
                  },
                  uMouseInteractive: {
                    value: +!!p
                  }
                }
              }),
              A = new l.e(S, {
                geometry: C,
                program: k
              }),
              $ = e => {
                if (!p) return;
                let t = g.current.getBoundingClientRect();
                x.current.x = e.clientX - t.left, x.current.y = e.clientY - t.top;
                let r = k.uniforms.uMouse.value;
                r[0] = x.current.x, r[1] = x.current.y
              };
            p && g.current.addEventListener("mousemove", $);
            let M = () => {
                let e = g.current.getBoundingClientRect(),
                  t = Math.max(1, Math.floor(e.width)),
                  r = Math.max(1, Math.floor(e.height));
                _.setSize(t, r);
                let a = k.uniforms.iResolution.value;
                a[0] = S.drawingBufferWidth, a[1] = S.drawingBufferHeight
              },
              T = new ResizeObserver(() => {
                M(), a?.redraw()
              });
            T.observe(g.current), M();
            let E = performance.now();
            return a = (0, c.A)(e => {
              let t = .001 * Math.max(0, e - E);
              if ("pingpong" === r) {
                let e = Math.sin(.5 * t) * j;
                k.uniforms.uDirection.value = e
              }
              k.uniforms.iTime.value = t, _.render({
                scene: A
              })
            }, h), () => {
              a?.stop(), T.disconnect(), p && v.removeEventListener("mousemove", $), y(), S.getExtension("WEBGL_lose_context")?.loseContext()
            }
          }, [e, t, r, m, f, p, h]), (0, a.jsx)("div", {
            ref: g,
            className: "plasma-container"
          })
        },
        f = m
    },
    9117: e => {
      e.exports = {
        sleekWidget: "GUNS__20-b622bb66-91702b9d-95993582"
      }
    },
    13653: e => {
      e.exports = {
        userInformation: "GUNS__4c-f83e5e59-7471bf67-d7f39f9d",
        avatar: "GUNS__c6-ccd69eb9-1fdb9f72-38d34a26",
        username: "GUNS__46-8dde1872-21d811f6-4ec068e0",
        description: "GUNS__01-1dcc02ba-bbac8429-5cb40070",
        usernameCursor: "GUNS__e2-7f9218e9-512f52cb-b367062d",
        userDescription: "GUNS__ea-07d5a8d7-9bdf85db-86abf8e2",
        badgeContainerWrapper: "GUNS__d1-b9ee22f6-dbb58761-ceb30f78",
        socialWrapper: "GUNS__ad-87a65d93-fdeac2cd-f86a15e2",
        buttonWrapper: "GUNS__23-17a14775-7842addf-3fbc1ced",
        userButtons: "GUNS__15-8feb2272-739a2e45-4a61177a",
        button: "GUNS__83-57f3e152-2ef0d410-943c253d",
        buttonShowUrl: "GUNS__3c-b9c665dc-304204fd-0af0a9ac",
        buttonInformationWrapper: "GUNS__4b-3a3640a8-fab6bba7-99f5da35",
        buttonIcon: "GUNS__b5-09cb1743-d6738b24-50389eba",
        buttonIconWrapper: "GUNS__e5-ef4cb1e7-14659fb6-b9b1cf63",
        audioPlayerWrapper: "GUNS__93-c8bc3ba6-dcd93e08-cabc5177",
        prismShift: "GUNS__fd-3bb876ff-11cd2b9b-cecd314d"
      }
    },
    26442: (e, t, r) => {
      "use strict";

      function a(e, t) {
        let r = new Map,
          a = a => {
            if (!(t && a.target instanceof Element && t(a.target))) {
              if ("mouse" === a.pointerType) {
                0 === a.button && e(a.clientX, a.clientY);
                return
              }
              r.set(a.pointerId, {
                x: a.clientX,
                y: a.clientY
              })
            }
          },
          n = t => {
            let a = r.get(t.pointerId);
            a && (r.delete(t.pointerId), 10 >= Math.hypot(t.clientX - a.x, t.clientY - a.y) && e(t.clientX, t.clientY))
          },
          i = e => r.delete(e.pointerId);
        return document.addEventListener("pointerdown", a, {
          passive: !0
        }), document.addEventListener("pointerup", n, {
          passive: !0
        }), document.addEventListener("pointercancel", i, {
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", a), document.removeEventListener("pointerup", n), document.removeEventListener("pointercancel", i)
        }
      }
      r.d(t, {
        _: () => a
      })
    },
    27212: e => {
      e.exports = {
        portfolioPage: "GUNS__7b-ad72801c-d3bb8b46-0894ec4e",
        portfolioSections: "GUNS__9d-aa0d7193-ab3c9d09-69855837",
        portfolioReveal: "GUNS__a7-42c2b4ef-18d7dfdb-651f60fe",
        portfolioIntroStack: "GUNS__25-5e1f5fdb-ebea97ac-06673f53",
        portfolioTopSection: "GUNS__33-289b5a49-64aef540-cb964a41",
        heroModule: "GUNS__07-9f3b6c9b-13597119-0404b65e",
        portfolioSection: "GUNS__04-48c26bc6-e5a19dc2-c8288809",
        heroStage: "GUNS__18-7c2472f2-6a2c59bb-c9c39e70",
        heroStageSolo: "GUNS__35-08e74f4d-3c49b19d-e4ff0f76",
        heroIdentity: "GUNS__74-a07b26e4-6436fb8c-6bb9433f",
        heroAvatarFrame: "GUNS__60-f6e4b357-041933b3-bab21af8",
        heroAvatar: "GUNS__5f-efece4b5-517a4ed2-4257cacf",
        heroTitlePanel: "GUNS__2f-d8370fad-3038f469-2e916cdf",
        heroDescription: "GUNS__81-7438d2df-c0161f48-3f3200e7",
        heroContent: "GUNS__58-21193694-fe5d6591-fbd81464",
        heroTitleStack: "GUNS__05-5309d41d-2d976092-500695a1",
        heroTitleRow: "GUNS__d2-ba3d2def-d2760e65-3ed7811a",
        heroBadgeContainerInline: "GUNS__59-1f40d600-40dba878-90b11147",
        heroBadgeRail: "GUNS__a2-b2b4814e-6b1224a6-275d5630",
        heroBadgeTrack: "GUNS__f7-a57a2f04-fa294a61-f4d92e2e",
        heroBadgeGroup: "GUNS__f5-a3fa5675-121435b7-c6f8a1c8",
        heroBadgeRailLoop: "GUNS__bc-99dedf07-89eeb7e7-cff34073",
        heroBadgeContainerCentered: "GUNS__fa-9eb5df22-bc7e6d38-f7b031fa",
        heroActions: "GUNS__20-140cbab4-d4407d14-80413a1e",
        heroBottomMeta: "GUNS__38-301bcaaf-9d61b88f-afdbaa22",
        heroBottomMetaSep: "GUNS__0d-72afd7f5-05c9e1d8-8763be9f",
        heroBottomMetaItem: "GUNS__08-25508449-9c4a029c-41f12d14",
        heroTitleEffects: "GUNS__f3-8b06883e-d025a27a-52567259",
        audioModule: "GUNS__ac-29722d55-c6a95eb5-6e836a0d",
        sectionHeading: "GUNS__d3-da886a08-d0f07b56-afbb72f4",
        textCard: "GUNS__16-94b8553d-38030f74-0403fc6e",
        aboutCard: "GUNS__78-fd8143c6-c7385e6f-9b42faf4",
        aboutCards: "GUNS__75-0fd8ed4e-7fc51b4b-480b0bed",
        aboutCardContent: "GUNS__42-fc4a8ecb-0134cd8f-16509107",
        projectGrid: "GUNS__8f-05ab8dd3-96722b99-ecfc33d7",
        projectCard: "GUNS__91-d071a5c5-39582cb6-db02233d",
        projectImage: "GUNS__12-ec678af2-524b7369-2844fe5a",
        projectScrim: "GUNS__f5-10340946-79523511-349521b9",
        projectTags: "GUNS__5b-448926bc-f360f850-e5ade1a0",
        projectTagPill: "GUNS__37-b100a3e7-104f9f4c-8e713728",
        projectTagDot: "GUNS__54-4ac3a9c6-961b54e0-8c9f57b6",
        projectTagIcon: "GUNS__46-b913928d-c62289b7-8de4dc58",
        projectContent: "GUNS__b4-e3665cbf-d58c7f96-ee1096c3",
        projectVisit: "GUNS__f6-cca90b98-a68f3cbd-f663cc91",
        skillsGrid: "GUNS__8c-afdd5c2e-0a88e335-5e9756c2",
        skillPill: "GUNS__08-f3542ffc-cbe67775-602210e2",
        skillsCategoryGrid: "GUNS__ba-42a2a088-86b094e5-c88d3ec3",
        skillCategoryGroup: "GUNS__38-99484680-1fac1fda-6f2cd29b",
        skillPillDot: "GUNS__3b-b89689a3-b4ad956c-d7edd925",
        skillPillIcon: "GUNS__55-8b362b41-7e82c10b-7570fbe6",
        customContent: "GUNS__70-7cf7bb9a-2028ce23-c344e5f1",
        readMoreButton: "GUNS__d4-ecbd9d49-57ea7dd5-76739d2f",
        customReadMoreFadePulse: "GUNS__64-fb8ec083-4f8b38de-c7ba21d4",
        customReadMorePopPulse: "GUNS__07-d9182382-837aa49c-20691fdd",
        customReadMoreUnfoldPulse: "GUNS__a5-d73ed353-df9f175f-34df95ea",
        scrollProgressBar: "GUNS__da-9401a1cf-19f81560-7e6e18b8",
        scrollProgressDots: "GUNS__91-10a31676-9447bfb7-f8a8c061",
        customEmbed: "GUNS__41-53148273-a1978857-81e3d5dd",
        scrollIndicator: "GUNS__1c-b0f698f7-d1505db6-7276de7d",
        portfolioScrollCue: "GUNS__c2-b14692e0-1b9b0b73-8aa64360",
        heroBottomMetaSepOccupation: "GUNS__80-0548c188-291fbd6c-893b8c53",
        heroPronouns: "GUNS__b3-74c49b7a-d1105ac5-3026f2d8",
        prismShift: "GUNS__df-9d6b8ab2-c8b8c61e-56249fe4"
      }
    },
    28485: (e, t, r) => {
      "use strict";
      r.d(t, {
        Fb: () => o,
        Uy: () => s,
        V$: () => a,
        vp: () => i
      });
      let a = {
          snapchat: "Snapchat",
          gitlab: "GitLab",
          patreon: "Patreon",
          youtube: "YouTube",
          discord: "Discord",
          instagram: "Instagram",
          tiktok: "TikTok",
          x: "X",
          telegram: "Telegram",
          soundcloud: "SoundCloud",
          buymeacoffee: "Buy Me a Coffee",
          "ko-fi": "Ko-fi",
          onlyfans: "OnlyFans",
          paypal: "PayPal",
          github: "GitHub",
          roblox: "Roblox",
          cashapp: "CashApp",
          twitch: "Twitch",
          namemc: "NameMC",
          linkedin: "LinkedIn",
          reddit: "Reddit",
          steam: "Steam",
          kick: "Kick",
          pinterest: "Pinterest",
          lastfm: "LastFM",
          facebook: "Facebook",
          payhip: "Payhip",
          spotify: "Spotify",
          bitcoin: "Bitcoin",
          eth: "Ethereum",
          monero: "Monero",
          ltc: "Litecoin",
          litecoin: "Litecoin",
          solana: "Solana",
          xrp: "XRP",
          customUrl: "Custom URL",
          ethereum: "Ethereum",
          custom_url: "Custom URL",
          email: "Email",
          threads: "Threads",
          vk: "VK",
          signal: "Signal",
          applemusic: "Apple Music",
          venmo: "Venmo",
          playstation: "PlayStation",
          xbox: "Xbox",
          tellonym: "Tellonym",
          bluesky: "Bluesky",
          statsfm: "stats.fm",
          medal: "Medal.tv",
          epicgames: "Epic Games",
          goodreads: "Goodreads",
          revolut: "Revolut",
          soundvia: "SoundVia"
        },
        n = {
          playstation: {
            key: "dashboard.links.placeholders.playstation",
            fallback: "PlayStation Username"
          }
        };

      function i(e, t) {
        let r = n[e];
        if (!r) return "...";
        let a = t(r.key),
          i = "string" == typeof a ? a : r.fallback;
        return i === r.key ? r.fallback : i
      }
      let s = {
          snapchat: "snapchat.com/add/",
          gitlab: "gitlab.com/",
          patreon: "patreon.com/",
          youtube: "youtube.com/",
          onlyfans: "onlyfans.com/",
          discord: "discord.com/",
          instagram: "instagram.com/",
          tiktok: "tiktok.com/",
          x: "x.com/",
          buymeacoffee: "buymeacoffee.com/",
          "ko-fi": "ko-fi.com/",
          telegram: "t.me/",
          soundcloud: "soundcloud.com/",
          paypal: "paypal.me/",
          github: "github.com/",
          namemc: "namemc.com/",
          roblox: "roblox.com/",
          cashapp: "cash.app/$",
          twitch: "twitch.tv/",
          linkedin: "linkedin.com/",
          reddit: "reddit.com/",
          steam: "steamcommunity.com/id/",
          kick: "kick.com/",
          pinterest: "pinterest.com/",
          lastfm: "last.fm/user/",
          facebook: "facebook.com/",
          payhip: "payhip.com/",
          spotify: "open.spotify.com/",
          bitcoin: "",
          eth: "",
          ltc: "",
          monero: "",
          solana: "",
          email: "",
          xrp: "",
          custom_url: "https://",
          threads: "threads.com/@",
          vk: "vk.com/",
          signal: "signal.me/#eu/",
          applemusic: "music.apple.com/",
          venmo: "venmo.com/",
          playstation: "",
          xbox: "xbox.com/play/user/",
          tellonym: "tellonym.me/",
          bluesky: "bsky.app/profile/",
          statsfm: "stats.fm/",
          medal: "medal.tv/u/",
          epicgames: "store.epicgames.com/u/",
          goodreads: "goodreads.com/",
          revolut: "revolut.me/",
          soundvia: "soundvia.eu/"
        },
        o = {
          snapchat: 178,
          gitlab: 120,
          patreon: 136,
          youtube: 138,
          discord: 134,
          instagram: 151,
          onlyfans: 139,
          tiktok: 120,
          x: 87,
          telegram: 77,
          soundcloud: 163,
          paypal: 120,
          github: 126,
          roblox: 125,
          cashapp: 121,
          buymeacoffee: 182,
          "ko-fi": 112,
          twitch: 105,
          linkedin: 136,
          namemc: 141,
          reddit: 122,
          steam: 222,
          kick: 108,
          pinterest: 143,
          lastfm: 127,
          facebook: 147,
          payhip: 130,
          spotify: 168,
          bitcoin: 0,
          eth: 0,
          ltc: 0,
          solana: 0,
          xrp: 0,
          email: 0,
          monero: 0,
          custom_url: 90,
          threads: 150,
          vk: 96,
          signal: 148,
          applemusic: 166,
          venmo: 128,
          playstation: 0,
          xbox: 184,
          tellonym: 132,
          bluesky: 159,
          statsfm: 102,
          medal: 121,
          epicgames: 212,
          goodreads: 157,
          revolut: 119,
          soundvia: 132
        }
    },
    29703: (e, t, r) => {
      "use strict";
      r.r(t), r.d(t, {
        default: () => v
      });
      var a = r(95155),
        n = r(12115),
        i = r(59964),
        s = r(86275),
        o = r(29370),
        l = r(6926),
        c = r(97650);
      r(96173);
      let d = `
precision highp float;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;
  gl_Position = projectionMatrix * viewPosition;
}
`,
        u = `
precision highp float;
uniform vec2 resolution;
uniform float time;
uniform float waveSpeed;
uniform float waveFrequency;
uniform float waveAmplitude;
uniform vec3 waveColor;
uniform vec2 mousePos;
uniform int enableMouseInteraction;
uniform float mouseRadius;

vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
vec2 fade(vec2 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }

float cnoise(vec2 P) {
  vec4 Pi = floor(P.xyxy) + vec4(0.0,0.0,1.0,1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0,0.0,1.0,1.0);
  Pi = mod289(Pi);
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;
  vec4 i = permute(permute(ix) + iy);
  vec4 gx = fract(i * (1.0/41.0)) * 2.0 - 1.0;
  vec4 gy = abs(gx) - 0.5;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;
  vec2 g00 = vec2(gx.x, gy.x);
  vec2 g10 = vec2(gx.y, gy.y);
  vec2 g01 = vec2(gx.z, gy.z);
  vec2 g11 = vec2(gx.w, gy.w);
  vec4 norm = taylorInvSqrt(vec4(dot(g00,g00), dot(g01,g01), dot(g10,g10), dot(g11,g11)));
  g00 *= norm.x; g01 *= norm.y; g10 *= norm.z; g11 *= norm.w;
  float n00 = dot(g00, vec2(fx.x, fy.x));
  float n10 = dot(g10, vec2(fx.y, fy.y));
  float n01 = dot(g01, vec2(fx.z, fy.z));
  float n11 = dot(g11, vec2(fx.w, fy.w));
  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  return 2.3 * mix(n_x.x, n_x.y, fade_xy.y);
}

const int OCTAVES = 4;
float fbm(vec2 p) {
  float value = 0.0;
  float amp = 1.0;
  float freq = waveFrequency;
  for (int i = 0; i < OCTAVES; i++) {
    value += amp * abs(cnoise(p));
    p *= freq;
    amp *= waveAmplitude;
  }
  return value;
}

float pattern(vec2 p) {
  vec2 p2 = p - time * waveSpeed;
  return fbm(p + fbm(p2)); 
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  uv -= 0.5;
  uv.x *= resolution.x / resolution.y;
  float f = pattern(uv);
  if (enableMouseInteraction == 1) {
    vec2 mouseNDC = (mousePos / resolution - 0.5) * vec2(1.0, -1.0);
    mouseNDC.x *= resolution.x / resolution.y;
    float dist = length(uv - mouseNDC);
    float effect = 1.0 - smoothstep(0.0, mouseRadius, dist);
    f -= 0.5 * effect;
  }
  vec3 col = mix(vec3(0.0), waveColor, f);
  gl_FragColor = vec4(col, 1.0);
}
`,
        m = `
precision highp float;
uniform float colorNum;
uniform float pixelSize;
const float bayerMatrix8x8[64] = float[64](
  0.0/64.0, 48.0/64.0, 12.0/64.0, 60.0/64.0,  3.0/64.0, 51.0/64.0, 15.0/64.0, 63.0/64.0,
  32.0/64.0,16.0/64.0, 44.0/64.0, 28.0/64.0, 35.0/64.0,19.0/64.0, 47.0/64.0, 31.0/64.0,
  8.0/64.0, 56.0/64.0,  4.0/64.0, 52.0/64.0, 11.0/64.0,59.0/64.0,  7.0/64.0, 55.0/64.0,
  40.0/64.0,24.0/64.0, 36.0/64.0, 20.0/64.0, 43.0/64.0,27.0/64.0, 39.0/64.0, 23.0/64.0,
  2.0/64.0, 50.0/64.0, 14.0/64.0, 62.0/64.0,  1.0/64.0,49.0/64.0, 13.0/64.0, 61.0/64.0,
  34.0/64.0,18.0/64.0, 46.0/64.0, 30.0/64.0, 33.0/64.0,17.0/64.0, 45.0/64.0, 29.0/64.0,
  10.0/64.0,58.0/64.0,  6.0/64.0, 54.0/64.0,  9.0/64.0,57.0/64.0,  5.0/64.0, 53.0/64.0,
  42.0/64.0,26.0/64.0, 38.0/64.0, 22.0/64.0, 41.0/64.0,25.0/64.0, 37.0/64.0, 21.0/64.0
);

vec3 dither(vec2 uv, vec3 color) {
  vec2 scaledCoord = floor(uv * resolution / pixelSize);
  int x = int(mod(scaledCoord.x, 8.0));
  int y = int(mod(scaledCoord.y, 8.0));
  float threshold = bayerMatrix8x8[y * 8 + x] - 0.25;
  float step = 1.0 / (colorNum - 1.0);
  color += threshold * step;
  float bias = 0.2;
  color = clamp(color - bias, 0.0, 1.0);
  return floor(color * (colorNum - 1.0) + 0.5) / (colorNum - 1.0);
}

void mainImage(in vec4 inputColor, in vec2 uv, out vec4 outputColor) {
  vec2 normalizedPixelSize = pixelSize / resolution;
  vec2 uvPixel = normalizedPixelSize * floor(uv / normalizedPixelSize);
  vec4 color = texture2D(inputBuffer, uvPixel);
  color.rgb = dither(uv, color.rgb);
  outputColor = color;
}
`;
      class f extends l.Mj {
        constructor() {
          let e = new Map([
            ["colorNum", new c.nc$(4)],
            ["pixelSize", new c.nc$(2)]
          ]);
          super("RetroEffect", m, {
            uniforms: e
          }), this.uniforms = e
        }
        set colorNum(e) {
          this.uniforms.get("colorNum").value = e
        }
        get colorNum() {
          return this.uniforms.get("colorNum").value
        }
        set pixelSize(e) {
          this.uniforms.get("pixelSize").value = e
        }
        get pixelSize() {
          return this.uniforms.get("pixelSize").value
        }
      }
      let p = (0, o.AR)(f),
        h = (0, n.forwardRef)((e, t) => {
          let {
            colorNum: r,
            pixelSize: n
          } = e;
          return (0, a.jsx)(p, {
            ref: t,
            colorNum: r,
            pixelSize: n
          })
        });

      function g({
        waveSpeed: e,
        waveFrequency: t,
        waveAmplitude: r,
        waveColor: s,
        colorNum: l,
        pixelSize: m,
        disableAnimation: f,
        enableMouseInteraction: p,
        mouseRadius: x
      }) {
        let v = (0, n.useRef)(null),
          y = (0, n.useRef)(new c.I9Y),
          {
            viewport: b,
            size: w,
            gl: j
          } = (0, i.C)(),
          _ = (0, n.useRef)({
            time: new c.nc$(0),
            resolution: new c.nc$(new c.I9Y(0, 0)),
            waveSpeed: new c.nc$(e),
            waveFrequency: new c.nc$(t),
            waveAmplitude: new c.nc$(r),
            waveColor: new c.nc$(new c.Q1f(...s)),
            mousePos: new c.nc$(new c.I9Y(0, 0)),
            enableMouseInteraction: new c.nc$(+!!p),
            mouseRadius: new c.nc$(x)
          });
        (0, n.useEffect)(() => {
          let e = j.getPixelRatio(),
            t = Math.floor(w.width * e),
            r = Math.floor(w.height * e),
            a = _.current.resolution.value;
          (a.x !== t || a.y !== r) && a.set(t, r)
        }, [w, j]);
        let S = (0, n.useRef)([...s]);
        return (0, i.D)(({
          clock: a
        }) => {
          let n = _.current;
          f || (n.time.value = a.getElapsedTime()), n.waveSpeed.value !== e && (n.waveSpeed.value = e), n.waveFrequency.value !== t && (n.waveFrequency.value = t), n.waveAmplitude.value !== r && (n.waveAmplitude.value = r), S.current.every((e, t) => e === s[t]) || (n.waveColor.value.set(...s), S.current = [...s]), n.enableMouseInteraction.value = +!!p, n.mouseRadius.value = x, p && n.mousePos.value.copy(y.current)
        }), (0, n.useEffect)(() => {
          if (!p) return;
          let e = e => {
            var t, r;
            let a, n;
            t = e.clientX, r = e.clientY, a = j.domElement.getBoundingClientRect(), n = j.getPixelRatio(), y.current.set((t - a.left) * n, (r - a.top) * n)
          };
          return window.addEventListener("pointermove", e, {
            passive: !0
          }), () => {
            window.removeEventListener("pointermove", e)
          }
        }, [p, j]), (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsxs)("mesh", {
            ref: v,
            scale: [b.width, b.height, 1],
            children: [(0, a.jsx)("planeGeometry", {
              args: [1, 1]
            }), (0, a.jsx)("shaderMaterial", {
              vertexShader: d,
              fragmentShader: u,
              uniforms: _.current
            })]
          }), (0, a.jsx)(o.s0, {
            children: (0, a.jsx)(h, {
              colorNum: l,
              pixelSize: m
            })
          }), (0, a.jsxs)("mesh", {
            onPointerMove: e => {
              if (!p) return;
              let t = j.domElement.getBoundingClientRect(),
                r = j.getPixelRatio();
              y.current.set((e.clientX - t.left) * r, (e.clientY - t.top) * r)
            },
            position: [0, 0, .01],
            scale: [b.width, b.height, 1],
            visible: !1,
            children: [(0, a.jsx)("planeGeometry", {
              args: [1, 1]
            }), (0, a.jsx)("meshBasicMaterial", {
              transparent: !0,
              opacity: 0
            })]
          })]
        })
      }

      function x() {
        let e = (0, i.C)(e => e.invalidate);
        return (0, n.useEffect)(() => {
          let t = setInterval(() => e(), 1e3 / 30);
          return () => clearInterval(t)
        }, [e]), null
      }

      function v({
        waveSpeed: e = .05,
        waveFrequency: t = 3,
        waveAmplitude: r = .3,
        waveColor: i = [.5, .5, .5],
        colorNum: o = 4,
        pixelSize: l = 2,
        disableAnimation: c = !1,
        enableMouseInteraction: d = !0,
        mouseRadius: u = 1,
        freezeAfterMs: m
      }) {
        let [f, p] = (0, n.useState)(!1);
        (0, n.useEffect)(() => {
          if (null == m) return;
          let e = setTimeout(() => p(!0), m);
          return () => clearTimeout(e)
        }, [m]);
        let [h] = (0, n.useState)(() => window.matchMedia("(pointer: coarse)").matches);
        return (0, a.jsxs)(s.Hl, {
          className: "dither-container",
          camera: {
            position: [0, 0, 6]
          },
          dpr: 1,
          frameloop: f ? "never" : h ? "demand" : "always",
          gl: {
            antialias: !0,
            preserveDrawingBuffer: !0
          },
          children: [h && !f && (0, a.jsx)(x, {}), (0, a.jsx)(g, {
            waveSpeed: e,
            waveFrequency: t,
            waveAmplitude: r,
            waveColor: i,
            colorNum: o,
            pixelSize: l,
            disableAnimation: c,
            enableMouseInteraction: d,
            mouseRadius: u
          })]
        })
      }
      h.displayName = "RetroEffect"
    },
    42789: () => {},
    50703: (e, t, r) => {
      "use strict";
      r.d(t, {
        A: () => o
      });
      var a = r(95155),
        n = r(12115),
        i = r(5684),
        s = r.n(i);

      function o({
        as: e = "span",
        className: t,
        contentClassName: r,
        children: i,
        style: l,
        title: c
      }) {
        let d = (0, n.useRef)(null),
          u = (0, n.useRef)(null),
          [m, f] = (0, n.useState)(0);
        (0, n.useEffect)(() => {
          let e = d.current,
            t = u.current;
          if (!e || !t) return;
          let r = 0,
            a = !0,
            n = () => {
              cancelAnimationFrame(r), r = requestAnimationFrame(() => {
                if (!a) return;
                let r = Math.ceil(t.scrollWidth - e.clientWidth);
                f(r > 1 ? r : 0)
              })
            };
          n();
          let i = "u" > typeof ResizeObserver ? new ResizeObserver(n) : null;
          return i?.observe(e), i?.observe(t), window.addEventListener("resize", n), document.fonts?.ready.then(n), () => {
            a = !1, cancelAnimationFrame(r), i?.disconnect(), window.removeEventListener("resize", n)
          }
        }, [i, l]);
        let p = m > 0 ? {
          "--overflow-text-distance": `-${m}px`,
          "--overflow-text-duration": `${.9*Math.min(Math.max(m/24+4.5,5.5),12)}s`
        } : void 0;
        return (0, a.jsx)(e, {
          ref: d,
          className: `${s().overflowText}${t?` ${t}`:""}`,
          style: l,
          title: c,
          children: (0, a.jsx)("span", {
            ref: u,
            className: `${s().overflowTextContent}${m>0?` ${s().isScrollable}`:""}${r?` ${r}`:""}`,
            style: p,
            children: i
          })
        })
      }
    },
    61864: (e, t, r) => {
      "use strict";
      r.d(t, {
        default: () => tP,
        pX: () => tU,
        ZI: () => tT,
        E2: () => tM,
        kN: () => tE,
        dz: () => t$
      });
      var a = r(95155),
        n = r(12115),
        i = r(79153),
        s = r.n(i);
      let o = ({
          backgroundUrl: e,
          shuffleAudios: t,
          audio: r,
          videoTagRef: i,
          audioTagRef: o,
          audioData: l,
          setAudioData: c
        }) => {
          let [d, u] = (0, n.useState)(!1), [m, f] = (0, n.useState)(null), p = (0, n.useRef)(null), h = "string" == typeof r, g = h ? "" !== r : r.length > 0;
          return (0, n.useEffect)(() => {
            f(window.innerWidth > 768 ? "auto" : "metadata")
          }, []), (0, n.useEffect)(() => {
            (function(e) {
              for (let t of [".mp4", ".mov", ".avi", ".m4v", ".webm", ".mkv"])
                if (e.endsWith(t)) return {
                  video: !0
                };
              return {
                video: !1
              }
            })(e).video ? u(!0) : "" !== e && (u(!1), p.current && (p.current.style.backgroundImage = `url(${e})`))
          }, [e, p]), (0, n.useEffect)(() => {
            d && i?.current && (g ? (i.current.defaultMuted = !0, i.current.muted = !0) : i.current.defaultMuted = !1)
          }, [d, g, i]), (0, n.useEffect)(() => {
            if (h || 0 !== r.length)
              if (h) c({
                url: r,
                title: "Audio #1",
                cover: "",
                id: 0
              });
              else if (1 === r.length) c({
              url: r[0].url,
              title: r[0].title,
              cover: r[0].cover ?? "",
              id: r[0].id
            });
            else if (t) {
              let e = r[Math.floor(Math.random() * r.length)];
              c({
                url: e.url,
                title: e.title,
                cover: e.cover ?? "",
                id: e.id
              })
            } else {
              let e = !h && g && r.find(e => !0 === e.selected);
              c({
                url: e ? e.url : r[0].url,
                title: e ? e.title : r[0].title,
                cover: e ? e.cover ?? "" : r[0].cover ?? "",
                id: e ? e.id : r[0].id
              })
            }
          }, [r, t, h, g]), (0, a.jsxs)(a.Fragment, {
            children: [d && "" !== e ? (0, a.jsx)("video", {
              src: e,
              playsInline: !0,
              loop: !0,
              disablePictureInPicture: !0,
              controls: !1,
              preload: m || "metadata",
              muted: g,
              className: s().backgroundVideo,
              ref: i
            }) : (0, a.jsx)("div", {
              className: s().backgroundImage,
              style: {
                backgroundImage: `url(${e})`
              },
              ref: p
            }), g && "" !== l.url && (0, a.jsx)("audio", {
              src: l.url,
              loop: !0,
              ref: o
            })]
          })
        },
        l = "data-user-page-enter-transition";

      function c({
        videoTagRef: e,
        audioTagRef: t,
        clickToEnterText: r,
        clickToEnterSubtitle: i,
        clickToEnterIcon: o,
        userFont: d,
        userContainerRef: u,
        animationClass: m,
        setAudioPlayer: f,
        audioContainerRef: p,
        discordWidgetRef: h,
        onEnter: g
      }) {
        let x = (0, n.useRef)(null),
          v = (0, n.useRef)(!1),
          y = (0, n.useRef)({}),
          b = (0, n.useRef)({}),
          w = (0, n.useRef)(null),
          j = (0, n.useRef)(null),
          _ = (0, n.useRef)(null),
          S = (0, n.useRef)(null),
          N = (0, n.useRef)(null),
          C = () => {
            N.current && (document.body.style.overflow = N.current.body, document.documentElement.style.overflow = N.current.html, N.current = null)
          },
          k = e => {
            e.current.timeoutId && (window.clearTimeout(e.current.timeoutId), e.current.timeoutId = void 0), e.current.detachListeners && (e.current.detachListeners?.(), e.current.detachListeners = void 0)
          },
          A = e => {
            f({
              playing: !e.paused,
              duration: e.duration || 0,
              currentTime: e.currentTime || 0,
              ref: e
            })
          };
        (0, n.useEffect)(() => (document.documentElement.setAttribute(l, "active"), N.current = {
          body: document.body.style.overflow,
          html: document.documentElement.style.overflow
        }, document.body.style.overflow = "hidden", document.documentElement.style.overflow = "hidden", () => {
          null !== _.current && (window.clearTimeout(_.current), _.current = null), null !== S.current && (window.clearTimeout(S.current), S.current = null), document.documentElement.removeAttribute(l), C(), k(y), k(b), t.current && w.current && t.current.removeEventListener("timeupdate", w.current)
        }), [t]);
        let $ = e => {
          if (e) {
            if (e === s().fadeUp || e === s().scaleFade) {
              u.current?.classList.add(e), p.current?.classList.add(e), h?.current?.classList.add(e), e === s().fadeUp && h?.current?.classList.add(s().sleekContainerFadeUp), h?.current?.querySelectorAll(`.${s().fadeUpStart}, .${s().scaleFadeStart}`).forEach(t => {
                t.classList.add(e)
              });
              return
            }
            e === s().unfold && document.querySelectorAll(`.${s().unfoldStart}`).forEach((e, t) => {
              setTimeout(() => {
                e.classList.add(s().unfold)
              }, 300 * t)
            })
          }
        };
        (0, n.useEffect)(() => {
          v.current && m && m !== j.current && ($(m), j.current = m)
        }, [m]);
        let M = (e, t = !1, r) => {
          let a = t ? b : y;
          k(a);
          let n = 0,
            i = e => {
              if (t && e instanceof HTMLAudioElement) {
                let t;
                A(e), w.current && e.removeEventListener("timeupdate", w.current), w.current = t = () => A(e), e.addEventListener("timeupdate", t)
              }
            },
            s = e => {
              e.volume = .25;
              let t = e.play();
              t && "function" == typeof t.then ? t.then(() => i(e)).catch(e => {
                e?.name === "NotAllowedError" ? console.warn("Autoplay blocked for media element.", e) : o()
              }) : i(e)
            },
            o = (e = !1) => {
              n >= 40 || (n += 1, k(a), a.current.timeoutId = window.setTimeout(() => {
                a.current.timeoutId = void 0, l(e)
              }, 350))
            },
            l = (t = !1) => {
              let r = e.current;
              if (!r || !r.src) return void o(t);
              if (t) return void s(r);
              if (r.readyState >= 2) s(r);
              else {
                let e;
                e = () => {
                  k(a), s(r)
                }, r.addEventListener("loadeddata", e, {
                  once: !0
                }), r.addEventListener("canplay", e, {
                  once: !0
                }), a.current.detachListeners = () => {
                  r.removeEventListener("loadeddata", e), r.removeEventListener("canplay", e)
                }, n < 40 && o(t)
              }
            };
          l(r?.eager ?? !1)
        };
        return (0, a.jsx)(a.Fragment, {
          children: (0, a.jsxs)("div", {
            className: s().clickToEnterOverlay,
            onClick: () => {
              if (!v.current) {
                x.current && (x.current.classList.add(s().hide), x.current.style.pointerEvents = "none", document.documentElement.removeAttribute(l), C(), _.current = window.setTimeout(() => {
                  x.current && (x.current.style.display = "none"), _.current = null
                }, 650));
                let e = m === s().unfold ? 300 * document.querySelectorAll(`.${s().unfoldStart}`).length : 0;
                $(m), j.current = m, v.current = !0, e ? S.current = window.setTimeout(() => g?.(), e) : g?.()
              }
              M(e, !1, {
                eager: !0
              }), M(t, !0, {
                eager: !0
              })
            },
            ref: x,
            children: [o && (0, a.jsx)("img", {
              src: o,
              alt: "",
              className: s().clickToEnterIcon,
              draggable: !1
            }), (0, a.jsx)("div", {
              className: s().clickToEnterText,
              style: d.clickToEnter,
              children: r
            }), i && (0, a.jsx)("div", {
              className: s().clickToEnterSubtitle,
              style: d.clickToEnterSubtitle,
              children: i
            })]
          })
        })
      }
      var d = r(64266);

      function u({
        enabled: e,
        soundKey: t,
        customUrl: r = ""
      }) {
        return (0, n.useEffect)(() => {
          let a = (0, d.vn)(t, r);
          if (!e || !a) return;
          (0, d.pG)(a);
          let n = e => {
            0 === e.button && (0, d.gX)(t, r)
          };
          return document.addEventListener("click", n), () => document.removeEventListener("click", n)
        }, [r, e, t]), null
      }
      var m = r(26442);

      function f({
        enabled: e,
        effect: t,
        color: a,
        natural: i = !1,
        size: s = 1
      }) {
        let o = (0, n.useRef)(null),
          l = (0, n.useRef)({
            effect: t,
            color: a,
            natural: i,
            size: s
          });
        l.current = {
          effect: t,
          color: a,
          natural: i,
          size: s
        };
        let c = e && !!t && "none" !== t;
        return (0, n.useEffect)(() => {
          if (!c) return;
          let e = !1,
            t = null;
          return Promise.all([r.e(9440), r.e(8396)]).then(r.bind(r, 68396)).then(({
            createClickFx: r
          }) => {
            if (e) return;
            let a = r(l.current);
            o.current = a, t = (0, m._)(a.burst)
          }), () => {
            e = !0, t?.(), o.current?.destroy(), o.current = null
          }
        }, [c]), (0, n.useEffect)(() => {
          let e = o.current;
          e && (e.setEffect(t), e.setColor(a), e.setNatural(i), e.setSize(s))
        }, [t, a, i, s]), null
      }
      let p = {
          clickToEnter: {
            fontWeight: 700,
            fontSize: "30px"
          },
          clickToEnterSubtitle: {
            fontWeight: 450,
            fontSize: "15px"
          },
          username: {
            fontWeight: 600,
            fontSize: "36px"
          },
          description: {
            fontWeight: 570,
            fontSize: "17px"
          },
          joinDate: {
            fontWeight: 400,
            fontSize: "13px"
          },
          profileViewsCount: {
            fontWeight: 550,
            fontSize: "14px"
          },
          discordUsername: {
            fontWeight: 550,
            fontSize: "18.5px"
          },
          discordStatus: {
            fontWeight: 400,
            fontSize: "13.5px"
          },
          serverName: {
            fontWeight: 450,
            fontSize: "18px"
          },
          memberCount: {
            fontWeight: 450,
            fontSize: "12.5px"
          },
          joinButton: {
            fontWeight: 450,
            fontSize: "12px"
          },
          joinButtonLarge: {
            fontWeight: 450,
            fontSize: "16px"
          },
          buttonText: {
            fontWeight: 450,
            fontSize: "17px"
          },
          buttonUrl: {
            fontWeight: 400,
            fontSize: "14px"
          },
          customUrlHeading: {
            fontWeight: 450,
            fontSize: "18px"
          },
          customUrlLink: {
            fontWeight: 400,
            fontSize: "15px"
          },
          customUrlButtons: {
            fontWeight: 450,
            fontSize: "16px"
          },
          secondTabWidgetHeading: {
            fontWeight: 450,
            fontSize: "18px"
          },
          secondTabWidgetDescription: {
            fontWeight: 450,
            fontSize: "12px"
          },
          secondTabWidgetButton: {
            fontWeight: 450,
            fontSize: "11.5px"
          },
          audioPlayerTitle: {
            fontWeight: 500,
            fontSize: "17px"
          },
          audioPlayerControls: {
            fontWeight: 400,
            fontSize: "16.5px"
          },
          locationMarker: {
            fontWeight: 450,
            fontSize: "15px"
          }
        },
        h = new Set(["satoshi", "firacode", "poppins", "array", "drippy", "minecraft", "outfit", "chillax", "velocity", "technor", "jetbrains_mono", "silkscreen", "parkinsans"]),
        g = {
          satoshi: {
            username: {
              fontWeight: 600,
              fontSize: "39.5px"
            },
            description: {
              fontWeight: 570,
              fontSize: "19px"
            }
          },
          firacode: {
            clickToEnter: {
              fontWeight: 700,
              fontSize: "29px"
            },
            username: {
              fontWeight: 550,
              fontSize: "34px"
            },
            description: {
              fontWeight: 570,
              fontSize: "15.5px"
            },
            audioPlayerTitle: {
              fontWeight: 500,
              fontSize: "16px"
            },
            audioPlayerControls: {
              fontWeight: 400,
              fontSize: "15px"
            }
          },
          array: {
            clickToEnter: {
              fontWeight: 500,
              fontSize: "34px"
            },
            username: {
              fontWeight: 400,
              fontSize: "36.5px"
            }
          },
          drippy: {
            clickToEnter: {
              fontWeight: 200,
              fontSize: "31px"
            },
            username: {
              fontWeight: 400,
              fontSize: "33.5px"
            }
          },
          velocity: {
            clickToEnter: {
              fontWeight: 600,
              fontSize: "23px"
            },
            username: {
              fontWeight: 600,
              fontSize: "29px"
            },
            description: {
              fontWeight: 400,
              fontSize: "13.5px"
            },
            discordUsername: {
              fontWeight: 600,
              fontSize: "16px"
            },
            discordStatus: {
              fontWeight: 400,
              fontSize: "10px"
            },
            audioPlayerTitle: {
              fontWeight: 500,
              fontSize: "13px",
              marginTop: "6px"
            },
            audioPlayerControls: {
              fontWeight: 400,
              fontSize: "11px"
            },
            profileViewsCount: {
              fontWeight: 550,
              fontSize: "10px"
            },
            locationMarker: {
              fontWeight: 450,
              fontSize: "11px"
            },
            memberCount: {
              fontWeight: 450,
              fontSize: "9.5px"
            },
            serverName: {
              fontWeight: 450,
              fontSize: "16px"
            },
            joinDate: {
              fontWeight: 400,
              fontSize: "10px"
            },
            secondTabWidgetDescription: {
              fontWeight: 450,
              fontSize: "9px"
            },
            secondTabWidgetButton: {
              fontWeight: 450,
              fontSize: "10px"
            },
            customUrlHeading: {
              fontWeight: 450,
              fontSize: "15px"
            },
            customUrlLink: {
              fontWeight: 400,
              fontSize: "12px"
            },
            customUrlButtons: {
              fontWeight: 450,
              fontSize: "13px"
            }
          },
          jetbrains_mono: {
            audioPlayerControls: {
              fontWeight: 400,
              fontSize: "14px"
            },
            username: {
              fontWeight: 600,
              fontSize: "34.5px"
            },
            description: {
              fontWeight: 570,
              fontSize: "16px"
            },
            audioPlayerTitle: {
              fontWeight: 500,
              fontSize: "16px"
            },
            discordStatus: {
              fontWeight: 300,
              fontSize: "13px"
            }
          },
          minecraft: {
            username: {
              fontWeight: 500,
              fontSize: "30px"
            },
            description: {
              fontWeight: 400,
              fontSize: "15px"
            },
            locationMarker: {
              fontWeight: 450,
              fontSize: "14px"
            },
            discordUsername: {
              fontWeight: 600,
              fontSize: "15px"
            },
            discordStatus: {
              fontWeight: 300,
              fontSize: "11.5px"
            },
            profileViewsCount: {
              fontWeight: 550,
              fontSize: "12.5px"
            },
            clickToEnter: {
              fontWeight: 500,
              fontSize: "30px"
            }
          }
        },
        x = {
          1: .7,
          2: 1,
          3: 1.5
        },
        v = e => {
          let {
            font: t,
            fontSize: r
          } = e, a = !h.has(t) && r ? x[r] : 1;
          return Object.keys(p).reduce((e, r) => {
            let n = p[r],
              i = g[t]?.[r] ?? n;
            return e[r] = {
              ...i,
              fontSize: `${parseFloat(i.fontSize)*a}px`
            }, e
          }, {})
        };
      var y = r(65596),
        b = r(29703),
        w = r(73751),
        j = r(7179),
        _ = r(74019),
        S = r(69676);
      let N = `#version 300 es
in vec4 position;
void main() {
  gl_Position = position;
}
`,
        C = `#version 300 es
precision highp float;
out vec4 fragColor;
void main() {
  fragColor = vec4(1.0);
}
`,
        k = `attribute vec4 position;
void main() {
  gl_Position = position;
}`,
        A = `precision mediump float;
void main() {
  gl_FragColor = vec4(1.0);
}`,
        $ = {
          aurora: !1,
          plasma: !1,
          dither: !1,
          side_rays: !1
        },
        M = (e, t, r) => {
          try {
            let a = e.createShader(e.VERTEX_SHADER),
              n = e.createShader(e.FRAGMENT_SHADER);
            if (!a || !n) return !1;
            e.shaderSource(a, t), e.shaderSource(n, r), e.compileShader(a), e.compileShader(n);
            let i = e.getShaderParameter(a, e.COMPILE_STATUS),
              s = e.getShaderParameter(n, e.COMPILE_STATUS);
            if (!i || !s) return e.deleteShader(a), e.deleteShader(n), !1;
            let o = e.createProgram();
            if (!o) return e.deleteShader(a), e.deleteShader(n), !1;
            e.attachShader(o, a), e.attachShader(o, n), e.linkProgram(o);
            let l = e.getProgramParameter(o, e.LINK_STATUS);
            return e.deleteShader(a), e.deleteShader(n), e.deleteProgram(o), !!l
          } catch {
            return !1
          }
        };

      function T({
        backgroundEffects: e,
        backgroundEffectsColor: t,
        cursorEffects: r,
        cursorEffectsColor: i,
        textColor: o,
        backgroundColor: l,
        cursorUrl: c
      }) {
        let d = e => /^#[0-9a-f]{6}$/i.test(e ?? ""),
          u = d(t) ? t : o,
          m = (e => {
            let t, {
              r,
              g: a,
              b: n
            } = {
              r: (t = parseInt(e.replace("#", ""), 16)) >> 16 & 255,
              g: t >> 8 & 255,
              b: 255 & t
            };
            return [r / 255, a / 255, n / 255]
          })(u),
          [f, p] = (0, n.useState)($),
          [h, g] = (0, n.useState)(!1),
          [x, v] = (0, n.useState)(!1);
        (0, n.useEffect)(() => {
          let e, t, r, a, n, i = !1,
            s = (t = !!((e = document.createElement("canvas").getContext("webgl2", {
              failIfMajorPerformanceCaveat: !0
            })) && M(e, N, C)), e?.getExtension("WEBGL_lose_context")?.loseContext(), a = (r = document.createElement("canvas")).getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || r.getContext("experimental-webgl"), n = t || !!(a && M(a, k, A)), a?.getExtension("WEBGL_lose_context")?.loseContext(), {
              aurora: t,
              plasma: t,
              dither: n,
              side_rays: t
            });
          return i || p(s), () => {
            i = !0
          }
        }, []), (0, n.useEffect)(() => {
          window.cursoreffects && g(!0), window.gunsLolOneko && v(!0)
        }, []), (0, n.useEffect)(() => {
          if ("cat" === r && x) return window.gunsLolOneko?.start?.(), () => window.gunsLolOneko?.destroy?.()
        }, [x, r]), (0, n.useEffect)(() => {
          "cat" === r && x && window.gunsLolOneko?.setColor(i)
        }, [x, r, i]);
        let E = (0, n.useCallback)(() => {
          let e = window.cursoreffects;
          if (e && r && "shooting_star" !== r) return ({
            bubbles: () => new e.bubbleCursor({
              color: [i]
            }),
            dot: () => new e.followingDotCursor({
              color: [i]
            }),
            snowflakes: () => new e.snowflakeCursor({
              color: [i]
            }),
            particles: () => new e.fairyDustCursor({
              colors: [i]
            }),
            ghost: () => new e.trailingCursor({
              particles: 15,
              rate: .6,
              baseImageSrc: c
            })
          })[r]?.()
        }, [r, i, c]);
        (0, n.useEffect)(() => {
          if (!h) return;
          let e = E();
          return () => {
            try {
              e?.destroy?.()
            } catch {}
          }
        }, [h, E]);
        let U = "dither" === e && f.dither,
          P = "aurora" === e && f.aurora,
          I = "plasma" === e && f.plasma,
          L = "side_rays" === e && f.side_rays,
          B = "shooting_star" !== r;
        return (0, a.jsxs)(a.Fragment, {
          children: ["snowflakes" === e ? (0, a.jsx)(a.Fragment, {
            children: (0, a.jsxs)("div", {
              className: s().snowflakes,
              style: {
                color: u
              },
              children: [(0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              }), (0, a.jsx)("div", {
                className: s().snowflake,
                children: (0, a.jsx)("div", {
                  className: s().inner,
                  children: "❅"
                })
              })]
            })
          }) : "rain" === e ? (0, a.jsxs)(a.Fragment, {
            children: [(0, a.jsx)(y.default, {
              strategy: "beforeInteractive",
              src: "https://assets.guns.lol/guns_storm.js",
              id: "_gunsstorm"
            }), (0, a.jsx)(y.default, {
              strategy: "beforeInteractive",
              id: "_gunsstormcode",
              children: `
                                snowStorm.snowColor = '${u}';
                                snowStorm.flakesMaxActive = 80;
                                snowStorm.useTwinkleEffect = true;
                                snowStorm.autoStart = true;
                                snowStorm.freezeOnBlur = false;
                                snowStorm.excludeMobile = false;
                            `
            })]
          }) : "blurred" === e ? (0, a.jsx)("div", {
            className: s().blurredBackground
          }) : "tv" === e ? (0, a.jsx)("div", {
            className: s().oldTV
          }) : "night" === e ? (0, a.jsx)("div", {
            className: s().nightTime
          }) : U ? (0, a.jsx)(b.default, {
            waveColor: m,
            disableAnimation: !1,
            enableMouseInteraction: !0,
            mouseRadius: .22,
            colorNum: 5,
            waveAmplitude: .3,
            waveFrequency: 2,
            waveSpeed: .06
          }) : P ? (0, a.jsx)(w.default, {
            colorStops: [u, u, u],
            blend: .5,
            amplitude: .5,
            speed: .6
          }) : L ? (0, a.jsx)("div", {
            style: {
              position: "fixed",
              inset: 0,
              width: "100%",
              height: "100%",
              zIndex: 1,
              pointerEvents: "none",
              overflow: "hidden"
            },
            children: (0, a.jsx)(_.default, {
              rayColor1: t && d(t) && "#ffffff" !== t.toLowerCase() ? t : "#FFC46B",
              rayColor2: "#96c8ff",
              origin: "top-right",
              speed: 2.5,
              intensity: 1.5,
              spread: 2,
              density: 5,
              followMouse: !0,
              blend: .51,
              sharpness: .5,
              tilt: 0,
              falloff: 1.6,
              glow: 1,
              saturation: 1,
              dust: .05,
              mouseInfluence: .5,
              intro: !0,
              lightMode: !1,
              opacity: 1
            })
          }) : I && (0, a.jsx)(j.default, {
            color: u,
            speed: .5,
            direction: "forward",
            scale: 1.1,
            opacity: .9,
            mouseInteractive: !1
          }), B && (0, a.jsx)(y.default, {
            strategy: "afterInteractive",
            src: "https://assets.guns.lol/cursor-effects.js",
            id: "_cursor",
            onLoad: () => g(!0)
          }), "cat" === r && (0, a.jsx)(y.default, {
            strategy: "afterInteractive",
            src: "/oneko-colorable.js",
            id: "_ccat",
            "data-color": i,
            "data-autostart": "false",
            onLoad: () => v(!0)
          }), "shooting_star" === r && (0, a.jsx)(S.default, {
            starColor: i
          }), "" !== c && (0, a.jsx)("style", {
            children: `
                    * {
                      cursor: url(${c}) 16 16, auto !important;
                    }
                    `
          }), (0, a.jsx)("style", {
            children: `
                ::-moz-selection {
                    background: ${o};
                    color: ${l};
                }
                ::selection {
                    background: ${o};
                    color: ${l};
                }
                `
          })]
        })
      }
      var E = r(98542),
        U = r(82413),
        P = r(62799),
        I = r.n(P),
        L = r(41609),
        B = r.n(L),
        z = r(15041),
        W = r(61778);
      let R = ({
        config: e,
        premiumConfig: t,
        className: r,
        carousel: i = !1,
        trackClassName: o,
        groupClassName: l
      }) => {
        let c = e.user_badges,
          d = e.custom_badges,
          u = (0, n.useRef)(null),
          m = (0, n.useRef)(null),
          [f, p] = (0, n.useState)(!1),
          [h, g] = (0, n.useState)(!1),
          x = c.length > 0 && c[0] && "string" == typeof c[0],
          v = d.length > 0 && "string" == typeof d[0][0],
          y = {
            staff: "Staff",
            premium: "Premium",
            verified: "Verified",
            donor: "Donor",
            og: "OG",
            server_booster: "Server Booster",
            winner: "Winner",
            second: "Second",
            third: "Third",
            imagehost_access: "Image Host",
            bughunter: "Bug Hunter",
            christmas_2024: "Christmas 2024",
            christmas_2025: "Christmas 2025",
            christmas_2026: "Christmas 2026",
            domain_legend: "Domain Legend",
            easter_2025: "Easter 2025",
            easter_2026: "Easter 2026",
            black_week_2026: "Black Week 2026",
            summer_2026: "Summer 2026",
            helper: "Community Helper",
            gifter: "Gifter",
            the_million: "The Million",
            hone: "Hone.gg"
          },
          b = {
            staff: "staff",
            premium: "premium",
            verified: "verified",
            donor: "donor",
            og: "og",
            server_booster: "serverBooster",
            winner: "winner",
            second: "second",
            third: "third",
            imagehost_access: "imagehost",
            bughunter: "bugHunter",
            christmas_2024: "christmas2024",
            christmas_2025: "christmas2025",
            christmas_2026: "christmas2026",
            domain_legend: "domainLegend",
            easter_2025: "easter2025",
            easter_2026: "easter2026",
            black_week_2026: "blackWeek2026",
            summer_2026: "summer2026",
            helper: "helper",
            gifter: "gifter",
            the_million: "theMillion",
            hone: "hone"
          },
          w = {
            Staff: "staff",
            Premium: "premium",
            Verified: "verified",
            Donor: "donor",
            OG: "og",
            "Server Booster": "serverBooster",
            Winner: "winner",
            Second: "second",
            Third: "third",
            "Image Host": "imageHost",
            "Bug Hunter": "bugHunter",
            "Christmas 2024": "christmas2024",
            "Christmas 2025": "christmas2025",
            "Christmas 2026": "christmas2026",
            "Domain Legend": "domainLegend",
            "Easter 2025": "easter2025",
            "Easter 2026": "easter2026",
            "Black Week 2026": "blackWeek2026",
            "Summer 2026": "summer2026",
            "Community Helper": "helper",
            Gifter: "gifter",
            "The Million": "theMillion",
            "Hone.gg": "hone"
          },
          j = e => e ? y[e] ?? (e ? e.split("_").filter(Boolean).map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ") : "Badge") : "Badge",
          _ = e => {
            if (!e) return null;
            let t = y[e];
            if (!t) return null;
            let r = w[t];
            return r ? s()[r] ?? null : null
          };
        (0, n.useEffect)(() => {
          if (!i) {
            p(!1), g(!1);
            return
          }
          let e = u.current,
            t = m.current;
          if (!e || !t) return;
          let r = 0,
            a = !0,
            n = e.parentElement ?? e,
            s = () => {
              cancelAnimationFrame(r), r = requestAnimationFrame(() => {
                if (!a) return;
                let r = [e.clientWidth, n.clientWidth, window.innerWidth].filter(e => e > 0),
                  i = r.length > 0 ? Math.min(...r) : 0,
                  s = t.scrollWidth - i > 1;
                p(s), s || g(!1)
              })
            };
          s();
          let o = "u" > typeof ResizeObserver ? new ResizeObserver(s) : null;
          return o?.observe(n), o?.observe(e), o?.observe(t), window.addEventListener("resize", s), document.fonts?.ready.then(s), () => {
            a = !1, cancelAnimationFrame(r), o?.disconnect(), window.removeEventListener("resize", s)
          }
        }, [i, c, d, t.badge_color, t.monochrome_badges, e.badge_glow]), (0, n.useEffect)(() => {
          if (!h) return;
          let e = e => {
            let t = u.current;
            t && t.contains(e.target) || g(!1)
          };
          return document.addEventListener("click", e), () => {
            document.removeEventListener("click", e)
          }
        }, [h]);
        let S = () => {
            i && f && g(!0)
          },
          N = (0, a.jsxs)(a.Fragment, {
            children: [x ? c.map(r => {
              let n = j(r),
                i = _(r),
                o = z.A[b[r]];
              return (0, a.jsx)(W.A, {
                content: n,
                pageTooltipStyles: !0,
                children: (0, a.jsxs)("div", {
                  className: s().badgeContainerFlex,
                  children: [t.monochrome_badges && i && (0, a.jsx)("style", {
                    children: `
                    .${i} {
                        color: ${t.badge_color}!important;
                        filter: drop-shadow(${t.badge_color} 0 0 2.5px)!important;
                    }
                    `
                  }), !e.badge_glow && i && (0, a.jsx)("style", {
                    children: `
                    .${i} {
                        filter: none!important;
                    }
                    `
                  }), o]
                })
              }, r)
            }) : c.map(r => {
              if (!r.enabled) return null;
              let n = r.name,
                i = j(n),
                o = _(n),
                l = z.A[b[n]];
              return (0, a.jsx)(W.A, {
                content: i,
                pageTooltipStyles: !0,
                children: (0, a.jsxs)("div", {
                  className: s().badgeContainerFlex,
                  children: [t.monochrome_badges && o && (0, a.jsx)("style", {
                    children: `
                    .${o} {
                        color: ${t.badge_color}!important;
                        filter: drop-shadow(${t.badge_color} 0 0 2.5px)!important;
                    }
                    `
                  }), !e.badge_glow && o && (0, a.jsx)("style", {
                    children: `
                    .${o} {
                        filter: none!important;
                    }
                    `
                  }), l]
                })
              }, n)
            }), 0 !== d.length && (0, a.jsx)(a.Fragment, {
              children: v ? d.map((e, t) => (0, a.jsx)(W.A, {
                content: e[0],
                pageTooltipStyles: !0,
                children: (0, a.jsx)("div", {
                  className: s().badgeContainerFlex,
                  children: (0, a.jsx)("img", {
                    src: e[1],
                    alt: "Custom Badge",
                    className: s().customBadge,
                    draggable: !1
                  })
                })
              }, t)) : d.map((e, t) => e.enabled && (0, a.jsx)(W.A, {
                content: e.name,
                pageTooltipStyles: !0,
                children: (0, a.jsx)("div", {
                  className: s().badgeContainerFlex,
                  children: (0, a.jsx)("img", {
                    src: e.icon,
                    alt: "Custom Badge",
                    className: s().customBadge,
                    draggable: !1
                  })
                })
              }, t))
            })]
          });
        return (0, a.jsx)(a.Fragment, {
          children: (0, a.jsx)("div", {
            ref: u,
            className: `${s().badgeContainer}${r?` ${r}`:""}`,
            "data-carousel-active": f ? "true" : void 0,
            "data-carousel-paused": f && h ? "true" : void 0,
            onMouseDown: S,
            onTouchEnd: () => {
              window.setTimeout(S, 0)
            },
            children: i ? (0, a.jsxs)("div", {
              className: o,
              children: [(0, a.jsx)("div", {
                ref: m,
                className: l,
                children: N
              }), f && (0, a.jsx)("div", {
                className: l,
                "aria-hidden": "true",
                children: N
              })]
            }) : N
          })
        })
      };
      var F = r(52131),
        D = r(28485),
        G = r(37206),
        O = r(86891),
        H = r(99387),
        q = r(13782);
      let V = (0, G.default)(() => r.e(1045).then(r.bind(r, 31045)), {
          loadableGenerated: {
            webpack: () => [31045]
          },
          ssr: !1
        }),
        Y = ({
          copied: e,
          copy: t,
          content: r,
          children: n
        }) => (0, a.jsx)(W.A, {
          content: e ? "Copied" : r,
          pageTooltipStyles: !0,
          children: (0, a.jsx)("span", {
            onClick: t,
            style: {
              display: "flex"
            },
            children: n
          })
        });

      function X({
        socials: e,
        isMonochrome: t,
        iconColor: r,
        socialGlow: i,
        font: o,
        fontSize: l,
        username: c,
        ...d
      }) {
        let u = (0, O.kj)(),
          m = ["eth", "ltc", "bitcoin", "monero", "solana", "xrp", "playstation"],
          [f, p] = (0, n.useState)(!1),
          [h, g] = (0, n.useState)({
            url: "",
            id: ""
          }),
          [x, y] = (0, n.useState)({
            url: "",
            id: ""
          }),
          [b, w] = (0, n.useState)(""),
          j = v({
            font: o,
            fontSize: l
          }),
          [_, S] = (0, n.useState)([]),
          N = u("custom_url" === b ? "userpage.socials.modal.custom_url.title" : "userpage.socials.modal.onlyfans.title"),
          C = e.filter(e => !0 !== e.hidden);
        return (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsx)(q.A, {
            opened: f,
            onClose: () => p(!1),
            title: N,
            size: "470px",
            centered: !0,
            className: s().warningModal,
            children: "custom_url" === b ? (0, a.jsxs)("div", {
              className: s().customUrlWarning,
              children: [(0, a.jsx)("h1", {
                style: j.customUrlHeading,
                children: u("userpage.socials.modal.custom_url.heading")
              }), (0, a.jsx)("span", {
                style: j.customUrlLink,
                children: h.url.replace("https://", "")
              }), (0, a.jsxs)("div", {
                className: s().modalButtons,
                children: [(0, a.jsx)("a", {
                  href: h.url,
                  target: "_blank",
                  rel: "nofollow ugc noopener noreferrer",
                  onClick: e => {
                    p(!1), tE(c, h.id, _.includes(h.id)), S([..._, h.id])
                  },
                  style: j.customUrlButtons,
                  children: u("userpage.socials.modal.actions.visit")
                }), (0, a.jsx)("button", {
                  onClick: () => p(!1),
                  style: j.customUrlButtons,
                  children: u("userpage.socials.modal.actions.cancel")
                })]
              })]
            }) : "onlyfans" === b && (0, a.jsxs)("div", {
              className: s().customUrlWarning,
              children: [(0, a.jsx)("h1", {
                style: j.customUrlHeading,
                children: u("userpage.socials.modal.onlyfans.heading")
              }), (0, a.jsx)("span", {
                style: {
                  ...j.customUrlLink,
                  wordBreak: "break-word"
                },
                children: u("userpage.socials.modal.onlyfans.description")
              }), (0, a.jsxs)("div", {
                className: s().modalButtons,
                children: [(0, a.jsx)("a", {
                  href: x.url,
                  target: "_blank",
                  rel: "nofollow ugc noopener noreferrer",
                  onClick: () => {
                    p(!1), tE(c, x.id, _.includes(x.id)), S([..._, x.id])
                  },
                  style: j.customUrlButtons,
                  children: u("userpage.socials.modal.actions.continue")
                }), (0, a.jsx)("button", {
                  onClick: () => p(!1),
                  style: j.customUrlButtons,
                  children: u("userpage.socials.modal.actions.cancel")
                })]
              })]
            })
          }), (0, a.jsx)("div", {
            className: s().userSocials,
            ...d,
            children: C.map((e, n) => {
              let o, l, d, u, f, h;
              return (0, a.jsxs)("div", {
                className: `${s().userSocial} ${s()[e.social]}`,
                children: [t ? t && (0, a.jsx)("style", {
                  children: `
                                    .${s()[e.social]} svg {
                                        color: ${r}!important;
                                        ${!1!==i?`filter: drop-shadow(${r} 1px 0 7px)!important;`:"filter: none!important"}
                                    }`
                }) : (0, a.jsx)("style", {
                  children: `
                                .${s()[e.social]} svg {
                                    ${!i&&"filter: none!important"}
                            }
                            `
                }), m.includes(e.social) ? (o = _.includes(e.id), (0, a.jsx)(H.A, {
                  value: e.value,
                  children: ({
                    copied: r,
                    copy: n
                  }) => (0, a.jsx)(Y, {
                    copied: r,
                    copy: n,
                    content: "Copy Address",
                    children: (0, a.jsx)("span", {
                      onClick: t => {
                        tE(c, e.id, o), S([..._, e.id])
                      },
                      style: {
                        display: "flex"
                      },
                      children: "monero" === e.social && t ? F.A.moneroMonochrome : F.A[e.social]
                    })
                  })
                })) : (l = F.A[e.social.replace("custom_url", "customUrl")], d = e.mode ?? "link", u = D.V$[e.social], f = _.includes(e.id), h = (e => {
                  if ("custom_url" !== e.social || !1 === i || !e.icon) return;
                  let t = e.glow_color && "" !== e.glow_color.trim() ? e.glow_color : "#a3a3a3";
                  return {
                    filter: `drop-shadow(${t} 1px 0 7px)`
                  }
                })(e), (0, a.jsx)(a.Fragment, {
                  children: "link" === d ? "email" === e.social ? (0, a.jsx)(V, {
                    encoded: e.value,
                    onClick: t => {
                      tE(c, e.id, f), S([..._, e.id])
                    },
                    children: l
                  }) : (0, a.jsx)("a", {
                    href: e.value,
                    target: "_blank",
                    onClick: t => ((e, t) => {
                      let {
                        social: r,
                        value: a,
                        id: n
                      } = t, i = _.includes(n);
                      if ("custom_url" === r || "onlyfans" === r) w(r), e.preventDefault(), p(!0), "custom_url" === r ? g({
                        url: a,
                        id: n
                      }) : y({
                        url: a,
                        id: n
                      });
                      else tE(c, n, i), S(e => [...e, n])
                    })(t, e),
                    rel: "nofollow ugc noopener noreferrer",
                    children: "monero" === e.social && t ? F.A.moneroMonochrome : "custom_url" === e.social && e.icon ? (0, a.jsx)("img", {
                      className: s().customIcon,
                      src: e.icon,
                      alt: "",
                      style: h
                    }) : l
                  }) : "text" === d && (0, a.jsx)(H.A, {
                    value: "email" === e.social ? atob(e.value) : e.value,
                    children: ({
                      copied: r,
                      copy: n
                    }) => (0, a.jsx)(Y, {
                      copied: r,
                      copy: n,
                      content: `Copy ${u}`,
                      children: (0, a.jsx)("span", {
                        onClick: t => {
                          tE(c, e.id, f), S([..._, e.id])
                        },
                        style: {
                          display: "flex"
                        },
                        children: "monero" === e.social && t ? F.A.moneroMonochrome : "custom_url" === e.social && e.icon ? (0, a.jsx)("img", {
                          className: s().customIcon,
                          src: e.icon,
                          alt: "",
                          style: h
                        }) : l
                      })
                    })
                  })
                }))]
              }, n)
            })
          })]
        })
      }
      var Z = r(74564),
        J = r(50703);

      function Q(e) {
        let t = e?.identity,
          r = t?.username || e?.username || t?.displayName || t?.globalName || null,
          a = t?.nameplate || e?.nameplate || null,
          n = null;
        if (a && "object" == typeof a && a.asset) {
          let e = String(a.asset).trim(),
            t = String(a.src || e);
          if (!t.startsWith("http://") && !t.startsWith("https://"))
            if (t.startsWith("/")) t = `https://cdn.discordapp.com${t}`;
            else {
              let r = e.replace(/\/$/, "");
              t = r.endsWith(".png") || r.endsWith(".gif") || r.endsWith(".webp") ? `https://cdn.discordapp.com/assets/collectibles/${r}` : `https://cdn.discordapp.com/assets/collectibles/${r}/static.png`
            } let r = a.sku_id || a.skuId || null,
            i = a.staticSrc || t,
            s = a.animatedSrc || (/\/assets\/collectibles\/.+\/static\.png$/.test(t) ? t.replace(/static\.png$/, "asset.webm") : null);
          n = {
            asset: e,
            label: a.label || null,
            palette: a.palette || null,
            skuId: r,
            src: t,
            staticSrc: i,
            animatedSrc: s
          }
        }
        return {
          avatar: t?.avatar || e?.avatar || null,
          avatarDecoration: t?.avatarDecoration || e?.avatarDecoration || null,
          username: t?.username || e?.username || null,
          globalName: t?.globalName || null,
          displayName: r,
          primaryGuild: t?.primaryGuild || e?.primaryGuild || null,
          nameplate: n
        }
      }

      function K(e) {
        if ("string" == typeof e) return e.trim();
        if ("number" == typeof e) return String(e);
        if (e && "object" == typeof e && "number" == typeof e.low && "number" == typeof e.high) {
          let t = BigInt(e.low >>> 0);
          return String((BigInt(e.high >>> 0) << BigInt(32)) + t)
        }
        return ""
      }

      function ee({
        nameplate: e,
        className: t
      }) {
        let r = e.animatedSrc,
          [i, s] = (0, n.useState)([]),
          o = [e.staticSrc, e.src].find(e => e && !i.includes(e)) || void 0,
          l = e => s(t => [...t, e]),
          c = !!(r && !i.includes(r));
        return c || o ? (0, a.jsx)("div", {
          className: t,
          children: c && r ? (0, a.jsx)("video", {
            src: r,
            poster: o,
            autoPlay: !0,
            loop: !0,
            muted: !0,
            playsInline: !0,
            disablePictureInPicture: !0,
            "aria-hidden": "true",
            onError: () => l(r)
          }) : (0, a.jsx)("img", {
            src: o,
            alt: "",
            onError: () => o && l(o)
          })
        }) : null
      }

      function et({
        presenceInformation: e,
        font: t,
        fontSize: r,
        description: i,
        discordUserBadges: o,
        discordData: l,
        discordPresenceSettings: c,
        loading: d
      }) {
        let u = {
            0: "Playing",
            1: "Streaming",
            2: "Listening to",
            3: "Watching",
            5: "Competing"
          },
          m = e.activities || [],
          [f, p] = (0, n.useState)(0),
          [h, g] = (0, n.useState)(null),
          [x, y] = (0, n.useState)(!1),
          b = m[f] || m[0],
          w = v({
            font: t,
            fontSize: r
          }),
          j = b?.name === "Spotify",
          _ = {
            display: b?.emoji?.startsWith("https://") && b?.type === 4 && !j && "flex",
            alignItems: b?.emoji?.startsWith("https://") && b?.type === 4 && !j && "flex-end"
          },
          S = Q(e),
          N = e.primaryGuild?.hasGuildTag ? e.primaryGuild : S.primaryGuild || {
            hasGuildTag: !1
          },
          C = S.avatar,
          k = S.displayName,
          A = e.status || "unknown",
          $ = "unknown" === A ? "offline" : A,
          M = "not_in_guild" === e.unavailableReason,
          T = !!(c?.show_nameplate !== !1 && S?.nameplate?.src);
        (0, n.useEffect)(() => {
          p(e => e >= m.length ? 0 : e), g(null), y(!1)
        }, [m.length]), (0, n.useEffect)(() => {
          if (m.length <= 1) return;
          let e = window.setInterval(() => {
            p(e => {
              let t = (e + 1) % m.length;
              return g(m[e] || m[0]), y(!0), t
            })
          }, 15e3);
          return () => window.clearInterval(e)
        }, [m.length, f]), (0, n.useEffect)(() => {
          if (!x) return;
          let e = window.setTimeout(() => {
            g(null), y(!1)
          }, 360);
          return () => window.clearTimeout(e)
        }, [x, f]);
        let U = e => {
            if (!e) return null;
            let t = "Spotify" === e.name,
              r = "string" == typeof e.emoji ? e.emoji : "";
            return t ? (0, a.jsxs)(a.Fragment, {
              children: [(0, a.jsxs)(J.A, {
                children: [(0, a.jsx)("span", {
                  className: s().highlight,
                  children: u[e.type]
                }), " ", e.details]
              }), e.state && (0, a.jsx)(J.A, {
                children: `by ${e.state.replace(/;/g,",")}`
              })]
            }) : 4 === e.type ? (0, a.jsxs)(J.A, {
              contentClassName: r.startsWith("https://") ? s().discordEmojiText : void 0,
              children: [r.startsWith("https://") ? (0, a.jsx)("img", {
                src: r,
                alt: "Discord Emoji",
                className: s().discordEmoji
              }) : r && (0, a.jsx)("span", {
                className: s().defaultEmoji,
                children: r
              }), (0, a.jsx)("span", {
                children: e.state
              })]
            }) : (0, a.jsxs)(a.Fragment, {
              children: [(0, a.jsxs)(J.A, {
                children: [(0, a.jsx)("span", {
                  className: s().highlight,
                  children: u[e.type]
                }), " ", e.name]
              }), (0, a.jsx)(J.A, {
                children: e.details ? e.details : e.state
              })]
            })
          },
          P = e => {
            if (!e || 4 === e.type || !e.image || "{}" === JSON.stringify(e.image)) return null;
            let t = "Spotify" === e.name ? `Listening to ${e.details}${e.state?` by ${e.state.replace(/;/g,",")}`:""}` : `${u[e.type]} ${e.name}`;
            return (0, a.jsx)(W.A, {
              content: t,
              pageTooltipStyles: !0,
              children: (0, a.jsx)("img", {
                src: e.image,
                alt: ""
              })
            })
          };
        return (0, a.jsx)(a.Fragment, {
          children: (0, a.jsxs)("div", {
            className: `${s().discordPresenceContainer} ${T?s().hasNameplate:""}`,
            style: {
              marginTop: "20px"
            },
            "data-widget": "discord-presence",
            children: [e.success && !M && !d && T && (0, a.jsx)(ee, {
              nameplate: S.nameplate,
              className: s().discordNameplate
            }), e.success && !M && b && !d ? (0, a.jsxs)("div", {
              className: s().discordUserInformation,
              "data-discord-presence-content": !0,
              children: [(0, a.jsx)("div", {
                className: s().discordAvatar,
                children: (0, a.jsxs)("div", {
                  className: s().discordStatus,
                  children: [C && (0, a.jsx)("img", {
                    src: C,
                    alt: "Discord Avatar"
                  }), (0, a.jsx)("img", {
                    src: `https://assets.guns.lol/${$}.png`,
                    className: s().discordStatusIcon,
                    alt: ""
                  })]
                })
              }), (0, a.jsxs)("div", {
                className: s().discordActivity,
                children: [(0, a.jsxs)("div", {
                  className: s().discordUser,
                  children: [(0, a.jsxs)("div", {
                    className: s().discordUserDiv,
                    children: [k && (0, a.jsx)("span", {
                      style: w.discordUsername,
                      children: k
                    }), c.show_guild_tag && N?.hasGuildTag && (0, a.jsxs)("div", {
                      className: s().guildTag,
                      children: [(0, a.jsx)("img", {
                        src: N?.iconUrl,
                        alt: "Guild Tag Icon"
                      }), " ", (0, a.jsx)("span", {
                        children: N?.tag
                      })]
                    }), c.show_badges && (0, a.jsx)("div", {
                      className: s().discordUserBadges,
                      children: o.map((e, t) => (0, a.jsx)(W.A, {
                        content: e,
                        pageTooltipStyles: !0,
                        children: (0, a.jsx)("div", {
                          className: s().discordBadge,
                          children: (0, a.jsx)("img", {
                            src: tU[e],
                            alt: "Discord Badge"
                          })
                        }, t)
                      }, t))
                    })]
                  }), (0, a.jsxs)("div", {
                    className: s().discordActivityTextStack,
                    children: [h && x && (0, a.jsx)("h3", {
                      className: `${s().discordActivityTextLayer} ${s().discordActivityExit}`,
                      style: w.discordStatus,
                      children: U(h)
                    }), (0, a.jsx)("h3", {
                      className: `${s().discordActivityTextLayer} ${x?s().discordActivityEnter:""}`,
                      style: w.discordStatus,
                      children: U(b)
                    }, `activity-text-${f}`)]
                  })]
                }), (0, a.jsx)("div", {
                  className: s().activityImage,
                  children: (0, a.jsxs)("div", {
                    className: s().discordActivityImageStack,
                    children: [h && x && (0, a.jsx)("span", {
                      className: `${s().discordActivityImageLayer} ${s().discordActivityExit}`,
                      children: P(h)
                    }), (0, a.jsx)("span", {
                      className: `${s().discordActivityImageLayer} ${x?s().discordActivityEnter:""}`,
                      children: P(b)
                    }, `activity-image-${f}`)]
                  })
                })]
              })]
            }) : !e.success || M || b || d ? d ? (0, a.jsx)("div", {
              className: s().discordLoading,
              children: (0, a.jsxs)("h1", {
                children: [E.A.discord, " Loading Discord Presence..."]
              })
            }) : (0, a.jsxs)("div", {
              className: s().discordNotConnected,
              children: [(0, a.jsxs)("h1", {
                style: w.discordUsername,
                children: [E.A.userNotFound, " User Not found"]
              }), l || M ? (0, a.jsxs)("h3", {
                style: w.discordStatus,
                children: ["Join ", (0, a.jsx)("a", {
                  href: "https://discord.gg/guns",
                  target: "_blank",
                  children: "discord.gg/guns"
                }), " to display your status"]
              }) : (0, a.jsxs)("h3", {
                style: w.discordStatus,
                children: ["Please ", (0, a.jsx)("a", {
                  href: "https://guns.lol/account",
                  target: "_blank",
                  children: "connect"
                }), " your Discord account"]
              })]
            }) : (0, a.jsxs)("div", {
              className: s().discordUserInformation,
              "data-discord-presence-content": !0,
              children: [(0, a.jsx)("div", {
                className: s().discordAvatar,
                children: (0, a.jsxs)("div", {
                  className: s().discordStatus,
                  children: [C && (0, a.jsx)("img", {
                    src: C,
                    alt: "Discord Avatar"
                  }), (0, a.jsx)("img", {
                    src: `https://assets.guns.lol/${$}.png`,
                    className: s().discordStatusIcon,
                    alt: ""
                  })]
                })
              }), (0, a.jsxs)("div", {
                className: s().discordActivity,
                children: [(0, a.jsxs)("div", {
                  className: s().discordUser,
                  children: [(0, a.jsxs)("div", {
                    className: s().discordUserDiv,
                    children: [k && (0, a.jsx)("span", {
                      style: w.discordUsername,
                      children: k
                    }), c.show_guild_tag && N?.hasGuildTag && (0, a.jsxs)("div", {
                      className: s().guildTag,
                      children: [(0, a.jsx)("img", {
                        src: N?.iconUrl,
                        alt: "Guild Tag Icon"
                      }), " ", (0, a.jsx)("span", {
                        children: N?.tag
                      })]
                    }), c.show_badges && (0, a.jsx)("div", {
                      className: s().discordUserBadges,
                      children: o.map((e, t) => (0, a.jsx)(W.A, {
                        content: e,
                        pageTooltipStyles: !0,
                        children: (0, a.jsx)("div", {
                          className: s().discordBadge,
                          children: (0, a.jsx)("img", {
                            src: tU[e],
                            alt: "Discord Badge"
                          })
                        }, t)
                      }, t))
                    })]
                  }), (0, a.jsx)("h3", {
                    style: {
                      ...w.discordStatus,
                      ..._
                    },
                    children: "offline" === A || "unknown" === A ? (0, a.jsxs)(J.A, {
                      contentClassName: s().offlineText,
                      children: ["last seen ", e.lastSeen ? (0, Z.m)(new Date(1e3 * e.lastSeen)).replace("about ", "") + " ago" : "unknown"]
                    }) : (0, a.jsx)(J.A, {
                      children: c.idle_text || "currently doing nothing"
                    })
                  })]
                }), (0, a.jsx)("div", {
                  className: s().activityImage
                })]
              })]
            })]
          })
        })
      }
      var er = r(64944),
        ea = r.n(er);
      let en = [0, 8, 17, 29, 44, 62, 84, 110, 140, 174],
        ei = (e, t) => {
          let r = Number.parseFloat(e);
          return Number.isFinite(r) ? r : t
        };

      function es({
        effect: e = "shimmer"
      }) {
        let t = (0, n.useRef)(null),
          r = (0, n.useRef)(null);
        return ((0, n.useEffect)(() => {
          if ("shimmer" !== e) return;
          let a = t.current,
            n = a?.parentElement;
          if (!a || !n) return;
          let i = 0,
            s = !1,
            o = 0,
            l = 0,
            c = !0,
            d = !document.hidden,
            u = () => {
              let e, t, a, i, s, o, l, c, d;
              e = window.getComputedStyle(n), t = n.clientWidth, a = n.clientHeight, i = ei(e.getPropertyValue("--profileBorderWidth"), 2), s = ei(e.getPropertyValue("--containerRadius"), 25), o = Math.max(0, t - i), l = Math.max(0, a - i), c = Math.min(Math.max(0, s - i / 2), o / 2, l / 2), d = 2 * (o + l - 4 * c) + 2 * Math.PI * c, r.current = {
                width: t,
                height: a,
                radius: c,
                borderWidth: i,
                perimeter: d
              }
            },
            m = e => {
              if (!s) return;
              let t = r.current;
              if (t && t.perimeter > 0) {
                let r = o > 0 ? e - o : 0;
                o = e, l += r / 1e3 * 210, en.forEach((e, r) => {
                  let n = ((e, t) => {
                    let {
                      width: r,
                      height: a,
                      radius: n,
                      borderWidth: i,
                      perimeter: s
                    } = e, o = i / 2, l = r - o, c = a - o, d = Math.max(0, l - o - 2 * n), u = Math.max(0, c - o - 2 * n), m = (t % s + s) % s;
                    if (m <= d) return {
                      x: o + n + m,
                      y: o
                    };
                    let f = Math.PI * n / 2;
                    if ((m -= d) <= f && n > 0) {
                      let e = -Math.PI / 2 + m / n;
                      return {
                        x: l - n + Math.cos(e) * n,
                        y: o + n + Math.sin(e) * n
                      }
                    }
                    if ((m -= f) <= u) return {
                      x: l,
                      y: o + n + m
                    };
                    if ((m -= u) <= f && n > 0) {
                      let e = m / n;
                      return {
                        x: l - n + Math.cos(e) * n,
                        y: c - n + Math.sin(e) * n
                      }
                    }
                    if ((m -= f) <= d) return {
                      x: l - n - m,
                      y: c
                    };
                    if ((m -= d) <= f && n > 0) {
                      let e = Math.PI / 2 + m / n;
                      return {
                        x: o + n + Math.cos(e) * n,
                        y: c - n + Math.sin(e) * n
                      }
                    }
                    if ((m -= f) <= u) return {
                      x: o,
                      y: c - n - m
                    };
                    m -= u;
                    let p = Math.PI + (n > 0 ? m / n : 0);
                    return {
                      x: o + n + Math.cos(p) * n,
                      y: o + n + Math.sin(p) * n
                    }
                  })(t, l - e);
                  a.style.setProperty(`--profile-shimmer-x-${r}`, `${n.x}px`), a.style.setProperty(`--profile-shimmer-y-${r}`, `${n.y}px`)
                })
              }
              i = requestAnimationFrame(m)
            },
            f = () => {
              s = !1, o = 0, i && (cancelAnimationFrame(i), i = 0)
            },
            p = () => {
              !s && c && d && (s = !0, i = requestAnimationFrame(m))
            },
            h = () => {
              (d = !document.hidden) ? p(): f()
            };
          u();
          let g = new ResizeObserver(u);
          g.observe(n), document.addEventListener("visibilitychange", h);
          let x = null;
          return "u" > typeof IntersectionObserver && (x = new IntersectionObserver(([e]) => {
            (c = !!e?.isIntersecting) ? p(): f()
          }, {
            threshold: .01
          })).observe(n), p(), () => {
            f(), g.disconnect(), x?.disconnect(), document.removeEventListener("visibilitychange", h)
          }
        }, [e]), "pulse" === e) ? (0, a.jsx)("div", {
          ref: t,
          className: `${s().profileBorderLayer} ${s().profilePulseBorderLayer}`
        }) : (0, a.jsx)("div", {
          ref: t,
          className: `${s().profileBorderLayer} ${s().profileShimmerBorderLayer}`
        })
      }

      function eo({
        presenceInformation: e,
        font: t,
        fontSize: r,
        discordUserBadges: i,
        discordData: s,
        discordPresenceSettings: o,
        animationStartClass: l = "",
        activeAnimationClass: c = "",
        discordWidgetRef: d,
        loading: u,
        profileBorderClass: m = "",
        profileBorderEffect: f = "shimmer"
      }) {
        let p = {
            0: "Playing",
            1: "Streaming",
            2: "Listening to",
            3: "Watching",
            5: "Competing"
          },
          h = `${l} ${c}`.trim(),
          g = e.activities || [],
          [x, y] = (0, n.useState)(0),
          [b, w] = (0, n.useState)(null),
          [j, _] = (0, n.useState)(!1),
          S = g[x] || g[0],
          N = v({
            font: t,
            fontSize: r
          }),
          C = S?.name === "Spotify",
          k = {
            display: S?.emoji?.startsWith("https://") && S?.type === 4 && !C && "flex",
            alignItems: S?.emoji?.startsWith("https://") && S?.type === 4 && !C && "flex-end"
          },
          A = Q(e),
          $ = e.primaryGuild?.hasGuildTag ? e.primaryGuild : A.primaryGuild || {
            hasGuildTag: !1
          },
          M = A.avatar,
          T = A.displayName,
          U = e.status || "unknown",
          P = "unknown" === U ? "offline" : U,
          I = "not_in_guild" === e.unavailableReason,
          L = !!(o?.show_nameplate !== !1 && A?.nameplate?.src);
        (0, n.useEffect)(() => {
          y(e => e >= g.length ? 0 : e), w(null), _(!1)
        }, [g.length]), (0, n.useEffect)(() => {
          if (g.length <= 1) return;
          let e = window.setInterval(() => {
            y(e => {
              let t = (e + 1) % g.length;
              return w(g[e] || g[0]), _(!0), t
            })
          }, 15e3);
          return () => window.clearInterval(e)
        }, [g.length, x]), (0, n.useEffect)(() => {
          if (!j) return;
          let e = window.setTimeout(() => {
            w(null), _(!1)
          }, 360);
          return () => window.clearTimeout(e)
        }, [j, x]);
        let B = e => {
            if (!e) return null;
            let t = "Spotify" === e.name,
              r = "string" == typeof e.emoji ? e.emoji : "";
            return t ? (0, a.jsxs)(a.Fragment, {
              children: [(0, a.jsxs)(J.A, {
                children: [(0, a.jsx)("span", {
                  className: ea().highlight,
                  children: p[e.type]
                }), " ", e.details]
              }), e.state && (0, a.jsx)(J.A, {
                children: `by ${e.state.replace(/;/g,",")}`
              })]
            }) : 4 === e.type ? (0, a.jsxs)(J.A, {
              contentClassName: r.startsWith("https://") ? ea().discordEmojiText : void 0,
              children: [r.startsWith("https://") ? (0, a.jsx)("img", {
                src: r,
                alt: "Discord Emoji",
                className: ea().discordEmoji
              }) : r && (0, a.jsx)("span", {
                className: ea().defaultEmoji,
                children: r
              }), (0, a.jsx)("span", {
                children: e.state
              })]
            }) : (0, a.jsxs)(a.Fragment, {
              children: [(0, a.jsxs)(J.A, {
                children: [(0, a.jsx)("span", {
                  className: ea().highlight,
                  children: p[e.type]
                }), " ", e.name]
              }), (0, a.jsx)(J.A, {
                children: e.details ? e.details : e.state
              })]
            })
          },
          z = e => {
            if (!e || 4 === e.type || !e.image || "{}" === JSON.stringify(e.image)) return null;
            let t = "Spotify" === e.name ? `Listening to ${e.details}${e.state?` by ${e.state.replace(/;/g,",")}`:""}` : `${p[e.type]} ${e.name}`;
            return (0, a.jsx)(W.A, {
              content: t,
              pageTooltipStyles: !0,
              children: (0, a.jsx)("img", {
                src: e.image,
                alt: ""
              })
            })
          };
        return (0, a.jsx)(a.Fragment, {
          children: (0, a.jsxs)("div", {
            className: `${ea().discordPresenceWidget} ${L?ea().hasNameplate:""} ${h} ${m}`,
            ref: d,
            children: [m && (0, a.jsx)(es, {
              effect: f
            }), e.success && !I && !u && L && (0, a.jsx)(ee, {
              nameplate: A.nameplate,
              className: ea().discordNameplate
            }), e.success && !I && S && !u ? (0, a.jsxs)("div", {
              className: ea().discordUserInformation,
              children: [(0, a.jsx)("div", {
                className: ea().discordAvatar,
                children: (0, a.jsxs)("div", {
                  className: ea().discordStatus,
                  children: [M && (0, a.jsx)("img", {
                    src: M,
                    alt: "Discord Avatar"
                  }), (0, a.jsx)("img", {
                    src: `https://assets.guns.lol/${P}.png`,
                    className: ea().discordStatusIcon,
                    alt: ""
                  })]
                })
              }), (0, a.jsxs)("div", {
                className: ea().discordActivity,
                children: [(0, a.jsxs)("div", {
                  className: ea().discordUser,
                  children: [(0, a.jsxs)("div", {
                    className: ea().discordUserDiv,
                    children: [T && (0, a.jsx)("span", {
                      style: N.discordUsername,
                      children: T
                    }), o.show_guild_tag && $?.hasGuildTag && (0, a.jsxs)("div", {
                      className: ea().guildTag,
                      children: [(0, a.jsx)("img", {
                        src: $?.iconUrl,
                        alt: "Guild Tag Icon"
                      }), " ", (0, a.jsx)("span", {
                        children: $?.tag
                      })]
                    }), o.show_badges && (0, a.jsx)("div", {
                      className: ea().discordUserBadges,
                      children: i.map((e, t) => (0, a.jsx)(W.A, {
                        content: e,
                        pageTooltipStyles: !0,
                        children: (0, a.jsx)("div", {
                          className: ea().discordBadge,
                          children: (0, a.jsx)("img", {
                            src: tU[e],
                            alt: "Discord Badge"
                          })
                        }, t)
                      }, t))
                    })]
                  }), (0, a.jsxs)("div", {
                    className: ea().discordActivityTextStack,
                    children: [b && j && (0, a.jsx)("h3", {
                      className: `${ea().discordActivityTextLayer} ${ea().discordActivityExit}`,
                      style: N.discordStatus,
                      children: B(b)
                    }), (0, a.jsx)("h3", {
                      className: `${ea().discordActivityTextLayer} ${j?ea().discordActivityEnter:""}`,
                      style: N.discordStatus,
                      children: B(S)
                    }, `activity-text-${x}`)]
                  })]
                }), (0, a.jsx)("div", {
                  className: ea().activityImage,
                  children: (0, a.jsxs)("div", {
                    className: ea().discordActivityImageStack,
                    children: [b && j && (0, a.jsx)("span", {
                      className: `${ea().discordActivityImageLayer} ${ea().discordActivityExit}`,
                      children: z(b)
                    }), (0, a.jsx)("span", {
                      className: `${ea().discordActivityImageLayer} ${j?ea().discordActivityEnter:""}`,
                      children: z(S)
                    }, `activity-image-${x}`)]
                  })
                })]
              })]
            }) : !e.success || I || S || u ? u ? (0, a.jsx)("div", {
              className: ea().discordLoading,
              children: (0, a.jsxs)("h1", {
                children: [E.A.discord, " Loading Discord Presence..."]
              })
            }) : (0, a.jsxs)("div", {
              className: ea().discordNotConnected,
              children: [(0, a.jsxs)("h1", {
                style: N.discordUsername,
                children: [E.A.userNotFound, " User Not found"]
              }), s || I ? (0, a.jsxs)("h3", {
                style: N.discordStatus,
                children: ["Join ", (0, a.jsx)("a", {
                  href: "https://discord.gg/guns",
                  target: "_blank",
                  children: "discord.gg/guns"
                }), " to display your Discord presence"]
              }) : (0, a.jsxs)("h3", {
                style: N.discordStatus,
                children: ["Please ", (0, a.jsx)("a", {
                  href: "https://guns.lol/account",
                  target: "_blank",
                  children: "connect"
                }), " your Discord account to display Discord presence"]
              })]
            }) : (0, a.jsxs)("div", {
              className: ea().discordUserInformation,
              children: [(0, a.jsx)("div", {
                className: ea().discordAvatar,
                children: (0, a.jsxs)("div", {
                  className: ea().discordStatus,
                  children: [M && (0, a.jsx)("img", {
                    src: M,
                    alt: "Discord Avatar"
                  }), (0, a.jsx)("img", {
                    src: `https://assets.guns.lol/${P}.png`,
                    className: ea().discordStatusIcon,
                    alt: ""
                  })]
                })
              }), (0, a.jsxs)("div", {
                className: ea().discordActivity,
                children: [(0, a.jsxs)("div", {
                  className: ea().discordUser,
                  children: [(0, a.jsxs)("div", {
                    className: ea().discordUserDiv,
                    children: [T && (0, a.jsx)("span", {
                      style: N.discordUsername,
                      children: T
                    }), o.show_guild_tag && $?.hasGuildTag && (0, a.jsxs)("div", {
                      className: ea().guildTag,
                      children: [(0, a.jsx)("img", {
                        src: $?.iconUrl,
                        alt: "Guild Tag Icon"
                      }), " ", (0, a.jsx)("span", {
                        children: $?.tag
                      })]
                    }), o.show_badges && (0, a.jsx)("div", {
                      className: ea().discordUserBadges,
                      children: i.map((e, t) => (0, a.jsx)(W.A, {
                        content: e,
                        pageTooltipStyles: !0,
                        children: (0, a.jsx)("div", {
                          className: ea().discordBadge,
                          children: (0, a.jsx)("img", {
                            src: tU[e],
                            alt: "Discord Badge"
                          })
                        }, t)
                      }, t))
                    })]
                  }), (0, a.jsx)("h3", {
                    style: {
                      ...N.discordStatus,
                      ...k
                    },
                    children: "offline" === U || "unknown" === U ? (0, a.jsxs)(J.A, {
                      contentClassName: ea().offlineText,
                      children: ["last seen ", e.lastSeen ? (0, Z.m)(new Date(1e3 * e.lastSeen)).replace("about ", "") + " ago" : "unknown"]
                    }) : (0, a.jsx)(J.A, {
                      children: o.idle_text || "currently doing nothing"
                    })
                  })]
                }), (0, a.jsx)("div", {
                  className: ea().activityImage
                })]
              })]
            })]
          })
        })
      }
      var el = r(50786),
        ec = r.n(el),
        ed = r(47869);
      let eu = new Map;
      var em = r(70506),
        ef = r.n(em);

      function ep({
        source: e,
        editing: t = !1
      }) {
        let r = (0, O.kj)(),
          i = e => r(`userpage.profile.apple_music.${e}`),
          [s, o] = (0, n.useState)(!1),
          l = new URL(e.href),
          c = l.pathname.split("/").filter(Boolean),
          d = c[1],
          u = "song" === d || l.searchParams.has("i"),
          m = function(e) {
            let [t, r] = (0, n.useState)({
              key: "",
              result: {}
            }), a = e?.type || "", i = e?.value || "", s = `${a}:${i}`;
            (0, n.useEffect)(() => {
              let e = (0, ed.$1)(a, i);
              if (!e || !["profile", "weather"].includes(e.kind) && "apple_music" !== e.type) return;
              let t = !0,
                n = () => {
                  document.hidden || (async function(e) {
                    let t = `${e.type}:${e.id||e.value}`,
                      r = eu.get(t);
                    if (r && r.expires > Date.now()) return r.request;
                    let a = new AbortController,
                      n = setTimeout(() => a.abort(), 12e3),
                      i = {
                        expires: Date.now() + 3e5,
                        request: Promise.resolve({})
                      };
                    return i.request = (async () => {
                      try {
                        let t = "",
                          r;
                        if ("discord" === e.type) t = `https://discord.com/api/v9/invites/${encodeURIComponent(e.id)}?with_counts=true`;
                        else if ("github" === e.type) t = `https://api.github.com/users/${encodeURIComponent(e.id)}`;
                        else {
                          t = `https://guns.lol/api/service/${e.type}`;
                          let a = {
                            telegram: "chatId",
                            roblox: "userId",
                            youtube: "channelId",
                            lastfm: "username",
                            weather: "location",
                            apple_music: "url"
                          } [e.type];
                          if (!a) return {
                            error: !0
                          };
                          r = {
                            [a]: "apple_music" === e.type ? e.href : "weather" === e.type ? e.value : e.id
                          }
                        }
                        let n = await fetch(t, {
                          method: r ? "POST" : "GET",
                          headers: r ? {
                            "Content-Type": "application/json"
                          } : void 0,
                          body: r ? JSON.stringify(r) : void 0,
                          signal: a.signal
                        });
                        if (!n.ok) throw Error("Widget unavailable");
                        let i = await n.json();
                        if (!i || "object" != typeof i || i.error) throw Error("Widget unavailable");
                        let s = "apple_music" === e.type ? i.title : "discord" === e.type ? i.guild?.name : "github" === e.type ? i.login : "telegram" === e.type ? i.name : "youtube" === e.type ? i.handle : i.username;
                        if ("weather" === e.type ? i.current?.temperature == null || !Number.isFinite(Number(i.current.temperature)) : "string" != typeof s || !s.trim()) throw Error("Incomplete widget data");
                        return {
                          data: i
                        }
                      } catch {
                        return i.expires = Date.now() + 3e4, {
                          error: !0
                        }
                      } finally {
                        clearTimeout(n)
                      }
                    })().then(e => (i.result = e, e)), eu.size >= 80 && eu.delete(eu.keys().next().value), eu.set(t, i), i.request
                  })(e).then(e => {
                    if (!t) return;
                    let n = `${a}:${i}`;
                    r(t => t.key === n && t.result === e ? t : {
                      key: n,
                      result: e
                    })
                  })
                },
                s = setTimeout(n, 450),
                o = setInterval(n, 6e4);
              return document.addEventListener("visibilitychange", n), () => {
                t = !1, clearTimeout(s), clearInterval(o), document.removeEventListener("visibilitychange", n)
              }
            }, [a, i]);
            let o = eu.get(`${a}:${e?.id||i}`);
            return t.key === s ? t.result : o?.result || {}
          }(e),
          [f, p] = (0, n.useState)(""),
          h = c.length > 3 ? c[2] : "",
          g = "";
        try {
          g = decodeURIComponent(h).replace(/-/g, " ")
        } catch {
          g = ""
        }
        let x = i(u ? "song" : "playlist" === d ? "playlist" : "music-video" === d ? "music_video" : "album");
        u && "album" === d && (g = "");
        let v = m.data?.title || g || x,
          y = m.data?.description || i(m.error ? "open" : "loading"),
          b = v.lastIndexOf(" by ");
        return b > 0 && /^(Album|Song|Playlist|Music video)\b/i.test(y) && (y = v.slice(b + 4).replace(/ on Apple\s+Music$/, ""), v = v.slice(0, b)), v = v.replace(/\s*[-–—]\s*EP$/i, ""), (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsxs)("div", {
            className: ef().musicRow,
            children: [(0, a.jsxs)("span", {
              className: ef().platform,
              children: [F.A.applemusic, " Apple Music"]
            }), (0, a.jsx)("div", {
              className: ef().artwork,
              children: m.data?.artwork && f !== m.data.artwork ? (0, a.jsx)("img", {
                src: m.data.artwork,
                alt: "",
                onError: () => p(m.data.artwork)
              }) : F.A.applemusic
            }), (0, a.jsxs)("div", {
              className: ef().content,
              children: [(0, a.jsx)(J.A, {
                className: ef().title,
                children: v
              }), (0, a.jsx)(J.A, {
                className: ef().subtitle,
                children: y
              })]
            }), (0, a.jsx)("div", {
              className: ef().actions,
              children: (0, a.jsx)("button", {
                type: "button",
                className: ef().listen,
                title: i("listen"),
                onClick: () => o(!0),
                tabIndex: t ? -1 : void 0,
                children: (0, a.jsx)("svg", {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "currentColor",
                  children: (0, a.jsx)("path", {
                    d: "M8 5.8a1 1 0 0 1 1.5-.86l10 6.2a1 1 0 0 1 0 1.7l-10 6.2A1 1 0 0 1 8 18.2z"
                  })
                })
              })
            })]
          }), !t && (0, a.jsx)(q.A, {
            opened: s,
            onClose: () => o(!1),
            title: "Apple Music",
            size: "480px",
            mobileVariant: "modal",
            children: (0, a.jsx)("iframe", {
              title: "Apple Music player",
              className: ef().player,
              src: s ? `${e.embed}${e.embed.includes("?")?"&":"?"}theme=dark` : void 0,
              style: {
                height: u ? 175 : 450
              },
              allow: "autoplay; encrypted-media"
            })
          })]
        })
      }
      let eh = ({
        spotifyUrl: e
      }) => {
        let t = (e => {
          let t = e.match(/\/(?:intl-[a-zA-Z]+\/)?([a-zA-Z]+)\/([a-zA-Z0-9]+)/);
          if (t && 3 === t.length) {
            let [e, r] = [t[1], t[2]];
            return {
              type: e,
              code: r
            }
          }
          return null
        })(e);
        if (t) {
          let {
            type: e,
            code: r
          } = t;
          return (0, a.jsx)("iframe", {
            src: `https://open.spotify.com/embed/${e}/${r}`,
            height: 80,
            width: "100%",
            frameBorder: "0",
            style: {
              borderRadius: "15px"
            },
            allow: "encrypted-media"
          })
        }
        return (0, a.jsx)("p", {
          children: "Invalid Spotify URL"
        })
      };

      function eg({
        date: e,
        tz: t,
        faceStyle: r
      }) {
        let {
          h: n,
          m: i,
          s
        } = (() => {
          try {
            let r = new Intl.DateTimeFormat("en-US", {
                timeZone: t,
                hour: "numeric",
                minute: "numeric",
                second: "numeric",
                hour12: !1
              }).formatToParts(e),
              a = e => parseInt(r.find(t => t.type === e)?.value ?? "0");
            return {
              h: a("hour") % 24,
              m: a("minute"),
              s: a("second")
            }
          } catch {
            return {
              h: 0,
              m: 0,
              s: 0
            }
          }
        })(), o = "dark" === r, l = o ? "#f0f0f0" : "#111111", c = o ? "#f04040" : "#cc2020", d = o ? "#555555" : "#999999", u = o ? "#2e2e2e" : "#cccccc", m = e => Number(e.toFixed(4)), f = (e, t) => {
          let r = Math.PI / 180 * (e - 90);
          return {
            x: m(35 + t * Math.cos(r)),
            y: m(35 + t * Math.sin(r))
          }
        };
        return (0, a.jsxs)("svg", {
          width: "70",
          height: "70",
          viewBox: "0 0 70 70",
          style: {
            flexShrink: 0
          },
          children: [(0, a.jsx)("circle", {
            cx: "35",
            cy: "35",
            r: "33",
            fill: o ? "#141414" : "#f0f0f0",
            stroke: o ? "#303030" : "#c0c0c0",
            strokeWidth: "1.5"
          }), [...Array(60)].map((e, t) => {
            let r = t / 60 * 360,
              n = t % 5 == 0,
              i = f(r, 30),
              s = f(r, n ? 23 : 27);
            return (0, a.jsx)("line", {
              x1: s.x,
              y1: s.y,
              x2: i.x,
              y2: i.y,
              stroke: n ? d : u,
              strokeWidth: n ? 2 : 1,
              strokeLinecap: "round"
            }, t)
          }), (0, a.jsxs)("g", {
            className: ec().clockHand,
            style: {
              transform: `rotate(${n%12/12*360+i/60*30}deg)`,
              transition: "transform 0.4s ease"
            },
            children: [(0, a.jsx)("line", {
              x1: "35",
              y1: "35",
              x2: "35",
              y2: "16",
              stroke: l,
              strokeWidth: "3.5",
              strokeLinecap: "round"
            }), (0, a.jsx)("line", {
              x1: "35",
              y1: "35",
              x2: "35",
              y2: "41",
              stroke: l,
              strokeWidth: "3.5",
              strokeLinecap: "round"
            })]
          }), (0, a.jsxs)("g", {
            className: ec().clockHand,
            style: {
              transform: `rotate(${i/60*360+s/60*6}deg)`,
              transition: "transform 0.3s ease"
            },
            children: [(0, a.jsx)("line", {
              x1: "35",
              y1: "35",
              x2: "35",
              y2: "9",
              stroke: l,
              strokeWidth: "2.2",
              strokeLinecap: "round"
            }), (0, a.jsx)("line", {
              x1: "35",
              y1: "35",
              x2: "35",
              y2: "42",
              stroke: l,
              strokeWidth: "2.2",
              strokeLinecap: "round"
            })]
          }), (0, a.jsxs)("g", {
            className: ec().clockHand,
            style: {
              transform: `rotate(${s/60*360}deg)`,
              transition: 0 === s ? "none" : "transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)"
            },
            children: [(0, a.jsx)("line", {
              x1: "35",
              y1: "35",
              x2: "35",
              y2: "7",
              stroke: c,
              strokeWidth: "1.3",
              strokeLinecap: "round"
            }), (0, a.jsx)("line", {
              x1: "35",
              y1: "35",
              x2: "35",
              y2: "44",
              stroke: c,
              strokeWidth: "1.3",
              strokeLinecap: "round"
            })]
          }), (0, a.jsx)("circle", {
            cx: "35",
            cy: "35",
            r: "3",
            fill: c
          }), (0, a.jsx)("circle", {
            cx: "35",
            cy: "35",
            r: "1.5",
            fill: l
          })]
        })
      }

      function ex({
        condition: e,
        isDay: t = !0
      }) {
        let r = e.toUpperCase();
        return r.includes("THUNDER") ? (0, a.jsxs)("svg", {
          viewBox: "0 0 48 48",
          children: [(0, a.jsx)("path", {
            d: "M16 32h-2a9 9 0 0 1-1-17.94A13 13 0 0 1 38.5 17a7.5 7.5 0 0 1-.5 15h-5"
          }), (0, a.jsx)("path", {
            d: "m25 28l-6 10h6l-3 8l10-13h-7z"
          })]
        }) : r.includes("SNOW") || r.includes("FLURR") ? (0, a.jsxs)("svg", {
          viewBox: "0 0 48 48",
          children: [(0, a.jsx)("path", {
            d: "M14 30h-1a9 9 0 0 1 0-18a13 13 0 0 1 25 4a7 7 0 0 1-1 14h-3"
          }), (0, a.jsx)("path", {
            d: "M16 36h.01M24 33h.01M32 36h.01M20 42h.01M28 42h.01"
          })]
        }) : r.includes("RAIN") || r.includes("SHOWER") || r.includes("DRIZZLE") ? (0, a.jsxs)("svg", {
          viewBox: "0 0 48 48",
          children: [(0, a.jsx)("path", {
            d: "M14 29h-1a9 9 0 0 1 0-18a13 13 0 0 1 25 4a7 7 0 0 1-1 14h-3"
          }), (0, a.jsx)("path", {
            d: "m17 35l-2 5m10-5l-2 5m10-5l-2 5"
          })]
        }) : r.includes("CLEAR") || r.includes("SUNNY") ? t ? (0, a.jsxs)("svg", {
          viewBox: "0 0 48 48",
          children: [(0, a.jsx)("circle", {
            cx: "24",
            cy: "24",
            r: "9"
          }), (0, a.jsx)("path", {
            d: "M24 4v6m0 28v6M4 24h6m28 0h6M9.9 9.9l4.2 4.2m19.8 19.8l4.2 4.2m0-28.2l-4.2 4.2M14.1 33.9l-4.2 4.2"
          })]
        }) : (0, a.jsx)("svg", {
          viewBox: "0 0 48 48",
          children: (0, a.jsx)("path", {
            d: "M38 31.5A16 16 0 0 1 16.5 10A16 16 0 1 0 38 31.5"
          })
        }) : (0, a.jsx)("svg", {
          viewBox: "0 0 48 48",
          children: (0, a.jsx)("path", {
            d: "M13 34a10 10 0 0 1-.9-19.96A14 14 0 0 1 39 18a8 8 0 0 1-1 16z"
          })
        })
      }

      function ev({
        config: e,
        premiumConfig: t,
        className: r = ""
      }) {
        var i, s, o;
        let l, c, d, u, m, f, p, h, g = (0, O.kj)(),
          x = v({
            font: t.font,
            fontSize: t.font_size
          }),
          [y, b] = (0, n.useState)({}),
          [w, j] = (0, n.useState)({}),
          [_, S] = (0, n.useState)({}),
          [N, C] = (0, n.useState)({}),
          [k, A] = (0, n.useState)({}),
          [$, M] = (0, n.useState)({}),
          [T, U] = (0, n.useState)({}),
          [P, I] = (0, n.useState)(!0),
          L = (0, n.useMemo)(() => t.second_tab?.apple_music ? (0, ed.$1)("apple_music", t.second_tab.apple_music) : null, [t.second_tab?.apple_music]),
          [B, z] = (0, n.useState)(null),
          [R, F] = (0, n.useState)(null),
          D = (0, n.useRef)(null),
          G = Object.keys(t.second_tab)[0],
          H = !!t.second_tab_enabled && "enabled" !== e.presence,
          q = e => {
            let t = e.match(/(?:roblox\.com\/users\/)([a-zA-Z0-9-]+)/);
            return t ? t[1] : ""
          },
          V = e => {
            let t = e.match(/(?:discord\.gg\/|discord\.com\/invite\/|discordapp\.com\/invite\/)([a-zA-Z0-9-]+)/);
            return t ? t[1] : ""
          },
          Y = e => {
            let t = e.match(/(?:t\.me\/)([a-zA-Z0-9-]+)/);
            return t ? t[1] : ""
          },
          X = e => {
            let t = e.match(/(?:last\.fm\/user\/)([a-zA-Z0-9_-]+)/);
            return t ? t[1] : ""
          },
          Z = (e, t) => {
            let r = new Date(t.toLocaleString("en-US", {
              timeZone: "UTC"
            })).getTime();
            return Math.round((new Date(t.toLocaleString("en-US", {
              timeZone: e
            })).getTime() - r) / 6e4)
          };
        (0, n.useEffect)(() => {
          t.second_tab.discord && (async () => {
            try {
              let e = `https://discord.com/api/v9/invites/${V(t.second_tab.discord)}?with_counts=true`,
                r = await fetch(e);
              if (!r.ok) {
                b({
                  error: !0,
                  approximate_member_count: "0",
                  approximate_presence_count: "0",
                  guild: {
                    name: 404 === r.status ? "Not Found" : "Unknown Error"
                  },
                  isVerified: !1,
                  isPartnered: !1
                }), I(!1);
                return
              }
              let a = await r.json(),
                n = a.guild.features.includes("VERIFIED"),
                i = a.guild.features.includes("PARTNERED");
              b({
                ...a,
                isVerified: n,
                isPartnered: i
              })
            } catch (e) {
              b({
                error: !0,
                approximate_member_count: "0",
                approximate_presence_count: "0",
                guild: {
                  name: "Unknown Error"
                },
                isVerified: !1,
                isPartnered: !1
              })
            } finally {
              I(!1)
            }
          })(), t.second_tab.github && (async () => {
            let e, r = (e = t.second_tab.github.match(/(?:github\.com\/)([a-zA-Z0-9-]+)/)) ? e[1] : "",
              a = await fetch(`https://api.github.com/users/${r}`);
            if (!a.ok) {
              j({
                error: !0
              }), I(!1);
              return
            }
            let n = await a.json();
            j({
              avatarUrl: n.avatar_url,
              username: n.login,
              followers: n.followers,
              repositories: n.public_repos,
              error: !1
            }), I(!1)
          })(), t.second_tab.telegram && (async () => {
            let e = Y(t.second_tab.telegram),
              r = await fetch("https://guns.lol/api/service/telegram", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  chatId: e
                })
              }),
              a = await r.json();
            if (!r.ok) {
              S({
                error: !0
              }), I(!1);
              return
            }
            S({
              avatar: a.avatar,
              name: a.name,
              members: a.members,
              error: !1
            }), I(!1)
          })(), t.second_tab.roblox && (async () => {
            let e = q(t.second_tab.roblox),
              r = await fetch("https://guns.lol/api/service/roblox", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  userId: e
                })
              }),
              a = await r.json();
            if (!r.ok) {
              C({
                error: !0
              }), I(!1);
              return
            }
            C({
              username: a.username,
              verified: !0 === a.verified,
              avatarUrl: a.avatar,
              friends: a.friends,
              followers: a.followers,
              error: !1
            }), I(!1)
          })(), t.second_tab.youtube && (async () => {
            let e, r = (e = t.second_tab.youtube.match(/(?:youtube\.com\/(?:channel\/|user\/|c\/|@))([^/?]+)/)) ? e[1] : "",
              a = await fetch("https://guns.lol/api/service/youtube", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  channelId: r
                })
              }),
              n = await a.json();
            if (!a.ok) {
              A({
                error: !0
              }), I(!1);
              return
            }
            A({
              avatar: n.avatar,
              handle: n.handle,
              subscribers: n.subscribers,
              channelId: n.channelId,
              error: !1
            }), I(!1)
          })(), t.second_tab.lastfm && (async () => {
            let e = X(t.second_tab.lastfm),
              r = await fetch("https://guns.lol/api/service/lastfm", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  username: e
                })
              });
            if (!r.ok) {
              M({
                error: !0
              }), I(!1);
              return
            }
            let a = await r.json();
            M({
              avatarUrl: "string" == typeof a.avatar ? a.avatar.trim() : "",
              username: a.username,
              artistCount: a.artist_count,
              playcount: a.playcount,
              error: !1
            }), I(!1)
          })(), t.second_tab.weather && (async () => {
            try {
              let e = await fetch("https://guns.lol/api/service/weather", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json"
                  },
                  body: JSON.stringify({
                    location: t.second_tab.weather
                  })
                }),
                r = await e.json();
              U(e.ok ? r : {
                error: !0
              })
            } catch {
              U({
                error: !0
              })
            } finally {
              I(!1)
            }
          })()
        }, [t.second_tab.discord, t.second_tab.github, t.second_tab.telegram, t.second_tab.roblox, t.second_tab.youtube, t.second_tab.lastfm, t.second_tab.weather]), (0, n.useEffect)(() => {
          if (t.second_tab.timezone) {
            try {
              let e = t.second_tab.timezone,
                r = Intl.DateTimeFormat().resolvedOptions().timeZone,
                a = new Date;
              z(a);
              let n = Z(e, a),
                i = Z(r, a),
                s = a.toLocaleTimeString("en-US", {
                  timeZone: r,
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: !1
                });
              F({
                diffMinutes: n - i,
                visitorTime: s
              })
            } catch {}
            return D.current = setInterval(() => z(new Date), 1e3), () => {
              D.current && clearInterval(D.current)
            }
          }
        }, [t.second_tab.timezone]);
        let Q = {
          discord: E.A.discord,
          spotify: E.A.spotify,
          github: E.A.github,
          telegram: E.A.telegram,
          roblox: E.A.roblox,
          youtube: E.A.youtube,
          lastfm: E.A.lastfm,
          weather: (0, a.jsx)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "1em",
            height: "1em",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            children: (0, a.jsx)("path", {
              d: "M6.5 20a4.5 4.5 0 0 1-.72-8.94A7 7 0 0 1 19.7 12.5a3.75 3.75 0 0 1-.45 7.47V20z"
            })
          }),
          timezone: (0, a.jsx)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "1em",
            height: "1em",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            children: (0, a.jsx)("path", {
              d: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m0 18a8 8 0 1 1 8-8a8 8 0 0 1-8 8m.5-13H11v6l5.25 3.15l.75-1.23l-4.5-2.67Z"
            })
          })
        };
        return (0, a.jsx)(a.Fragment, {
          children: (0, a.jsx)("div", {
            className: `${ec().secondTab} ${r}`,
            children: !P || t.second_tab.spotify || t.second_tab.timezone || t.second_tab.apple_music ? t.second_tab.discord ? (0, a.jsxs)("div", {
              className: ec().discordServer,
              children: [(0, a.jsxs)("div", {
                className: ec().discordInformationWrapper,
                children: [(0, a.jsx)("div", {
                  className: ec().guildIcon,
                  children: y?.guild?.icon ? (0, a.jsx)("img", {
                    src: `https://cdn.discordapp.com/icons/${y.guild.id}/${y.guild.icon}.png`,
                    alt: ""
                  }) : (0, a.jsx)("div", {
                    className: ec().missingIcon,
                    children: (0, a.jsx)("h1", {
                      children: y.error ? "!" : y.guild?.name.charAt(0)
                    })
                  })
                }), (0, a.jsxs)("div", {
                  className: ec().guildInformation,
                  children: [(0, a.jsxs)("h1", {
                    style: x.serverName,
                    children: [y.guild?.name, " ", y.isVerified ? E.A.verifiedGuild : y.isPartnered ? E.A.partneredGuild : ""]
                  }), (0, a.jsxs)(J.A, {
                    as: "h3",
                    style: x.memberCount,
                    children: [(0, a.jsxs)("span", {
                      children: [E.A.status, " ", y.approximate_presence_count?.toLocaleString("en-US"), " Online"]
                    }), (0, a.jsxs)("span", {
                      children: [E.A.status, " ", y.approximate_member_count?.toLocaleString("en-US"), " Members"]
                    })]
                  }), !H && (0, a.jsx)("a", {
                    href: `https://discord.gg/${!y.error?V(t.second_tab.discord):""}`,
                    target: "_blank",
                    rel: "nofollow ugc noopener noreferrer",
                    style: x.joinButton,
                    children: "Join"
                  })]
                })]
              }), H ? (0, a.jsx)("a", {
                href: `https://discord.gg/${!y.error?V(t.second_tab.discord):""}`,
                className: ec().joinButtonLarge,
                target: "_blank",
                rel: "nofollow ugc noopener noreferrer",
                style: x.joinButtonLarge,
                children: "Join"
              }) : (0, a.jsx)("div", {
                className: ec().widgetPlaceholder
              }), (0, a.jsxs)("span", {
                className: ec().platform,
                children: [E.A.discord, " Discord"]
              })]
            }) : t.second_tab.spotify ? (0, a.jsx)(eh, {
              spotifyUrl: t.second_tab.spotify
            }) : t.second_tab.apple_music ? L?.embed ? (0, a.jsx)(ep, {
              source: L
            }) : null : t.second_tab.github ? (0, a.jsxs)("div", {
              className: ec().githubWidget,
              children: [(0, a.jsxs)("div", {
                className: ec().githubInformationWrapper,
                children: [(0, a.jsx)("div", {
                  className: ec().githubIcon,
                  children: w.error ? (0, a.jsx)("h1", {
                    className: ec().missingIcon,
                    children: "!"
                  }) : (0, a.jsx)("img", {
                    src: w.avatarUrl,
                    alt: "GitHub Avatar"
                  })
                }), (0, a.jsxs)("div", {
                  className: ec().githubInformation,
                  children: [w.error ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: "Unknown"
                    }), (0, a.jsx)("h3", {
                      style: x.secondTabWidgetDescription,
                      children: (0, a.jsx)("span", {
                        children: "User not found."
                      })
                    })]
                  }) : (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: w.username
                    }), (0, a.jsxs)("h3", {
                      style: x.secondTabWidgetDescription,
                      children: [(0, a.jsxs)("span", {
                        children: [E.A.followers, " ", w.followers?.toLocaleString("en-US"), " Followers"]
                      }), (0, a.jsxs)("span", {
                        children: [E.A.repositories, " ", w.repositories?.toLocaleString("en-US"), " Repos"]
                      })]
                    })]
                  }), (0, a.jsx)("a", {
                    href: `https://github.com/${w.username}`,
                    target: "_blank",
                    rel: "nofollow ugc noopener noreferrer",
                    style: x.secondTabWidgetButton,
                    children: "View Profile"
                  })]
                })]
              }), (0, a.jsxs)("span", {
                className: ec().platform,
                children: [E.A.github, " GitHub"]
              })]
            }) : t.second_tab.roblox ? (0, a.jsxs)("div", {
              className: ec().robloxWidget,
              children: [(0, a.jsxs)("div", {
                className: ec().robloxInformationWrapper,
                children: [(0, a.jsx)("div", {
                  className: ec().robloxIcon,
                  children: N.error ? (0, a.jsx)("h1", {
                    className: ec().missingIcon,
                    children: "!"
                  }) : (0, a.jsx)("img", {
                    src: N.avatarUrl,
                    alt: "Roblox Avatar"
                  })
                }), (0, a.jsxs)("div", {
                  className: ec().robloxInformation,
                  children: [N.error ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: "Unknown"
                    }), (0, a.jsx)("h3", {
                      style: x.secondTabWidgetDescription,
                      children: (0, a.jsx)("span", {
                        children: "Could not fetch Roblox profile."
                      })
                    })]
                  }) : (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsxs)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: [(0, a.jsx)("span", {
                        className: ec().robloxName,
                        children: N.username
                      }), N.verified && (0, a.jsxs)("svg", {
                        className: ec().robloxVerified,
                        viewBox: "0 0 28 28",
                        "aria-label": g("userpage.profile.verified"),
                        role: "img",
                        children: [(0, a.jsx)("path", {
                          fill: "#0066FF",
                          d: "M14 0l3.2 2.4 4-.2 1.6 3.6 3.6 1.6-.2 4L28 14l-2.4 3.2.2 4-3.6 1.6-1.6 3.6-4-.2L14 28l-3.2-2.4-4 .2-1.6-3.6-3.6-1.6.2-4L0 14l2.4-3.2-.2-4 3.6-1.6 1.6-3.6 4 .2z"
                        }), (0, a.jsx)("path", {
                          fill: "none",
                          stroke: "#fff",
                          strokeWidth: "2.6",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          d: "M8.5 14.5l3.8 3.8 7.2-7.6"
                        })]
                      })]
                    }), (0, a.jsxs)("h3", {
                      style: x.secondTabWidgetDescription,
                      children: [(0, a.jsxs)("span", {
                        children: [E.A.friends, " ", N.friends?.toLocaleString("en-US"), " Friends"]
                      }), (0, a.jsxs)("span", {
                        children: [E.A.followers, " ", N.followers?.toLocaleString("en-US"), " Followers"]
                      })]
                    })]
                  }), (0, a.jsx)("a", {
                    href: `https://roblox.com/users/${q(t.second_tab.roblox)}/profile`,
                    target: "_blank",
                    rel: "nofollow ugc noopener noreferrer",
                    style: x.secondTabWidgetButton,
                    children: "View Profile"
                  })]
                })]
              }), (0, a.jsxs)("span", {
                className: ec().platform,
                children: [E.A.roblox, " Roblox"]
              })]
            }) : t.second_tab.telegram ? (0, a.jsxs)("div", {
              className: ec().telegramWidget,
              children: [(0, a.jsxs)("div", {
                className: ec().telegramInformationWrapper,
                children: [(0, a.jsx)("div", {
                  className: ec().telegramIcon,
                  children: _.error ? (0, a.jsx)("h1", {
                    className: ec().missingIcon,
                    children: "!"
                  }) : _.avatar ? (0, a.jsx)("img", {
                    src: _.avatar,
                    alt: "Telegram Avatar"
                  }) : (0, a.jsx)("h1", {
                    className: ec().missingIcon,
                    children: _.name && _.name[0]
                  })
                }), (0, a.jsxs)("div", {
                  className: ec().telegramInformation,
                  children: [_.error ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: "Unknown"
                    }), (0, a.jsx)("h3", {
                      style: x.secondTabWidgetDescription,
                      children: (0, a.jsx)("span", {
                        children: "Channel not found."
                      })
                    })]
                  }) : (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: _.name
                    }), (0, a.jsx)("h3", {
                      style: x.secondTabWidgetDescription,
                      children: (0, a.jsxs)("span", {
                        children: [E.A.followers, " ", _.members?.toLocaleString("en-US"), " Subscribers"]
                      })
                    })]
                  }), (0, a.jsx)("a", {
                    href: `https://t.me/${Y(t.second_tab.telegram)}`,
                    target: "_blank",
                    rel: "nofollow ugc noopener noreferrer",
                    style: x.secondTabWidgetButton,
                    children: "Join"
                  })]
                })]
              }), (0, a.jsxs)("span", {
                className: ec().platform,
                children: [E.A.telegram, " Telegram"]
              })]
            }) : t.second_tab.youtube ? (0, a.jsxs)("div", {
              className: ec().youtubeWidget,
              children: [(0, a.jsxs)("div", {
                className: ec().youtubeInformationWrapper,
                children: [(0, a.jsx)("div", {
                  className: ec().youtubeIcon,
                  children: k.error ? (0, a.jsx)("h1", {
                    className: ec().missingIcon,
                    children: "!"
                  }) : (0, a.jsx)("img", {
                    src: k.avatar,
                    alt: "YouTube Avatar"
                  })
                }), (0, a.jsxs)("div", {
                  className: ec().youtubeInformation,
                  children: [k.error ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: "Unknown"
                    }), (0, a.jsx)("h3", {
                      style: x.secondTabWidgetDescription,
                      children: (0, a.jsx)("span", {
                        children: "Channel not found."
                      })
                    })]
                  }) : (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: k.handle
                    }), (0, a.jsx)("h3", {
                      style: x.secondTabWidgetDescription,
                      children: (0, a.jsxs)("span", {
                        children: [E.A.followers, " ", (i = k.subscribers) >= 1e6 ? (i / 1e6).toFixed(1) + "M" : i >= 1e3 ? (i / 1e3).toFixed(1) + "K" : i, " Subscribers"]
                      })
                    })]
                  }), (0, a.jsx)("a", {
                    href: `https://youtube.com/channel/${k.channelId}`,
                    target: "_blank",
                    rel: "nofollow ugc noopener noreferrer",
                    style: x.secondTabWidgetButton,
                    children: "View Channel"
                  })]
                })]
              }), (0, a.jsxs)("span", {
                className: ec().platform,
                children: [E.A.youtube, " YouTube"]
              })]
            }) : t.second_tab.lastfm ? (0, a.jsxs)("div", {
              className: ec().lastFMWidget,
              children: [(0, a.jsxs)("div", {
                className: ec().lastFMInformationWrapper,
                children: [(0, a.jsx)("div", {
                  className: ec().lastFMIcon,
                  children: $.error ? (0, a.jsx)("h1", {
                    className: ec().missingIcon,
                    children: "!"
                  }) : (0, a.jsxs)("div", {
                    className: ec().lastFMAvatar,
                    children: [(0, a.jsx)("span", {
                      children: E.A.lastfm
                    }), $.avatarUrl && (0, a.jsx)("img", {
                      src: $.avatarUrl,
                      alt: "Last.fm Avatar",
                      onError: e => {
                        e.currentTarget.hidden = !0
                      }
                    })]
                  })
                }), (0, a.jsxs)("div", {
                  className: ec().lastFMInformation,
                  children: [$.error ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: "Unknown"
                    }), (0, a.jsx)("h3", {
                      style: x.secondTabWidgetDescription,
                      children: (0, a.jsx)("span", {
                        children: "User not found."
                      })
                    })]
                  }) : (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("h1", {
                      style: x.secondTabWidgetHeading,
                      children: $.username
                    }), (0, a.jsxs)(J.A, {
                      as: "h3",
                      style: x.secondTabWidgetDescription,
                      children: [(0, a.jsxs)("span", {
                        children: [E.A.playCount, " ", Number($.playcount)?.toLocaleString("en-US"), " Scrobbles"]
                      }), (0, a.jsxs)("span", {
                        children: [E.A.artistCount, " ", Number($.artistCount)?.toLocaleString("en-US"), " Artists"]
                      })]
                    })]
                  }), (0, a.jsx)("a", {
                    href: `https://last.fm/user/${X(t.second_tab.lastfm)}`,
                    target: "_blank",
                    rel: "nofollow ugc noopener noreferrer",
                    style: x.secondTabWidgetButton,
                    children: "View Profile"
                  })]
                })]
              }), (0, a.jsxs)("span", {
                className: ec().platform,
                children: [E.A.lastfm, " Last.fm"]
              })]
            }) : t.second_tab.weather ? (0, a.jsx)("div", {
              className: ec().weatherWidget,
              children: T.error ? (0, a.jsxs)("div", {
                className: ec().weatherError,
                children: [(0, a.jsx)("span", {
                  style: x.secondTabWidgetHeading,
                  children: "Weather unavailable"
                }), (0, a.jsxs)("span", {
                  children: ["Could not load ", t.second_tab.weather, "."]
                })]
              }) : (0, a.jsx)(a.Fragment, {
                children: (0, a.jsxs)("div", {
                  className: ec().weatherCurrent,
                  children: [(0, a.jsx)("div", {
                    className: ec().weatherGlyph,
                    children: (0, a.jsx)(ex, {
                      condition: T.current?.conditionType || "",
                      isDay: T.current?.isDay
                    })
                  }), (0, a.jsxs)("div", {
                    className: ec().weatherInfo,
                    children: [(0, a.jsx)("span", {
                      className: ec().weatherLocation,
                      style: x.secondTabWidgetHeading,
                      children: (l = T.location?.name || t.second_tab.weather, (c = T.location?.country) ? `${l}, ${c}` : l)
                    }), (0, a.jsx)("span", {
                      className: ec().weatherCondition,
                      children: T.current?.condition
                    }), (0, a.jsxs)("div", {
                      className: ec().weatherTemperatureRow,
                      children: [(0, a.jsxs)("span", {
                        className: ec().weatherTemperature,
                        children: [Math.round(T.current?.temperature), T.units?.temperature || "\xb0C"]
                      }), (0, a.jsxs)(J.A, {
                        className: ec().weatherDetailsViewport,
                        contentClassName: ec().weatherDetails,
                        children: [(0, a.jsxs)("span", {
                          children: ["Feels ", Math.round(T.current?.apparentTemperature), T.units?.temperature || "\xb0C"]
                        }), (0, a.jsxs)("span", {
                          children: [Math.round(T.current?.humidity), "%"]
                        }), (0, a.jsxs)("span", {
                          children: [Math.round(T.current?.windSpeed), " ", T.units?.windSpeed || "km/h"]
                        })]
                      })]
                    })]
                  }), (0, a.jsxs)("span", {
                    className: ec().platform,
                    children: [E.A.weather, " Weather"]
                  })]
                })
              })
            }) : t.second_tab.timezone && (0, a.jsxs)("div", {
              className: ec().timezoneWidget,
              children: [!t.clock_hidden && (0, a.jsx)(W.A, {
                content: t.second_tab.timezone.replace(/_/g, " "),
                placement: "top",
                pageTooltipStyles: !0,
                children: (0, a.jsx)("div", {
                  className: ec().timezoneClockWrapper,
                  children: (0, a.jsx)(eg, {
                    date: B ?? new Date(0),
                    tz: t.second_tab.timezone,
                    faceStyle: t.clock_face_style ?? "dark"
                  })
                })
              }), (0, a.jsxs)("div", {
                className: ec().timezoneInfo,
                children: [(0, a.jsx)("h1", {
                  className: ec().timezoneDigital,
                  style: x.secondTabWidgetHeading,
                  children: (() => {
                    let e;
                    if (!B) return "--:--:--";
                    let r = "12h" === t.clock_time_format,
                      n = (e = t.second_tab.timezone, B.toLocaleTimeString("en-US", {
                        timeZone: e,
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                        hour12: r
                      }));
                    if (!r) return n;
                    let i = n.match(/^([\d:]+)\s*(AM|PM)$/i);
                    return i ? (0, a.jsxs)(a.Fragment, {
                      children: [i[1], (0, a.jsx)("span", {
                        className: ec().timezoneAmPm,
                        children: i[2]
                      })]
                    }) : n
                  })()
                }), (0, a.jsxs)("h3", {
                  className: ec().timezoneMeta,
                  children: [(0, a.jsx)("span", {
                    children: B ? (d = t.second_tab.timezone, B.toLocaleDateString("en-US", {
                      timeZone: d,
                      weekday: "short",
                      month: "short",
                      day: "numeric"
                    })) : "---"
                  }), (0, a.jsx)("span", {
                    className: ec().timezoneSeparator,
                    children: "\xb7"
                  }), (0, a.jsx)("span", {
                    children: B ? (s = t.second_tab.timezone, u = new Intl.DateTimeFormat("en-US", {
                      timeZone: s,
                      timeZoneName: "short"
                    }).formatToParts(B), u.find(e => "timeZoneName" === e.type)?.value ?? s) : "--"
                  })]
                }), null !== R && (0, a.jsx)("div", {
                  className: ec().timezoneVisitor,
                  children: 0 === R.diffMinutes ? (0, a.jsx)("span", {
                    children: "Same timezone as you"
                  }) : (0, a.jsxs)("span", {
                    children: ["Your time: ", R.visitorTime, " (", (m = Math.abs(o = R.diffMinutes), f = o >= 0 ? "+" : "-", p = Math.floor(m / 60), 0 == (h = m % 60) ? `${f}${p}h` : 0 === p ? `${f}${h}m` : `${f}${p}h ${h}m`), ")"]
                  })
                })]
              }), (0, a.jsxs)("span", {
                className: ec().platform,
                children: [Q.timezone, " Timezone"]
              })]
            }) : (0, a.jsxs)("h1", {
              className: ec().loadingText,
              children: [Q[G], " Loading Widget..."]
            })
          })
        })
      }
      var ey = r(9117),
        eb = r.n(ey),
        ew = r(85737);

      function ej({
        userData: e,
        config: t,
        premiumConfig: r,
        presenceInformation: n,
        discordUserBadges: i,
        discordLoading: s,
        widgetOverride: o,
        variant: l = "default",
        animationStartClass: c = "",
        activeAnimationClass: d = "",
        discordWidgetRef: u,
        profileBorderClass: m = "",
        profileBorderEffect: f,
        secondTabContext: p = "primary",
        ignoreGlobalVisibility: h = !1
      }) {
        if ("enabled" !== t.presence && !h) return null;
        let g = `${c} ${d}`.trim(),
          x = (0, ew.Pp)(o ?? t.profile_widget);
        if ((0, ew.BT)(x.type) && !e.premium) return null;
        let v = {
          ...ew.iz,
          ...t.discord_presence_settings
        };
        if ("discord_presence" === x.type) return "sleek" === l ? (0, a.jsx)(eo, {
          loading: s,
          presenceInformation: n,
          font: r.font,
          discordUserBadges: i,
          discordData: e.discord,
          fontSize: r.font_size,
          animationStartClass: c,
          activeAnimationClass: d,
          discordWidgetRef: u,
          discordPresenceSettings: v,
          profileBorderClass: m,
          profileBorderEffect: f
        }) : (0, a.jsx)(et, {
          loading: s,
          presenceInformation: n,
          font: r.font,
          description: t.description,
          discordUserBadges: i,
          discordData: e.discord,
          fontSize: r.font_size,
          discordPresenceSettings: v
        });
        let y = (0, ew.cG)(x);
        if (!y) return null;
        let b = "secondary" === p ? t : {
          ...t,
          presence: "disabled"
        };
        return "sleek" === l ? (0, a.jsxs)("div", {
          className: `${eb().sleekWidget} ${g} ${m}`,
          ref: u,
          children: [m && f && (0, a.jsx)(es, {
            effect: f
          }), (0, a.jsx)(ev, {
            config: b,
            premiumConfig: {
              ...r,
              ...y
            }
          })]
        }) : (0, a.jsx)(ev, {
          config: b,
          premiumConfig: {
            ...r,
            ...y
          },
          className: g
        })
      }

      function e_({
        challengeData: e,
        onProof: t
      }) {
        return (0, n.useEffect)(() => {
          let r = new URL(e.u, window.location.origin);
          if (r.origin !== window.location.origin || !/^\/_challenge\/pow\/[A-Za-z0-9_-]{16,128}\/[A-Za-z0-9_-]{12,64}$/.test(r.pathname)) return;
          let a = new Worker(r.href, {
            type: "module"
          });
          return a.onmessage = e => {
            "string" == typeof e.data && e.data.length > 0 && t(e.data)
          }, a.postMessage([e.c, e.d, e.t, e.n, e.s]), () => a.terminate()
        }, [e, t]), null
      }

      function eS({
        challengeData: e,
        username: t,
        premiumConfig: r,
        views: i,
        containerBorderRadius: o,
        hideCounter: l,
        isUnfold: c,
        animationStartClass: d,
        isTemplatePreview: u,
        inline: m = !1
      }) {
        let [f, p] = (0, n.useState)(""), [h, g] = (0, n.useState)(""), x = (0, n.useRef)(!1), b = v({
          font: r.font,
          fontSize: r.font_size
        }), w = !!o && o > 25 && .12 * o, j = (0, n.useCallback)(e => g(e), []);
        return (0, n.useEffect)(() => (Object.assign(window, {
          getToken: p
        }), () => {
          delete window.getToken
        }), []), (0, n.useEffect)(() => {
          if (!h || !f || u || x.current) return;
          x.current = !0;
          let r = tT();
          fetch("https://guns.lol/api/analytics/view", {
            cache: "no-store",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify([f, [e.v, e.e, e.t, e.n, e.s, e.c, h], decodeURIComponent(t), "mobile" === r ? 1 : 2 * ("tablet" === r), document.referrer]),
            method: "POST"
          })
        }, [e, h, f, u, t]), (0, a.jsxs)(a.Fragment, {
          children: [!u && (0, a.jsx)(e_, {
            challengeData: e,
            onProof: j
          }), (0, a.jsx)(y.default, {
            strategy: "afterInteractive",
            src: "https://challenges.cloudflare.com/turnstile/v0/api.js",
            id: "_turnstile"
          }), (0, a.jsx)("div", {
            className: "cf-turnstile",
            style: {
              display: "none"
            },
            "data-sitekey": "0x4AAAAAAAgU7T2niLQD-TLm",
            "data-callback": "getToken",
            "data-action": e.a,
            "data-cdata": e.cd
          }), !r.hide_views && !l && (0, a.jsx)("div", {
            className: `${s().profileViews} ${m?s().profileViewsInline:""} ${c&&d}`,
            style: m ? void 0 : {
              bottom: w ? 12 + w : 12,
              left: w ? 15 + w : 15
            },
            children: (0, a.jsx)(W.A, {
              content: "Profile Views",
              pageTooltipStyles: !0,
              children: (0, a.jsxs)("span", {
                style: b.profileViewsCount,
                children: [E.A.profileViews, " ", i.toLocaleString("en-US")]
              })
            })
          })]
        })
      }
      var eN = r(758);

      function eC({
        value: e,
        style: t,
        className: r
      }) {
        let n = (0, O.kj)(),
          i = e?.trim();
        return i ? (0, a.jsx)(W.A, {
          content: n("userpage.profile.pronouns"),
          pageTooltipStyles: !0,
          children: (0, a.jsx)("span", {
            className: `${s().pronouns} ${r??""}`,
            style: t,
            children: i
          })
        }) : null
      }

      function ek({
        children: e
      }) {
        let t = (0, O.kj)();
        return (0, a.jsx)(W.A, {
          content: t("userpage.profile.occupation"),
          pageTooltipStyles: !0,
          children: e
        })
      }

      function eA({
        userData: e,
        config: t,
        premiumConfig: r,
        presenceInformation: n,
        animationStartClass: i,
        isTemplatePreview: o,
        discordLoading: l
      }) {
        let c = v({
            font: r.font,
            fontSize: r.font_size
          }),
          d = Q(n),
          u = d.avatar || "",
          m = t.use_discord_avatar && u ? u : t.avatar,
          f = "" !== t.display_name ? t.display_name : e.username,
          p = t.user_badges,
          h = e.discord?.user_badges ? p.includes("server_booster") || p.find(e => "server_booster" === e.name) ? [...e.discord.user_badges, "Server Booster"] : e.discord.user_badges : [],
          g = d.avatarDecoration || "",
          x = t.custom_badges,
          y = p.length > 0 && p[0] && "string" == typeof p[0],
          b = x.length > 0 && "string" == typeof x[0][0],
          w = p.length > 0 && y || !y && p.some(e => !0 === e.enabled),
          j = x.length > 0 && b || !b && x.some(e => !0 === e.enabled),
          _ = i === s().unfoldStart,
          S = r.typewriter_speed ?? 5,
          N = r.typewriter_delete_speed ?? 7,
          C = !!(t.discord_avatar_decoration && g),
          k = t.username_effects,
          A = t.text_color,
          $ = r.links_position ?? "center",
          M = !!("" !== t.avatar || t.use_discord_avatar && u);
        return (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsxs)("div", {
            className: I().userInformation,
            children: ["" !== r.banner && (0, a.jsx)("img", {
              src: r.banner,
              alt: "",
              className: I().banner
            }), M ? (0, a.jsxs)("div", {
              className: s().avatarWrapper,
              children: [C && (0, a.jsx)("img", {
                src: g,
                alt: "",
                className: s().avatarDecorationLayout1,
                style: {
                  top: "" !== r.banner ? "21%" : "-7%"
                }
              }), (0, a.jsx)("img", {
                src: m,
                alt: "",
                className: `${I().avatar} ${""!==r.banner&&I().adjustBanner}`
              })]
            }) : (0, a.jsx)("div", {
              style: {
                marginTop: "" !== r.banner ? "135px" : ""
              }
            }), (0, a.jsxs)("div", {
              className: `${I().userDescription} ${_&&i}`,
              children: [(0, a.jsxs)("div", {
                className: t.pronouns ? s().pronounNameRow : s().pronounNameContents,
                children: [(0, a.jsx)(W.A, {
                  content: `UID ${e.uid.toLocaleString("en-US")}`,
                  offset: 0,
                  pageTooltipStyles: !0,
                  children: "typewriter" === t.username_effects ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("style", {
                      children: `
                                        .username-typewriter .Typewriter {
                                            font-size: ${c.username.fontSize};
                                            font-weight: ${c.username.fontWeight};
                                        }
                                    `
                    }), (0, a.jsx)("div", {
                      className: "username-typewriter",
                      children: (0, a.jsx)(B(), {
                        options: {
                          strings: [f],
                          autoStart: !0,
                          loop: !0,
                          wrapperClassName: I().userDescriptionUsername,
                          cursorClassName: I().usernameCursor,
                          pauseFor: 1e3,
                          stringSplitter: t$
                        }
                      })
                    })]
                  }) : "fuzzy" === k || "shuffle" === k || "decrypted" === k || "squiggly" === k || "flicker" === k ? (0, a.jsx)(eN.A, {
                    username: f,
                    usernameEffect: k,
                    fontSize: c.username.fontSize,
                    fontWeight: c.username.fontWeight,
                    textColor: A,
                    marginBottom: "7px"
                  }) : (0, a.jsx)("h1", {
                    className: `${I().userDescriptionUsername} ${"rgb"===t.username_effects&&s().rainbowName}`,
                    style: c.username,
                    children: f
                  })
                }), (0, a.jsx)(eC, {
                  value: t.pronouns
                })]
              }), !(!w && !j) && (0, a.jsx)("div", {
                className: I().badgeContainerWrapper,
                children: (0, a.jsx)(R, {
                  config: t,
                  premiumConfig: r
                })
              }), ("" !== t.description || 0 !== r.typewriter.length) && (0, a.jsx)("h3", {
                className: I().userDescriptionText,
                style: c.description,
                children: r.typewriter_enabled && 0 !== r.typewriter.length ? (0, a.jsx)(B(), {
                  options: {
                    strings: r.typewriter,
                    autoStart: !0,
                    loop: !0,
                    delay: 600 / S,
                    deleteSpeed: 600 / N,
                    pauseFor: 900,
                    stringSplitter: t$
                  }
                }) : t.description
              }), t.location && (0, a.jsx)(W.A, {
                content: "Location",
                pageTooltipStyles: !0,
                offset: -10,
                children: (0, a.jsxs)("span", {
                  className: s().locationMarker,
                  style: c.locationMarker,
                  children: [E.A.locationMarker, " ", t.location]
                })
              }), t.occupation && (0, a.jsx)(ek, {
                children: (0, a.jsxs)("span", {
                  className: s().locationMarker,
                  style: c.locationMarker,
                  children: [E.A.occupation, " ", t.occupation]
                })
              })]
            }), "enabled" === t.presence && (0, a.jsx)("div", {
              className: `${s().discordPresenceWrapper} ${_&&i}`,
              children: (0, a.jsx)(ej, {
                userData: e,
                config: t,
                premiumConfig: r,
                presenceInformation: n,
                discordUserBadges: h,
                discordLoading: l
              })
            }), t.socials.length > 0 && (0, a.jsx)("div", {
              className: `${I().socialsWrapper} ${_&&i}`,
              style: {
                width: "100%",
                boxSizing: "border-box"
              },
              children: (0, a.jsx)(X, {
                socials: t.socials,
                isMonochrome: t.monochrome,
                font: r.font,
                socialGlow: t.social_glow,
                iconColor: t.icon_color,
                username: e.username,
                fontSize: r.font_size,
                style: {
                  justifyContent: "left" === $ ? "flex-start" : "right" === $ ? "flex-end" : "center"
                }
              })
            })]
          }), (0, a.jsx)(eS, {
            challengeData: e._gpp_ch,
            username: e.username,
            premiumConfig: r,
            views: t.page_views,
            containerBorderRadius: r.border_radius,
            isUnfold: _,
            animationStartClass: i,
            isTemplatePreview: o
          })]
        })
      }

      function e$() {
        let e = (0, n.useRef)(null),
          [t, r] = (0, n.useState)(!1);
        return (0, n.useEffect)(() => {
          let t = e.current;
          if (!t) return;
          let a = () => {
            let e = Array.from(t.children).filter(e => e.offsetHeight > 0);
            if (!e.length) return r(!1);
            let a = e[0].offsetTop + e[0].offsetHeight;
            r(e.some(e => e.offsetTop >= a))
          };
          a();
          let n = new ResizeObserver(a);
          return n.observe(t), window.addEventListener("resize", a), () => {
            n.disconnect(), window.removeEventListener("resize", a)
          }
        }, []), [e, t]
      }

      function eM({
        userData: e,
        config: t,
        premiumConfig: r,
        presenceInformation: n,
        animationStartClass: i,
        isTemplatePreview: o,
        discordLoading: l = !1
      }) {
        let c = v({
            font: r.font,
            fontSize: r.font_size
          }),
          d = Q(n),
          u = d.avatarDecoration || "",
          m = d.avatar || "",
          f = t.use_discord_avatar && m ? m : t.avatar,
          p = e.account_created,
          h = r.join_date ?? "relative",
          g = r.second_tab_enabled && "enabled" !== t.presence ? {
            display: "inherit!important"
          } : {},
          x = (0, ew.oO)(r),
          y = "" !== t.display_name ? t.display_name : e.username,
          b = e.discord?.user_badges ? t.user_badges.includes("server_booster") || t.user_badges.find(e => "server_booster" === e.name) ? [...e.discord.user_badges, "Server Booster"] : e.discord.user_badges : [],
          w = `
                    .${ec().widgetContainerWrapper} { 
                        margin-top: 27px;
                    } 
                    `,
          j = t.user_badges,
          _ = t.custom_badges,
          S = j.length > 0 && j[0] && "string" == typeof j[0],
          N = _.length > 0 && "string" == typeof _[0][0],
          C = j.length > 0 && S || !S && j.some(e => !0 === e.enabled),
          k = _.length > 0 && N || !N && _.some(e => !0 === e.enabled),
          A = r.typewriter_speed ?? 5,
          $ = r.typewriter_delete_speed ?? 7,
          M = t.location,
          [T, U] = e$(),
          P = i === s().unfoldStart,
          I = !!(t.discord_avatar_decoration && u),
          L = r.border_radius > 35 && .15 * r.border_radius,
          z = t.username_effects,
          F = t.text_color,
          D = r.links_position ?? "center",
          G = !!("" !== t.avatar || t.use_discord_avatar && m),
          O = Object.keys(r.second_tab).length,
          H = r.second_tab_enabled && O >= 1 ? [] : b;
        return (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsxs)("div", {
            className: `${ec().userProfile} ${P&&i}`,
            children: [G ? (0, a.jsxs)("div", {
              className: s().avatarWrapper,
              children: [I && (0, a.jsx)("img", {
                src: u,
                alt: "",
                className: s().avatarDecorationLayout2
              }), (0, a.jsx)("img", {
                src: f,
                alt: "",
                className: ec().avatar
              })]
            }) : (0, a.jsx)("span", {
              className: ec().userProfileSvg,
              children: E.A.userAvatar
            }), (0, a.jsxs)("div", {
              className: ec().userDescription,
              children: [(0, a.jsxs)("div", {
                className: ec().usernameWrapper,
                children: [(0, a.jsx)(W.A, {
                  content: `UID ${e.uid.toLocaleString("en-US")}`,
                  offset: 0,
                  pageTooltipStyles: !0,
                  children: "typewriter" === t.username_effects ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("style", {
                      children: `
                                        .username-typewriter .Typewriter {
                                            font-size: ${c.username.fontSize};
                                            font-weight: ${c.username.fontWeight};
                                            line-height: 41px;
                                        }
                                    `
                    }), (0, a.jsx)("div", {
                      className: `username-typewriter ${ec().usernameTypewriter}`,
                      children: (0, a.jsx)(B(), {
                        options: {
                          strings: [y],
                          autoStart: !0,
                          loop: !0,
                          wrapperClassName: ec().usernameStyles,
                          cursorClassName: ec().usernameCursor,
                          pauseFor: 1e3,
                          stringSplitter: t$
                        }
                      })
                    })]
                  }) : "fuzzy" === z || "shuffle" === z || "decrypted" === z || "squiggly" === z || "flicker" === z ? (0, a.jsx)(eN.A, {
                    username: y,
                    usernameEffect: z,
                    fontSize: c.username.fontSize,
                    fontWeight: c.username.fontWeight,
                    textColor: F
                  }) : (0, a.jsx)("h1", {
                    style: {
                      ...c.username,
                      lineHeight: "41px"
                    },
                    className: `${"rgb"===t.username_effects&&s().rainbowName}`,
                    children: y
                  })
                }), (0, a.jsx)(eC, {
                  value: t.pronouns
                }), !(!C && !k) && (0, a.jsx)(R, {
                  config: t,
                  premiumConfig: r
                })]
              }), ("" !== t.description || 0 !== r.typewriter.length) && (0, a.jsx)("h3", {
                className: ec().userDescriptionText,
                style: c.description,
                children: r.typewriter_enabled && 0 !== r.typewriter.length ? (0, a.jsx)(B(), {
                  options: {
                    strings: r.typewriter,
                    autoStart: !0,
                    loop: !0,
                    delay: 600 / A,
                    deleteSpeed: 600 / $,
                    pauseFor: 900,
                    stringSplitter: t$
                  }
                }) : t.description
              }), "none" !== h && (0, a.jsxs)("h2", {
                style: c.joinDate,
                children: ["Joined ", function(e) {
                  let t = new Date(1e3 * p);
                  switch (e) {
                    case "none":
                    default:
                      return "";
                    case "relative":
                      return (0, Z.m)(t, {
                        addSuffix: !0
                      });
                    case "absolute":
                      return new Date(1e3 * p).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                      });
                    case "short":
                      return t.toLocaleDateString("en-US");
                    case "long":
                      return t.toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                      });
                    case "month_year":
                      return t.toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long"
                      });
                    case "year_only":
                      return `in ${t.getFullYear().toString()}`;
                    case "compact":
                      return `on ${t.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"2-digit"}).replace(/(\d{2})$/,"'$1")}`
                  }
                }(h)]
              })]
            })]
          }), r.second_tab_enabled && "enabled" === t.presence ? (0, a.jsx)("style", {
            children: `
                    .${s().discordPresenceContainer} {
                        max-width: initial;
                    }
                    .${s().highlight} {
                        display: none;
                    }
                    .${s().discordActivity} {
                        justify-content: space-between;
                        width: 100%;
                    }
                    @media (max-width: 720px) {
                        .${s().discordUser} {
                            max-width: 100%
                        }
                        .${s().highlight} {
                            display: inline;
                        }
                        ${r.second_tab_enabled&&"enabled"!==t.presence?w:""}

                        .${ec().secondTab} {
                            margin-top: 0px!important;
                        }
                    }
                    @media (max-width: 430px) {
                        .${s().userContainer} {
                            width: 100%!important;
                        }
                        .${s().audioPlayer} {
                            width: 100%!important;
                        }
                    }
                    `
          }) : (0, a.jsx)("style", {
            children: `
                    .${s().discordPresenceContainer} {
                        max-width: initial;
                    }
                    .${s().discordActivity} {
                        justify-content: space-between;
                        width: 100%;
                    }
                    @media (max-width: 720px) {
                        ${"enabled"!==t.presence&&w}
                    }
                    `
          }), (0, a.jsx)("div", {
            className: `${ec().widgetContainerWrapper} ${P&&i}`,
            style: g,
            children: (0, a.jsxs)("div", {
              className: ec().widgetContainer,
              style: g,
              children: ["enabled" === t.presence && (0, a.jsx)("div", {
                className: ec().widgetContainerFlex,
                children: (0, a.jsx)(ej, {
                  userData: e,
                  config: t,
                  premiumConfig: r,
                  presenceInformation: n,
                  discordUserBadges: H,
                  discordLoading: l
                })
              }), x && (0, a.jsx)("div", {
                className: ec().widgetContainerFlex,
                style: g,
                children: (0, a.jsx)(ej, {
                  userData: e,
                  config: t,
                  premiumConfig: r,
                  presenceInformation: n,
                  discordUserBadges: H,
                  discordLoading: l,
                  widgetOverride: x,
                  secondTabContext: "secondary",
                  ignoreGlobalVisibility: !0
                })
              })]
            })
          }), t.socials.length > 0 && (0, a.jsx)("div", {
            className: `${ec().socialsWrapper} ${s().occupationSocialsGap} ${P&&i}`,
            "data-meta-wrapped": U || void 0,
            style: {
              marginBottom: M ? "35px" : "20px"
            },
            children: (0, a.jsx)(X, {
              socials: t.socials,
              isMonochrome: t.monochrome,
              font: r.font,
              socialGlow: t.social_glow,
              iconColor: t.icon_color,
              username: e.username,
              fontSize: r.font_size,
              style: {
                justifyContent: "left" === D ? "flex-start" : "right" === D ? "flex-end" : "center"
              }
            })
          }), (0, a.jsxs)("div", {
            ref: T,
            className: `${ec().bottomLeftWrapper} ${s().bottomLeftWrapperGlobal} ${M&&s().bottomLeftWrapperLocation} ${P&&i}`,
            style: {
              bottom: L ? 12 + L : 13,
              left: L ? 15 + L : 18
            },
            children: [(0, a.jsx)(eS, {
              challengeData: e._gpp_ch,
              username: e.username,
              premiumConfig: r,
              views: t.page_views,
              containerBorderRadius: null,
              isUnfold: "" === M && P,
              animationStartClass: i,
              isTemplatePreview: o
            }), M && (0, a.jsxs)(a.Fragment, {
              children: [!r.hide_views && (0, a.jsx)("div", {
                className: ec().bottomLeftDivider
              }), (0, a.jsx)(W.A, {
                content: "Location",
                pageTooltipStyles: !0,
                children: (0, a.jsxs)("span", {
                  className: s().locationMarker,
                  style: c.locationMarker,
                  children: [E.A.locationMarker, " ", M]
                })
              })]
            }), t.occupation && (0, a.jsxs)(a.Fragment, {
              children: [(!r.hide_views || M) && (0, a.jsx)("div", {
                className: `${ec().bottomLeftDivider} ${s().occupationDivider}`
              }), (0, a.jsx)(ek, {
                children: (0, a.jsxs)("span", {
                  className: s().locationMarker,
                  style: c.locationMarker,
                  children: [E.A.occupation, " ", t.occupation]
                })
              })]
            })]
          })]
        })
      }
      var eT = r(13653),
        eE = r.n(eT),
        eU = r(54834);

      function eP({
        buttons: e,
        showUrl: t,
        font: r,
        fontSize: i,
        textAlign: s,
        username: o
      }) {
        let l = v({
            font: r,
            fontSize: i
          }),
          [c, d] = (0, n.useState)([]);
        return (0, a.jsx)("div", {
          className: eE().userButtons,
          children: e.map((e, r) => (0, a.jsx)("div", {
            className: eE().button,
            style: {
              height: t ? 65 : ""
            },
            children: (0, a.jsxs)("a", {
              href: e.button_url,
              target: "_blank",
              rel: "nofollow ugc noopener noreferrer",
              onClick: () => {
                var t;
                let r;
                t = e.id, r = c.includes(t), tE(o, t, r), r || d(e => [...e, t])
              },
              children: ["" !== e.button_icon && (0, a.jsx)("div", {
                className: eE().buttonIconWrapper,
                children: (0, a.jsx)("img", {
                  src: e.button_icon,
                  className: eE().buttonIcon,
                  alt: ""
                })
              }), (0, a.jsxs)("div", {
                className: eE().buttonInformationWrapper,
                style: {
                  marginLeft: "" != e.button_icon && "left" === s ? 60 : ""
                },
                children: [(0, a.jsx)("h1", {
                  style: l.buttonText,
                  children: e.button_title
                }), t && (0, a.jsxs)("span", {
                  className: eE().buttonShowUrl,
                  style: l.buttonUrl,
                  children: [eU.A.link, " ", e.button_url]
                })]
              })]
            })
          }, e.id ?? r))
        })
      }
      var eI = r(55442);

      function eL({
        animationStartClass: e,
        activeAnimationClass: t = "",
        audioPlayer: r,
        setAudioData: i,
        audioData: o,
        setAudioPlayer: l,
        audioContainerRef: c,
        currentFont: d,
        audioList: u,
        setVolume: m,
        fontSize: f,
        profileBorderClass: p = "",
        profileBorderEffect: h = "shimmer",
        revealContent: g = !1,
        revealOrder: x = 1,
        lyricsConfig: y = null
      }) {
        let b = e => {
            if (isNaN(e) || 1 / 0 === e) return "--:--";
            let t = Math.floor(e / 60),
              r = Math.floor(e % 60);
            return isNaN(t) || isNaN(r) ? "--:--" : `${t}:${r<10?`0${r}`:r}`
          },
          w = v({
            font: d,
            fontSize: f
          }),
          j = b(r.currentTime),
          _ = b(r.duration),
          S = Number.isFinite(r.duration) && r.duration > 0 ? Math.min(Math.max(r.currentTime / r.duration * 100, 0), 100) : 0,
          N = (0, n.useRef)(!1),
          [C, k] = (0, n.useState)(Number(r.currentTime || 0)),
          A = g ? "" : `${e} ${t}`,
          $ = (e, t, r) => g ? {
            "data-reveal-part": e,
            style: {
              ...r,
              "--portfolioRevealOrder": x + t
            }
          } : r ? {
            style: r
          } : {},
          M = (0, n.useRef)({
            activePointerId: null,
            wasPlaying: !1,
            barRect: null,
            lastClientX: null
          }),
          T = y?.lyrics_track_map && "object" == typeof y.lyrics_track_map ? y.lyrics_track_map : {},
          E = T[String(o?.id ?? "")] || T.__single__ || null,
          U = (0, n.useMemo)(() => (0, eI.O5)(String(E?.synced_lyrics || "")), [E?.synced_lyrics]),
          P = (0, n.useMemo)(() => (0, eI.L$)(U, C + .045), [U, C]),
          I = P >= 0 ? U[P] : null,
          L = (0, n.useMemo)(() => (0, eI.r$)(I?.words, C + .045), [I?.words, C]),
          B = P >= 0 ? P : 0,
          z = g && y?.show_lyrics === !0;
        (0, n.useEffect)(() => {
          let e = r.ref;
          if (!z || !e || !r.playing) return void k(Number(r.currentTime || e?.currentTime || 0));
          let t = 0,
            a = -1,
            n = () => {
              let r = Number(e.currentTime || 0);
              Math.abs(r - a) >= .018 && (a = r, k(r)), t = requestAnimationFrame(n)
            };
          return n(), () => cancelAnimationFrame(t)
        }, [r.currentTime, r.playing, r.ref, z]);
        let W = e => {
            if (!e || "object" != typeof e) return !1;
            let t = T[String(e.id ?? "")] || T.__single__;
            return "string" == typeof t?.synced_lyrics && t.synced_lyrics.trim().length > 0
          },
          R = e => {
            if (!Array.isArray(u) || 0 === u.length) return null;
            let t = u.length,
              r = u.findIndex(e => e.id === o.id),
              a = r >= 0 ? r : u.findIndex(e => e.url === o.url),
              n = a >= 0 ? a : 0;
            for (let r = 1; r < t; r++) {
              let a = u[(n + e * r + t) % t];
              if (W(a)) return a
            }
            return null
          },
          F = e => {
            let t = r.ref,
              a = t?.duration || r.duration;
            if (!t || !Number.isFinite(a) || a <= 0) return;
            let n = Math.min(Math.max(e, 0), a);
            t.currentTime = n, l(e => ({
              ...e,
              currentTime: n,
              duration: a,
              ref: t
            }))
          },
          D = e => {
            let t = M.current.barRect,
              a = r.ref?.duration || r.duration;
            if (!t || !Number.isFinite(a) || a <= 0) return;
            let n = t.width > 0 ? (e - t.left) / t.width : 0;
            M.current.lastClientX = e, F(n * a)
          },
          G = (e, t = !0) => {
            let a = r.ref,
              n = M.current.activePointerId === e.pointerId && M.current.wasPlaying;
            M.current.activePointerId === e.pointerId && (e.preventDefault(), D(t ? e.clientX : M.current.lastClientX ?? e.clientX)), e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), M.current = {
              activePointerId: null,
              wasPlaying: !1,
              barRect: null,
              lastClientX: null
            }, a && n && O(a).then(e => {
              e && l(e => ({
                ...e,
                playing: !0,
                ref: a
              }))
            })
          },
          O = e => {
            let t = e.play();
            return t && "function" == typeof t.then ? t.then(() => !0).catch(t => (l(e => ({
              ...e,
              playing: !1
            })), t?.name === "NotSupportedError" ? console.warn("Audio playback failed: unsupported source/codec.", {
              src: e.currentSrc || e.src,
              error: t
            }) : console.warn("Audio playback failed.", t), !1)) : Promise.resolve(!0)
          },
          H = () => {
            if (!r.ref || !Array.isArray(u) || 0 === u.length) return;
            let e = u.findIndex(e => e.id === o.id);
            if (1 === u.length) {
              r.ref.currentTime = 0;
              return
            }
            if (z) {
              let e = R(-1);
              if (!e) return;
              V(e);
              return
            }
            V(0 === e ? u[u.length - 1] : u[e - 1])
          },
          q = () => {
            if (!r.ref || !Array.isArray(u) || 0 === u.length) return;
            let e = u.findIndex(e => e.id === o.id);
            if (1 === u.length) {
              r.ref.currentTime = 0;
              return
            }
            if (z) {
              let e = R(1);
              if (!e) return;
              V(e);
              return
            }
            V(e === u.length - 1 ? u[0] : u[e + 1])
          },
          V = e => {
            let t = r.ref;
            if (!t) return;
            let a = () => {
                l(e => ({
                  ...e,
                  currentTime: t.currentTime,
                  duration: t.duration,
                  ref: t
                }))
              },
              n = () => {
                O(t).then(e => {
                  e && (l(e => ({
                    ...e,
                    playing: !0,
                    ref: t
                  })), m({
                    muted: !1,
                    volume: 100
                  }), t.addEventListener("timeupdate", a))
                }), t.removeEventListener("canplaythrough", n)
              };
            t.pause(), t.removeEventListener("timeupdate", a), t.removeEventListener("canplaythrough", n), t.src.includes(e.url) || (t.src = e.url), t.currentTime = 0, t.volume = .25, t.loop = !0, i({
              ...e,
              url: e.url,
              title: e.title,
              cover: e.cover,
              id: e.id
            }), l(e => ({
              ...e,
              playing: !1,
              currentTime: 0,
              duration: 0,
              ref: t
            })), t.readyState >= 3 ? n() : t.addEventListener("canplaythrough", n)
          },
          Y = e => {
            N.current || (N.current = !0, e(), setTimeout(() => {
              N.current = !1
            }, 250))
          };
        return (0, a.jsxs)("div", {
          className: `${s().audioPlayer} ${A} ${p}`,
          ref: c,
          children: [p && !z && (0, a.jsx)(es, {
            effect: h
          }), z && (0, a.jsxs)("div", {
            className: s().audioLyricsBackdropLayer,
            children: [o.cover && (0, a.jsx)("div", {
              className: s().audioLyricsCoverBackdrop,
              style: {
                backgroundImage: `url("${o.cover}")`
              }
            }), (0, a.jsx)("span", {
              className: s().audioLyricsBlobPrimary
            }), (0, a.jsx)("span", {
              className: s().audioLyricsBlobSecondary
            })]
          }), (0, a.jsxs)("div", {
            className: s().audioPlayerInner,
            children: [o.cover && "" !== o.cover ? (0, a.jsx)("img", {
              src: o.cover,
              ...$("audio-cover", 0, {
                borderRadius: "calc(var(--containerRadius) - 10px)"
              }),
              alt: "",
              className: s().audioCover
            }) : (0, a.jsx)("span", {
              className: s().audioIcon,
              ...$("audio-icon", 0, {
                borderRadius: "calc(var(--containerRadius) - 10px)"
              }),
              children: eU.A.audioIcon
            }), (0, a.jsxs)("div", {
              className: `${s().audioContainer}`,
              ...$("audio-controls", 1),
              children: [(0, a.jsx)("h1", {
                className: s().audioTitle,
                style: w.audioPlayerTitle,
                children: o.title
              }), (0, a.jsxs)("div", {
                className: s().audioControls,
                children: [(0, a.jsxs)("div", {
                  className: s().audioProgressBarWrapper,
                  children: [(0, a.jsx)("span", {
                    style: w.audioPlayerControls,
                    children: j
                  }), (0, a.jsx)("div", {
                    className: s().audioProgressBar,
                    tabIndex: 0,
                    "aria-valuemin": 0,
                    "aria-valuemax": Math.round(r.duration || 0),
                    "aria-valuenow": Math.round(r.currentTime || 0),
                    onPointerDown: e => {
                      let t = r.ref;
                      if (!t) return;
                      e.preventDefault();
                      let a = e.currentTarget.getBoundingClientRect();
                      M.current = {
                        activePointerId: e.pointerId,
                        wasPlaying: !t.paused,
                        barRect: {
                          left: a.left,
                          width: a.width
                        },
                        lastClientX: e.clientX
                      }, t.paused || (t.pause(), l(e => ({
                        ...e,
                        playing: !1,
                        ref: t
                      }))), e.currentTarget.setPointerCapture(e.pointerId), D(e.clientX)
                    },
                    onPointerMove: e => {
                      1 === e.buttons && M.current.activePointerId === e.pointerId && (e.preventDefault(), D(e.clientX))
                    },
                    onPointerUp: e => G(e),
                    onPointerCancel: e => G(e, !1),
                    onLostPointerCapture: e => G(e, !1),
                    onKeyDown: e => {
                      let t = r.ref?.duration || r.duration;
                      Number.isFinite(t) && !(t <= 0) && ("ArrowLeft" === e.key || "ArrowDown" === e.key ? (e.preventDefault(), F(r.currentTime - 5)) : "ArrowRight" === e.key || "ArrowUp" === e.key ? (e.preventDefault(), F(r.currentTime + 5)) : "Home" === e.key ? (e.preventDefault(), F(0)) : "End" === e.key && (e.preventDefault(), F(t)))
                    },
                    children: (0, a.jsxs)("div", {
                      className: s().audioProgressTrack,
                      children: [(0, a.jsx)("div", {
                        className: s().audioProgress
                      }), (0, a.jsx)("div", {
                        className: s().audioProgressPlaying,
                        style: {
                          width: S + "%"
                        }
                      }), (0, a.jsx)("div", {
                        className: s().audioProgressThumb,
                        style: {
                          left: S + "%"
                        }
                      })]
                    })
                  }), (0, a.jsx)("span", {
                    style: w.audioPlayerControls,
                    children: _
                  })]
                }), (0, a.jsxs)("div", {
                  className: s().controlButtons,
                  children: [(0, a.jsx)("span", {
                    className: s().sideControlButton,
                    onClick: () => Y(H),
                    children: eU.A.skipBackward
                  }), (0, a.jsx)("span", {
                    className: s().mainControlButton,
                    onClick: () => {
                      let e = r.ref;
                      e && (r.playing ? (e.pause(), l(e => ({
                        ...e,
                        playing: !1
                      }))) : O(e).then(e => {
                        e && l(e => ({
                          ...e,
                          playing: !0
                        }))
                      }))
                    },
                    children: r.playing ? eU.A.pause : eU.A.play
                  }), (0, a.jsx)("span", {
                    className: s().sideControlButton,
                    onClick: () => Y(q),
                    children: eU.A.skipForward
                  })]
                })]
              })]
            })]
          }), z && (0, a.jsx)("div", {
            className: s().audioLyricsShell,
            ...$("audio-lyrics", 2),
            children: U.length > 0 ? (0, a.jsx)("div", {
              className: s().audioLyricsViewport,
              children: U.map((e, t) => {
                let r = t - B,
                  n = Math.abs(r);
                if (n > 8) return null;
                let i = t === P,
                  o = P >= 0 && t < P,
                  l = {
                    "--lyrics-line-offset": String(r)
                  };
                return (0, a.jsx)("p", {
                  "data-lyrics-line": t,
                  style: l,
                  className: `${s().audioLyricsLine} ${i?s().audioLyricsLineActive:""} ${n<=1?s().audioLyricsLineNear:""} ${n>4?s().audioLyricsLineFaded:""} ${o?s().audioLyricsLinePast:""}`,
                  children: e.words && e.words.length > 0 ? (0, a.jsx)("span", {
                    className: `${s().audioLyricsLineText} ${s().audioLyricsLineTextEnhanced}`,
                    children: e.words.map((e, t) => {
                      var r;
                      let n, o = i && t === L,
                        l = i && L >= 0 && t < L,
                        c = (n = String((r = e.text) || "").match(/^(\W*)(.*?)([\s.,!?;:)"'\]]*)$/), {
                          prefix: n?.[1] || "",
                          body: n?.[2] || r,
                          suffix: n?.[3] || ""
                        });
                      return (0, a.jsxs)("span", {
                        className: `${s().audioLyricsWord} ${o?s().audioLyricsWordActive:""} ${l?s().audioLyricsWordPast:""} ${i&&!l&&!o?s().audioLyricsWordUpcoming:""}`,
                        children: [c.prefix, (0, a.jsx)("span", {
                          className: s().audioLyricsWordBody,
                          children: c.body
                        }), c.suffix]
                      }, `${e.timeMs}-${t}-${e.text}`)
                    })
                  }) : (0, a.jsx)("span", {
                    className: s().audioLyricsLineText,
                    children: e.text
                  })
                }, `${e.timeMs}-${t}`)
              })
            }) : (0, a.jsx)("p", {
              className: s().audioLyricsEmpty,
              children: "No synced lyrics applied for this track yet."
            })
          })]
        })
      }

      function eB({
        userData: e,
        config: t,
        premiumConfig: r,
        presenceInformation: n,
        discordLoading: i,
        animationStartClass: o,
        activeAnimationClass: l = "",
        setAudioData: c,
        audioData: d,
        audioPlayer: u,
        setAudioPlayer: m,
        audioContainerRef: f,
        setVolume: p,
        profileBorderClass: h = "",
        profileBorderEffect: g
      }) {
        let x = v({
            font: r.font,
            fontSize: r.font_size
          }),
          y = Q(n),
          b = y.avatar || "",
          w = t.use_discord_avatar && b ? b : t.avatar,
          j = "" !== t.display_name ? t.display_name : e.username,
          _ = y.avatarDecoration || "",
          S = t.user_badges,
          N = t.custom_badges,
          C = S.length > 0 && S[0] && "string" == typeof S[0],
          k = N.length > 0 && "string" == typeof N[0][0],
          A = S.length > 0 && C || !C && S.some(e => !0 === e.enabled),
          $ = N.length > 0 && k || !k && N.some(e => !0 === e.enabled),
          M = r.typewriter_speed ?? 5,
          T = r.typewriter_delete_speed ?? 7,
          U = !!(t.discord_avatar_decoration && _),
          P = o === s().unfoldStart,
          I = t.username_effects,
          L = t.text_color,
          z = !!("" !== t.avatar || t.use_discord_avatar && b),
          F = e.discord?.user_badges || [];
        return (0, a.jsx)(a.Fragment, {
          children: (0, a.jsxs)("div", {
            className: eE().userInformation,
            children: [z && (0, a.jsxs)("div", {
              className: s().avatarWrapper,
              children: [U && (0, a.jsx)("img", {
                src: _,
                alt: "",
                className: s().avatarDecorationLayout3
              }), (0, a.jsx)("img", {
                src: w,
                alt: "",
                className: eE().avatar
              })]
            }), (0, a.jsxs)("div", {
              className: `${eE().userDescription} ${P&&o}`,
              children: [(0, a.jsxs)("div", {
                className: t.pronouns ? s().pronounNameRow : s().pronounNameContents,
                children: [(0, a.jsx)(W.A, {
                  content: `UID ${e.uid.toLocaleString("en-US")}`,
                  offset: 0,
                  pageTooltipStyles: !0,
                  children: "typewriter" === t.username_effects ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("style", {
                      children: `
                                        .username-typewriter .Typewriter {
                                            font-size: ${x.username.fontSize};
                                            font-weight: ${x.username.fontWeight};
                                        }
                                    `
                    }), (0, a.jsx)("div", {
                      className: "username-typewriter",
                      children: (0, a.jsx)(B(), {
                        options: {
                          strings: [j],
                          autoStart: !0,
                          loop: !0,
                          wrapperClassName: eE().username,
                          cursorClassName: eE().usernameCursor,
                          pauseFor: 1e3,
                          stringSplitter: t$
                        }
                      })
                    })]
                  }) : "fuzzy" === I || "shuffle" === I || "decrypted" === I || "squiggly" === I || "flicker" === I ? (0, a.jsx)(eN.A, {
                    username: j,
                    usernameEffect: I,
                    fontSize: x.username.fontSize,
                    fontWeight: x.username.fontWeight,
                    textColor: L,
                    marginBottom: "7px"
                  }) : (0, a.jsx)("h1", {
                    className: `${eE().username} ${"rgb"===t.username_effects&&s().rainbowName}`,
                    style: x.username,
                    children: j
                  })
                }), (0, a.jsx)(eC, {
                  value: t.pronouns
                })]
              }), !(!A && !$) && (0, a.jsx)("div", {
                className: eE().badgeContainerWrapper,
                children: (0, a.jsx)(R, {
                  config: t,
                  premiumConfig: r
                })
              }), ("" !== t.description || 0 !== r.typewriter.length) && (0, a.jsx)("h3", {
                className: eE().description,
                style: x.description,
                children: r.typewriter_enabled && 0 !== r.typewriter.length ? (0, a.jsx)(B(), {
                  options: {
                    strings: r.typewriter,
                    autoStart: !0,
                    loop: !0,
                    delay: 600 / M,
                    deleteSpeed: 600 / T,
                    pauseFor: 900,
                    stringSplitter: t$
                  }
                }) : t.description
              }), t.location && (0, a.jsx)(W.A, {
                content: "Location",
                pageTooltipStyles: !0,
                children: (0, a.jsxs)("span", {
                  className: s().locationMarker,
                  style: x.locationMarker,
                  children: [E.A.locationMarker, " ", t.location]
                })
              }), t.occupation && (0, a.jsx)(ek, {
                children: (0, a.jsxs)("span", {
                  className: s().locationMarker,
                  style: x.locationMarker,
                  children: [E.A.occupation, " ", t.occupation]
                })
              })]
            }), "enabled" === t.presence && (0, a.jsx)("div", {
              className: `${s().discordPresenceWrapper} ${P&&o}`,
              children: (0, a.jsx)(ej, {
                userData: e,
                config: t,
                premiumConfig: r,
                presenceInformation: n,
                discordUserBadges: F,
                discordLoading: i
              })
            }), t.socials.length > 0 && (0, a.jsx)("div", {
              className: `${eE().socialWrapper} ${P&&o}`,
              children: (0, a.jsx)(X, {
                socials: t.socials,
                isMonochrome: t.monochrome,
                font: r.font,
                socialGlow: t.social_glow,
                iconColor: t.icon_color,
                username: e.username,
                fontSize: r.font_size
              })
            }), t.audio_player && "" !== d.url && (0, a.jsx)("div", {
              className: eE().audioPlayerWrapper,
              children: (0, a.jsx)(eL, {
                animationStartClass: o,
                activeAnimationClass: l,
                audioPlayer: u,
                setAudioData: c,
                audioData: d,
                setAudioPlayer: m,
                audioContainerRef: f,
                currentFont: r.font,
                audioList: t.audio,
                setVolume: p,
                fontSize: r.font_size,
                profileBorderClass: h,
                profileBorderEffect: g
              })
            }), r.buttons.length > 0 && (0, a.jsx)("div", {
              className: `${eE().buttonWrapper} ${P&&o}`,
              children: (0, a.jsx)(eP, {
                buttons: r.buttons,
                showUrl: r.show_url,
                font: r.font,
                textAlign: r.text_align,
                fontSize: r.font_size,
                username: e.username
              })
            })]
          })
        })
      }
      var ez = r(29883),
        eW = r.n(ez),
        eR = r(98241),
        eF = r.n(eR),
        eD = r(81934);

      function eG({
        username: e,
        sessionData: t
      }) {
        let r = (0, O.kj)(),
          i = t?.session ?? null,
          s = i?.username,
          o = `https://guns.lol/${s?.endsWith(".")?s+"/":s}`,
          [l, c] = (0, n.useState)(!1);
        return (0, a.jsx)("div", {
          className: eF().containerWrapper,
          children: (0, a.jsxs)("div", {
            className: eF().claimPageWrapper,
            children: [(0, a.jsxs)("div", {
              className: `${eF().container} ${eF().card}`,
              children: [(0, a.jsx)("div", {
                className: eF().headIcon,
                children: eU.A.error
              }), (0, a.jsx)("h1", {
                className: eF().headline,
                children: r("userpage.claim_user_page.title")
              }), (0, a.jsx)("h3", {
                className: eF().subheadline,
                children: r("userpage.claim_user_page.description")
              }), (0, a.jsxs)("div", {
                className: eF().actionRow,
                children: [(0, a.jsx)(eD.A, {
                  href: "/",
                  className: `${eF().button} ${eF().buttonSecondary}`,
                  children: r("userpage.claim_user_page.home_button")
                }), (0, a.jsx)(eD.A, {
                  href: `/register?claim=${e}&ref=claim_user_page`,
                  className: `${eF().button} ${eF().buttonPrimary}`,
                  children: r("userpage.claim_user_page.claim_button")
                })]
              })]
            }), s && (0, a.jsxs)("div", {
              className: eF().loggedInContainer,
              children: [(0, a.jsxs)("div", {
                className: eF().loggedLeft,
                children: [eU.A.user, (0, a.jsx)("span", {
                  children: r("userpage.claim_user_page.logged_in_as", {
                    username: (0, a.jsxs)("b", {
                      children: ["@", s]
                    })
                  })
                })]
              }), (0, a.jsxs)("div", {
                className: eF().loggedActions,
                children: [(0, a.jsxs)("a", {
                  href: `/${s}`,
                  className: `${eF().button} ${eF().buttonSecondary}`,
                  children: [eU.A.link, " ", r("userpage.claim_user_page.open_button")]
                }), (0, a.jsxs)("button", {
                  onClick: async () => {
                    o && (await navigator.clipboard.writeText(o), c(!0), setTimeout(() => c(!1), 1e3))
                  },
                  className: `${eF().button} ${eF().buttonSecondary}`,
                  children: [eU.A.copy, r(l ? "userpage.claim_user_page.copied_text" : "userpage.claim_user_page.copy_text")]
                }), (0, a.jsxs)("a", {
                  href: "https://help.guns.lol/getting-started/share-profile#how-to-copy-your-gunslol-url--qr-code",
                  target: "_blank",
                  className: `${eF().button} ${eF().buttonSecondary}`,
                  children: [eU.A.helpCenter, " ", r("userpage.claim_user_page.help_button")]
                })]
              })]
            })]
          })
        })
      }

      function eO() {
        let e = (0, O.kj)();
        return (0, a.jsx)("div", {
          className: eF().containerWrapper,
          children: (0, a.jsxs)("div", {
            className: eF().container,
            children: [eU.A.error, (0, a.jsx)("h1", {
              children: e("userpage.username_error.title")
            }), (0, a.jsx)("h3", {
              children: e("userpage.username_error.description")
            }), (0, a.jsxs)("div", {
              className: eF().containerButtons,
              children: [(0, a.jsx)(eD.A, {
                href: "/",
                children: e("userpage.username_error.home_button")
              }), (0, a.jsx)("a", {
                href: "https://help.guns.lol/general/contact-us",
                target: "_blank",
                children: e("userpage.username_error.contact_button")
              })]
            })]
          })
        })
      }

      function eH({
        reason: e
      }) {
        let t = (0, O.kj)();
        return (0, a.jsx)("div", {
          className: eF().containerWrapper,
          children: (0, a.jsxs)("div", {
            className: eF().container,
            children: [eU.A.error, (0, a.jsx)("h1", {
              children: t("userpage.username_ban.title", {
                guns: (0, a.jsx)(eD.A, {
                  href: "/",
                  style: {
                    textDecoration: "none",
                    color: "#b252cc"
                  },
                  children: "guns.lol"
                })
              })
            }), (0, a.jsx)("h3", {
              children: t("userpage.username_ban.reason", {
                reason: e
              })
            }), (0, a.jsxs)("div", {
              className: eF().containerButtons,
              children: [(0, a.jsx)(eD.A, {
                href: "/",
                children: t("userpage.username_ban.home_button")
              }), (0, a.jsx)("a", {
                href: "https://help.guns.lol/general/contact-us",
                target: "_blank",
                children: t("userpage.username_ban.contact_button")
              })]
            })]
          })
        })
      }

      function eq() {
        let e = (0, O.kj)();
        return (0, a.jsx)("div", {
          className: eF().containerWrapper,
          children: (0, a.jsxs)("div", {
            className: eF().container,
            children: [eU.A.error, (0, a.jsx)("h1", {
              children: e("userpage.username_unverified.title")
            }), (0, a.jsx)("h3", {
              children: e("userpage.username_unverified.description")
            }), (0, a.jsxs)("div", {
              className: eF().containerButtons,
              children: [(0, a.jsx)(eD.A, {
                href: "/",
                children: e("userpage.username_unverified.home_button")
              }), (0, a.jsx)("a", {
                href: "https://help.guns.lol/general/contact-us",
                target: "_blank",
                children: e("userpage.username_unverified.contact_button")
              })]
            })]
          })
        })
      }

      function eV() {
        let e = (0, O.kj)();
        return (0, a.jsx)("div", {
          className: eF().containerWrapper,
          children: (0, a.jsxs)("div", {
            className: eF().container,
            children: [eU.A.error, (0, a.jsx)("h1", {
              children: e("userpage.username_pending_deletion.title")
            }), (0, a.jsx)("h3", {
              children: e("userpage.username_pending_deletion.description")
            }), (0, a.jsxs)("div", {
              className: `${eF().containerButtons} ${eF().inactiveAccountButtons}`,
              children: [(0, a.jsx)(eD.A, {
                href: "/",
                children: e("userpage.username_pending_deletion.home_button")
              }), (0, a.jsx)("a", {
                href: "https://help.guns.lol/general/contact-us",
                target: "_blank",
                children: e("userpage.username_pending_deletion.contact_button")
              })]
            })]
          })
        })
      }
      var eY = r(73321),
        eX = r(31668),
        eZ = r(21924);

      function eJ({
        userData: e,
        config: t,
        premiumConfig: r,
        presenceInformation: i,
        animationStartClass: o,
        isTemplatePreview: l
      }) {
        let [c, d] = (0, n.useState)(0);
        (0, n.useEffect)(() => {
          let e = () => {
            d(window.innerWidth)
          };
          return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
        }, []);
        let u = Q(i),
          m = u.avatar || "",
          f = t.use_discord_avatar && m ? m : t.avatar,
          p = u.avatarDecoration || "",
          h = !!(t.discord_avatar_decoration && p),
          g = v({
            font: r.font,
            fontSize: r.font_size
          }),
          x = t.user_badges,
          y = t.custom_badges,
          b = x.length > 0 && x[0] && "string" == typeof x[0],
          w = y.length > 0 && "string" == typeof y[0][0],
          j = x.length > 0 && b || !b && x.some(e => !0 === e.enabled),
          _ = y.length > 0 && w || !w && y.some(e => !0 === e.enabled),
          S = r.typewriter_speed ?? 5,
          N = r.typewriter_delete_speed ?? 7,
          C = o === s().unfoldStart,
          k = "" !== t.display_name ? t.display_name : e.username,
          A = t.location,
          [$, M] = e$(),
          T = r.border_radius > 35 && .15 * r.border_radius,
          U = !!("" !== t.avatar || t.use_discord_avatar && m),
          P = void 0 !== r.avatar_radius ? r.avatar_radius : 35,
          I = t.username_effects,
          L = t.text_color,
          z = r.links_position ?? "center",
          F = "" !== A || !!t.occupation || !r.hide_views,
          D = T ? 15 + T : 13;
        return (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsxs)("div", {
            className: ea().userInformation,
            style: {
              marginTop: U ? -70 : c > 520 && F ? D + 10 : 0,
              marginBottom: 25 * (c <= 520 && 0 === t.socials.length)
            },
            children: [U && (0, a.jsxs)("div", {
              className: `${s().avatarWrapper} ${ea().avatarWrapper}`,
              children: [h && (0, a.jsx)("img", {
                src: p,
                alt: "",
                className: s().avatarDecorationLayout4
              }), (0, a.jsx)("img", {
                src: f,
                alt: "",
                className: ea().avatar,
                style: {
                  borderRadius: `${P}px`
                }
              })]
            }), (0, a.jsxs)("div", {
              className: `${ea().userDescription} ${C&&o}`,
              children: [(0, a.jsxs)("div", {
                className: ea().usernameWrapper,
                children: [(0, a.jsx)(W.A, {
                  content: `UID ${e.uid.toLocaleString("en-US")}`,
                  offset: 0,
                  pageTooltipStyles: !0,
                  children: "typewriter" === t.username_effects ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("style", {
                      children: `
                                            .username-typewriter .Typewriter {
                                                font-size: ${g.username.fontSize};
                                                font-weight: ${g.username.fontWeight};
                                            }
                                        `
                    }), (0, a.jsx)("div", {
                      className: "username-typewriter",
                      children: (0, a.jsx)(B(), {
                        options: {
                          strings: [k],
                          autoStart: !0,
                          loop: !0,
                          wrapperClassName: ea().userDescriptionUsername,
                          cursorClassName: ea().usernameCursor,
                          pauseFor: 1e3,
                          stringSplitter: t$
                        }
                      })
                    })]
                  }) : "fuzzy" === I || "shuffle" === I || "decrypted" === I || "squiggly" === I || "flicker" === I ? (0, a.jsx)(eN.A, {
                    username: k,
                    usernameEffect: I,
                    fontSize: g.username.fontSize,
                    fontWeight: g.username.fontWeight,
                    textColor: L
                  }) : (0, a.jsx)("h1", {
                    className: `${ea().userDescriptionUsername} ${"rgb"===t.username_effects&&s().rainbowName}`,
                    style: g.username,
                    children: k
                  })
                }), (0, a.jsx)(eC, {
                  value: t.pronouns
                }), !(!j && !_) && (0, a.jsx)(R, {
                  config: t,
                  premiumConfig: r
                })]
              }), ("" !== t.description || 0 !== r.typewriter.length) && (0, a.jsx)("h3", {
                className: ea().userDescriptionText,
                style: g.description,
                children: r.typewriter_enabled && 0 !== r.typewriter.length ? (0, a.jsx)(B(), {
                  options: {
                    strings: r.typewriter,
                    autoStart: !0,
                    loop: !0,
                    delay: 600 / S,
                    deleteSpeed: 600 / N,
                    pauseFor: 900,
                    stringSplitter: t$
                  }
                }) : t.description
              })]
            })]
          }), (0, a.jsxs)("div", {
            ref: $,
            className: `${ea().topRightWrapper} ${s().topRightWrapperGlobal} ${A&&s().topRightWrapperLocation} ${C&&o}`,
            style: c > 520 ? {
              top: D,
              right: T ? 18 + T : 18
            } : {
              bottom: T ? 12 + T : 13,
              left: T ? 15 + T : 18,
              top: "inherit",
              right: "inherit"
            },
            children: [(0, a.jsx)(eS, {
              challengeData: e._gpp_ch,
              username: e.username,
              premiumConfig: r,
              views: t.page_views,
              containerBorderRadius: null,
              isUnfold: "" === A && C,
              animationStartClass: o,
              isTemplatePreview: l
            }), A && (0, a.jsxs)(a.Fragment, {
              children: [!r.hide_views && (0, a.jsx)("div", {
                className: ea().topRightDivider
              }), (0, a.jsx)(W.A, {
                content: "Location",
                pageTooltipStyles: !0,
                children: (0, a.jsxs)("span", {
                  className: s().locationMarker,
                  style: g.locationMarker,
                  children: [E.A.locationMarker, " ", A]
                })
              })]
            }), t.occupation && (0, a.jsxs)(a.Fragment, {
              children: [(!r.hide_views || A) && (0, a.jsx)("div", {
                className: `${ea().topRightDivider} ${s().occupationDivider}`
              }), (0, a.jsx)(ek, {
                children: (0, a.jsxs)("span", {
                  className: s().locationMarker,
                  style: g.locationMarker,
                  children: [E.A.occupation, " ", t.occupation]
                })
              })]
            })]
          }), F && (0, a.jsx)("style", {
            children: `
                    @media (max-width: 520px) {
                        .${ea().socialsWrapper} {
                        margin-bottom: ${M?62:40}px;
                        }
                    }
                    `
          }), t.socials.length > 0 && (0, a.jsx)("div", {
            className: `${ea().socialsWrapper} ${C&&o}`,
            children: (0, a.jsx)(X, {
              socials: t.socials,
              isMonochrome: t.monochrome,
              font: r.font,
              socialGlow: t.social_glow,
              iconColor: t.icon_color,
              username: e.username,
              fontSize: r.font_size,
              style: {
                justifyContent: "left" === z ? "flex-start" : "right" === z ? "flex-end" : "center"
              }
            })
          })]
        })
      }
      var eQ = r(33727),
        eK = r(27212),
        e0 = r.n(eK),
        e1 = r(77599),
        e2 = r(17440);
      let e5 = {
          transitionSpeed: 700,
          perspective: 1e3,
          tiltMaxAngleX: 10,
          tiltMaxAngleY: 10
        },
        e4 = "portfolio:scroll-more",
        e3 = "data-user-page-enter-transition",
        e6 = new Set(["r2.guns.lol", "pub-154e894c099540f58a9780bd0f621198.r2.dev"]),
        e8 = new Set(["youtube", "spotify", "apple_music", "discord", "telegram", "roblox", "github", "lastfm", "timezone", "weather"]),
        e7 = new Set(["hero", "about", "projects", "custom", "audio", "skills"]),
        e9 = [{
          id: "portfolio-top-hero",
          type: "hero",
          visible: !0,
          settings: {
            hero_style: "classic",
            show_avatar: !0,
            show_buttons: !0
          }
        }],
        te = (e, t) => {
          if (!e || "object" != typeof e) return !1;
          let r = e.lyrics_track_map && "object" == typeof e.lyrics_track_map && !Array.isArray(e.lyrics_track_map) ? e.lyrics_track_map : {},
            a = r[String(t?.id || "")] || r.__single__;
          return "string" == typeof a?.synced_lyrics && a.synced_lyrics.trim().length > 0
        };

      function tt({
        userData: e,
        config: t,
        premiumConfig: r,
        presenceInformation: i,
        animationStartClass: s,
        isTemplatePreview: o,
        discordLoading: l,
        discordBadges: c,
        profileBorderClass: d,
        profileBorderEffect: u,
        profileBorderEffectEnabled: m,
        audioPlayer: f,
        setAudioData: p,
        audioData: h,
        setAudioPlayer: g,
        audioContainerRef: x,
        setVolume: v
      }) {
        let y = ((e = [], t) => {
            let r = (Array.isArray(e) && e.length > 0 ? e : e9).filter(e => e7.has(e?.type)),
              a = r.findIndex(e => e?.type === "hero"),
              n = 0 === a ? r : [a > 0 ? r[a] : e9[0], ...r.filter((e, t) => e?.type !== "hero" && t !== a)],
              i = !!t?.url,
              s = new Set,
              o = {};
            return n.filter((e, r) => {
              if (!e || !1 === e.visible || s.has(e.id)) return !1;
              if (0 === r) return "hero" === e.type && (s.add(e.id), o[e.type] = 1, !0);
              if ("hero" === e.type || "audio" === e.type && (!i || !te(e.settings, t))) return !1;
              let a = (o[e.type] || 0) + 1;
              return !(a > ("audio" === e.type || "skills" === e.type ? 1 : 2)) && (s.add(e.id), o[e.type] = a, !0)
            })
          })(r.portfolio_modules, h),
          b = (0, n.useRef)(null),
          w = (0, n.useRef)(-1),
          j = (0, n.useRef)(!0),
          [_, S] = (0, n.useState)(0),
          [N, C] = (0, n.useState)(y.length > 1),
          k = t.discord_presence_settings || {
            show_badges: !0,
            show_guild_tag: !0,
            show_nameplate: !0,
            idle_text: ""
          },
          A = {
            "--portfolioSectionGapScaled": "110px",
            "--portfolioModuleMaxWidth": "72rem",
            "--portfolioModuleAudioWidth": "64rem",
            "--portfolioModuleGap18": "18px",
            "--portfolioModuleGap10": "10px",
            "--portfolioModuleGap8": "8px",
            "--portfolioModuleGap7": "7px",
            "--portfolioModuleGap6": "6px",
            "--portfolioModuleGap5": "5px",
            "--portfolioModuleHeadingFont": "36px",
            "--portfolioModuleBodyFont": "16px",
            "--portfolioModuleProjectTitleFont": "34px",
            "--portfolioModuleProjectVisitFont": "18px",
            "--portfolioModuleTagFont": "12px",
            "--portfolioModuleSkillFont": "14px",
            "--portfolioModuleTextCardPadding": "28px",
            "--portfolioModuleProjectPadding": "30px",
            "--portfolioModuleProjectHeight": "300px",
            "--portfolioModuleProjectHeroHeight": "560px",
            "--portfolioModuleTagInset": "12px",
            "--portfolioModuleTagInsetDouble": "24px",
            "--portfolioModuleTagPaddingY": "4px",
            "--portfolioModuleProjectTagDot": "8px",
            "--portfolioModuleProjectTagIcon": "12px",
            "--portfolioModuleSkillIcon": "15px",
            "--portfolioModuleSkillPaddingX": "14px",
            "--portfolioModuleCustomH1": "28px",
            "--portfolioModuleCustomH2": "23px",
            "--portfolioModuleCustomH3": "19px"
          };
        (0, n.useEffect)(() => {
          let e = window.history.scrollRestoration;
          window.history.scrollRestoration = "manual";
          let t = () => window.scrollTo({
            top: 0,
            behavior: "auto"
          });
          t();
          let r = window.requestAnimationFrame(t);
          return window.addEventListener("pageshow", t), () => {
            window.cancelAnimationFrame(r), window.removeEventListener("pageshow", t), window.history.scrollRestoration = e
          }
        }, []);
        let $ = (n, y, b = !1, w = !1) => {
          let j = (0, a.jsx)(tr, {
            module: n,
            index: y,
            userData: e,
            config: t,
            premiumConfig: r,
            presenceInformation: i,
            animationStartClass: s,
            isTemplatePreview: o,
            discordLoading: l,
            discordBadges: c,
            discordPresenceSettings: k,
            profileBorderClass: d,
            profileBorderEffect: u,
            profileBorderEffectEnabled: m,
            audioPlayer: f,
            setAudioData: p,
            audioData: h,
            setAudioPlayer: g,
            audioContainerRef: x,
            setVolume: v,
            showScrollIndicator: b,
            scrollIndicatorVisible: w
          });
          return (0, a.jsx)(ti, {
            index: y,
            animation: r.animation,
            animationStartClass: s,
            children: j
          }, n.id)
        };
        return (0, n.useEffect)(() => {
          if (!b.current) return;
          let e = Array.from(b.current.querySelectorAll(`.${e0().portfolioReveal}`));
          if (e.length <= 1) return;
          let t = window.matchMedia?.("(pointer: coarse)").matches === !0,
            r = /Macintosh|Mac OS X/.test(window.navigator.userAgent),
            a = null,
            n = null,
            i = !1,
            s = 0,
            o = !1,
            l = 0,
            c = 0,
            d = 0,
            u = null,
            m = () => "active" === document.documentElement.getAttribute(e3),
            f = (t = window.scrollY + .5 * (window.innerHeight || 0)) => {
              let r = 0,
                a = 1 / 0;
              for (let n = 0; n < e.length; n++) {
                let i = Math.abs(e[n].offsetTop + .5 * e[n].offsetHeight - t);
                i < a && (a = i, r = n)
              }
              return r
            },
            p = () => {
              var t, r;
              let a = Math.max(window.innerHeight || 1, 1),
                n = Math.max(document.documentElement.scrollHeight - a, 1);
              t = Math.min(Math.max(window.scrollY / n, 0), 1), .003 > Math.abs(w.current - t) || (w.current = t, S(t));
              let i = Math.min((e[1]?.offsetTop ?? 1 / 0) - Math.max(12, .04 * a), Math.max(24, .16 * a));
              r = window.scrollY < i, j.current !== r && (j.current = r, C(r))
            },
            h = e => {
              if (!e) return !0;
              let t = Math.max(window.innerHeight || 1, 1);
              return e.offsetHeight <= 1.03 * t
            },
            g = t => {
              let r = Math.max(0, Math.min(e.length - 1, t)),
                a = e[r].offsetTop,
                s = window.scrollY,
                o = a - s;
              if (2 > Math.abs(o)) return;
              n && (n.stop(), n = null), i = !0;
              let l = Math.min(2.1, Math.max(1.1, 1.1 + .18 * Math.min(Math.abs(o) / Math.max(window.innerHeight || 1, 1), 2.4)));
              n = (0, eQ.i)(s, a, {
                duration: l,
                ease: [.16, 1, .3, 1],
                onUpdate: e => {
                  window.scrollTo({
                    top: e,
                    behavior: "auto"
                  }), p()
                },
                onComplete: () => {
                  i = !1, n = null, p()
                }
              })
            },
            x = () => {
              m() || (p(), null !== a && window.clearTimeout(a), a = window.setTimeout(() => {
                if (i) return;
                let t = f();
                if (!h(e[t])) return;
                let r = e[t]?.offsetTop ?? window.scrollY;
                Math.abs(window.scrollY - r) <= Math.max(20, Math.round(.03 * (window.innerHeight || 0))) || g(t)
              }, 150))
            },
            v = t => {
              if (0 === t.deltaY) return;
              let a = window.performance.now(),
                p = Math.abs(t.deltaY),
                x = Math.abs(c),
                v = 0 !== c && Math.sign(t.deltaY) !== Math.sign(c);
              d = x > 0 && p >= 1.15 * x && p - x >= 1 ? d + 1 : 0;
              let y = o && a - l >= 300 && (v && p >= 10 || p >= Math.max(12, 1.8 * x) || d >= 2 && p >= 10);
              if (c = t.deltaY, null !== u && window.clearTimeout(u), u = window.setTimeout(() => {
                  s = 0, o = !1, c = 0, d = 0
                }, 200), m()) {
                t.preventDefault(), s = 0, o || (l = a), o = !0;
                return
              }
              if (r && o && !y) return void t.preventDefault();
              if (y ? (o = !1, s = 0, d = 0) : r || (o = !1), 7 > Math.abs(t.deltaY) || 72 > Math.abs(s += t.deltaY)) return;
              let b = f();
              if (!h(e[b])) {
                s = 0;
                return
              }
              let w = s > 0 ? 1 : -1;
              s = 0, o = r, l = a, d = 0, t.preventDefault(), n && (n.stop(), n = null, i = !1), g(b + w)
            },
            y = () => {
              p(), i || g(f())
            },
            _ = e => {
              g("number" == typeof e.detail?.targetIndex ? e.detail.targetIndex : 1)
            };
          return (p(), t) ? (window.addEventListener("scroll", p, {
            passive: !0
          }), window.addEventListener("resize", p), () => {
            window.removeEventListener("scroll", p), window.removeEventListener("resize", p)
          }) : (window.addEventListener("scroll", x, {
            passive: !0
          }), window.addEventListener("wheel", v, {
            passive: !1
          }), window.addEventListener("resize", y), window.addEventListener(e4, _), () => {
            window.removeEventListener("scroll", x), window.removeEventListener("wheel", v), window.removeEventListener("resize", y), window.removeEventListener(e4, _), null !== a && (window.clearTimeout(a), a = null), null !== u && (window.clearTimeout(u), u = null), n && (n.stop(), n = null)
          })
        }, [y.length]), (0, a.jsxs)("div", {
          ref: b,
          className: e0().portfolioPage,
          "data-compact-top-audio": "false",
          style: A,
          children: [(0, a.jsx)(tx, {
            mode: "dots",
            sectionCount: y.length,
            progress: _
          }), y[0] && $(y[0], 0, y.length > 1, N), y.length > 1 && (0, a.jsx)("div", {
            className: e0().portfolioSections,
            children: y.slice(1).map((e, t) => (0, a.jsx)(n.Fragment, {
              children: $(e, t + 1)
            }, e.id))
          })]
        })
      }

      function tr({
        module: e,
        index: t,
        userData: r,
        config: n,
        premiumConfig: i,
        presenceInformation: s,
        animationStartClass: o,
        isTemplatePreview: l,
        discordLoading: c,
        discordBadges: d,
        discordPresenceSettings: u,
        profileBorderClass: m,
        profileBorderEffect: f,
        profileBorderEffectEnabled: p,
        audioPlayer: h,
        setAudioData: g,
        audioData: x,
        setAudioPlayer: v,
        audioContainerRef: y,
        setVolume: b,
        showScrollIndicator: w,
        scrollIndicatorVisible: j
      }) {
        if ("hero" === e.type) return (0, a.jsx)(td, {
          module: e,
          userData: r,
          config: n,
          premiumConfig: i,
          presenceInformation: s,
          isTemplatePreview: l,
          showScrollIndicator: w,
          scrollIndicatorVisible: j
        });
        let _ = `${e0().portfolioSection} ${0===t?e0().portfolioTopSection:""}`;
        return "about" === e.type ? (0, a.jsx)("div", {
          className: _,
          children: (0, a.jsx)(tu, {
            module: e,
            config: n,
            premiumConfig: i,
            presenceInformation: s,
            userData: r,
            discordBadges: d,
            discordPresenceSettings: u,
            discordLoading: c,
            profileBorderClass: m,
            profileBorderEffect: f,
            profileBorderEffectEnabled: p
          })
        }) : "projects" === e.type ? (0, a.jsx)("div", {
          className: _,
          children: (0, a.jsx)(tp, {
            module: e,
            config: n,
            profileBorderClass: m,
            profileBorderEffect: f,
            profileBorderEffectEnabled: p
          })
        }) : "skills" === e.type ? (0, a.jsx)("div", {
          className: _,
          children: (0, a.jsx)(tm, {
            module: e,
            config: n,
            profileBorderClass: m,
            profileBorderEffect: f,
            profileBorderEffectEnabled: p
          })
        }) : "audio" === e.type ? x.url && te(e.settings, x) ? (0, a.jsx)("div", {
          className: e0().audioModule,
          children: (0, a.jsx)(eL, {
            animationStartClass: "",
            audioPlayer: h,
            setAudioData: g,
            audioData: x,
            setAudioPlayer: v,
            audioContainerRef: y,
            currentFont: i.font,
            audioList: n.audio,
            setVolume: b,
            fontSize: i.font_size,
            profileBorderClass: m,
            profileBorderEffect: f,
            revealContent: !0,
            revealOrder: 1,
            lyricsConfig: e.settings
          })
        }) : null : (0, a.jsx)("div", {
          className: _,
          children: (0, a.jsx)(th, {
            module: e,
            animation: i.animation,
            profileBorderClass: m,
            profileBorderEffect: f,
            profileBorderEffectEnabled: p
          })
        })
      }

      function ta({
        as: e = "div",
        className: t,
        profileBorderClass: r,
        profileBorderEffect: n,
        profileBorderEffectEnabled: i,
        children: s,
        style: o,
        ...l
      }) {
        return (0, a.jsxs)(e, {
          className: `${t} ${r}`,
          style: {
            ...o,
            position: i ? "relative" : o?.position
          },
          ...l,
          children: [i && n && (0, a.jsx)(es, {
            effect: n
          }), s]
        })
      }
      let tn = e => ({
        "--portfolioRevealOrder": e
      });

      function ti({
        children: e,
        index: t,
        animation: r,
        animationStartClass: i
      }) {
        let s = (0, n.useRef)(null),
          o = (0, n.useRef)([]),
          l = (0, n.useRef)(null),
          c = (0, n.useRef)(!1),
          d = "unfold" === r || "pop" === r || "fade" === r ? r : "fade",
          u = !!i?.includes("unfoldStart"),
          m = !!i?.includes("scaleFadeStart"),
          f = u ? .12 : m ? .08 : .06,
          p = u ? .04 : m ? .03 : .02;
        return (0, n.useEffect)(() => {
          let e = s.current;
          if (!e) return;
          let r = () => "active" === document.documentElement.getAttribute(e3),
            a = () => Array.from(e.querySelectorAll("[data-reveal-part]"));
          if (0 === a().length) {
            e.dataset.revealActive = "true", e.dataset.revealDone = "true";
            return
          }
          let n = () => {
              null !== l.current && (window.clearTimeout(l.current), l.current = null), o.current.forEach(e => e.stop()), o.current = []
            },
            i = () => {
              for (let t of (n(), e.dataset.revealActive = "false", e.dataset.revealDone = "false", a())) t.style.opacity = "0.001", t.style.pointerEvents = "none", t.style.transformOrigin = "unfold" === d ? "center top" : "", t.style.transform = "pop" === d ? "scale(0.78)" : "unfold" === d ? "translateY(-80px)" : "translateY(34px)"
            };
          i(), c.current = !1;
          let u = e => {
              let t = Number.parseFloat(window.getComputedStyle(e).getPropertyValue("--portfolioRevealOrder"));
              return Number.isFinite(t) ? Math.max(1, t) : 1
            },
            m = () => "pop" === d ? {
              keyframes: {
                opacity: [.001, 1, 1],
                transform: ["scale(0.78)", "scale(1.045)", "scale(1)"]
              },
              options: {
                duration: .64,
                ease: [.18, 1.15, .34, 1],
                times: [0, .64, 1]
              }
            } : "unfold" === d ? {
              keyframes: {
                opacity: [.001, 1],
                transform: ["translateY(-80px)", "translateY(0)"]
              },
              options: {
                duration: .84,
                ease: [.2, .72, .12, 1]
              }
            } : {
              keyframes: {
                opacity: [0, 1],
                transform: ["translateY(34px)", "translateY(0)"]
              },
              options: {
                duration: .76,
                ease: [.2, .7, .2, 1]
              }
            },
            h = (h, g, x) => {
              let v = window.innerHeight || 1,
                y = Math.abs(x.top + .5 * x.height - .5 * v);
              !r() && (g && (h >= .42 || y <= .19 * v) && (() => {
                if (c.current) return;
                n(), e.dataset.revealActive = "true", e.dataset.revealDone = "false";
                let {
                  keyframes: r,
                  options: i
                } = m(), h = 0, g = i.duration;
                for (let e of a()) {
                  e.style.pointerEvents = "none", e.style.transformOrigin = "unfold" === d ? "center top" : "";
                  let a = f + Math.min(t, 4) * p + ("unfold" === d ? .092 : "pop" === d ? .048 : .052) * (u(e) - 1);
                  h = Math.max(h, a), g = Math.max(g, i.duration), o.current.push((0, eQ.i)(e, r, {
                    ...i,
                    delay: a
                  }))
                }
                l.current = window.setTimeout(() => {
                  if (s.current && c.current) {
                    for (let t of (e.dataset.revealDone = "true", a())) t.style.pointerEvents = "", t.style.transformOrigin = "";
                    l.current = null
                  }
                }, (h + g) * 1e3 + 40), c.current = !0
              })(), h < .08 && y > .62 * v && c.current && (c.current = !1, i()))
            },
            g = e => {
              if (!c.current || r() || !e.isConnected || "true" === e.getAttribute("data-reveal-late-animated")) return;
              e.setAttribute("data-reveal-late-animated", "true");
              let {
                keyframes: t,
                options: a
              } = m(), n = Math.min(.2, .03 + ("unfold" === d ? .092 : "pop" === d ? .048 : .052) * Math.max(0, u(e) - 1));
              e.style.opacity = "0.001", e.style.pointerEvents = "none", e.style.transformOrigin = "unfold" === d ? "center top" : "", e.style.transform = "pop" === d ? "scale(0.78)" : "unfold" === d ? "translateY(-80px)" : "translateY(34px)", o.current.push((0, eQ.i)(e, t, {
                ...a,
                delay: n
              })), window.setTimeout(() => {
                e.isConnected && (e.style.pointerEvents = "", e.style.transformOrigin = "", e.style.opacity = "1", e.style.transform = "none")
              }, (n + a.duration) * 1e3 + 40)
            },
            x = new IntersectionObserver(e => {
              let t = e[0];
              t && h(t.intersectionRatio, t.isIntersecting, t.boundingClientRect)
            }, {
              threshold: [0, .08, .18, .42, .7]
            }),
            v = new MutationObserver(e => {
              for (let t of e) "childList" === t.type && 0 !== t.addedNodes.length && t.addedNodes.forEach(e => {
                e instanceof HTMLElement && (e.matches("[data-reveal-part]") && g(e), e.querySelectorAll?.("[data-reveal-part]").forEach(e => {
                  e instanceof HTMLElement && g(e)
                }))
              })
            }),
            y = new MutationObserver(() => {
              let t, a, n, i;
              r() || (t = e.getBoundingClientRect(), a = window.innerHeight || 1, n = Math.max(t.top, 0), i = Math.max(0, Math.min(t.bottom, a) - n), h(t.height > 0 ? Math.min(1, i / t.height) : 0, i > 0, t))
            });
          return y.observe(document.documentElement, {
            attributes: !0,
            attributeFilter: [e3]
          }), x.observe(e), v.observe(e, {
            childList: !0,
            subtree: !0
          }), () => {
            x.disconnect(), v.disconnect(), y.disconnect(), n()
          }
        }, [f, t, d, p]), (0, a.jsx)("div", {
          ref: s,
          className: e0().portfolioReveal,
          "data-animation": d,
          "data-reveal-active": "false",
          "data-reveal-done": "false",
          children: e
        })
      }

      function ts({
        name: e,
        isMonochrome: t,
        revealOrder: r,
        revealPart: n = "skill-pill"
      }) {
        let i = (0, e1.RU)(e),
          s = (0, e2.h)(i ?? e),
          o = null;
        if (s) {
          let e = t ? "currentColor" : `#${s.hex}`;
          o = (0, a.jsx)("svg", {
            className: e0().skillPillIcon,
            role: "img",
            viewBox: "0 0 24 24",
            xmlns: "http://www.w3.org/2000/svg",
            style: {
              fill: e
            },
            children: (0, a.jsx)("path", {
              d: s.path
            })
          })
        } else i && (o = (0, a.jsx)("span", {
          className: e0().skillPillDot,
          style: {
            background: t ? "currentColor" : i.color
          }
        }));
        return (0, a.jsxs)("span", {
          className: e0().skillPill,
          "data-reveal-part": n,
          style: "number" == typeof r ? tn(r) : void 0,
          children: [o, e]
        })
      }
      let to = {
          frontend: "Frontend",
          backend: "Backend",
          tools: "Tools",
          design: "Design",
          platforms: "Platforms"
        },
        tl = {
          frontend: ["javascript", "typescript", "react", "nextjs", "vue", "nuxt", "svelte", "angular", "solid", "remix", "astro", "qwik", "htmx", "tailwind", "css", "sass", "shadcn", "framer-motion", "three"],
          backend: ["python", "go", "java", "kotlin", "rust", "csharp", "cpp", "c", "ruby", "php", "elixir", "haskell", "scala", "lua", "nodejs", "express", "fastapi", "django", "flask", "rails", "laravel", "nestjs", "hono", "bun", "deno", "spring", "actix", "gin", "postgresql", "mysql", "mongodb", "redis", "sqlite", "supabase", "firebase", "planetscale", "turso", "cassandra", "clickhouse", "graphql", "grpc", "trpc", "prisma", "drizzle", "kafka", "rabbitmq", "nginx"],
          tools: ["git", "github-actions", "docker", "kubernetes", "terraform", "linux", "neovim", "pytorch", "tensorflow", "langchain", "openai", "pandas", "numpy", "wasm"],
          design: ["figma", "blender", "unity", "unreal"],
          platforms: ["aws", "gcp", "azure", "vercel", "cloudflare", "flutter", "react-native", "tauri", "electron"]
        };

      function tc({
        tag: e,
        isMonochrome: t
      }) {
        let r = (0, e1.RU)(e),
          n = (0, e2.h)(r ?? e),
          i = t ? "currentColor" : n ? `#${n.hex}` : r?.color ?? "currentColor";
        return n ? (0, a.jsx)("svg", {
          className: e0().projectTagIcon,
          viewBox: "0 0 24 24",
          xmlns: "http://www.w3.org/2000/svg",
          style: {
            fill: i
          },
          children: (0, a.jsx)("path", {
            d: n.path
          })
        }) : (0, a.jsx)("span", {
          className: e0().projectTagDot,
          style: {
            background: i
          }
        })
      }

      function td({
        module: e,
        userData: t,
        config: r,
        premiumConfig: n,
        presenceInformation: i,
        isTemplatePreview: o,
        showScrollIndicator: l,
        scrollIndicatorVisible: c
      }) {
        let d = e.settings || {},
          u = "centered" === d.hero_style ? "centered" : "classic",
          m = v({
            font: n.font,
            fontSize: n.font_size
          }),
          f = "" !== r.display_name ? r.display_name : t.username,
          p = Q(i),
          h = p.avatar || "",
          g = p.avatarDecoration || "",
          x = r.use_discord_avatar && h ? h : r.avatar,
          y = !!(r.discord_avatar_decoration && g),
          b = !1 !== d.show_avatar && x,
          w = !1 !== d.show_buttons && r.socials.length > 0,
          j = "" !== r.description || 0 !== n.typewriter.length,
          _ = !!r.location,
          S = !!r.occupation,
          N = !0 !== n.hide_views,
          C = "number" == typeof t.uid ? `UID ${t.uid.toLocaleString("en-US")}` : "UID unavailable",
          k = r.user_badges,
          A = r.custom_badges,
          $ = k.length > 0 && k[0] && "string" == typeof k[0],
          M = A.length > 0 && "string" == typeof A[0][0],
          T = k.length > 0 && $ || !$ && k.some(e => !0 === e.enabled),
          U = A.length > 0 && M || !M && A.some(e => !0 === e.enabled),
          P = T || U,
          I = n.typewriter_speed ?? 5,
          L = n.typewriter_delete_speed ?? 7,
          z = "unfold" === n.animation || "pop" === n.animation || "fade" === n.animation ? n.animation : "fade",
          F = {
            ...m.username,
            fontSize: m.username.fontSize,
            fontWeight: 700
          },
          D = window.matchMedia?.("(pointer: coarse)").matches,
          G = r.username_effects,
          O = "rgb" === G || "rainbow" === G,
          H = !!G && !O && !["none", "typewriter", "fuzzy", "shuffle", "decrypted", "squiggly", "flicker"].includes(G),
          q = e0().heroTitlePanel,
          V = (0, a.jsxs)("div", {
            className: `${e0().heroStage} ${!b?e0().heroStageSolo:""}`,
            children: [b && (0, a.jsx)("div", {
              className: e0().heroIdentity,
              "data-reveal-part": "hero-identity",
              style: tn(2),
              children: (0, a.jsxs)("div", {
                className: s().avatarWrapper,
                children: [y && (0, a.jsx)("img", {
                  src: g,
                  alt: "",
                  className: s().avatarDecorationLayout4
                }), (0, a.jsx)("div", {
                  className: e0().heroAvatarFrame,
                  "data-reveal-part": "hero-avatar",
                  style: tn(2),
                  children: (0, a.jsx)("img", {
                    src: x,
                    alt: `${f} avatar`,
                    className: e0().heroAvatar
                  })
                })]
              })
            }), (0, a.jsxs)("div", {
              className: e0().heroContent,
              children: [(0, a.jsx)("div", {
                className: q,
                "data-reveal-part": "hero-title",
                style: tn(2),
                children: (0, a.jsxs)("div", {
                  className: e0().heroTitleStack,
                  children: [(0, a.jsxs)("div", {
                    className: e0().heroTitleRow,
                    children: [(0, a.jsx)(W.A, {
                      content: C,
                      offset: 0,
                      pageTooltipStyles: !0,
                      children: "typewriter" === G ? (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("style", {
                          children: `.hero-tw-${u} .Typewriter { font-size: ${F.fontSize}; font-weight: ${F.fontWeight??700}; font-family: ${F.fontFamily??"inherit"}; color: var(--textColor); text-shadow: var(--colorUsernameGlow); }`
                        }), (0, a.jsx)("div", {
                          className: `hero-tw-${u}`,
                          children: (0, a.jsx)(B(), {
                            options: {
                              strings: [f],
                              autoStart: !0,
                              loop: !0,
                              pauseFor: 1e3
                            }
                          })
                        })]
                      }) : "fuzzy" === G || "shuffle" === G || "decrypted" === G || "squiggly" === G || "flicker" === G ? (0, a.jsx)(eN.A, {
                        username: f,
                        usernameEffect: G,
                        fontSize: F.fontSize,
                        fontWeight: F.fontWeight,
                        textColor: r.text_color
                      }) : (0, a.jsx)("h1", {
                        className: O ? s().rainbowName : H ? e0().heroTitleEffects : void 0,
                        style: F,
                        children: f
                      })
                    }), (0, a.jsx)(eC, {
                      value: r.pronouns,
                      className: e0().heroPronouns
                    }), P && "classic" === u && (0, a.jsx)("div", {
                      className: e0().heroBadgeContainerInline,
                      children: (0, a.jsx)(R, {
                        config: r,
                        premiumConfig: n,
                        className: e0().heroBadgeRail,
                        carousel: !0,
                        trackClassName: e0().heroBadgeTrack,
                        groupClassName: e0().heroBadgeGroup
                      })
                    })]
                  }), P && "centered" === u && (0, a.jsx)("div", {
                    className: e0().heroBadgeContainerCentered,
                    children: (0, a.jsx)(R, {
                      config: r,
                      premiumConfig: n,
                      className: e0().heroBadgeRail,
                      carousel: !0,
                      trackClassName: e0().heroBadgeTrack,
                      groupClassName: e0().heroBadgeGroup
                    })
                  })]
                })
              }), j && (0, a.jsx)("div", {
                className: e0().heroDescription,
                style: {
                  ...m.description,
                  ...tn(3)
                },
                "data-reveal-part": "hero-description",
                children: n.typewriter_enabled && 0 !== n.typewriter.length ? (0, a.jsx)(B(), {
                  options: {
                    strings: n.typewriter,
                    autoStart: !0,
                    loop: !0,
                    delay: 600 / I,
                    deleteSpeed: 600 / L,
                    pauseFor: 900
                  }
                }) : r.description
              }), w && (0, a.jsx)("div", {
                className: e0().heroActions,
                "data-reveal-part": "hero-actions",
                style: tn(4),
                children: (0, a.jsx)(X, {
                  socials: r.socials,
                  isMonochrome: r.monochrome,
                  font: n.font,
                  socialGlow: r.social_glow,
                  iconColor: r.icon_color,
                  username: t.username,
                  fontSize: n.font_size,
                  style: {
                    justifyContent: "classic" === u ? "left" : "center",
                    alignItems: "classic" === u ? "flex-start" : "center",
                    marginTop: "classic" === u ? "0" : "30px",
                    width: "classic" === u ? "fit-content" : "100%",
                    maxWidth: "100%"
                  }
                })
              })]
            })]
          });
        return (0, a.jsxs)("div", {
          className: `${e0().heroModule} ${e0().portfolioTopSection}`,
          "data-animation": z,
          "data-hero-style": u,
          children: [n.parallax_animation && !D ? (0, a.jsx)(eX.A, {
            ...e5,
            tiltEnable: !0,
            style: {
              width: "100%",
              position: "relative"
            },
            children: V
          }) : V, (0, a.jsxs)("div", {
            className: e0().heroBottomMeta,
            children: [(0, a.jsx)("div", {
              className: e0().heroBottomMetaItem,
              style: {
                display: N ? "inline-flex" : "none"
              },
              children: (0, a.jsx)(eS, {
                challengeData: t._gpp_ch,
                username: t.username,
                premiumConfig: n,
                views: r.page_views,
                containerBorderRadius: null,
                isUnfold: !1,
                animationStartClass: "",
                isTemplatePreview: o,
                inline: !0
              })
            }), N && _ && (0, a.jsx)("span", {
              className: e0().heroBottomMetaSep,
              children: "|"
            }), _ && (0, a.jsx)(W.A, {
              content: "Location",
              pageTooltipStyles: !0,
              children: (0, a.jsxs)("span", {
                className: e0().heroBottomMetaItem,
                children: [E.A.locationMarker, " ", r.location]
              })
            }), S && (N || _) && (0, a.jsx)("span", {
              className: `${e0().heroBottomMetaSep} ${e0().heroBottomMetaSepOccupation}`,
              children: "|"
            }), S && (0, a.jsx)(ek, {
              children: (0, a.jsxs)("span", {
                className: e0().heroBottomMetaItem,
                children: [E.A.occupation, " ", r.occupation]
              })
            })]
          }), l && (0, a.jsx)(tg, {
            visible: c
          })]
        })
      }

      function tu({
        module: e,
        config: t,
        premiumConfig: r,
        presenceInformation: n,
        userData: i,
        discordBadges: o,
        discordPresenceSettings: l,
        discordLoading: c,
        profileBorderClass: d,
        profileBorderEffect: u,
        profileBorderEffectEnabled: m
      }) {
        let f = e.settings || {},
          p = (Array.isArray(f.cards) ? f.cards.slice(0, 2) : []).filter(e => {
            if (e?.type === "discord_presence") return !0;
            if (e?.type !== "second_tab") return !1;
            let t = tf(e.second_tab_config);
            return t.second_tab_enabled && Object.keys(t.second_tab).length > 0
          }),
          h = Array.isArray(f.tags) ? f.tags.filter(e => "string" == typeof e && e.trim()) : [],
          g = "string" == typeof f.secondary_description ? f.secondary_description : "";
        return (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsxs)("div", {
            className: e0().sectionHeading,
            "data-align": "left",
            "data-reveal-part": "about-root",
            style: tn(1),
            children: [f.title && (0, a.jsx)("h1", {
              children: f.title
            }), f.description && (0, a.jsx)("p", {
              children: f.description
            })]
          }), g && (0, a.jsx)(tw, {
            children: (0, a.jsx)(ta, {
              className: e0().textCard,
              profileBorderClass: d,
              profileBorderEffect: u,
              profileBorderEffectEnabled: m,
              "data-reveal-part": "about-secondary",
              style: tn(2),
              children: (0, a.jsx)("div", {
                className: e0().customContent,
                "data-align": "left",
                "data-link-style": "underline",
                "data-collapsed": "false",
                children: t_(g)
              })
            })
          }), p.length > 0 && (0, a.jsx)("div", {
            className: e0().aboutCards,
            "data-count": p.length,
            children: p.map((e, f) => (0, a.jsx)(ta, {
              className: e0().aboutCard,
              profileBorderClass: d,
              profileBorderEffect: u,
              profileBorderEffectEnabled: m,
              children: (0, a.jsxs)("div", {
                className: e0().aboutCardContent,
                "data-reveal-part": "about-card-content",
                style: tn(4 + f),
                children: [(0, a.jsx)("style", {
                  children: `
                                    .${s().discordActivity} {
                                        width: 100%;
                                        justify-content: space-between;
                                    }`
                }), (0, a.jsx)(ej, {
                  userData: i,
                  config: {
                    ...t,
                    presence: "enabled",
                    discord_presence_settings: l
                  },
                  premiumConfig: r,
                  presenceInformation: n,
                  discordUserBadges: o,
                  discordLoading: c,
                  widgetOverride: function(e) {
                    if (e?.type !== "second_tab") return {
                      ...ew.jW
                    };
                    let t = tf(e.second_tab_config),
                      r = Object.keys(t.second_tab)[0];
                    return r && "discord_presence" !== r ? {
                      type: r,
                      value: t.second_tab[r],
                      clock_face_style: t.clock_face_style,
                      clock_hidden: t.clock_hidden,
                      clock_time_format: t.clock_time_format
                    } : {
                      ...ew.jW
                    }
                  }(e),
                  ignoreGlobalVisibility: !0
                })]
              })
            }, f))
          }), h.length > 0 && (0, a.jsx)("div", {
            className: e0().skillsGrid,
            "data-reveal-part": "about-tags",
            style: tn(3),
            children: h.map((e, r) => (0, a.jsx)(ts, {
              name: e,
              isMonochrome: t.monochrome,
              revealOrder: 4 + r,
              revealPart: "about-tag-item"
            }, e))
          })]
        })
      }

      function tm({
        module: e,
        config: t,
        profileBorderClass: r,
        profileBorderEffect: n,
        profileBorderEffectEnabled: i
      }) {
        let s = e.settings || {},
          o = Array.isArray(s.skills) ? s.skills.filter(e => "string" == typeof e && e.trim()) : [];
        if (!s.title && 0 === o.length) return null;
        let l = Object.keys(to).map(e => ({
          category: e,
          label: to[e] || e,
          skills: o.filter(t => {
            let r, a;
            return r = (0, e1.RU)(t), a = r?.id || t.toLowerCase(), (Object.keys(tl).find(e => tl[e].includes(a)) || "tools") === e
          })
        })).filter(e => e.skills.length > 0);
        return (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsx)("div", {
            "data-reveal-part": "skills-root",
            style: tn(1),
            children: (s.title || s.description) && (0, a.jsxs)("div", {
              className: e0().sectionHeading,
              "data-reveal-part": "skills-heading",
              style: tn(1),
              children: [s.title && (0, a.jsx)("h1", {
                children: s.title
              }), s.description && (0, a.jsx)("p", {
                children: s.description
              })]
            })
          }), o.length > 0 && (0, a.jsx)(ta, {
            className: e0().textCard,
            profileBorderClass: r,
            profileBorderEffect: n,
            profileBorderEffectEnabled: i,
            "data-reveal-part": "skills-card",
            style: tn(2),
            children: (0, a.jsx)("div", {
              className: e0().skillsCategoryGrid,
              "data-reveal-part": "skills-grid",
              style: tn(3),
              children: l.map((e, r) => (0, a.jsxs)("div", {
                className: e0().skillCategoryGroup,
                "data-reveal-part": "skills-group",
                style: tn(4 + r),
                children: [(0, a.jsx)("h2", {
                  children: e.label
                }), (0, a.jsx)("div", {
                  className: e0().skillsGrid,
                  "data-layout": "pills",
                  children: e.skills.map((e, r) => (0, a.jsx)(ts, {
                    name: e,
                    isMonochrome: t.monochrome,
                    revealOrder: 6 + r,
                    revealPart: "skills-pill-item"
                  }, e))
                })]
              }, e.category))
            })
          })]
        })
      }

      function tf(e) {
        let t = e?.second_tab && "object" == typeof e.second_tab ? e.second_tab : {},
          r = Object.keys(t).find(e => e8.has(e)),
          a = r && "string" == typeof t[r] ? t[r].trim() : "",
          n = r && a && function(e, t) {
            if (!e8.has(e)) return !1;
            if ("timezone" === e) try {
              return Intl.DateTimeFormat(void 0, {
                timeZone: t
              }), !0
            } catch {
              return !1
            }
            return "weather" === e ? t.trim().length >= 2 && t.trim().length <= 100 : "apple_music" === e ? !!(0, ed.$1)(e, t) : ({
              youtube: /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/,
              spotify: /^(?:https?:\/\/)?(?:open\.spotify\.com\/)(?:intl-[a-zA-Z]+\/)?(album|track|playlist|show|episode|artist)[\/:].+/,
              discord: /^(?:https?:\/\/)?(?:www\.)?(?:discord\.gg|discord\.com\/invite)\/[a-zA-Z0-9-]+$/,
              telegram: /^(https?:\/\/)?(www\.)?t\.me\/.+$/,
              roblox: /^(https?:\/\/)?(www\.)?roblox\.com\/users\/\d+\/profile$/,
              github: /^(https?:\/\/)?(www\.)?github\.com\/.+$/,
              lastfm: /^(https?:\/\/)?(www\.)?last\.fm\/user\/[a-zA-Z0-9_-]+$/
            })[e]?.test(t) ?? !1
          }(r, a) ? {
            [r]: a
          } : {};
        return {
          second_tab_enabled: e?.second_tab_enabled !== !1,
          second_tab: n,
          clock_face_style: e?.clock_face_style === "light" ? "light" : "dark",
          clock_hidden: e?.clock_hidden === !0,
          clock_time_format: e?.clock_time_format === "12h" ? "12h" : "24h"
        }
      }

      function tp({
        module: e,
        config: t,
        profileBorderClass: r,
        profileBorderEffect: n,
        profileBorderEffectEnabled: i
      }) {
        let s = e.settings || {},
          o = (Array.isArray(s.projects) ? s.projects : []).filter(e => e.name).slice(0, 4);
        return 0 === o.length ? null : (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsx)("div", {
            className: e0().sectionHeading,
            "data-reveal-part": "projects-root",
            style: tn(1),
            children: (0, a.jsx)("h1", {
              children: s.title || "Featured projects"
            })
          }), (0, a.jsx)("div", {
            className: e0().projectGrid,
            "data-count": o.length,
            "data-reveal-part": "projects-grid",
            style: tn(2),
            children: o.map((e, s) => {
              let o = tv(e.link),
                l = function(e) {
                  let t = tv(e);
                  if (!t) return "";
                  try {
                    let e = new URL(t);
                    return e6.has(e.host) ? e.href : ""
                  } catch {
                    return ""
                  }
                }(e.image),
                c = !!o,
                d = (0, a.jsxs)(a.Fragment, {
                  children: [l && (0, a.jsx)("div", {
                    className: e0().projectImage,
                    style: {
                      backgroundImage: `url("${l}")`
                    }
                  }), (0, a.jsx)("div", {
                    className: e0().projectScrim
                  }), Array.isArray(e.tags) && e.tags.length > 0 && (0, a.jsx)("div", {
                    className: e0().projectTags,
                    children: e.tags.slice(0, 4).map(e => (0, a.jsxs)("span", {
                      className: e0().projectTagPill,
                      children: [(0, a.jsx)(tc, {
                        tag: e,
                        isMonochrome: t.monochrome
                      }), e]
                    }, e))
                  }), (0, a.jsxs)("div", {
                    className: e0().projectContent,
                    children: [(0, a.jsx)("h2", {
                      children: e.name
                    }), e.description && (0, a.jsx)("p", {
                      children: e.description
                    })]
                  }), c && (0, a.jsx)("div", {
                    className: e0().projectVisit,
                    children: "Visit"
                  })]
                });
              return (0, a.jsx)(tw, {
                children: (0, a.jsx)(ta, {
                  as: c ? "a" : "div",
                  className: e0().projectCard,
                  href: o || void 0,
                  target: c ? "_blank" : void 0,
                  rel: c ? "nofollow ugc noopener noreferrer" : void 0,
                  "data-project-index": s,
                  "data-tag-position": "top_left",
                  "data-text-align": "bottom_left",
                  "data-hover": "visit_overlay",
                  "data-reveal-part": "project-card-item",
                  profileBorderClass: r,
                  profileBorderEffect: n,
                  profileBorderEffectEnabled: i,
                  style: tn(3 + s),
                  children: d
                })
              }, s)
            })
          })]
        })
      }

      function th({
        module: e,
        animation: t,
        profileBorderClass: r,
        profileBorderEffect: i,
        profileBorderEffectEnabled: s
      }) {
        let o = e.settings || {},
          [l, c] = (0, n.useState)(!1),
          [d, u] = (0, n.useState)(!1),
          [m, f] = (0, n.useState)(!1),
          [p, h] = (0, n.useState)(0),
          [g, x] = (0, n.useState)(0),
          v = (0, n.useRef)(null),
          y = (0, n.useRef)(null),
          b = "string" == typeof o.content ? o.content : "",
          w = ["center", "right"].includes(o.text_alignment) ? o.text_alignment : "left",
          j = "unfold" === t || "pop" === t || "fade" === t ? t : "fade";
        if ((0, n.useEffect)(() => {
            if (!v.current) {
              f(!1), h(0), x(0);
              return
            }
            let e = v.current,
              t = () => {
                let t = window.getComputedStyle(e),
                  r = 9 * (parseFloat(t.lineHeight) || 20) + 8 * (parseFloat(t.rowGap || t.gap) || 0),
                  a = e.scrollHeight;
                h(r), x(a), f(a > r + 4)
              };
            t();
            let r = new ResizeObserver(t);
            return r.observe(e), window.addEventListener("resize", t), () => {
              r.disconnect(), window.removeEventListener("resize", t)
            }
          }, [b, w]), (0, n.useEffect)(() => () => {
            null !== y.current && (window.clearTimeout(y.current), y.current = null)
          }, []), !o.title && !b) return null;
        let _ = Math.max(g, p + 1),
          S = m ? l ? _ : p : void 0;
        return (0, a.jsxs)(a.Fragment, {
          children: [o.title && (0, a.jsx)("div", {
            className: e0().sectionHeading,
            "data-reveal-part": "custom-root",
            style: tn(1),
            children: o.title && (0, a.jsx)("h1", {
              children: o.title
            })
          }), b && (0, a.jsx)(tw, {
            children: (0, a.jsxs)(ta, {
              className: e0().textCard,
              profileBorderClass: r,
              profileBorderEffect: i,
              profileBorderEffectEnabled: s,
              "data-reveal-part": "custom-body",
              style: tn(2),
              children: [(0, a.jsx)("div", {
                ref: v,
                className: e0().customContent,
                "data-align": w,
                "data-link-style": "pill",
                "data-collapsible": m ? "true" : "false",
                "data-collapsed": m && !l ? "true" : "false",
                "data-interaction-animation": j,
                "data-toggle-active": d ? "true" : "false",
                style: {
                  "--customCollapsedMaxHeight": `${p}px`,
                  "--customExpandedMaxHeight": `${_}px`,
                  ..."number" == typeof S ? {
                    "--customContentMaxHeight": `${S}px`
                  } : {}
                },
                children: t_(b)
              }), m && (0, a.jsx)("button", {
                type: "button",
                className: e0().readMoreButton,
                onClick: () => {
                  c(e => !e), u(!1), window.requestAnimationFrame(() => {
                    u(!0), null !== y.current && window.clearTimeout(y.current), y.current = window.setTimeout(() => {
                      u(!1), y.current = null
                    }, "unfold" === j ? 700 : "pop" === j ? 520 : 560)
                  })
                },
                "data-reveal-part": "custom-read-more",
                "data-animation": j,
                "data-toggle-active": d ? "true" : "false",
                style: tn(3),
                children: l ? "Show less" : "Read more"
              })]
            })
          })]
        })
      }

      function tg({
        visible: e
      }) {
        return (0, a.jsxs)("button", {
          type: "button",
          className: e0().scrollIndicator,
          "data-visible": e ? "true" : "false",
          onClick: e => {
            e.preventDefault(), window.dispatchEvent(new CustomEvent(e4, {
              detail: {
                targetIndex: 1
              }
            }))
          },
          "data-reveal-part": "scroll-indicator",
          style: tn(6),
          children: [(0, a.jsx)("strong", {
            children: "Scroll for more"
          }), E.A.arrowDown]
        })
      }

      function tx({
        mode: e,
        sectionCount: t,
        progress: r
      }) {
        if ("none" === e || t <= 1) return null;
        if ("dots" === e) {
          let e = Math.min(t - 1, Math.round(r * (t - 1)));
          return (0, a.jsx)("div", {
            className: e0().scrollProgressDots,
            children: Array.from({
              length: t
            }).map((t, r) => (0, a.jsx)("span", {
              "data-active": r === e ? "true" : "false"
            }, r))
          })
        }
        return (0, a.jsx)("div", {
          className: e0().scrollProgressBar,
          children: (0, a.jsx)("span", {
            style: {
              transform: `scaleX(${r})`
            }
          })
        })
      }

      function tv(e) {
        if ("string" != typeof e || !e.trim()) return "";
        try {
          let t = new URL(e.trim());
          return "http:" === t.protocol || "https:" === t.protocol ? t.href : ""
        } catch {
          return ""
        }
      }

      function ty(e) {
        if ("string" != typeof e || !e.trim()) return "";
        try {
          let t = new URL(e.trim());
          return "http:" === t.protocol || "https:" === t.protocol || "mailto:" === t.protocol ? t.href : ""
        } catch {
          return ""
        }
      }

      function tb({
        url: e,
        type: t = "link",
        onClose: r
      }) {
        let n = "email" === t,
          i = n ? e.replace(/^mailto:/i, "") : e;
        return (0, a.jsx)(q.A, {
          opened: !0,
          title: n ? "Open email app" : "Leaving guns.lol",
          onClose: r,
          centered: !0,
          size: "380px",
          children: (0, a.jsxs)("div", {
            className: s().customUrlWarning,
            children: [(0, a.jsx)("h1", {
              children: n ? "Email address" : "External link"
            }), (0, a.jsx)("span", {
              children: i
            }), (0, a.jsxs)("div", {
              className: s().modalButtons,
              children: [(0, a.jsx)("button", {
                type: "button",
                onClick: r,
                children: "Cancel"
              }), (0, a.jsx)("a", {
                href: e,
                target: n ? void 0 : "_blank",
                rel: n ? void 0 : "nofollow ugc noopener noreferrer",
                onClick: r,
                children: n ? "Email" : "Visit"
              })]
            })]
          })
        })
      }

      function tw({
        children: e
      }) {
        let [t, r] = (0, n.useState)(null);
        return (0, a.jsxs)("div", {
          onClick: e => {
            let t = e.target.closest("a[href]");
            if (!t) return;
            let a = ty(t.getAttribute("href") || "");
            if (!a) {
              e.preventDefault(), e.stopPropagation();
              return
            }
            if (a.startsWith("mailto:")) {
              e.preventDefault(), e.stopPropagation(), r({
                url: a,
                type: "email"
              });
              return
            }
            let n = tv(a);
            n && (e.preventDefault(), e.stopPropagation(), r({
              url: n,
              type: "link"
            }))
          },
          style: {
            display: "contents"
          },
          children: [e, t && (0, a.jsx)(tb, {
            url: t.url,
            type: t.type,
            onClose: () => r(null)
          })]
        })
      }

      function tj(e) {
        let t, r = [],
          n = /(\[([^\]]+)\]\(([^\s<>")]+)\)|\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|(https?:\/\/[^\s<>"]+)|(mailto:[^\s<>"]+)|([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}))/gi,
          i = 0;
        for (; null !== (t = n.exec(e));) {
          if (t.index > i && r.push(e.slice(i, t.index)), void 0 !== t[2] && void 0 !== t[3]) {
            let e = ty(t[3]),
              n = e.startsWith("http://") || e.startsWith("https://");
            r.push((0, a.jsx)("a", {
              href: e,
              target: n ? "_blank" : void 0,
              rel: n ? "nofollow ugc noopener noreferrer" : void 0,
              children: t[2]
            }, t.index))
          } else if (void 0 !== t[4]) r.push((0, a.jsx)("strong", {
            children: t[4]
          }, t.index));
          else if (void 0 !== t[5]) r.push((0, a.jsx)("em", {
            children: t[5]
          }, t.index));
          else if (void 0 !== t[6]) r.push((0, a.jsx)("code", {
            children: t[6]
          }, t.index));
          else if (void 0 !== t[7]) r.push((0, a.jsx)("a", {
            href: tv(t[7]),
            target: "_blank",
            rel: "nofollow ugc noopener noreferrer",
            children: t[7]
          }, t.index));
          else if (void 0 !== t[8]) {
            let e = ty(t[8]);
            r.push((0, a.jsx)("a", {
              href: e,
              children: e.replace(/^mailto:/i, "")
            }, t.index))
          } else if (void 0 !== t[9]) {
            let e = t[9],
              n = ty(`mailto:${e}`);
            r.push((0, a.jsx)("a", {
              href: n,
              children: e
            }, t.index))
          }
          i = t.index + t[0].length
        }
        return i < e.length && r.push(e.slice(i)), r.length > 0 ? r : [e]
      }

      function t_(e) {
        let t = e.split("\n"),
          r = [],
          n = [],
          i = e => {
            0 !== n.length && (r.push((0, a.jsx)("ul", {
              children: n.map((e, t) => (0, a.jsx)("li", {
                children: tj(e)
              }, t))
            }, e)), n = [])
          };
        return t.forEach((e, t) => {
          e.startsWith("- ") || e.startsWith("• ") ? n.push(e.slice(2)) : (i(`list-${t}`), e.startsWith("### ")) ? r.push((0, a.jsx)("h3", {
            children: tj(e.slice(4))
          }, t)) : e.startsWith("## ") ? r.push((0, a.jsx)("h2", {
            children: tj(e.slice(3))
          }, t)) : e.startsWith("# ") ? r.push((0, a.jsx)("h1", {
            children: tj(e.slice(2))
          }, t)) : e.startsWith("> ") ? r.push((0, a.jsx)("blockquote", {
            children: tj(e.slice(2))
          }, t)) : "" === e.trim() ? r.push((0, a.jsx)("br", {}, t)) : r.push((0, a.jsx)("p", {
            children: tj(e)
          }, t))
        }), i("list-end"), r
      }

      function tS() {
        let e = (0, O.kj)(),
          t = "guns_promo_seen_v1",
          [r, i] = (0, n.useState)(!1),
          [o, l] = (0, n.useState)(!1),
          [c, d] = (0, n.useState)(!1),
          u = (0, n.useRef)(null),
          m = (0, n.useRef)(null);
        (0, n.useEffect)(() => {
          let e = () => d(window.innerWidth <= 540);
          return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
        }, []);
        let f = () => {
          try {
            localStorage.setItem(t, JSON.stringify({
              ts: Date.now()
            }))
          } catch {}
        };
        (0, n.useEffect)(() => {
          if (!(() => {
              try {
                let e = localStorage.getItem(t);
                if (!e) return !1;
                let {
                  ts: r
                } = JSON.parse(e);
                return Date.now() - r < 6912e5
              } catch {
                return !1
              }
            })()) return u.current = window.setTimeout(() => {
            i(!0), m.current = window.setTimeout(() => p(), 15e3)
          }, 2500), () => {
            u.current && clearTimeout(u.current), m.current && clearTimeout(m.current)
          }
        }, []);
        let p = () => {
          o || (l(!0), f(), setTimeout(() => {
            i(!1), l(!1)
          }, 300))
        };
        return r || o ? (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsx)("div", {
            className: `${s().promoOverlay} ${o?s().fadeOut:""}`
          }), (0, a.jsxs)("div", {
            className: `${s().promoBubble} ${o?s().bubbleOut:""}`,
            children: [(0, a.jsx)("img", {
              src: "https://assets.guns.lol/guns_logo_no_background_cropped_xmas.png",
              className: s().promoLogo
            }), (0, a.jsxs)("a", {
              href: "https://guns.lol/register?ref=promo_bubble",
              target: "_blank",
              onClick: f,
              className: s().promoLink,
              children: [(0, a.jsx)("span", {
                className: s().promoTitle,
                children: e("userpage.promo_bubble.title")
              }), (0, a.jsx)("span", {
                className: s().promoSub,
                children: e(c ? "userpage.promo_bubble.cta.mobile" : "userpage.promo_bubble.cta.desktop")
              })]
            }), (0, a.jsx)("button", {
              className: s().promoClose,
              onClick: p,
              children: "✕"
            })]
          })]
        }) : null
      }
      var tN = r(45941);

      function tC({
        templateInfo: e,
        templateAuthorName: t,
        templateData: r,
        textColor: n
      }) {
        let i = (0, O.kj)(),
          o = i("userpage.template_preview.login_to_preview");
        return (0, a.jsxs)("div", {
          className: s().templatePreviewContainer,
          style: {
            backgroundColor: "var(--templatePreviewContainerBackground)"
          },
          children: [(0, a.jsx)("style", {
            children: `
                    @media (max-width: 600px) {
                        .${s().volumeButton} {
                            display: none;
                        }
                    }
                `
          }), r.error ? (0, a.jsx)("span", {
            className: s().templatePreviewMessage,
            style: {
              color: n
            },
            children: r.error.toLowerCase().includes("unauthorized") ? o : r.error
          }) : e ? (0, a.jsxs)(a.Fragment, {
            children: [e.image && (0, a.jsx)("img", {
              className: s().templatePreviewImage,
              src: e.image,
              alt: "Preview",
              loading: "lazy"
            }), (0, a.jsxs)("div", {
              className: s().templatePreviewDetails,
              children: [(0, a.jsx)("span", {
                className: s().templatePreviewLabel,
                children: i("userpage.template_preview.template_preview")
              }), (0, a.jsx)("span", {
                className: s().templatePreviewName,
                children: e.name
              }), t && (0, a.jsx)("span", {
                className: s().templatePreviewAuthor,
                children: i("userpage.template_preview.template_author", {
                  author: t
                })
              })]
            }), (0, a.jsx)("a", {
              className: s().templatePreviewLink,
              href: `/templates/${r.isUnlisted?"u/":""}${r.templateId}`,
              target: "_blank",
              rel: "noreferrer",
              children: i("userpage.template_preview.show_template")
            })]
          }) : (0, a.jsx)("span", {
            className: s().templatePreviewMessage,
            style: {
              color: n
            },
            children: i("userpage.template_preview.loading_template")
          })]
        })
      }
      var tk = r(51047),
        tA = r.n(tk);
      let t$ = e => new(eW())().splitGraphemes(e),
        tM = (e, t) => {
          let r = parseInt(e = e.replace(/^#/, ""), 16),
            a = Math.max(0, Math.min(1, t));
          return `rgba(${r>>16&255}, ${r>>8&255}, ${255&r}, ${a})`
        };

      function tT() {
        let e = navigator.userAgent.toLowerCase();
        return /mobile|iphone|ipod|android.*mobile/.test(e) ? "mobile" : /ipad|tablet|android(?!.*mobile)/.test(e) ? "tablet" : "desktop"
      }
      async function tE(e, t, r) {
        if (r) return;
        let a = await fetch("https://guns.lol/api/analytics/click", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              username: e,
              linkId: t,
              referrer: document.referrer,
              deviceType: tT()
            })
          }),
          n = await a.json();
        n.error && console.error("Error recording analytics:", n.error)
      }
      let tU = {
        "Discord Staff": "https://cdn.discordapp.com/badge-icons/5e74e9b61934fc1f67c65515d1f7e60d.png",
        "Partnered Server Owner": "https://cdn.discordapp.com/badge-icons/3f9748e53446a137a052f3454e2de41e.png",
        "Moderator Programs Alumni": "https://cdn.discordapp.com/badge-icons/fee1624003e2fee35cb398e125dc479b.png",
        "HypeSquad Events Member": "https://cdn.discordapp.com/badge-icons/bf01d1073931f921909045f3a39fd264.png",
        "HypeSquad Bravery": "https://cdn.discordapp.com/badge-icons/8a88d63823d8a71cd5e390baa45efa02.png",
        "HypeSquad Brilliance": "https://cdn.discordapp.com/badge-icons/011940fd013da3f7fb926e4a1cd2e618.png",
        "HypeSquad Balance": "https://cdn.discordapp.com/badge-icons/3aa41de486fa12454c3761e8e223442e.png",
        "Bug Hunter Level 1": "https://cdn.discordapp.com/badge-icons/2717692c7dca7289b35297368a940dd0.png",
        "Bug Hunter Level 2": "https://cdn.discordapp.com/badge-icons/848f79194d4be5ff5f81505cbd0ce1e6.png",
        "Active Developer": "https://cdn.discordapp.com/badge-icons/6bdc42827a38498929a4920da12695d9.png",
        "Early Verified Bot Developer": "https://cdn.discordapp.com/badge-icons/6df5892e0f35b051f8b61eace34f4967.png",
        "Early Nitro Supporter": "https://cdn.discordapp.com/badge-icons/7060786766c9c840eb3019e725d2b358.png",
        "Early Supporter": "https://cdn.discordapp.com/badge-icons/7060786766c9c840eb3019e725d2b358.png",
        "Discord Nitro": "https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png",
        "Server Booster": "https://cdn.discordapp.com/badge-icons/72bed924410c304dbe3d00a6e593ff59.png"
      };

      function tP({
        data: e
      }) {
        let t, r = (0, eY.useRouter)(),
          i = (0, eY.useSearchParams)(),
          [l, d] = (0, n.useState)({
            templatePreview: !1,
            templateId: "",
            error: null,
            isUnlisted: !1,
            templateInfo: null,
            previewDiscord: null
          }),
          [m, p] = (0, n.useState)({}),
          [h, g] = (0, n.useState)(!1),
          x = !!(e?.deletion?.scheduledForDeletion && !e?.deletion?.banDeletion),
          y = decodeURIComponent((0, eY.useParams)().username),
          [b, w] = (0, n.useState)(!1),
          [j, _] = (0, n.useState)({
            volume: 100,
            muted: !1
          }),
          S = e.config?.premium?.metadata?.favicon;
        e.alias && e.redirect && (0, eY.redirect)(e.redirect);
        let [N, C] = (0, n.useState)(e.config ?? tN.hR), [k, A] = (0, n.useState)(N.premium), [$, M] = (0, n.useState)({
          playing: !1,
          currentTime: 0,
          duration: 0,
          ref: null
        }), [P, I] = (0, n.useState)({
          url: "",
          title: "",
          cover: "",
          id: ""
        }), [L, B] = (0, n.useState)(!1), z = (0, n.useRef)(null), W = (0, n.useRef)(null), R = (0, n.useRef)(null), F = (0, n.useRef)(null), D = (0, n.useRef)(null), G = v({
          font: k.font,
          fontSize: k.font_size
        }), O = l.templatePreview ? l.previewDiscord : e.discord, H = l.templatePreview ? {
          ...e,
          discord: O
        } : e, q = N.user_badges, V = O?.user_badges ? q.includes("server_booster") || q.find(e => "server_booster" === e.name) ? [...O.user_badges, "Server Booster"] : O.user_badges : [], Y = O ? {
          id: K(O.id),
          username: O.username,
          user_badges: O.user_badges || []
        } : null, X = "portfolio" === k.layout && Array.isArray(k.portfolio_modules) && k.portfolio_modules.some(e => e?.type === "about" && !1 !== e.visible && Array.isArray(e.settings?.cards) && e.settings.cards.slice(0, 2).some(e => e?.type === "discord_presence")), Z = N.text_color, J = k.border_opacity ?? .3, ee = tM(k.border_color, J), et = k.border_style ?? "static", er = "dashed" === et ? "dashed" : "solid", ea = `${k.border_width}px ${er} ${ee}`, en = `2px solid ${tM(k.border_color,J)}`, ei = ["shimmer", "pulse"].includes(et) ? et : null, eo = k.border_enabled && !!ei, el = eo ? s().shimmerProfileBorder : "", ec = Q(m), ed = N.use_discord_avatar && O ? ec.avatar : N.avatar, eu = "simplistic" === k.layout ? {
          justifyContent: "initial"
        } : "sleek" === k.layout && ed ? {
          paddingTop: "100px"
        } : {}, em = (0, ew.oO)(k) ?? void 0, ef = t => e.premium || !(0, ew.BT)((0, ew.Pp)(t).type), ep = "enabled" === N.presence && ef(N.profile_widget), eh = !!em && ef(em), eg = "portfolio" === k.layout ? k.portfolio_border_radius ?? k.border_radius : k.border_radius, ex = {
          "--presenceUsernameColor": Z,
          "--presenceStatusColor": tM(Z, .7),
          "--presenceContainerBackground": N.swap_colors ? tM(N.color, .2) : tM(Z, .07),
          "--presenceContainerBorder": N.swap_colors ? `2px solid ${tM(N.color,.1)}` : `2px solid ${tM(Z,.05)}`,
          "--discordServerMembers": tM(Z, .6),
          "--secondTabBackground": N.swap_colors ? tM(N.color, .2) : tM(Z, .07),
          "--secondTabBorder": N.swap_colors ? `2px solid ${tM(N.color,.1)}` : `2px solid ${tM(Z,.05)}`,
          "--discordMissingIcon": tM(Z, .25),
          "--modernLayoutSeperator": tM(Z, .12),
          "--modernLayoutSeperatorBorder": tM(Z, .12),
          "--discordAvatarBorder": `2px solid ${tM(N.color,.15)}`,
          "--badgeContainerBackground": N.swap_colors ? tM(N.color, .2) : tM(Z, .08),
          "--badgeContainerBorder": `2px solid ${tM(N.swap_colors?N.color:Z,.04)}`,
          "--userBadge": {
            default: "20.5px",
            modern: "18px",
            simplistic: "20.5px",
            sleek: "20px",
            portfolio: "20px"
          } [k.layout],
          "--textColor": Z,
          "--textColorDarker": tM(Z, .5),
          "--iconColor": N.icon_color,
          "--backgroundColor": N.bg_color,
          "--joinStatus": tM(Z, .65),
          "--audioPlayerBar": tM(Z, .35),
          "--avatarBorder": k.border_enabled ? en : `2px solid ${tM(N.color,.4)}`,
          "--containerColor": tM(N.color, N.opacity),
          "--containerBlur": `${N.blur}px`,
          "--containerGradient": N.profile_gradient && `linear-gradient(25deg, ${tM(N.gradient_1,N.opacity)}, ${tM(N.gradient_2,N.opacity)})`,
          "--containerBackgroundImage": N.profile_gradient && `linear-gradient(25deg, ${tM(N.gradient_1,N.opacity)}, ${tM(N.gradient_2,N.opacity)})`,
          "--containerBorder": k.border_enabled && (eo ? "none" : ea),
          "--containerBackgroundClip": "border-box",
          "--containerBackgroundOrigin": "border-box",
          "--profileBorderWidth": `${k.border_width}px`,
          "--profileBorderColor": ee,
          "--containerRadius": `${eg}px`,
          "--portfolioAvatarRadius": "portfolio" === k.layout ? `${k.portfolio_avatar_radius??100}px` : void 0,
          "--containerWidth": {
            default: "40rem",
            modern: "44rem",
            simplistic: "35.5rem",
            sleek: "40rem",
            portfolio: "64rem"
          } [k.layout],
          "--containerPadding": {
            default: "35px 15px",
            modern: "26px",
            simplistic: "35px 15px",
            sleek: "25px",
            portfolio: "26px"
          } [k.layout],
          "--volumeBackgroundcolor": tM(N.color, 0 !== N.opacity ? N.opacity : .2),
          "--volumeBorder": `2px solid ${tM(N.color,0!==N.opacity?N.opacity-.1*N.opacity:.05)}`,
          "--colorUsernameGlow": N.username_glow && `0px 0px 16.5px ${Z}`,
          "--usernamePrism": "prism" === N.username_effects ? '""' : void 0,
          "--usernameEffects": "prism" === (t = N.username_effects) ? "url(https://assets.guns.lol/sparkle_white.gif)" : !t || ["rgb", "rainbow", "none", "typewriter", "fuzzy", "shuffle", "decrypted", "squiggly", "flicker"].includes(t) ? void 0 : `url(https://assets.guns.lol/${t.startsWith("sparkle_")?t:`sparkle_${t}`}.gif)`,
          "--buttonBackground": tM(Z, .22),
          "--buttonBorder": `2px solid ${tM(Z,.12)}`,
          "--buttonRadius": `${k.button_border_radius}px`,
          "--buttonAlign": k.text_align,
          "--buttonBackgroundHover": tM(Z, .32),
          "--buttonBorderHover": `2px solid ${tM(Z,.25)}`,
          "--buttonUrlColor": tM(Z, .65),
          "--buttonShadow": k.button_shadow && `${tM(Z,.22)} 0px 0px 15px`,
          "--profileViewsContainerBorder": `2px solid ${ee}`,
          "--templatePreviewContainerBackground": tM(N.color, .4),
          "--platformTextColor": tM(Z, .4),
          "--secondTabWidgetDescription": tM(Z, .6),
          "--audioIconBackground": tM(Z, .2),
          "--progessBarFull": tM(Z, .3),
          "--progessBarPlaying": Z,
          "--controlButtonsOther": tM(Z, .5),
          "--controlButtonPlaying": Z,
          "--controlTextColor": tM(Z, .7),
          "--modernLayoutBottomLeftDivider": tM(Z, .14),
          "--sleekLayoutTopRightDivider": tM(Z, .14)
        }, ev = e.premium ? "unfold" === k.animation ? s().unfoldStart : "fade" === k.animation ? s().fadeUpStart : "pop" === k.animation ? s().scaleFadeStart : s().fadeUpStart : s().fadeUpStart, ey = e.premium ? "unfold" === k.animation ? s().unfold : "fade" === k.animation ? s().fadeUp : "pop" === k.animation ? s().scaleFade : s().fadeUp : s().fadeUp, eb = {
          modern: `${s().userContainer} ${ev} ${el}`,
          default: `${s().userContainer} ${ev} ${el}`,
          simplistic: `${s().userContainerLayout3} ${ev}`,
          sleek: `${s().userContainerLayout4} ${ev} ${el}`,
          portfolio: `${s().userContainer} ${ev} ${el}`
        }, e_ = l.templateInfo, eC = e_?.user_information?.username;
        (0, n.useEffect)(() => {
          var t;
          let r, a;
          e.success && !e.ban && N.animated_title && (t = "" !== N.display_name ? N.display_name : e.username, r = 0, a = !0, setInterval(() => {
            r === t.length && (a = !1), 0 === r && (a = !0);
            let e = 0 === (r = a ? r + 1 : r - 1) ? "" : t.slice(0, r);
            document.title = "@" + e
          }, 380));
          let n = [],
            i = (e, t) => {
              n.push(window.setTimeout(e, t))
            };
          if (!e$ && !eU(N.url))
            if (ey === s().fadeUp) i(() => {
              R.current && R.current.classList.add(s().fadeUp), F.current && F.current?.classList.add(s().fadeUp), D.current?.querySelectorAll(`.${s().fadeUpStart}`).forEach(e => {
                e.classList.add(s().fadeUp)
              }), B(!0)
            }, 350);
            else if (ey === s().unfold) {
            let e = document.querySelectorAll(`.${s().unfoldStart}`);
            e.forEach((e, t) => {
              i(() => {
                e.classList.add(s().unfold)
              }, 300 * t)
            }), i(() => B(!0), 300 * e.length)
          } else ey === s().scaleFade && i(() => {
            R.current && R.current.classList.add(s().scaleFade), F.current && F.current?.classList.add(s().scaleFade), D.current && D.current?.classList.add(s().scaleFade), D.current?.querySelectorAll(`.${s().scaleFadeStart}`).forEach(e => {
              e.classList.add(s().scaleFade)
            }), B(!0)
          }, 350);
          return () => n.forEach(e => window.clearTimeout(e))
        }, [i, N]), (0, n.useEffect)(() => {
          let e = navigator.userAgent.toLowerCase();
          w(/iphone|ipod|android.*mobile|windows phone|blackberry|bb10/.test(e) || /ipad|tablet|android(?!.*mobile)/.test(e) || navigator.maxTouchPoints > 1 && /macintosh/.test(e))
        }, []);
        let ek = "string" == typeof N.audio,
          [e$, eT] = (0, n.useState)(ek ? "" !== N.audio : N.audio.length > 0),
          eE = () => {
            let e = !j.muted,
              t = $.ref;
            0 === j.volume && j.muted ? (_({
              ...j,
              muted: !1,
              volume: 100
            }), t && (t.muted = !1, t.volume = .25), !e$ && z.current && (z.current.muted = !1, z.current.volume = .25)) : (_({
              ...j,
              muted: e
            }), t && (t.muted = e, e || (t.volume = j.volume / 100 * .25)), !e$ && z.current && (z.current.muted = e, e || (z.current.volume = j.volume / 100 * .25)))
          },
          eU = e => {
            for (let t of [".mp4", ".mov", ".avi", ".m4v", ".webm", ".mkv"])
              if (e.endsWith(t)) return !0;
            return !1
          };
        return (0, n.useEffect)(() => {
          let t = i.get("templatePreview"),
            a = i.get("unlisted") || "false",
            n = i.get("templateId");
          t && !n || !t && n ? r.push(`/${y}`) : "true" === t && n ? (async () => {
            try {
              let t = await fetch(`https://guns.lol/api/users/templatePreview/${n}?unlisted=${a}`, {
                  method: "POST"
                }),
                r = await t.json(),
                i = r.error ? null : {
                  id: r.id,
                  name: r.name,
                  image: r.image,
                  premium_only: r.premium_only,
                  favorites: r.favorites,
                  times_used: r.times_used,
                  timestamp: r.timestamp,
                  tags: r.tags,
                  user_information: r.user_information
                };
              if (d({
                  templatePreview: !0,
                  templateId: String(n),
                  error: r.error ?? null,
                  isUnlisted: "true" === a,
                  templateInfo: i,
                  previewDiscord: r.preview_discord ?? null
                }), r.error) return;
              let s = r.config || {},
                o = r.premium || {};
              C(e => ({
                ...e,
                ...s
              })), e.premium && Object.keys(o).length > 0 && A(e => ({
                ...e,
                ...o
              }));
              let l = s?.audio;
              "string" == typeof l ? eT("" !== l) : Array.isArray(l) && eT(l.length > 0)
            } catch (e) {
              console.error("Error fetching template preview:", e), d({
                templatePreview: !0,
                templateId: n || "",
                error: "Unable to load template preview.",
                isUnlisted: "true" === a,
                templateInfo: null,
                previewDiscord: null
              })
            }
          })() : d(e => e.templatePreview ? {
            templatePreview: !1,
            templateId: "",
            error: null,
            isUnlisted: !1,
            templateInfo: null,
            previewDiscord: null
          } : e)
        }, [i, r, y, e.premium]), (0, n.useEffect)(() => {
          let t = new AbortController,
            r = async e => {
              let r = K(O?.id);
              if (!r) return void g(!1);
              try {
                let a = await fetch("https://guns.lol/api/service/discord", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                      type: e,
                      discordId: r,
                      fallbackIdentity: Y
                    }),
                    signal: t.signal
                  }),
                  n = await a.json();
                a.ok ? p(n) : console.error(`Error fetching Discord ${e}:`, n.error)
              } catch (r) {
                t.signal.aborted || console.error(`Error fetching Discord ${e}:`, r)
              } finally {
                t.signal.aborted || g(!1)
              }
            };
          return O && ("enabled" === N.presence || X) && !e.ban && e.verified ? (p({}), g(!0), r("presence")) : O && N.use_discord_avatar && !e.ban && e.verified ? r("avatar") : (p({}), g(!1)), () => t.abort()
        }, [O?.id, O?.username, N.presence, N.use_discord_avatar, X, e.ban, e.verified]), (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsx)("style", {
            children: `
                html {
                   direction: ltr;    
                }
                `
          }), S && "" !== S && (0, a.jsx)("link", {
            rel: "icon",
            href: S,
            sizes: "any"
          }), e.success && !e.ban && e.verified && !x ? (0, a.jsxs)(a.Fragment, {
            children: [!e.premium && !l.templatePreview && (0, a.jsx)(tS, {}), (0, a.jsx)(o, {
              backgroundUrl: N.url,
              audio: N.audio,
              shuffleAudios: N.shuffle_audios,
              videoTagRef: z,
              audioTagRef: W,
              audioData: P,
              setAudioData: I
            }), (e$ || eU(N.url)) && (0, a.jsx)(c, {
              videoTagRef: z,
              audioTagRef: W,
              clickToEnterText: "" === k.page_enter_text ? "click to enter..." : k.page_enter_text,
              clickToEnterSubtitle: k.page_enter_subtitle,
              clickToEnterIcon: k.page_enter_icon,
              userFont: G,
              userContainerRef: R,
              animationClass: ey,
              setAudioPlayer: M,
              audioContainerRef: F,
              discordWidgetRef: D,
              onEnter: () => B(!0)
            }), (0, a.jsx)(u, {
              enabled: !!e.premium && "none" !== k.click_sound,
              soundKey: k.click_sound || "none",
              customUrl: k.click_sound_custom_url || ""
            }), (0, a.jsx)(f, {
              enabled: !!e.premium && !!k.click_animation && "none" !== k.click_animation,
              effect: k.click_animation || "none",
              color: k.effects_color || "#7e2c8b",
              natural: !!k.click_animation_default_colors,
              size: k.click_animation_size ?? 1
            }), (0, a.jsx)("div", {
              className: s().backgroundColor,
              style: {
                backgroundColor: N.bg_color
              }
            }), (0, a.jsx)(T, {
              backgroundEffects: N.background_effects,
              backgroundEffectsColor: N.background_effects_color,
              cursorEffects: k.cursor_effects,
              cursorEffectsColor: k.effects_color,
              textColor: Z,
              backgroundColor: N.bg_color,
              cursorUrl: N.custom_cursor
            }), (0, a.jsx)(U.A, {
              font: k.font,
              letterSpacing: k.font_letter_spacing
            }), (0, a.jsxs)("div", {
              style: ex,
              children: [N.volume_control && (eU(N.url) || e$) && !b && (0, a.jsxs)("div", {
                className: s().volumeButton,
                style: {
                  zIndex: "portfolio" === k.layout ? "2" : "1"
                },
                children: [j.muted ? (0, a.jsx)("span", {
                  onClick: eE,
                  children: E.A.muted
                }) : (0, a.jsx)("span", {
                  onClick: eE,
                  children: E.A.unmuted
                }), (0, a.jsxs)("div", {
                  className: s().volumeSlider,
                  children: [(0, a.jsx)("style", {
                    children: `
                                        .${tA().tooltip} {
                                            display: none!important;
                                        }
                                        .${tA().track} {
                                                background: var(--textColorDarker);
                                            }
                                        .${tA().progress} {
                                            background-color: var(--textColor)
                                        }
                                        .${tA().thumb} {
                                            display: none!important;
                                        }
                                        .${tA().sliderShell} {
                                            padding: 0!important;
                                            --touch-target-height: 0px!important;
                                        }
                                        `
                  }), (0, a.jsx)(eZ.A, {
                    value: j.muted ? 0 : Math.round(j.volume),
                    onChangeFunction: e => {
                      let t = 0 === e,
                        r = $.ref;
                      _({
                        volume: e,
                        muted: t
                      }), r && (r.volume = e / 100 * .25, r.muted = t), !e$ && z.current && (z.current.volume = e / 100 * .25, z.current.muted = t)
                    },
                    step: 1,
                    max: 100,
                    min: 0
                  })]
                })]
              }), (0, a.jsx)(eN.A, {
                username: e.username
              }), l.templatePreview && (0, a.jsx)(tC, {
                templateInfo: l.templateInfo,
                templateAuthorName: eC || "Unknown",
                templateData: l,
                textColor: k.text_color
              }), (0, a.jsx)("div", {
                className: s().mainContainer,
                children: "portfolio" === k.layout ? (0, a.jsxs)(a.Fragment, {
                  children: [(0, a.jsx)(tt, {
                    userData: H,
                    config: N,
                    premiumConfig: k,
                    presenceInformation: m,
                    animationStartClass: ev,
                    isTemplatePreview: l.templatePreview,
                    discordLoading: h,
                    discordBadges: V,
                    profileBorderClass: el,
                    profileBorderEffect: ei,
                    profileBorderEffectEnabled: eo,
                    audioPlayer: $,
                    setAudioData: I,
                    audioData: P,
                    setAudioPlayer: M,
                    audioContainerRef: F,
                    setVolume: _
                  }), (0, a.jsx)("style", {
                    children: `
                                            body, html {
                                                scrollbar-width: none;
                                                -ms-overflow-style: none;
                                            }

                                            body::-webkit-scrollbar,
                                            html::-webkit-scrollbar {
                                                display: none;
                                            }
                                        `
                  })]
                }) : (0, a.jsxs)("div", {
                  className: s().userContainerWrapper,
                  style: eu,
                  children: ["simplistic" === k.layout && (0, a.jsx)("div", {
                    className: s().profileViewsContainer,
                    children: (0, a.jsx)(eS, {
                      challengeData: e._gpp_ch,
                      username: e.username,
                      premiumConfig: k,
                      views: N.page_views,
                      containerBorderRadius: k.border_radius,
                      isUnfold: ev === s().unfoldStart,
                      animationStartClass: ev,
                      isTemplatePreview: l.templatePreview
                    })
                  }), k.parallax_animation ? (0, a.jsxs)(eX.A, {
                    ...{
                      tiltEnable: !b,
                      transitionSpeed: 700,
                      perspective: 1e3,
                      tiltMaxAngleX: 10,
                      tiltMaxAngleY: 10
                    },
                    style: {
                      position: "relative",
                      width: "100%",
                      alignItems: "center",
                      maxWidth: "var(--containerWidth)",
                      display: "flex",
                      justifyContent: "center",
                      flexDirection: "column",
                      gap: "15px",
                      zIndex: 1
                    },
                    children: [(0, a.jsxs)("div", {
                      className: eb[k.layout],
                      style: {
                        position: eo ? "relative" : "initial"
                      },
                      ref: R,
                      children: [eo && ei && (0, a.jsx)(es, {
                        effect: ei
                      }), "default" === k.layout ? (0, a.jsx)(eA, {
                        userData: H,
                        config: N,
                        premiumConfig: k,
                        presenceInformation: m,
                        animationStartClass: ev,
                        isTemplatePreview: l.templatePreview,
                        discordLoading: h
                      }) : "modern" === k.layout ? (0, a.jsx)(eM, {
                        userData: H,
                        config: N,
                        premiumConfig: k,
                        presenceInformation: m,
                        animationStartClass: ev,
                        isTemplatePreview: l.templatePreview,
                        discordLoading: h
                      }) : "simplistic" === k.layout ? (0, a.jsx)(eB, {
                        userData: H,
                        config: N,
                        premiumConfig: k,
                        presenceInformation: m,
                        discordLoading: h,
                        animationStartClass: ev,
                        activeAnimationClass: L ? ey : "",
                        setAudioData: I,
                        audioData: P,
                        audioPlayer: $,
                        setAudioPlayer: M,
                        audioContainerRef: F,
                        setVolume: _,
                        profileBorderClass: el,
                        profileBorderEffect: ei
                      }) : (0, a.jsx)(eJ, {
                        userData: H,
                        config: N,
                        premiumConfig: k,
                        presenceInformation: m,
                        animationStartClass: ev,
                        isTemplatePreview: l.templatePreview
                      })]
                    }), "sleek" === k.layout && (ep || eh) && (0, a.jsxs)("div", {
                      className: `${s().sleekWidgetContainer} ${ev===s().fadeUpStart?s().sleekContainerFadeUpStart:""} ${L&&ey===s().fadeUp?s().sleekContainerFadeUp:""}`,
                      ref: D,
                      children: [ep && (0, a.jsx)("div", {
                        className: s().sleekWidgetFlex,
                        children: (0, a.jsx)(ej, {
                          userData: H,
                          config: N,
                          premiumConfig: k,
                          presenceInformation: m,
                          discordUserBadges: V,
                          discordLoading: h,
                          variant: "sleek",
                          animationStartClass: ev,
                          activeAnimationClass: L ? ey : "",
                          profileBorderClass: el,
                          profileBorderEffect: ei
                        })
                      }), eh && (0, a.jsx)("div", {
                        className: s().sleekWidgetFlex,
                        children: (0, a.jsx)(ej, {
                          userData: H,
                          config: N,
                          premiumConfig: k,
                          presenceInformation: m,
                          discordUserBadges: V,
                          discordLoading: h,
                          variant: "sleek",
                          animationStartClass: ev,
                          activeAnimationClass: L ? ey : "",
                          widgetOverride: em,
                          secondTabContext: "secondary",
                          ignoreGlobalVisibility: !0,
                          profileBorderClass: el,
                          profileBorderEffect: ei
                        })
                      })]
                    }), N.audio_player && "" !== P.url && "simplistic" !== k.layout && (0, a.jsx)(eL, {
                      animationStartClass: ev,
                      activeAnimationClass: L ? ey : "",
                      audioPlayer: $,
                      setAudioData: I,
                      audioData: P,
                      setAudioPlayer: M,
                      audioContainerRef: F,
                      currentFont: k.font,
                      audioList: N.audio,
                      setVolume: _,
                      fontSize: k.font_size,
                      profileBorderClass: el,
                      profileBorderEffect: ei
                    })]
                  }) : (0, a.jsxs)("div", {
                    className: s().usernameContainerFlex,
                    style: {
                      position: "relative",
                      zIndex: 1
                    },
                    children: [(0, a.jsxs)("div", {
                      className: eb[k.layout],
                      ref: R,
                      children: [eo && ei && (0, a.jsx)(es, {
                        effect: ei
                      }), "default" === k.layout ? (0, a.jsx)(eA, {
                        userData: H,
                        config: N,
                        premiumConfig: k,
                        presenceInformation: m,
                        animationStartClass: ev,
                        isTemplatePreview: l.templatePreview,
                        discordLoading: h
                      }) : "modern" === k.layout ? (0, a.jsx)(eM, {
                        userData: H,
                        config: N,
                        premiumConfig: k,
                        presenceInformation: m,
                        animationStartClass: ev,
                        isTemplatePreview: l.templatePreview,
                        discordLoading: h
                      }) : "simplistic" === k.layout ? (0, a.jsx)(eB, {
                        userData: H,
                        config: N,
                        premiumConfig: k,
                        presenceInformation: m,
                        discordLoading: h,
                        animationStartClass: ev,
                        activeAnimationClass: L ? ey : "",
                        setAudioData: I,
                        audioData: P,
                        audioPlayer: $,
                        setAudioPlayer: M,
                        audioContainerRef: F,
                        setVolume: _,
                        profileBorderClass: el,
                        profileBorderEffect: ei
                      }) : (0, a.jsx)(eJ, {
                        userData: H,
                        config: N,
                        premiumConfig: k,
                        presenceInformation: m,
                        animationStartClass: ev,
                        isTemplatePreview: l.templatePreview
                      })]
                    }), "sleek" === k.layout && (ep || eh) && (0, a.jsxs)("div", {
                      className: `${s().sleekWidgetContainer} ${ev===s().fadeUpStart?s().sleekContainerFadeUpStart:""} ${L&&ey===s().fadeUp?s().sleekContainerFadeUp:""}`,
                      ref: D,
                      children: [ep && (0, a.jsx)("div", {
                        className: s().sleekWidgetFlex,
                        children: (0, a.jsx)(ej, {
                          userData: H,
                          config: N,
                          premiumConfig: k,
                          presenceInformation: m,
                          discordUserBadges: V,
                          discordLoading: h,
                          variant: "sleek",
                          animationStartClass: ev,
                          activeAnimationClass: L ? ey : "",
                          profileBorderClass: el,
                          profileBorderEffect: ei
                        })
                      }), eh && (0, a.jsx)("div", {
                        className: s().sleekWidgetFlex,
                        children: (0, a.jsx)(ej, {
                          userData: H,
                          config: N,
                          premiumConfig: k,
                          presenceInformation: m,
                          discordUserBadges: V,
                          discordLoading: h,
                          variant: "sleek",
                          animationStartClass: ev,
                          activeAnimationClass: L ? ey : "",
                          widgetOverride: em,
                          secondTabContext: "secondary",
                          ignoreGlobalVisibility: !0,
                          profileBorderClass: el,
                          profileBorderEffect: ei
                        })
                      })]
                    }), N.audio_player && "" !== P.url && "simplistic" !== k.layout && (0, a.jsx)(eL, {
                      animationStartClass: ev,
                      activeAnimationClass: L ? ey : "",
                      audioPlayer: $,
                      setAudioData: I,
                      audioData: P,
                      setAudioPlayer: M,
                      audioContainerRef: F,
                      currentFont: k.font,
                      audioList: N.audio,
                      setVolume: _,
                      fontSize: k.font_size,
                      profileBorderClass: el,
                      profileBorderEffect: ei
                    })]
                  })]
                })
              })]
            })]
          }) : e.error?.toLowerCase() === "user not found" ? (0, a.jsx)(eG, {
            username: y,
            sessionData: e.session
          }) : x ? (0, a.jsx)(eV, {}) : e.error ? (0, a.jsx)(eO, {}) : !0 === e.ban ? (0, a.jsx)(eH, {
            reason: e.ban_reason
          }) : !e.verified && (0, a.jsx)(eq, {})]
        })
      }
    },
    62799: e => {
      e.exports = {
        userInformation: "GUNS__57-c12fccd9-3488c534-0a01443d",
        avatar: "GUNS__bc-b037f226-4c8a0b03-ded38864",
        userDescription: "GUNS__de-fbf4b626-483ff799-fceaf9a2",
        userDescriptionUsername: "GUNS__23-fe6fb6eb-31ca6bbc-d0ffa62c",
        userDescriptionText: "GUNS__75-c400ab93-21112063-78dac97f",
        usernameCursor: "GUNS__cb-2a5fa4af-ea9d31e0-31de7bdb",
        badgeContainerWrapper: "GUNS__9e-35c1a1d5-dab8c907-5fd2e2c7",
        banner: "GUNS__06-91018b04-486e3614-b4c4b411",
        adjustBanner: "GUNS__ca-c821543d-0fad07ea-9d85efa6",
        socialsWrapper: "GUNS__56-acb6b997-e8798c63-db22b3f0",
        prismShift: "GUNS__ca-f8c40129-5e03aeb9-4f23f112"
      }
    },
    64266: (e, t, r) => {
      "use strict";
      r.d(t, {
        AI: () => i,
        gX: () => f,
        hN: () => m,
        oy: () => n,
        pG: () => c,
        vn: () => p
      });
      let a = [{
          id: "crisp_click",
          url: "https://assets.guns.lol/click-sounds/crisp_click.ogg"
        }, {
          id: "pixel_click",
          url: "https://assets.guns.lol/click-sounds/pixel_click.mp3"
        }, {
          id: "bass_tick",
          url: "https://assets.guns.lol/click-sounds/bass_tick.wav"
        }, {
          id: "mouse_click",
          url: "https://assets.guns.lol/click-sounds/mouse_click.mp3"
        }],
        n = a.map(e => e.id),
        i = .6,
        s = new Map,
        o = new Map;

      function l(e) {
        let t = s.get(e);
        return t || (t = Array.from({
          length: 4
        }, () => {
          let t = new Audio(e);
          return t.preload = "auto", t.volume = i, t
        }), s.set(e, t)), t
      }

      function c(e) {
        e && l(e).forEach(e => e.load())
      }

      function d(e) {
        if (!e) return;
        let t = l(e),
          r = o.get(e) || 0,
          a = t[r];
        o.set(e, (r + 1) % t.length), a.pause(), a.currentTime = 0, a.play().catch(() => void 0)
      }

      function u(e) {
        return a.find(t => t.id === e)?.url || ""
      }

      function m(e) {
        d(u(e))
      }

      function f(e, t = "") {
        "custom" === e ? d(t) : h(e) && m(e)
      }

      function p(e, t = "") {
        return "custom" === e ? t : h(e) ? u(e) : ""
      }

      function h(e) {
        return n.includes(e)
      }
    },
    64944: e => {
      e.exports = {
        userInformation: "GUNS__9f-8396021a-805886d8-29713a45",
        usernameWrapper: "GUNS__fb-92724b84-219a1efd-fe77ee7b",
        avatar: "GUNS__e7-34b45806-7f2941c7-b256a4be",
        userDescriptionUsername: "GUNS__25-dc8a4805-a493a34f-16defd34",
        userDescriptionText: "GUNS__92-49ba7775-3b35063a-5d503469",
        usernameCursor: "GUNS__80-66bef5fd-6a5a1482-54b0562a",
        userDescription: "GUNS__b5-72772e19-c0ab7504-37751a09",
        topRightWrapper: "GUNS__4a-b11da200-4cb18dbe-e52bd320",
        topRightDivider: "GUNS__07-850e85b3-5cfd863f-515e963a",
        socialsWrapper: "GUNS__25-9d1373ac-48e52581-75d99041",
        discordPresenceWidget: "GUNS__94-1fcf4741-8dc5da1c-b3f8ab72",
        discordNameplate: "GUNS__71-c67b57e9-761105c3-ac47155e",
        hasNameplate: "GUNS__03-674fbe2f-59d86ae4-2d73418e",
        discordUserDiv: "GUNS__ff-9ae899fc-e7630063-e0b53e71",
        discordUser: "GUNS__0a-e5be9e53-1f0c9778-15d0563c",
        highlight: "GUNS__4c-fdf70afd-2b937c2f-6594e0bf",
        discordAvatar: "GUNS__46-4a45097c-22cdcf41-e024ee2c",
        discordStatus: "GUNS__c8-ce842370-f39f8270-2da933c4",
        discordStatusIcon: "GUNS__d9-b4689849-01634695-4b0c054c",
        discordUserInformation: "GUNS__cd-cf93f8cd-b09266a4-fe8101f5",
        discordActivity: "GUNS__37-f1bf1b57-60b612b1-98e1c04d",
        discordActivityTextStack: "GUNS__04-5663d44d-86332b62-4ce54114",
        discordActivityImageStack: "GUNS__4b-382b24a5-4c55d9a0-76ac830f",
        discordActivityTextLayer: "GUNS__98-8530d546-b82dfa1f-4ac8a83d",
        discordActivityImageLayer: "GUNS__23-b2151148-efc8b271-610fc899",
        discordActivityEnter: "GUNS__b0-772e24b8-97592c3c-d4551616",
        discordActivityFadeIn: "GUNS__1f-eb2f7ff5-85fca052-433d0125",
        discordActivityExit: "GUNS__32-0b460efa-045ffbdf-81b551ce",
        discordActivityFadeOut: "GUNS__b6-4caf3747-d296f8e9-f815834b",
        discordUserBadges: "GUNS__c3-36ba504d-566e2ed0-758325f3",
        activityImage: "GUNS__67-ad447732-bb674b0e-2683cbff",
        discordBadge: "GUNS__81-1e2e5216-5ab27b56-00059841",
        userProfileSvg: "GUNS__2b-66aed959-29bb8af5-4ea2aea4",
        discordNotConnected: "GUNS__93-82695686-a7535ef2-5c7a5988",
        offlineText: "GUNS__32-2a8f753e-851d693c-c2015a17",
        avatarWrapper: "GUNS__da-c5ffcf81-64e21380-8ed3ddea",
        discordEmoji: "GUNS__83-175054bf-b777e890-2e1b9fa1",
        discordEmojiText: "GUNS__25-6099c86c-663e5cd3-13255d70",
        defaultEmoji: "GUNS__e0-85659874-88ba1b9a-6ac6fe75",
        discordLoading: "GUNS__70-7338906a-a9a0932c-ed4f152b",
        guildTag: "GUNS__6b-803f0b11-5d4ab606-7374015f",
        prismShift: "GUNS__46-2d6b7509-4211ac25-b4d04883"
      }
    },
    69676: (e, t, r) => {
      "use strict";
      r.r(t), r.d(t, {
        default: () => c
      });
      var a = r(95155),
        n = r(12115),
        i = r(97650),
        s = r(29625);
      let o = `
precision highp float;
precision highp int;
attribute vec3 position;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

attribute vec4 mouse;
attribute vec2 aFront;
attribute float random;

uniform vec2 resolution;
uniform float pixelRatio;
uniform float timestamp;

uniform float size;
uniform float minSize;
uniform float speed;
uniform float far;
uniform float spread;
uniform float maxSpread;
uniform float maxZ;
uniform float maxDiff;
uniform float diffPow;

varying float vProgress;
varying float vRandom;
varying float vDiff;
varying float vSpreadLength;
varying float vPositionZ;

float cubicOut(float t) {
  float f = t - 1.0;
  return f * f * f + 1.0;
}

const float PI = 3.1415926;
const float PI2 = PI * 2.;

void main () {
  float progress = clamp((timestamp - mouse.z) * speed, 0., 1.);
  progress *= step(0., mouse.x);

  float startX = mouse.x - resolution.x / 2.;
  float startY = mouse.y - resolution.y / 2.;
  vec3 startPosition = vec3(startX, startY, random);

  float diff = clamp(mouse.w / maxDiff, 0., 1.);
  diff = pow(diff, diffPow);

  vec3 cPosition = position * 2. - 1.;

  float radian = cPosition.x * PI2 - PI;
  vec2 xySpread = vec2(cos(radian), sin(radian)) * spread * mix(1., maxSpread, diff) * cPosition.y;

  vec3 endPosition = startPosition;
  endPosition.xy += xySpread;
  endPosition.xy -= aFront * far * random;
  endPosition.z += cPosition.z * maxZ * (pixelRatio > 1. ? 1.2 : 1.);

  float positionProgress = cubicOut(progress * random);
  vec3 currentPosition = mix(startPosition, endPosition, positionProgress);

  vProgress = progress;
  vRandom = random;
  vDiff = diff;
  vSpreadLength = cPosition.y;
  vPositionZ = position.z;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(currentPosition, 1.);
  gl_PointSize = max(currentPosition.z * size * diff * pixelRatio, minSize * (pixelRatio > 1. ? 1.3 : 1.));
}
`,
        l = `
precision highp float;
precision highp int;

uniform float fadeSpeed;
uniform float shortRangeFadeSpeed;
uniform float minFlashingSpeed;
uniform float blur;
uniform vec3 color;

varying float vProgress;
varying float vRandom;
varying float vDiff;
varying float vSpreadLength;
varying float vPositionZ;

highp float random(vec2 co)
{
    highp float a = 12.9898;
    highp float b = 78.233;
    highp float c = 43758.5453;
    highp float dt= dot(co.xy ,vec2(a,b));
    highp float sn= mod(dt,3.14);
    return fract(sin(sn) * c);
}

float quadraticIn(float t) {
  return t * t;
}

#ifndef HALF_PI
#define HALF_PI 1.5707963267948966
#endif

float sineOut(float t) {
  return sin(t * HALF_PI);
}

void main(){
  vec2 p = gl_PointCoord * 2. - 1.;
  float len = length(p);

  float cRandom = random(vec2(vProgress * mix(minFlashingSpeed, 1., vRandom)));
  cRandom = mix(0.3, 2., cRandom);

  float cBlur = blur * mix(1., 0.3, vPositionZ);
  float shape = smoothstep(1. - cBlur, 1. + cBlur, (1. - cBlur) / len);
  shape *= mix(0.5, 1., vRandom);

  if (shape == 0.) discard;

  float darkness = mix(0.1, 1., vPositionZ);

  float alphaProgress = vProgress * fadeSpeed * mix(2.5, 1., pow(vDiff, 0.6));
  alphaProgress *= mix(shortRangeFadeSpeed, 1., sineOut(vSpreadLength) * quadraticIn(vDiff));
  float alpha = 1. - min(alphaProgress, 1.);
  alpha *= cRandom * vDiff;

  gl_FragColor = vec4(color * darkness * cRandom, shape * alpha);
}
`;

      function c({
        className: e = "",
        starColor: t = "#aa8558",
        size: r = .05,
        minSize: d = 1,
        speed: u = .002,
        fadeSpeed: m = 1.1,
        shortRangeFadeSpeed: f = 1.3,
        minFlashingSpeed: p = .1,
        spread: h = 7,
        maxSpread: g = 5,
        maxZ: x = 100,
        blur: v = 1,
        far: y = 10,
        maxDiff: b = 100,
        diffPow: w = .24,
        scoped: j = !1
      }) {
        let _ = (0, n.useRef)(null),
          S = (0, n.useRef)(null),
          N = (0, n.useRef)(null);
        return (0, n.useEffect)(() => {
          N.current?.value.set(t)
        }, [t]), (0, n.useEffect)(() => {
          if (!_.current || !S.current) return;
          let e = _.current.clientWidth || window.innerWidth,
            a = _.current.clientHeight || window.innerHeight;
          if (!e || !a) return;
          let n = 800 * (j ? 96 : 160),
            c = 0,
            C = !0,
            k = -1 / 0,
            A = Math.min(window.devicePixelRatio || 1, 2),
            $ = {
              clientWidth: e,
              clientHeight: a,
              clientHalfWidth: e / 2,
              clientHalfHeight: a / 2,
              resolution: new i.I9Y(e, a),
              pixelRatio: A,
              mouseI: 0,
              timestamp: 0,
              rate: 1
            },
            M = 180 / Math.PI * Math.atan(a / 2 / 5e3) * 2,
            T = new s.WebGLRenderer({
              canvas: S.current,
              antialias: 1 === A,
              alpha: !0
            });
          T.setPixelRatio($.pixelRatio), T.setClearColor(0, 0), T.setSize(e, a);
          let E = new i.ubm(M, e / a, .1, 1e4);
          E.position.set(0, 0, 5e3), E.updateProjectionMatrix();
          let U = new i.Z58,
            P = {
              resolution: {
                value: $.resolution
              },
              pixelRatio: {
                value: $.pixelRatio
              },
              timestamp: {
                value: 0
              },
              color: {
                value: new i.Q1f(t)
              },
              size: {
                value: r
              },
              minSize: {
                value: d
              },
              speed: {
                value: u
              },
              fadeSpeed: {
                value: m
              },
              shortRangeFadeSpeed: {
                value: f
              },
              minFlashingSpeed: {
                value: p
              },
              spread: {
                value: h
              },
              maxSpread: {
                value: g
              },
              maxZ: {
                value: x
              },
              blur: {
                value: v
              },
              far: {
                value: y
              },
              maxDiff: {
                value: b
              },
              diffPow: {
                value: w
              }
            };
          N.current = P.color;
          let I = new i.LoY,
            L = new Float32Array(3 * n),
            B = new Float32Array(4 * n),
            z = new Float32Array(2 * n),
            W = new Float32Array(n);
          for (let e = 0; e < n; e++) L[3 * e] = Math.random(), L[3 * e + 1] = Math.random(), L[3 * e + 2] = Math.random(), B[4 * e] = -1, B[4 * e + 1] = -1, W[e] = Math.random();
          I.setAttribute("position", new i.THS(L, 3)), I.setAttribute("mouse", new i.THS(B, 4)), I.setAttribute("aFront", new i.THS(z, 2)), I.setAttribute("random", new i.THS(W, 1));
          let R = new i.D$Q({
              uniforms: P,
              vertexShader: o,
              fragmentShader: l,
              transparent: !0,
              depthTest: !1,
              blending: i.EZo
            }),
            F = new i.ONl(I, R);
          F.frustumCulled = !1, U.add(F);
          let D = I.attributes.mouse,
            G = I.attributes.aFront,
            O = D.array,
            H = G.array,
            q = !1,
            V = 0,
            Y = 0,
            X = (e, t) => {
              let r = e * $.rate + $.clientHalfWidth,
                a = $.clientHeight - (t * $.rate + $.clientHalfHeight),
                i = q ? r - V : 0,
                s = q ? a - Y : 0,
                o = Math.sqrt(i * i + s * s),
                l = o > 0 ? i / o : 0,
                c = o > 0 ? s / o : 0;
              for (let e = 0; e < 800; e++) {
                let t = ($.mouseI + e) % n,
                  d = 4 * t,
                  u = 2 * t,
                  m = e / 800;
                O[d] = q ? V + i * m : r, O[d + 1] = q ? Y + s * m : a, O[d + 2] = $.timestamp, O[d + 3] = o, H[u] = l, H[u + 1] = c
              }
              for (let e of (q = !0, V = r, Y = a, k = performance.now(), [D, G])) e.updateRanges.length > 32 ? e.clearUpdateRanges() : e.addUpdateRange($.mouseI * e.itemSize, 800 * e.itemSize), e.needsUpdate = !0;
              $.mouseI = ($.mouseI + 800) % n
            },
            Z = e => {
              if (j && _.current) {
                let t = _.current.getBoundingClientRect();
                X(e.clientX - t.left - $.clientHalfWidth, e.clientY - t.top - $.clientHalfHeight);
                return
              }
              "touch" !== e.pointerType && X(e.clientX - $.clientHalfWidth, e.clientY - $.clientHalfHeight)
            },
            J = e => {
              e.touches[0] && X(e.touches[0].clientX - $.clientHalfWidth, e.touches[0].clientY - $.clientHalfHeight)
            },
            Q = () => {
              if (!_.current) return;
              let t = _.current.clientWidth || window.innerWidth,
                r = _.current.clientHeight || window.innerHeight;
              t && r && ($.rate = 1 / (r / a) * Math.min(t / e, 1), $.clientWidth = t, $.clientHeight = r, $.clientHalfWidth = t / 2, $.clientHalfHeight = r / 2, $.resolution.set(t, r), E.aspect = t / r, E.updateProjectionMatrix(), T.setSize(t, r))
            },
            K = new IntersectionObserver(([e]) => {
              C = e.isIntersecting
            }, {
              threshold: 0
            });
          K.observe(_.current);
          let ee = performance.now(),
            et = e => {
              $.timestamp = e - ee, C && e - k < 650 && (P.timestamp.value = $.timestamp, T.render(U, E)), c = requestAnimationFrame(et)
            },
            er = j && _.current ? _.current : window;
          return er.addEventListener("pointermove", Z), j || window.addEventListener("touchmove", J, {
            passive: !0
          }), window.addEventListener("resize", Q), c = requestAnimationFrame(et), () => {
            K.disconnect(), cancelAnimationFrame(c), er.removeEventListener("pointermove", Z), window.removeEventListener("touchmove", J), window.removeEventListener("resize", Q), N.current = null, U.remove(F), I.dispose(), R.dispose(), T.dispose();
            let e = T.domElement;
            setTimeout(() => {
              e.isConnected || T.forceContextLoss()
            }, 0)
          }
        }, [r, d, u, m, f, p, h, g, x, v, y, b, w, j]), (0, a.jsx)("div", {
          ref: _,
          className: e,
          style: {
            position: j ? "absolute" : "fixed",
            inset: 0,
            pointerEvents: "none",
            overflow: "hidden",
            zIndex: 0x7fffffff
          },
          children: (0, a.jsx)("canvas", {
            ref: S,
            style: {
              display: "block",
              width: "100%",
              height: "100%"
            }
          })
        })
      }
    },
    70506: e => {
      e.exports = {
        musicRow: "GUNS__6b-134356df-12b42f43-7910ce56",
        artwork: "GUNS__ec-4bf4291f-623efcea-29faeb11",
        content: "GUNS__05-a805209c-413ebed4-09805e62",
        title: "GUNS__f8-b28a43d6-d1bdd063-fec769e7",
        subtitle: "GUNS__b7-1fbc65f2-d7b5d79f-dc196253",
        actions: "GUNS__99-9f1c54de-91030140-49156b2c",
        platform: "GUNS__73-2f12acd8-bd82991a-c5c114f3",
        listen: "GUNS__f6-8ce06c20-5d5df01c-1375792b",
        player: "GUNS__0c-58f41b05-ad3a4a64-45ec851c"
      }
    },
    73751: (e, t, r) => {
      "use strict";
      r.r(t), r.d(t, {
        default: () => f
      });
      var a = r(95155),
        n = r(12115),
        i = r(22634),
        s = r(373),
        o = r(16748),
        l = r(41519),
        c = r(10204),
        d = r(75709);
      r(42789);
      let u = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,
        m = `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v){
  const vec4 C = vec4(
      0.211324865405187, 0.366025403784439,
      -0.577350269189626, 0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);

  vec3 p = permute(
      permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0)
  );

  vec3 m = max(
      0.5 - vec3(
          dot(x0, x0),
          dot(x12.xy, x12.xy),
          dot(x12.zw, x12.zw)
      ), 
      0.0
  );
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);

  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

#define COLOR_RAMP(colors, factor, finalColor) {              \
  int index = 0;                                            \
  for (int i = 0; i < 2; i++) {                               \
     ColorStop currentColor = colors[i];                    \
     bool isInBetween = currentColor.position <= factor;    \
     index = int(mix(float(index), float(i), float(isInBetween))); \
  }                                                         \
  ColorStop currentColor = colors[index];                   \
  ColorStop nextColor = colors[index + 1];                  \
  float range = nextColor.position - currentColor.position; \
  float lerpFactor = (factor - currentColor.position) / range; \
  finalColor = mix(currentColor.color, nextColor.color, lerpFactor); \
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  
  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);
  
  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);
  
  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;
  
  float midPoint = 0.20;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);
  
  vec3 auroraColor = intensity * rampColor;
  
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}
`;

      function f(e) {
        let {
          colorStops: t = ["#5227FF", "#7cff67", "#5227FF"],
          amplitude: r = 1,
          blend: f = .5
        } = e, p = (0, n.useRef)(e);
        p.current = e;
        let h = (0, n.useRef)(null),
          g = (0, n.useRef)(null),
          x = t.join("|");
        return (0, n.useEffect)(() => g.current?.redraw(), [x, f]), (0, n.useEffect)(() => {
          let a, n = h.current;
          if (!n) return;
          let x = new i.A({
              alpha: !0,
              premultipliedAlpha: !0,
              antialias: !0,
              preserveDrawingBuffer: null != e.freezeAfterMs
            }),
            v = x.gl;

          function y() {
            if (!n) return;
            let e = n.offsetWidth,
              t = n.offsetHeight;
            x.setSize(e, t), a && (a.uniforms.uResolution.value = [e, t]), g.current?.redraw()
          }
          v.clearColor(0, 0, 0, 0), v.enable(v.BLEND), v.blendFunc(v.ONE, v.ONE_MINUS_SRC_ALPHA), v.canvas.style.backgroundColor = "transparent", window.addEventListener("resize", y);
          let b = new s.l(v);
          b.attributes.uv && delete b.attributes.uv;
          let w = t.map(e => {
            let t = new o.Q(e);
            return [t.r, t.g, t.b]
          });
          a = new l.B(v, {
            vertex: u,
            fragment: m,
            uniforms: {
              uTime: {
                value: 0
              },
              uAmplitude: {
                value: r
              },
              uColorStops: {
                value: w
              },
              uResolution: {
                value: [n.offsetWidth, n.offsetHeight]
              },
              uBlend: {
                value: f
              }
            }
          });
          let j = new c.e(v, {
            geometry: b,
            program: a
          });
          n.appendChild(v.canvas);
          let _ = t.join("|");
          y();
          let S = (0, d.A)(e => {
            let {
              time: r = .01 * e,
              speed: n = 1
            } = p.current;
            if (a) {
              a.uniforms.uTime.value = r * n * .1, a.uniforms.uAmplitude.value = p.current.amplitude ?? 1, a.uniforms.uBlend.value = p.current.blend ?? f;
              let e = p.current.colorStops ?? t,
                i = e.join("|");
              i !== _ && (_ = i, a.uniforms.uColorStops.value = e.map(e => {
                let t = new o.Q(e);
                return [t.r, t.g, t.b]
              })), x.render({
                scene: j
              })
            }
          }, e.freezeAfterMs);
          return g.current = S, () => {
            S.stop(), g.current = null, window.removeEventListener("resize", y), n && v.canvas.parentNode === n && n.removeChild(v.canvas), v.getExtension("WEBGL_lose_context")?.loseContext()
          }
        }, [r]), (0, a.jsx)("div", {
          ref: h,
          className: "aurora-container"
        })
      }
    },
    74019: (e, t, r) => {
      "use strict";
      r.r(t), r.d(t, {
        default: () => m
      });
      var a = r(95155),
        n = r(12115);
      let i = 2 * Math.PI,
        s = {
          "top-right": {
            flipX: 0,
            flipY: 0,
            side: 0
          },
          "top-left": {
            flipX: 1,
            flipY: 0,
            side: 0
          },
          "bottom-right": {
            flipX: 0,
            flipY: 1,
            side: 0
          },
          "bottom-left": {
            flipX: 1,
            flipY: 1,
            side: 0
          },
          right: {
            flipX: 0,
            flipY: 0,
            side: 1
          },
          left: {
            flipX: 1,
            flipY: 0,
            side: 1
          }
        },
        o = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,
        l = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uBlend;
uniform float uIntensity;
uniform float uSpread;
uniform float uDensity;
uniform float uSharpness;
uniform float uFalloff;
uniform float uGlow;
uniform float uSaturation;
uniform float uDust;
uniform float uOpacity;
uniform float uReveal;
uniform float uLight;
uniform vec3 uFrame;
uniform float uAim;
uniform vec3 uFocus;
uniform float uSway;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

float shafts(float u, float t, float seed, float aa) {
  float sway = (0.4 * sin(t * 0.31 + seed) + 0.24 * sin(t * 0.17 + seed * 2.3)) * uSway;
  float n = 0.7 * noise(vec2(u + sway + seed, t * 0.3)) + 0.3 * noise(vec2(u * 2.4 + sway * 1.5 + seed * 1.7, t * 0.45 + 3.0));
  float width = mix(0.5, 0.1, uSharpness);
  float s = mix(smoothstep(0.5 - width, 0.5 + width, n), 0.5, aa);
  return mix(0.05, 1.0, s);
}

float motes(vec2 p, float cell, float t, float seed) {
  p += vec2(t * 0.021, -t * 0.013) + seed * 7.31;
  vec2 grid = p / cell;
  vec2 id = floor(grid);
  vec2 f = grid - id;
  float h = hash(id + seed);
  if (h > 0.5) return 0.0;
  vec2 center = 0.25 + 0.5 * vec2(hash(id + 1.7 + seed), hash(id + 3.1 + seed));
  center += 0.1 * vec2(sin(t * 0.7 + h * 31.0), cos(t * 0.6 + h * 23.0));
  float size = mix(0.035, 0.09, hash(id + 5.3 + seed));
  float edge = length(fwidth(grid)) * 0.7;
  float twinkle = 0.55 + 0.45 * sin(t * 1.9 + h * 41.0);
  return (1.0 - smoothstep(size - edge, size + edge, length(f - center))) * twinkle;
}

void main() {
  float aspect = uResolution.x / uResolution.y;
  vec2 q = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  if (uFrame.x > 0.5) q.x = -q.x;
  if (uFrame.y > 0.5) q.y = -q.y;
  vec2 source = uFrame.z > 0.5 ? vec2(aspect * 0.5 + 0.42, 0.3) : vec2(aspect * 0.5 + 0.1, 0.62);
  float heading = (uFrame.z > 0.5 ? 3.42 : -2.48) + uAim + 0.035 * sin(uTime * 0.21) * uSway;
  vec2 v = q - source;
  float r = length(v);
  float angle = mod(atan(v.y, v.x) - heading + 3.14159265, 6.28318531) - 3.14159265;
  float t = uTime;
  float u = angle * uDensity;
  float aa = smoothstep(0.12, 0.45, fwidth(u));
  float offset = uSpread * 0.22;
  float fanA = exp(-pow((angle + offset) / uSpread, 2.0) * 1.4);
  float fanB = exp(-pow((angle - offset) / (uSpread * 1.15), 2.0) * 1.4);
  float focus = 1.0 + uFocus.z * exp(-pow((angle - uFocus.x) / uFocus.y, 2.0));
  float lightA = fanA * shafts(u, t, 0.0, aa) * focus;
  float lightB = fanB * shafts(u * 0.83, t * 0.6, 17.0, aa) * focus;
  float reach = 1.0 / (1.0 + pow(r / 0.4, uFalloff));
  vec3 glowColor = mix(uColorA, uColorB, uBlend);
  vec3 light = (uColorA * lightA * (1.0 - uBlend) + uColorB * lightB * uBlend) * 2.0 * reach;
  light += glowColor * uGlow * exp(-pow(r / 0.4, 2.0));
  if (uDust > 0.0) {
    float sparkle = motes(q, 0.06, t, 0.0) + 0.7 * motes(q, 0.038, t * 0.8, 9.0);
    light += mix(glowColor, vec3(1.0), 0.6) * sparkle * (lightA + lightB) * reach * uDust * 2.5;
  }
  light *= uIntensity * (1.0 - smoothstep(uReveal * 2.6 - 0.45, uReveal * 2.6, r)) * smoothstep(0.0, 0.35, uReveal);
  float gray = dot(light, vec3(0.2126, 0.7152, 0.0722));
  light = max(mix(vec3(gray), light, uSaturation), 0.0);
  float peak = max(light.r, max(light.g, light.b));
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  if (uLight > 0.5) {
    vec3 ink = pow(light / max(peak, 1e-4), vec3(2.0)) * 0.75;
    float alpha = clamp(pow(1.0 - exp(-peak * 2.6), 2.5) * 0.9 * uOpacity + grain, 0.0, 1.0);
    fragColor = vec4(pow(ink, vec3(1.0 / 2.2)) * alpha, alpha);
    return;
  }
  float mapped = 1.0 - exp(-peak);
  vec3 tone = light * (mapped / max(peak, 1e-4));
  tone = mix(tone, vec3(mapped), smoothstep(0.7, 1.0, mapped) * 0.55);
  vec3 shown = clamp(tone * uOpacity, 0.0, 1.0);
  float alpha = max(shown.r, max(shown.g, shown.b));
  vec3 color = clamp(shown * alpha + grain, 0.0, 1.0);
  fragColor = vec4(min(color, vec3(alpha)), alpha);
}`,
        c = (e, t, r) => Math.min(r, Math.max(t, e)),
        d = e => {
          let t = String(e || "").trim(),
            r = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);
          if (r) {
            let e = 3 === r[1].length ? r[1].replace(/./g, e => e + e) : r[1];
            return [0, 2, 4].map(t => parseInt(e.slice(t, t + 2), 16) / 255)
          }
          let a = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(t);
          return a ? [a[1], a[2], a[3]].map(e => c(parseFloat(e) / 255, 0, 1)) : [1, 1, 1]
        },
        u = (e, t, r) => {
          let a = e.createShader(t);
          return a ? (e.shaderSource(a, r), e.compileShader(a), e.getShaderParameter(a, e.COMPILE_STATUS)) ? a : (console.error(e.getShaderInfoLog(a)), e.deleteShader(a), null) : null
        },
        m = ({
          rayColor1: e = "#FFC46B",
          rayColor2: t = "#96c8ff",
          blend: r = .6,
          origin: m = "top-right",
          speed: f = 2.5,
          intensity: p = 1.5,
          spread: h = 2,
          density: g = 5,
          sharpness: x = .5,
          tilt: v = 0,
          falloff: y = 1.6,
          glow: b = 1,
          saturation: w = 1,
          dust: j = 0,
          followMouse: _ = !0,
          mouseInfluence: S = .5,
          intro: N = !0,
          lightMode: C = !1,
          opacity: k = 1,
          maxDevicePixelRatio: A = 2,
          freezeAfterMs: $,
          className: M = "",
          style: T
        }) => {
          let E = (0, n.useRef)(null),
            U = (0, n.useRef)(null),
            P = (0, n.useRef)(null),
            [I, L] = (0, n.useState)(0),
            B = {
              colorA: d(e),
              colorB: d(t),
              blend: c(r, 0, 1),
              frame: s[m] ?? s["top-right"],
              speed: .4 * Math.max(0, f),
              intensity: .75 * Math.max(0, p),
              spread: .225 * c(h, .1, 8),
              density: c(g, 1, 40),
              sharpness: c(x, 0, 1),
              tilt: c(v, -180, 180) * Math.PI / 180,
              falloff: c(y, .2, 6),
              glow: 1.2 * Math.max(0, b),
              saturation: Math.max(0, w),
              dust: c(j, 0, 1),
              followMouse: _,
              mouseInfluence: c(S, 0, 1),
              intro: N,
              light: C,
              opacity: c(k, 0, 1),
              maxRatio: c(A, .5, 3)
            },
            z = (0, n.useRef)(B);
          return z.current = B, (0, n.useEffect)(() => {
            P.current?.()
          }), (0, n.useEffect)(() => {
            let e = U.current;
            return () => {
              setTimeout(() => {
                e && !e.isConnected && e.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()
              }, 0)
            }
          }, []), (0, n.useEffect)(() => {
            let e = E.current,
              t = U.current;
            if (!e || !t) return;
            let r = t.getContext("webgl2", {
                alpha: !0,
                premultipliedAlpha: !0,
                antialias: !1,
                depth: !1,
                stencil: !1,
                preserveDrawingBuffer: null != $,
                powerPreference: "high-performance"
              }),
              a = r ? (e => {
                let t = u(e, e.VERTEX_SHADER, o),
                  r = u(e, e.FRAGMENT_SHADER, l),
                  a = t && r ? e.createProgram() : null;
                if (!t || !r || !a) return t && e.deleteShader(t), r && e.deleteShader(r), null;
                if (e.attachShader(a, t), e.attachShader(a, r), e.linkProgram(a), e.deleteShader(t), e.deleteShader(r), !e.getProgramParameter(a, e.LINK_STATUS)) return console.error(e.getProgramInfoLog(a)), e.deleteProgram(a), null;
                let n = {},
                  i = e.getProgramParameter(a, e.ACTIVE_UNIFORMS);
                for (let t = 0; t < i; t++) {
                  let r = e.getActiveUniform(a, t);
                  r && (n[r.name] = e.getUniformLocation(a, r.name))
                }
                return {
                  program: a,
                  uniforms: n
                }
              })(r) : null;
            if (!r || !a) return;
            let n = r.createVertexArray(),
              s = {
                width: 1,
                height: 1
              },
              d = {
                x: 0,
                y: 0,
                inside: !1
              },
              m = {
                value: 0,
                velocity: 0
              },
              f = {
                angle: 0,
                strength: 0
              },
              p = 100 * Math.random(),
              h = z.current.intro && 0 === I ? 0 : 1,
              g = 0,
              x = 0,
              v = !0,
              y = "hidden" !== document.visibilityState,
              b = !1,
              w = performance.now(),
              j = window.matchMedia("(pointer: coarse)").matches ? 1e3 / 30 - 2 : 0,
              _ = !1,
              S = () => {
                _ = !0, C()
              },
              N = o => {
                if (g = 0, !_ && !b && o - x < j) {
                  g = requestAnimationFrame(N);
                  return
                }
                if (_) {
                  let r, a, n, i, o, l, c;
                  _ = !1, r = z.current, n = Math.max(1, (a = e.getBoundingClientRect()).width), i = Math.max(1, a.height), o = Math.min(window.devicePixelRatio || 1, r.maxRatio, Math.sqrt(24e5 / (n * i))), l = Math.max(1, Math.round(n * o)), c = Math.max(1, Math.round(i * o)), (t.width !== l || t.height !== c) && (t.width = l, t.height = c), s.width = n, s.height = i
                }
                if (b) return;
                let l = z.current,
                  u = c((o - x) / 1e3 || 0, 0, .05);
                x = Math.max(x, o), p += u * l.speed, h < 1 && (h = Math.min(1, h + u / 1.6));
                let S = l.followMouse && d.inside,
                  C = S ? (e => {
                    let t, r, a = (d.x - s.width / 2) / s.height,
                      n = (s.height / 2 - d.y) / s.height;
                    e.frame.flipX && (a = -a), e.frame.flipY && (n = -n);
                    let {
                      source: o,
                      heading: l
                    } = (t = e.frame, r = s.width / s.height, {
                      source: t.side ? [.5 * r + .42, .3] : [.5 * r + .1, .62],
                      heading: t.side ? 3.42 : -2.48
                    });
                    return ((Math.atan2(n - o[1], a - o[0]) - l - e.tilt + Math.PI) % i + i) % i - Math.PI
                  })(l) : 0,
                  k = S ? c(C, -l.spread, l.spread) * l.mouseInfluence : 0,
                  A = S ? l.mouseInfluence : 0,
                  M = 1 - Math.exp(-(6 * u));
                S && (f.angle += (c(C - m.value, -(1.5 * l.spread), 1.5 * l.spread) - f.angle) * M), f.strength += (A - f.strength) * M;
                let T = 2 * Math.sqrt(18);
                m.velocity += ((k - m.value) * 18 - m.velocity * T) * u, m.value += m.velocity * u, r.viewport(0, 0, t.width, t.height), r.useProgram(a.program), r.bindVertexArray(n);
                let E = a.uniforms;
                r.uniform2f(E.uResolution, t.width, t.height), r.uniform1f(E.uTime, p), r.uniform3f(E.uColorA, l.colorA[0], l.colorA[1], l.colorA[2]), r.uniform3f(E.uColorB, l.colorB[0], l.colorB[1], l.colorB[2]), r.uniform1f(E.uBlend, l.blend), r.uniform1f(E.uIntensity, l.intensity), r.uniform1f(E.uSpread, l.spread), r.uniform1f(E.uDensity, l.density), r.uniform1f(E.uSharpness, l.sharpness), r.uniform1f(E.uFalloff, l.falloff), r.uniform1f(E.uGlow, l.glow), r.uniform1f(E.uSaturation, l.saturation), r.uniform1f(E.uDust, l.dust), r.uniform1f(E.uOpacity, l.opacity), r.uniform1f(E.uReveal, 1 - Math.pow(1 - h, 3)), r.uniform1f(E.uLight, +!!l.light), r.uniform3f(E.uFrame, l.frame.flipX, l.frame.flipY, l.frame.side), r.uniform1f(E.uAim, l.tilt + m.value), r.uniform3f(E.uFocus, f.angle, Math.max(.06, .25 * l.spread), 1.4 * f.strength), r.uniform1f(E.uSway, 1), r.drawArrays(r.TRIANGLES, 0, 3);
                let U = Math.abs(k - m.value) > 1e-4 || Math.abs(m.velocity) > 1e-4 || Math.abs(A - f.strength) > .001,
                  P = l.speed > 0 || h < 1 || U,
                  I = null != $ && performance.now() - w >= $;
                P && !I && v && y && (g = requestAnimationFrame(N))
              },
              C = () => {
                !g && !b && v && y && (x = performance.now(), g = requestAnimationFrame(N))
              };
            P.current = () => {
              S(), C()
            };
            let k = t => {
                let r = e.getBoundingClientRect();
                d.x = t.clientX - r.left, d.y = t.clientY - r.top, d.inside = t.clientX >= r.left && t.clientX <= r.right && t.clientY >= r.top && t.clientY <= r.bottom, C()
              },
              A = () => {
                d.inside = !1, C()
              },
              M = e => {
                "mouse" !== e.pointerType && A()
              };
            window.addEventListener("pointermove", k, {
              passive: !0
            }), window.addEventListener("pointerup", M, {
              passive: !0
            }), window.addEventListener("pointercancel", M, {
              passive: !0
            }), document.documentElement.addEventListener("pointerleave", A);
            let T = e => {
                e.preventDefault(), b = !0, cancelAnimationFrame(g), g = 0
              },
              B = () => L(e => e + 1);
            t.addEventListener("webglcontextlost", T), t.addEventListener("webglcontextrestored", B);
            let W = new ResizeObserver(() => {
              S(), C()
            });
            W.observe(e);
            let R = new IntersectionObserver(e => {
              v = e.some(e => e.isIntersecting), C()
            });
            R.observe(e);
            let F = () => {
              y = "hidden" !== document.visibilityState, C()
            };
            return document.addEventListener("visibilitychange", F), S(), C(), () => {
              cancelAnimationFrame(g), P.current = null, W.disconnect(), R.disconnect(), window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", M), window.removeEventListener("pointercancel", M), document.documentElement.removeEventListener("pointerleave", A), document.removeEventListener("visibilitychange", F), t.removeEventListener("webglcontextlost", T), t.removeEventListener("webglcontextrestored", B), r.isContextLost() || (r.deleteVertexArray(n), r.deleteProgram(a.program))
            }
          }, [I]), (0, a.jsx)("div", {
            ref: E,
            className: `pointer-events-none relative h-full w-full overflow-hidden ${M}`.trim(),
            style: {
              position: "relative",
              width: "100%",
              height: "100%",
              overflow: "hidden",
              pointerEvents: "none",
              ...T
            },
            children: (0, a.jsx)("canvas", {
              ref: U,
              style: {
                position: "absolute",
                inset: 0,
                display: "block",
                width: "100%",
                height: "100%"
              },
              className: "absolute inset-0 block h-full w-full"
            })
          })
        }
    },
    75709: (e, t, r) => {
      "use strict";

      function a(e, t) {
        let r = window.matchMedia("(pointer: coarse)").matches ? 1e3 / 30 - 2 : 0,
          a = performance.now(),
          n = 0,
          i = -1 / 0,
          s = o => {
            (null == t || performance.now() - a < t) && (n = requestAnimationFrame(s)), o - i >= r && (i = o, e(o))
          };
        return n = requestAnimationFrame(s), {
          redraw: () => {
            e(performance.now())
          },
          stop: () => cancelAnimationFrame(n)
        }
      }
      r.d(t, {
        A: () => a
      })
    },
    78881: () => {},
    82413: (e, t, r) => {
      "use strict";
      r.d(t, {
        A: () => i,
        k: () => n
      });
      var a = r(12115);
      let n = {
        satoshi: "'Satoshi', sans-serif",
        firacode: "'Fira Code', monospace",
        poppins: "'Poppins', sans-serif",
        array: "'Array', sans-serif",
        drippy: "'Were-Beast', sans-serif",
        minecraft: "'Minecraftia', sans-serif",
        outfit: "'Outfit', sans-serif",
        chillax: "'Chillax', sans-serif",
        velocity: "'Panchang', sans-serif",
        technor: "'Technor', sans-serif",
        jetbrains_mono: "'JetBrains Mono', monospace",
        silkscreen: "'Silkscreen', serif",
        parkinsans: "'Parkinsans', serif"
      };

      function i({
        font: e,
        letterSpacing: t
      }) {
        let r = {
          1: "-0.5px",
          2: null,
          3: "1.5px"
        };
        return (0, a.useEffect)(() => {
          let a = document.head;
          if ("object" == typeof e) {
            let n = e.url;
            new FontFace("USERFONT", `url(${n})`).load().then(e => {
              document.fonts.add(e), document.body.style.fontFamily = "USERFONT, sans-serif";
              let n = document.createElement("style");
              n.innerHTML = `
                    button, input, select, textarea, span, a {
                        font-family: USERFONT, sans-serif;
                        font-size-adjust: initial;

                    }
                `, a.appendChild(n);
              let i = t ? r[t] : null;
              i && (document.body.style.letterSpacing = i)
            }).catch(e => {
              console.error("Failed to load font:", e)
            })
          } else {
            let t = document.createElement("link");
            switch (t.rel = "stylesheet", t.dataset.font = e, e) {
              case "firacode":
                t.href = "https://fonts.googleapis.com/css2?family=Fira+Code:wght@500&display=swap";
                break;
              case "poppins":
                t.href = "https://fonts.googleapis.com/css2?family=Poppins&display=swap";
                break;
              case "array":
                t.href = "https://api.fontshare.com/v2/css?f[]=array@400&display=swap";
                break;
              case "drippy":
                t.href = "https://fonts.cdnfonts.com/css/were-beast-2";
                break;
              case "minecraft":
                t.href = "https://fonts.cdnfonts.com/css/minecraftia";
                break;
              case "outfit":
                t.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap";
                break;
              case "chillax":
                t.href = "https://api.fontshare.com/v2/css?f[]=chillax@500&display=swap";
                break;
              case "velocity":
                t.href = "https://api.fontshare.com/v2/css?f[]=panchang@500&display=swap";
                break;
              case "technor":
                t.href = "https://api.fontshare.com/v2/css?f[]=technor@400&display=swap";
                break;
              case "jetbrains_mono":
                t.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital@0;1&display=swap";
                break;
              case "silkscreen":
                t.href = "https://fonts.googleapis.com/css2?family=Silkscreen&display=swap";
                break;
              case "parkinsans":
                t.href = "https://fonts.googleapis.com/css2?family=Parkinsans:wght@500&display=swap";
                break;
              default:
                t.href = ""
            }
            t.href && a.appendChild(t);
            let r = document.createElement("style");
            return r.dataset.font = e, r.innerHTML = `
                body, * {
                    font-family: ${n[e]||"sans-serif"} !important;
                }
            `, a.appendChild(r), () => {
              t.parentNode && a.removeChild(t), r.parentNode && a.removeChild(r)
            }
          }
        }, [e]), null
      }
    },
    96173: () => {}
  }
]);
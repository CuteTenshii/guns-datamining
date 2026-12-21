(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5295], {
    7092: e => {
      e.exports = {
        container: "GUNS__a3-24c433d6-378c65c5-2a8e726a",
        label: "GUNS__4f-eeffaf02-c3f457dc-e1ef8e24",
        shell: "GUNS__3b-14d46023-9e79b44b-159c4ff0",
        iconSlot: "GUNS__d3-c21cfd38-430b0eff-b94dc041",
        trigger: "GUNS__5d-ca15789f-fd0ac2bd-19e39093",
        triggerWithIcon: "GUNS__65-05a6d251-5f226ec3-05f5c4ce",
        value: "GUNS__07-9e3274c0-c9b7af62-a0bf4c90",
        placeholder: "GUNS__48-aee4e72d-4ec1dc72-c8ce0788",
        chevrons: "GUNS__bf-591b5384-98753a6b-866fb128",
        dropdown: "GUNS__07-c3fa643a-8fe967b1-59b4fc78",
        optionList: "GUNS__38-ea4b0fb7-4d271638-45d22497",
        option: "GUNS__58-75b6f7ee-8f90fb52-c8d87b43",
        emptyState: "GUNS__a1-5fe1652b-2b03f8ad-cf811adc"
      }
    },
    9992: (e, a, t) => {
      "use strict";
      t.d(a, {
        A: () => r
      });
      var s = t(95155),
        o = t(98241),
        n = t.n(o);

      function r({
        children: e,
        featureName: a,
        transparent: t,
        isPremiumLayoutSettings: o
      }) {
        return (0, s.jsxs)("div", {
          className: n().featureContainerWrapper,
          "data-dashboard-feature-label": "string" == typeof a ? a : void 0,
          children: [(0, s.jsx)("span", {
            className: `${n().featureContainerSpan}`,
            children: a
          }), (0, s.jsx)("div", {
            className: `${n().featureContainer} ${o?n().premiumLayout:""}`,
            style: {
              backgroundColor: t && "transparent",
              padding: t && 0
            },
            children: e
          })]
        })
      }
    },
    21924: (e, a, t) => {
      "use strict";
      t.d(a, {
        A: () => u
      });
      var s = t(95155),
        o = t(29722),
        n = t(12115),
        r = t(98241),
        i = t.n(r),
        l = t(51047),
        c = t.n(l);
      let d = (e, a) => {
        if ("number" == typeof e && Number.isFinite(e)) return e;
        if ("string" == typeof e) {
          let a = Number(e);
          if (!Number.isNaN(a)) return a
        }
        return a
      };

      function u({
        featureName: e,
        marks: a,
        value: t,
        defaultValue: r,
        onChangeFunction: l,
        label: f,
        className: p,
        min: m,
        max: b,
        step: _,
        disabled: h,
        onChange: S,
        onFocus: g,
        onBlur: N,
        onPointerDown: v,
        onPointerUp: x,
        onPointerCancel: y,
        ...w
      }) {
        let U = d(m, 0),
          G = d(b, 100),
          k = d(_, 1) || 1,
          j = t ?? r ?? U,
          C = void 0 !== t,
          [A, L] = (0, n.useState)(j),
          [E, T] = (0, n.useState)(!1),
          [F, R] = (0, n.useState)(!1);
        (0, n.useEffect)(() => {
          C || L(r ?? U)
        }, [r, C, U]);
        let M = C ? t ?? U : A,
          I = Math.min(G, Math.max(U, M)),
          B = Math.max(G - U, Number.EPSILON),
          D = (I - U) / B * 100;
        (0, n.useEffect)(() => {
          C || L(e => Math.min(G, Math.max(U, e)))
        }, [C, U, G]);
        let O = (0, n.useMemo)(() => a?.length ? a.map(e => ({
            ...e,
            normalizedValue: Math.min(G, Math.max(U, e.value)),
            position: Math.min(100, Math.max(0, (Math.min(G, Math.max(U, e.value)) - U) / B * 100))
          })) : [], [a, U, G, B]),
          P = (0, n.useMemo)(() => {
            if (!f) return `${I}`;
            let e = "function" == typeof f ? f(I) : f;
            return null == e || !1 === e ? `${I}` : e
          }, [f, I]),
          $ = !h && (E || F),
          z = "string" == typeof e ? e : void 0;
        return (0, s.jsxs)("div", {
          className: i().inputContainerWrapper,
          "data-dashboard-feature-label": z,
          children: [e && (0, s.jsx)("h1", {
            className: i().featureName,
            style: {
              marginLeft: 0
            },
            children: e
          }), (0, s.jsx)("div", {
            className: (0, o.A)(i().inputWrapperDiv, c().wrapper, p),
            "data-vaul-no-drag": !0,
            children: (0, s.jsx)("div", {
              className: c().sliderContent,
              children: (0, s.jsxs)("div", {
                className: c().sliderShell,
                onMouseEnter: () => T(!0),
                onMouseLeave: () => {
                  F || T(!1)
                },
                children: [(0, s.jsxs)("div", {
                  className: c().track,
                  children: [(0, s.jsx)("div", {
                    className: c().progress,
                    style: {
                      width: `${D}%`
                    }
                  }), (0, s.jsx)("div", {
                    className: c().thumb,
                    style: {
                      left: `calc(${D}% - (var(--thumb-size) / 2))`
                    },
                    "data-visible": $,
                    children: (0, s.jsx)("span", {
                      className: c().tooltip,
                      "data-visible": $,
                      children: P
                    })
                  })]
                }), (0, s.jsx)("input", {
                  ...w,
                  type: "range",
                  min: U,
                  max: G,
                  step: k,
                  value: I,
                  disabled: h,
                  className: c().range,
                  onChange: e => {
                    let a = Number(e.target.value);
                    Number.isNaN(a) || (C || L(a), l?.(a), S?.(e))
                  },
                  onFocus: e => {
                    T(!0), g?.(e)
                  },
                  onBlur: e => {
                    T(!1), N?.(e)
                  },
                  onPointerDown: e => {
                    R(!0), v?.(e)
                  },
                  onPointerUp: e => {
                    R(!1), x?.(e)
                  },
                  onPointerCancel: e => {
                    R(!1), y?.(e)
                  },
                  "aria-valuemin": U,
                  "aria-valuemax": G,
                  "aria-valuenow": I
                }), O.length > 0 && (0, s.jsx)("div", {
                  className: c().marks,
                  children: O.map((e, a) => (0, s.jsxs)("div", {
                    className: c().mark,
                    style: {
                      left: `${e.position}%`
                    },
                    children: [(0, s.jsx)("span", {
                      className: c().markDot,
                      "data-active": e.normalizedValue <= I
                    }), e.label && (0, s.jsx)("span", {
                      className: c().markLabel,
                      children: e.label
                    })]
                  }, `${e.value}-${a}`))
                })]
              })
            })
          })]
        })
      }
    },
    22834: (e, a, t) => {
      "use strict";
      t.d(a, {
        n: () => p
      });
      var s = t(95155),
        o = t(12115),
        n = t(67361),
        r = t.n(n);
      let i = (0, o.createContext)(null),
        l = (0, o.createContext)(null),
        c = (...e) => e.filter(Boolean).join(" "),
        d = () => {
          let e = (0, o.useContext)(i);
          if (!e) throw Error("Accordion components must be used within <Accordion>");
          return e
        },
        u = () => {
          let e = (0, o.useContext)(l);
          if (!e) throw Error("Accordion.Item subcomponents must be used within <Accordion.Item>");
          return e
        },
        f = (e, a) => a ? Array.isArray(e) ? e : "string" == typeof e ? [e] : [] : Array.isArray(e) ? e[0] ?? null : "string" == typeof e ? e : e ?? null,
        p = Object.assign(({
          children: e,
          value: a,
          defaultValue: t,
          multiple: n = !1,
          onChange: l,
          className: d = "",
          ...u
        }) => {
          let p = void 0 !== a,
            m = p ? f(a, n) : null,
            [b, _] = (0, o.useState)(() => f(t, n)),
            h = p ? m : b,
            S = (0, o.useCallback)(e => n ? Array.isArray(h) && h.includes(e) : h === e, [h, n]),
            g = (0, o.useCallback)(e => {
              let a = ((e, a, t) => {
                if (t) {
                  let t = Array.isArray(e) ? e : [];
                  return t.includes(a) ? t.filter(e => e !== a) : [...t, a]
                }
                return e === a ? null : a
              })(h, e, n);
              p || _(a), l?.(a)
            }, [h, p, n, l]),
            N = (0, o.useMemo)(() => ({
              multiple: n,
              currentValue: h,
              toggleItem: g,
              isItemActive: S
            }), [n, h, g, S]);
          return (0, s.jsx)(i.Provider, {
            value: N,
            children: (0, s.jsx)("div", {
              className: c(r().accordion, d),
              ...u,
              children: e
            })
          })
        }, {
          Item: ({
            value: e,
            children: a,
            className: t = "",
            ...n
          }) => {
            let i = d(),
              u = (0, o.useId)(),
              f = (0, o.useRef)(`${u}-control`),
              p = (0, o.useRef)(`${u}-panel`),
              m = i.isItemActive(e),
              b = (0, o.useMemo)(() => ({
                value: e,
                controlIdRef: f,
                panelIdRef: p
              }), [e]);
            return (0, s.jsx)(l.Provider, {
              value: b,
              children: (0, s.jsx)("div", {
                ...n,
                className: c(r().item, t),
                "data-active": m || void 0,
                children: a
              })
            })
          },
          Control: (0, o.forwardRef)(function({
            children: e,
            className: a = "",
            onClick: t,
            disabled: o,
            id: n,
            ...i
          }, l) {
            let f = d(),
              p = u(),
              m = n ?? p.controlIdRef.current;
            p.controlIdRef.current = m;
            let b = f.isItemActive(p.value);
            return (0, s.jsx)("button", {
              type: "button",
              ...i,
              id: m,
              ref: l,
              className: c(r().control, a),
              "data-active": b || void 0,
              disabled: o,
              onClick: e => {
                t?.(e), e.defaultPrevented || o || f.toggleItem(p.value)
              },
              children: e
            })
          }),
          Panel: (0, o.forwardRef)(function({
            children: e,
            className: a = "",
            id: t,
            ...n
          }, i) {
            let l = d(),
              f = u(),
              p = t ?? f.panelIdRef.current;
            f.panelIdRef.current = p;
            let m = l.isItemActive(f.value),
              b = (0, o.useRef)(null),
              [_, h] = (0, o.useState)(0),
              [S, g] = (0, o.useState)(!1);
            (0, o.useEffect)(() => {
              let e = b.current;
              if (!e) return;
              let a = window,
                t = () => {
                  h(e.scrollHeight), g(!0)
                };
              if (t(), void 0 !== a.ResizeObserver) {
                let s = new a.ResizeObserver(t);
                return s.observe(e), () => s.disconnect()
              }
              return a.addEventListener("resize", t), () => a.removeEventListener("resize", t)
            }, []);
            let N = m ? S && _ > 0 ? `${_}px` : void 0 : "0px";
            return (0, s.jsx)("div", {
              ...n,
              id: p,
              ref: i,
              className: c(r().panel, a),
              "data-active": m || void 0,
              children: (0, s.jsx)("div", {
                ref: b,
                className: r().content,
                style: {
                  overflow: "hidden",
                  maxHeight: N,
                  opacity: +!!m,
                  transition: S ? "max-height 220ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms ease" : void 0
                },
                children: (0, s.jsx)("div", {
                  className: r().contentInner,
                  children: e
                })
              })
            })
          })
        })
    },
    26442: (e, a, t) => {
      "use strict";

      function s(e, a) {
        let t = new Map,
          s = s => {
            if (!(a && s.target instanceof Element && a(s.target))) {
              if ("mouse" === s.pointerType) {
                0 === s.button && e(s.clientX, s.clientY);
                return
              }
              t.set(s.pointerId, {
                x: s.clientX,
                y: s.clientY
              })
            }
          },
          o = a => {
            let s = t.get(a.pointerId);
            s && (t.delete(a.pointerId), 10 >= Math.hypot(a.clientX - s.x, a.clientY - s.y) && e(a.clientX, a.clientY))
          },
          n = e => t.delete(e.pointerId);
        return document.addEventListener("pointerdown", s, {
          passive: !0
        }), document.addEventListener("pointerup", o, {
          passive: !0
        }), document.addEventListener("pointercancel", n, {
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", s), document.removeEventListener("pointerup", o), document.removeEventListener("pointercancel", n)
        }
      }
      t.d(a, {
        _: () => s
      })
    },
    30184: (e, a, t) => {
      "use strict";
      t.d(a, {
        A: () => _
      });
      var s = t(95155),
        o = t(12115),
        n = t(47650),
        r = t(29722),
        i = t(98241),
        l = t.n(i),
        c = t(65095),
        d = t.n(c);
      let u = "#1c1c1c",
        f = (e, a, t) => Math.min(Math.max(e, a), t),
        p = e => {
          if (!e) return "";
          let a = e.trim(),
            t = a.replace(/^#/, "").replace(/[^0-9a-f]/gi, "").slice(0, 6).toLowerCase();
          return t ? `#${t}` : a.startsWith("#") ? "#" : ""
        },
        m = e => {
          let a, t, s, o, n, r, i, {
            r: l,
            g: c,
            b: d
          } = {
            r: (a = parseInt(e.replace("#", ""), 16)) >> 16 & 255,
            g: a >> 8 & 255,
            b: 255 & a
          };
          return r = (n = Math.max(t = l / 255, s = c / 255, o = d / 255)) - Math.min(t, s, o), i = 0, 0 !== r && (i = (n === t ? (s - o) / r % 6 : n === s ? (o - t) / r + 2 : (t - s) / r + 4) * 60) < 0 && (i += 360), {
            h: i,
            s: 0 === n ? 0 : r / n,
            v: n
          }
        },
        b = (0, s.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "19",
          height: "19",
          viewBox: "0 0 24 24",
          children: (0, s.jsx)("path", {
            fill: "currentColor",
            d: "M19.5 3.56a2.26 2.26 0 0 0-3.18 0l-2.05 2.05l-.48-.48a.75.75 0 0 0-1.06 0l-1 1a.75.75 0 0 0 0 1.06l.48.48l-6.8 6.8a2.5 2.5 0 0 0-.66 1.15l-.54 2.06a1 1 0 0 0 1.21 1.21l2.06-.54a2.5 2.5 0 0 0 1.15-.66l6.8-6.8l.48.48a.75.75 0 0 0 1.06 0l1-1a.75.75 0 0 0 0-1.06l-.48-.48l2.05-2.05a2.26 2.26 0 0 0 0-3.18Z"
          })
        });

      function _({
        featureName: e,
        onChangeFunction: a,
        value: t,
        placeholder: i = "#000000",
        icon: c,
        className: h,
        disabled: S,
        style: g,
        ...N
      }) {
        let v = (0, o.useRef)(null),
          x = (0, o.useRef)(null),
          y = (0, o.useRef)(null),
          [w, U] = (0, o.useState)(!1),
          [G, k] = (0, o.useState)(() => m(u)),
          [j, C] = (0, o.useState)(u),
          [A, L] = (0, o.useState)({
            left: 0,
            top: 0,
            width: 220
          }),
          [E, T] = (0, o.useState)(!1),
          F = p("string" == typeof t ? t : ""),
          R = (0, o.useMemo)(() => F ? (e => {
            if (/^#[0-9a-f]{6}$/i.test(e)) return e.toLowerCase();
            if (/^#[0-9a-f]{3}$/i.test(e)) return `#${e.slice(1).split("").map(e=>`${e}${e}`).join("")}`.toLowerCase();
            return null
          })(F) : null, [F]),
          M = R ?? j;
        (0, o.useEffect)(() => {
          R && C(R)
        }, [R]), (0, o.useEffect)(() => {
          k(m(M))
        }, [M]), (0, o.useEffect)(() => {
          T(!0)
        }, []);
        let I = (0, o.useCallback)(() => {
          if (!v.current) return;
          let e = v.current.getBoundingClientRect(),
            a = Math.min(270, e.width),
            t = y.current?.offsetHeight ?? 260,
            s = e.bottom + 10;
          if (s + t > window.innerHeight - 12) {
            let a = e.top - 10 - t;
            a >= 12 && (s = a)
          }
          let o = window.innerWidth - a - 12;
          L({
            left: f(e.left, 12, Math.max(12, o)),
            top: s,
            width: a
          })
        }, []);
        (0, o.useLayoutEffect)(() => {
          if (!w) return;
          let e = () => {
            I()
          };
          return e(), window.addEventListener("resize", e), window.addEventListener("scroll", e, !0), () => {
            window.removeEventListener("resize", e), window.removeEventListener("scroll", e, !0)
          }
        }, [w, I]), (0, o.useEffect)(() => {
          if (!w) return;
          let e = e => {
              let a = e.target,
                t = v.current,
                s = y.current;
              t && t.contains(a) || s && s.contains(a) || U(!1)
            },
            a = e => {
              "Escape" === e.key && U(!1)
            };
          return document.addEventListener("mousedown", e), document.addEventListener("keydown", a), () => {
            document.removeEventListener("mousedown", e), document.removeEventListener("keydown", a)
          }
        }, [w]);
        let B = (0, o.useCallback)(e => {
            k(e);
            let t = (e => {
              let a, {
                r: t,
                g: s,
                b: o
              } = (({
                h: e,
                s: a,
                v: t
              }) => {
                let s = t * a,
                  o = s * (1 - Math.abs(e / 60 % 2 - 1)),
                  n = t - s,
                  r = 0,
                  i = 0,
                  l = 0;
                e < 60 ? (r = s, i = o) : e < 120 ? (r = o, i = s) : e < 180 ? (i = s, l = o) : e < 240 ? (i = o, l = s) : e < 300 ? (r = o, l = s) : (r = s, l = o);
                let c = Math.round((r + n) * 255);
                return {
                  r: c,
                  g: Math.round((i + n) * 255),
                  b: Math.round((l + n) * 255)
                }
              })({
                ...e,
                h: (e.h % 360 + 360) % 360,
                s: f(e.s, 0, 1),
                v: f(e.v, 0, 1)
              });
              return a = e => e.toString(16).padStart(2, "0"), `#${a(t)}${a(s)}${a(o)}`
            })(e);
            C(t), a?.(t)
          }, [a]),
          D = (0, o.useCallback)(e => {
            let t = p(e.target.value);
            a?.(t)
          }, [a]),
          O = (0, o.useCallback)((e, a) => {
            if (!x.current) return;
            let t = x.current.getBoundingClientRect(),
              s = f((e - t.left) / t.width, 0, 1),
              o = f((a - t.top) / t.height, 0, 1);
            B({
              h: G.h,
              s: s,
              v: 1 - o
            })
          }, [G.h, B]),
          P = (0, o.useCallback)(e => {
            if (S) return;
            e.preventDefault();
            let a = e.pointerId;
            O(e.clientX, e.clientY);
            let t = e => {
                e.pointerId === a && O(e.clientX, e.clientY)
              },
              s = e => {
                e.pointerId === a && (document.removeEventListener("pointermove", t), document.removeEventListener("pointerup", s))
              };
            document.addEventListener("pointermove", t), document.addEventListener("pointerup", s)
          }, [S, O]),
          $ = (0, o.useCallback)(e => {
            B({
              ...G,
              h: Number(e.target.value)
            })
          }, [G, B]),
          z = (0, o.useCallback)(() => {
            S || U(e => (e || I(), !0))
          }, [S, I]),
          W = (0, o.useCallback)(() => {
            S || U(e => {
              let a = !e;
              return a && I(), a
            })
          }, [S, I]),
          H = (0, r.A)(l().inputWrapperInput, d().textInput, c && d().textInputWithIcon, h),
          V = "u" > typeof document ? document.body : null,
          J = !!(w && E && V),
          q = J ? {
            position: "fixed",
            left: `${A.left}px`,
            top: `${A.top}px`,
            width: `${A.width}px`
          } : void 0,
          X = "string" == typeof e ? e : void 0,
          K = (0, s.jsxs)("div", {
            ref: y,
            className: d().panel,
            style: q,
            "data-vaul-no-drag": !0,
            children: [(0, s.jsxs)("div", {
              ref: x,
              className: d().svArea,
              style: {
                backgroundColor: `hsl(${G.h}, 100%, 50%)`
              },
              onPointerDown: P,
              children: [(0, s.jsx)("div", {
                className: d().svWhiteOverlay
              }), (0, s.jsx)("div", {
                className: d().svBlackOverlay
              }), (0, s.jsx)("div", {
                className: d().svCursor,
                style: {
                  left: `${100*G.s}%`,
                  top: `${(1-G.v)*100}%`
                }
              })]
            }), (0, s.jsx)("div", {
              className: d().hueSliderWrapper,
              children: (0, s.jsx)("input", {
                type: "range",
                min: 0,
                max: 360,
                step: 1,
                value: G.h,
                onChange: $,
                className: d().hueSlider,
                disabled: S
              })
            })]
          });
        return (0, s.jsxs)("div", {
          className: l().inputContainerWrapper,
          "data-dashboard-feature-label": X,
          children: [(0, s.jsx)("h1", {
            className: l().featureName,
            children: e
          }), (0, s.jsxs)("div", {
            className: (0, r.A)(l().inputWrapperDiv, d().wrapper),
            ref: v,
            children: [(0, s.jsx)("button", {
              type: "button",
              className: d().leftSwatchButton,
              onClick: W,
              style: {
                cursor: S ? "not-allowed" : "pointer"
              },
              disabled: S,
              children: (0, s.jsx)("span", {
                className: d().colorSwatch,
                style: {
                  backgroundColor: M
                }
              })
            }), c && (0, s.jsx)("span", {
              className: d().leftIcon,
              children: c
            }), (0, s.jsx)("input", {
              type: "text",
              autoComplete: "off",
              spellCheck: !1,
              inputMode: "text",
              maxLength: 7,
              className: H,
              placeholder: i,
              value: F,
              onChange: D,
              onFocus: z,
              onClick: z,
              disabled: S,
              style: g,
              ...N
            }), (0, s.jsx)("button", {
              type: "button",
              className: d().pickerButton,
              onClick: W,
              disabled: S,
              children: b
            }), w && (J && V ? (0, n.createPortal)(K, V) : K)]
          })]
        })
      }
    },
    32240: (e, a, t) => {
      "use strict";

      function s(e) {
        return {
          tabIndex: 0,
          onClick: e,
          onKeyDown: a => {
            ("Enter" === a.key || " " === a.key) && (a.preventDefault(), e())
          }
        }
      }
      t.d(a, {
        A: () => s
      })
    },
    43477: e => {
      e.exports = {
        featureGap: "GUNS__f8-36442cf1-633c2941-ec04ba9a",
        generalComponentRight: "GUNS__1b-e42e8b85-e3e6f07f-16a5a52f",
        generalComponentLeft: "GUNS__3c-ca930601-a3ebba23-5a80c79a",
        settingsComponent: "GUNS__46-ddf97968-5a7e1046-15b9dda6",
        generalComponentContainer: "GUNS__09-774382c3-57b805e5-a212ece6",
        featureRow: "GUNS__f1-cc829fe6-2903c1a9-1f5bda1a",
        layoutControlsStack: "GUNS__d2-33e4d226-0d4a3774-0d73b7db",
        layoutDropdownRow: "GUNS__35-05a9e401-46cba892-49f8732e",
        premiumNavigation: "GUNS__15-fe4c36c7-d299ccbe-a5871c14",
        active: "GUNS__21-b1fbab52-1a408719-b0e8e664",
        buttonDisabled: "GUNS__8e-8d7c8209-0a1df6e7-188a8711",
        buttonEnabled: "GUNS__94-d3720c82-616d1568-92e52560",
        borderDiv: "GUNS__e7-7271713a-7347acf8-3359dc68",
        borderControlsRow: "GUNS__4a-e4f66c0a-4a85a784-209d8397",
        modernLayoutComponentLeft: "GUNS__d0-2a0d29db-82efff2b-4c913a14",
        typewriter: "GUNS__b0-3bab2bb3-08b4eda8-fb7778ed",
        typewriterWrapper: "GUNS__0c-ad22cffd-36d192bc-94db58de",
        tagsInputWrapper: "GUNS__e8-c53670da-214ecab2-89996df0",
        tagsWrapper: "GUNS__5c-62fae5b6-708c76a2-4daecd14",
        manageTypewriter: "GUNS__3c-c70f1c03-1a97d0e8-d1972d0f",
        addTag: "GUNS__2d-12aa9f70-8a131f54-d78e4aa9",
        tags: "GUNS__ec-3f195a31-efc145ec-f29a68f5",
        typewriterTagContainer: "GUNS__a7-b0fd6e25-2ec90e52-bae1efa1",
        typewriterDragHandle: "GUNS__8a-3070c3a3-ef3624e3-3092a359",
        tag: "GUNS__9a-55842480-5e7019c0-83b2a7cc",
        tagName: "GUNS__2c-2e936af4-4760a69b-13403bc8",
        tagActions: "GUNS__bd-18d0ce71-d5017d82-43da4d6e",
        tagActionButton: "GUNS__e2-92c34b7b-d0bc8a48-c4ea3afd",
        editTagButton: "GUNS__36-8d103e34-37692816-d3a9759b",
        removeTag: "GUNS__c2-ebcecdd9-6e3a1cd4-c5450ba5",
        tagEditInput: "GUNS__b4-e9ba675e-32274d8b-3e099940",
        saveTypewriter: "GUNS__ae-2105fdaa-af22acd0-03ad0a6f",
        typewriterDisabled: "GUNS__29-34541698-1465b056-66ae4b52",
        typewriterEnabled: "GUNS__65-80aa4e1e-688f529e-93784047",
        myTexts: "GUNS__df-93202286-9ae95b22-b1779d46",
        simplisticLayout: "GUNS__b6-e634499e-96563531-72caf5b8",
        buttonEditor: "GUNS__2d-ef4c70a2-ec572fd1-eb7578c8",
        settings: "GUNS__5d-da6f4b52-e536ad3b-80cd696a",
        buttonEditorHeading: "GUNS__2b-89f9e32d-2774aae0-be8fa22a",
        modalButtonGap: "GUNS__ee-426d4f33-33a320ae-9bb22d53",
        addButtonSpan: "GUNS__54-8c4df733-0d9e0da0-916b06d1",
        buttons: "GUNS__57-b71f4526-c11efaf7-6e14893e",
        buttonCount: "GUNS__4d-b80acf1c-ae8aeeec-da0cb186",
        buttonPreview: "GUNS__1c-d473fe1c-f912b066-f8475241",
        buttonGap: "GUNS__6b-9a71ac33-e0d33dc7-a61319c4",
        buttonDiv: "GUNS__35-cef5c06a-ccdd2745-43b5891b",
        editButton: "GUNS__b1-320ffd38-5dc0ad2d-1e7dbce7",
        deleteButton: "GUNS__6c-bc6e0ebe-2649bc26-fd08fffc",
        buttonSettingsHeading: "GUNS__59-72757c60-100621cd-f9ada352",
        settingsContainer: "GUNS__58-875e08fb-4c7c400f-ae75eed1",
        iconUpload: "GUNS__25-f5b44b53-68dd5154-a771d950",
        uploadCardText: "GUNS__28-e6a5a33b-d0952925-dab442a2",
        uploaderMessage: "GUNS__f1-e8125eef-6a9b3ab9-f84f5631",
        uploadCardImage: "GUNS__2d-527bc255-4f6ecd1f-f3f221e3",
        uploaderHeadingText: "GUNS__9f-5c742e4f-11388048-43664f36",
        iconUploadWrapper: "GUNS__c2-f7c22fa1-7e117704-35d60f2d",
        fileBadge: "GUNS__ba-517d2b5b-0764671b-90a8a941",
        buttonContainer: "GUNS__1a-9d241dd4-3c510374-93d32ba2",
        dragHandleContainer: "GUNS__ad-97b3f0a6-6cce40d1-b9431d86",
        buttonWrapper: "GUNS__86-0daaa4e5-14c0619c-0ba352df",
        metadataContainer: "GUNS__2f-b20e2ac2-9970bec2-9cc32e9e",
        metadataContainerDescription: "GUNS__a4-97807326-5ce4d36b-68ed0698",
        metadataCustomization: "GUNS__35-196854c0-20e52158-6eae1eef",
        fileInputStyle: "GUNS__3b-07b6cc1a-9ea27eaa-5c7777f7",
        websiteImageText: "GUNS__2c-d5b0d51b-77495517-2567c8a8",
        metadataPreviewText: "GUNS__27-97c49254-307e2bab-5bde0c15",
        metadataContainerWrapper: "GUNS__f6-761bf2dc-f01326c5-f29c6554",
        metadataCustomizationWrapper: "GUNS__ed-1ebbfe8d-132c7f27-cbec805e",
        metadataPreview: "GUNS__20-65697431-30c9fcd3-d7364230",
        preview: "GUNS__9a-21a5b0c6-badf1315-bede8fae",
        previewDescription: "GUNS__ee-fc2d3cd5-784eef4e-5b8a7f11",
        imageWrapper: "GUNS__aa-717a96ca-0568395b-6274fb74",
        switchWrapper: "GUNS__f4-c9479b52-50960148-69435efc",
        userInformationOverlayText: "GUNS__f6-245b7806-3e86476e-ad0b4940",
        metadataNotification: "GUNS__47-0d4c1f1b-c12cd480-89b11fd2",
        typewriterSettings: "GUNS__f9-8f27866a-40211da5-71d26ad3",
        saveChangesTypewriter: "GUNS__13-48292c3c-0536a1ad-23626923",
        secondTabButton: "GUNS__45-970326e9-310e23a4-7c2ac44a",
        secondTab: "GUNS__ea-dc7bfc5a-f962aca5-1cd835c5",
        timezonePickerContainer: "GUNS__f4-46701168-421e5b47-fe6c36dc",
        timezoneComboboxWrapper: "GUNS__3d-8642eb77-64179168-017bf3d4",
        timezoneInputRow: "GUNS__3a-38ed0aa4-3e7b48f9-d5462bf1",
        useMyTimezoneBtn: "GUNS__53-024c063d-763b7dd4-638b2d7e",
        timezoneComboboxInput: "GUNS__be-9a074913-7d283fe5-0056b78d",
        timezoneDropdown: "GUNS__0e-76d7bfd1-1560ebde-941299f3",
        timezoneDropdownList: "GUNS__2a-3014a14d-c6989419-1a7b14e4",
        timezoneDropdownItem: "GUNS__29-18f0d9ab-453be0b7-131701b1",
        timezoneDropdownSelected: "GUNS__fe-46787262-af7763c3-3c9f8a0f",
        clockSettingsGroup: "GUNS__6d-f732c894-a1042cf8-759aef47",
        clockSettingRow: "GUNS__75-562bd308-9b994cb1-6a1aa05d",
        clockSettingDivider: "GUNS__a6-67920666-cf49df73-da3af0b5",
        clockSettingLabel: "GUNS__c3-c9bec9ee-04f31365-67de180b",
        segmentControl: "GUNS__68-41590ace-620cccfd-f02177b7",
        segmentBtn: "GUNS__cf-3eb1c422-a7156257-7e0dbd1e",
        segmentActive: "GUNS__10-0db2fefa-7033a6d0-40467c94",
        saveSecondTabButton: "GUNS__62-86e73021-8bac76f7-7934e4ec",
        manageFontsButton: "GUNS__41-2375a732-de76e36e-8842a617",
        manageFontsText: "GUNS__c4-fdfc16be-45249bb4-6b5b64e3",
        manageFontsWrapper: "GUNS__80-4574b40a-aeebe2bb-66ad33c7",
        defaultFontsWrapper: "GUNS__5c-a65f1f93-9f73f49b-d0e71293",
        defaultFontsContainer: "GUNS__72-5dd7f6c2-e47c70fa-385fab0d",
        defaultFontItem: "GUNS__01-00d59559-180f2080-3fb758e0",
        customFontWrapper: "GUNS__db-45e6c70a-8e19063b-d3ff2152",
        customFontDescription: "GUNS__fa-2bcb6b02-b43c2b05-9a1ac96a",
        uploadFontButton: "GUNS__a4-0c01ba70-d3977662-1443aa16",
        uploadFontWrapper: "GUNS__d7-acf76142-f6afa85c-fd0b39f6",
        textFontWrapper: "GUNS__f2-22983594-4ece2925-6a690b23",
        fontModalBody: "GUNS__23-17547bb0-2249f290-fd70a731",
        fontModalContent: "GUNS__8e-5bee41d7-ce7ca8a8-4c86fc01",
        fontModalFooter: "GUNS__0a-d6bb9f3e-bce186f6-08124622",
        saveChangesFonts: "GUNS__7d-3800c993-bcc0dfea-a2715b86",
        activeFont: "GUNS__6a-7427545b-ce17725c-e9997dcf",
        cursorModalItem: "GUNS__31-a1b2b002-d399db0e-822f3433",
        cursorModalItemTitle: "GUNS__99-2068e03c-b30da777-56f950d4",
        cursorModalPreviewBadge: "GUNS__6a-c81da78e-b88a36b2-4c4c3068",
        cursorModalBody: "GUNS__88-08aff479-c26a5fe9-7a26b827",
        cursorModalContainer: "GUNS__ed-1a837c0f-92c65199-c059cf6f",
        cursorEffectsWrapper: "GUNS__9b-07a4796d-1d6c0e95-1957702a",
        customFont: "GUNS__72-05a0bbd7-651c27ec-4a87f549",
        customFontText: "GUNS__4b-313a1a10-b503faa4-49e15745",
        customFontWeight: "GUNS__0d-f0658696-8b3f1b88-1ad8dcef",
        customFontStyle: "GUNS__99-4732b2a1-fbc881b3-1c9d7fb0",
        customFontRemove: "GUNS__55-e1c0e24f-4a6d4868-450f132c",
        customFontInfo: "GUNS__3d-11ac5bbc-0fe776f7-77ffbcb7",
        customFontSettings: "GUNS__21-bed85db7-c887db9a-46925714",
        fontSettingsAccordionItem: "GUNS__85-5fdf516c-499e308d-9eac0fde",
        fontSettingsAccordionControl: "GUNS__ed-ebe91991-f0bdd217-41e42093",
        portfolioSettings: "GUNS__0b-2614049f-eeb34d12-16b515ed",
        portfolioTopSettings: "GUNS__f7-b2b19421-26a218ac-8be7cc70",
        portfolioHeroGrid: "GUNS__77-2e55310b-c9cc3447-5e8a6484",
        portfolioTopSettingsHeader: "GUNS__be-501e217e-c4e58cf6-d3e900c5",
        portfolioManagerHeader: "GUNS__44-54281092-934f314c-af9992be",
        portfolioAddModuleText: "GUNS__b2-ef49c73d-f5488164-ec184f25",
        portfolioModuleTypeIcon: "GUNS__39-b92041b4-6727abbe-f583d58d",
        portfo: "GUNS__3c-b4140428-7bfeb457-e5ee12b1",
        portfolioProfileSettings: "GUNS__85-9196990f-041014ba-c31e2370",
        portfolioManagerActions: "GUNS__d4-2411ad29-1f2b65ea-293bc752",
        portfolioAddModuleGrid: "GUNS__18-73d55763-69cdb1e1-2682f99f",
        portfolioAddModuleOption: "GUNS__47-55ed1814-39b21c40-4116ba1a",
        portfolioAddModuleIcon: "GUNS__0e-f863f464-b3608f44-d15b7901",
        portfolioAddModuleArrow: "GUNS__aa-88092d10-654235cd-fa86b5fa",
        portfolioAddBar: "GUNS__e0-fe715b44-427153db-342632a0",
        portfolioInlineButton: "GUNS__2c-8cf08d3a-30e819ec-c029599b",
        portfolioModulesSettings: "GUNS__f6-7c76db4f-91182902-5a1f26ef",
        portfolioModuleList: "GUNS__e5-577ab770-e8c9091d-2a8cabc8",
        portfolioModuleItem: "GUNS__a5-f70aab84-4856a834-49f3c257",
        portfolioDragHandleStrip: "GUNS__94-74be09d4-2b1591d2-d6bb71b6",
        portfolioModuleContent: "GUNS__0b-fb06fbc0-ef75fff2-7b5b68cc",
        portfolioModuleItemCollapsed: "GUNS__f6-46a46230-687d66f3-2683465b",
        portfolioModuleHeader: "GUNS__79-a22ae690-a363d580-79ce4609",
        portfolioModuleOverlay: "GUNS__f2-b22a72df-59013771-1cbacdf7",
        portfolioModuleHeaderStatic: "GUNS__72-3de2a615-e1cc14f5-a2a0e191",
        portfolioModuleTitle: "GUNS__44-ea19810a-929aab78-8dffc540",
        portfolioModuleBadge: "GUNS__22-072196eb-22e572a7-69bf2207",
        portfolioStaticHandle: "GUNS__cf-9265094b-cdbee3f7-2e914e46",
        portfolioDragHandle: "GUNS__fa-2fad65d3-28a31aac-84b557ed",
        portfolioModuleActions: "GUNS__cc-6d2cf62f-0d70e89c-dd7304e8",
        portfolioProjectHeader: "GUNS__7d-0c49e62f-d0f009ef-2065ceb9",
        portfolioFieldGrid: "GUNS__0a-01a3f636-433a1237-63068cad",
        portfolioFieldStack: "GUNS__49-dd13d930-3ab8d643-8138bd2e",
        portfolioAudioLyricsToggleRow: "GUNS__88-883321a8-a454e938-4776a00f",
        portfolioAudioLyricsToggleText: "GUNS__ac-71dbef1c-5210aaa7-65990341",
        portfolioAudioLyricsToggleButton: "GUNS__ff-603fde7c-ca2545bf-b527d4dd",
        portfolioAudioLyricsHint: "GUNS__27-da0dd2cd-e3358268-e5a83857",
        portfolioAudioLyricsEmpty: "GUNS__d6-e7d30880-8bd27483-827653ae",
        portfolioAudioLyricsActions: "GUNS__8c-323b0594-58f43803-95b03a6b",
        portfolioLyricsResults: "GUNS__2b-f5eac303-688eb3ac-5cfd8d31",
        portfolioLyricsResult: "GUNS__31-d1987987-2f36b16f-6a357a4f",
        portfolioLyricsResultMeta: "GUNS__9e-b798c47f-7d2753df-bfcbaf1b",
        portfolioSectionSpacing: "GUNS__39-068c0434-6f067424-fc401571",
        portfolioField: "GUNS__0c-2a700250-85dd8bae-6828085f",
        portfolioToggleGrid: "GUNS__25-3833707c-ef1ad721-b499230b",
        portfolioProjectEditor: "GUNS__5b-b9db9754-4828862e-cc2a6d47",
        portfolioProjectDragStrip: "GUNS__0a-de035a93-f2d43ff3-ce632717",
        portfolioProjectContent: "GUNS__bb-c71c0fd4-69e8904b-ea08ffa8",
        portfolioProjectList: "GUNS__35-effa120a-ae7e91d2-4247deb7",
        portfolioTagEditor: "GUNS__30-82576f90-84af91bc-b6d27c91",
        portfolioTagList: "GUNS__fa-790bd726-8d477646-c8c65122",
        portfolioProjectTag: "GUNS__49-a28ffbf0-4becd051-4001ccd6",
        portfolioProjectTagHandle: "GUNS__b3-ace43105-106b73cf-ea89fb5e",
        portfolioSkillTagLabel: "GUNS__8e-f09a6dca-42530a27-09ac7b10",
        skillAutocompleteDot: "GUNS__76-ab3c7f15-9d920898-de1239b8",
        skillAutocompleteIcon: "GUNS__56-2b4976fb-64cfb06e-8ec6fe0b",
        portfolioTagInputRow: "GUNS__16-20a82b65-e782cac3-b953ae3e",
        portfolioTagAddButton: "GUNS__33-530c1151-a00110b4-449cb027",
        portfolioInfoPanel: "GUNS__19-8f719604-a848cc64-b95f089c",
        portfolioCardTypeRow: "GUNS__7b-c2ab3911-468645f0-b7b24a37",
        portfolioCardSection: "GUNS__61-5b6af104-7782ae0b-84edd77b",
        portfolioCardTriggerRow: "GUNS__d0-d4d82cc1-fe9af84a-cc05cf4d",
        portfolioCardTriggerInfo: "GUNS__cf-96bc1599-2363c76f-6bb2deea",
        portfolioCardTriggerLabel: "GUNS__cb-4682f2d0-0ee72ab0-07300db3",
        portfolioCardTriggerCurrent: "GUNS__26-fd44d589-34ecc619-be50e500",
        portfolioCardTriggerDisabled: "GUNS__b7-bf93f6a3-daca25e4-0d361efa",
        portfolioSkillsSection: "GUNS__60-e1bb9d1a-586576ac-645c85f8",
        portfolioFieldLabel: "GUNS__f3-7390b765-537f5c14-4169ac65",
        portfolioFieldCount: "GUNS__39-7dd0630e-cfabf8d5-94ddfa8d",
        portfolioSkillsHint: "GUNS__cb-34a02d00-392a6ad6-7c1811fc",
        portfolioMarkdownHint: "GUNS__f9-795141e8-49da5eed-2bcf0bdc",
        portfolioEditorBox: "GUNS__fc-2c4ec393-690afe72-3e770541",
        portfolioMarkdownToolbar: "GUNS__a0-0f40a338-390e97fa-edc9e5f2",
        portfolioToolbarGroup: "GUNS__f2-b633ac2e-21e459e4-2c1b038e",
        portfolioToolbarBtn: "GUNS__50-6cd03cc6-a73ae7a4-7c8456d1",
        portfolioToolbarDivider: "GUNS__d0-8ddb18fb-1b2503bd-ee65b681",
        portfolioToolbarOptionsBtn: "GUNS__c4-7854ffb2-5177880b-d7f702bd",
        portfolioEditorTextarea: "GUNS__7c-60ffaf21-cd71e92b-d32b9f41",
        portfolioInlineCount: "GUNS__fc-5e27bf19-3fa7266a-dd1e2109",
        portfolioStickyAddGrid: "GUNS__21-cc44114c-1c3bd477-88ed50e5",
        portfolioStickyItem: "GUNS__fb-0afea1e1-0b783241-b4db8312",
        portfolioProjectUploadCard: "GUNS__b3-d1e4ad55-e27c1283-7a043dcf",
        skillAutocompleteWrap: "GUNS__01-6fcf4915-d43ac062-e10c1a83",
        skillAutocompleteDropdown: "GUNS__20-17b08fbb-8785485a-c23c8c01",
        skillAutocompleteSuggestion: "GUNS__2b-24f50a7d-e93cbb77-b3f8811d",
        skillAutocompleteSuggestionActive: "GUNS__d1-6234c912-f5764ee7-0ccd3e62",
        heroStyleSection: "GUNS__a4-19c13f2a-81e4675b-70112bef",
        heroStylePicker: "GUNS__65-a933dff8-31be525f-e9101ac6",
        heroStyleOption: "GUNS__2c-145a72a4-67f1eae1-1e906523",
        heroStyleOptionSelected: "GUNS__f7-e362790e-691dcec6-b66acd13",
        heroStylePreview: "GUNS__e5-7cac7ef3-4c8ec908-25d688f8",
        heroStyleLabel: "GUNS__fb-878232ac-96623141-98654451",
        heroToggleSection: "GUNS__5f-8fd23ce5-2bad508c-28703145",
        heroToggleLabel: "GUNS__90-25f6b44c-12daf1b1-e16e612a",
        heroElementsPanel: "GUNS__70-63b502e7-58a8b271-20e8eb93",
        heroRadiusBlock: "GUNS__c6-1b3827be-287abcb5-cbb51542",
        borderToggleRow: "GUNS__b7-bb8988c8-eac91e31-da3f75d9",
        heroRadiusHeader: "GUNS__94-a8edbc9d-35b61b3e-c8a5268c",
        heroRadiusInlineValue: "GUNS__26-1401fbf3-29d657a9-95bf7ce9",
        heroRadiusSliderWrap: "GUNS__97-3805bfe2-6ba76d44-17c6271a",
        heroRadiusSliderCard: "GUNS__09-293a8c14-c9498e8c-c24d04c5",
        heroVisibilityList: "GUNS__b3-8dd70fa5-458fe46c-3c1dd480",
        heroVisibilityRow: "GUNS__94-961684e8-ab30572e-8ea6e755",
        heroVisibilityRowLabel: "GUNS__c0-32e9984d-8b41a169-852ab9fd",
        heroVisibilitySwitchCell: "GUNS__cc-b53edda7-f033de14-2b57e824",
        portfolioProjectUploadCardTitle: "GUNS__7f-66145514-96d08f7f-29c49f2e",
        clickSoundList: "GUNS__e6-b02f5400-15dd0f2c-ccc67f33",
        clickSoundOption: "GUNS__0b-57566a92-50b0250a-50869873",
        clickSoundOptionActive: "GUNS__cc-5111c397-3c373c25-4ffa41c9",
        clickSoundOptionLabel: "GUNS__eb-2c82f17d-bf1dd9e0-8b43c6b6",
        clickSoundPreviewButton: "GUNS__67-b463e7d6-de8b0a06-8f7b9bf1",
        clickSoundUploadButton: "GUNS__86-438fe01b-f9afb55e-b6c14215",
        clickSoundUpload: "GUNS__f4-a1ca6bcd-d478b262-c11b1b66",
        clickSoundUploadDetails: "GUNS__5d-174b81ba-972b983a-6604c1a4",
        clickSoundRemoveButton: "GUNS__bd-fe6c4678-4590b00f-a49a124a",
        clickSoundSaveButton: "GUNS__96-e505c220-ac056d7a-e2856de0",
        portfolioAboutBioSection: "GUNS__21-58649629-def4532f-e9972ab4"
      }
    },
    47256: () => {},
    51047: e => {
      e.exports = {
        wrapper: "GUNS__ec-a9da6dd8-132e02a7-cd16b658",
        sliderContent: "GUNS__96-8304f174-bd54cefb-75d6707a",
        sliderShell: "GUNS__44-193d757e-48269873-02bed72a",
        track: "GUNS__72-5ce6f53d-1413285c-aa6090ba",
        progress: "GUNS__57-039aee70-e5a62261-c63c93e9",
        thumb: "GUNS__20-345a5613-0b52cc9b-60d52f5a",
        range: "GUNS__f2-0dba9ea2-5811641b-e8f7ca3d",
        marks: "GUNS__bb-eca8726a-511bfcaa-1f3a0f0b",
        mark: "GUNS__7d-7a14a53e-dda05dd7-53bba004",
        markDot: "GUNS__d3-1976450f-9b2b2cdf-a9709b05",
        markLabel: "GUNS__b7-e71a8b02-36dda168-51e16392",
        valueLabel: "GUNS__cd-2203985c-bbac1cbe-0445495c",
        tooltip: "GUNS__0d-d338da93-6652d4fb-5730347d"
      }
    },
    54535: e => {
      e.exports = {
        body: "GUNS__d1-89505723-25c9ea4c-1c47e1cb",
        grid: "GUNS__13-86136dfe-1e02a075-81d10d79",
        tile: "GUNS__be-79c79ce3-aaff83b4-e906303b",
        tileSelected: "GUNS__c2-f7bbb9f0-c8248d32-88d160c3",
        thumb: "GUNS__2d-3f7362c7-ee1a191a-35977f4b",
        thumbLayer: "GUNS__cf-a527680e-473dc3f0-3c9daca0",
        tileFooter: "GUNS__91-3bb26ff4-6257ae61-ae7d8144",
        tileLabel: "GUNS__fb-a72a570b-83a046ad-37ca6648",
        lock: "GUNS__1d-5ad9ce5f-50c84f82-3af88bed",
        info: "GUNS__fc-e8ec6213-b0771e04-8cd436db",
        extra: "GUNS__92-4d191739-24cc117e-85a1b1cf",
        extraText: "GUNS__be-d0372784-d9521611-27607ce0",
        extraTitle: "GUNS__e2-930058b2-1e1b6db8-efc52321",
        extraDescription: "GUNS__09-a1ea3d6a-03176f63-c667039d",
        premiumText: "GUNS__b5-33bac6eb-4862ad2d-4767259c",
        footer: "GUNS__16-6621d239-a7f31d6d-f54382ec",
        button: "GUNS__b7-58206202-852a0e2d-51c5f4f6",
        buttonGhost: "GUNS__43-5286cb4c-f2c069dc-ebf2c4cf",
        overlayLight: "GUNS__6d-73bf9761-990a2d98-abddb41a",
        stageLayerIn: "GUNS__95-b8fdb5f8-aa1f21c4-b8faee8a",
        stageLayerOut: "GUNS__39-f2163293-e59cf83b-25da1f84",
        skeleton: "GUNS__eb-bd992ca4-b16d75fc-5e52567b",
        skeletonShimmer: "GUNS__89-af77c648-99c9b72c-9933800b"
      }
    },
    54658: (e, a, t) => {
      "use strict";
      t.d(a, {
        A: () => r,
        d: () => i
      });
      var s = t(95155);
      t(12115);
      var o = t(54535),
        n = t.n(o);

      function r() {
        return (0, s.jsx)("div", {
          className: n().skeleton,
          "aria-hidden": "true"
        })
      }

      function i(e) {
        let a = window;
        if ("function" == typeof a.requestIdleCallback) {
          let t = a.requestIdleCallback(e, {
            timeout: 4e3
          });
          return () => a.cancelIdleCallback?.(t)
        }
        let t = setTimeout(e, 2e3);
        return () => clearTimeout(t)
      }
    },
    60141: (e, a, t) => {
      "use strict";
      t.d(a, {
        A: () => c
      });
      var s = t(95155),
        o = t(29722),
        n = t(12115),
        r = t(47650),
        i = t(7092),
        l = t.n(i);

      function c({
        featureName: e,
        icon: a,
        placeholder: t,
        data: i,
        value: d,
        defaultValue: u = null,
        onChangeFunction: f,
        dropdownMaxHeight: p = 240,
        dropdownClassName: m,
        className: b,
        disabled: _,
        name: h,
        required: S,
        id: g,
        onFocus: N,
        onBlur: v,
        onKeyDown: x,
        ...y
      }) {
        let w = (0, n.useMemo)(() => Array.isArray(i) ? i.map(e => "string" == typeof e ? {
            value: e,
            label: e
          } : e?.value === void 0 || e?.value === null ? null : {
            value: e.value,
            label: e.label ?? e.value,
            disabled: e.disabled ?? !1
          }).filter(e => !!e) : [], [i]),
          U = void 0 !== d,
          [G, k] = (0, n.useState)(u ?? null),
          [j, C] = (0, n.useState)(!1),
          [A, L] = (0, n.useState)(!1),
          [E, T] = (0, n.useState)(-1),
          F = (0, n.useRef)(null),
          R = (0, n.useRef)(null),
          M = (0, n.useRef)(null),
          I = (0, n.useRef)(null),
          [B, D] = (0, n.useState)(null),
          [O, P] = (0, n.useState)(!1),
          $ = (0, n.useId)(),
          z = g ?? $,
          W = `${z}-dropdown`,
          H = (0, n.useCallback)(() => {
            let e = R.current;
            if (!e) return;
            let a = e.getBoundingClientRect(),
              t = window.visualViewport,
              s = t?.offsetLeft ?? 0,
              o = t?.offsetTop ?? 0,
              n = t?.width ?? window.innerWidth,
              r = o + (t?.height ?? window.innerHeight),
              i = I.current,
              l = M.current,
              c = i && l ? Math.max(12, i.offsetHeight - l.clientHeight) : 16,
              d = l?.scrollHeight ?? Math.max(40, 40 * w.length),
              u = Math.min(d, p) + c,
              f = Math.max(0, r - a.bottom - 9 - 8),
              m = Math.max(0, a.top - o - 9 - 8),
              b = u > f && m > f ? "top" : "bottom",
              _ = Math.max(40, Math.min(p, ("top" === b ? m : f) - c)),
              h = Math.min(d, _) + c,
              S = Math.min(a.width, Math.max(0, n - 16));
            D({
              left: Math.min(Math.max(a.left, s + 8), Math.max(s + 8, s + n - 8 - S)),
              top: Math.min("top" === b ? Math.max(o + 8, a.top - 9 - h) : a.bottom + 9, Math.max(o + 8, r - 8 - h)),
              width: S,
              listMaxHeight: _,
              placement: b
            })
          }, [p, w.length]);
        (0, n.useEffect)(() => {
          U || k(u ?? null)
        }, [u, U]), (0, n.useEffect)(() => {
          P(!0)
        }, []);
        let V = U ? d ?? null : G,
          J = null == V ? "" : String(V),
          q = w.find(e => e.value === V) ?? null,
          X = !!q || null != V && "" != `${V}`;
        (0, n.useEffect)(() => {
          j ? T(q && !q.disabled ? w.findIndex(e => e.value === q.value) : w.findIndex(e => !e.disabled)) : T(-1)
        }, [j, w, q]), (0, n.useEffect)(() => {
          if (!j) return;
          H();
          let e = window.requestAnimationFrame(H);
          return window.addEventListener("resize", H), window.addEventListener("scroll", H, !0), window.visualViewport?.addEventListener("resize", H), window.visualViewport?.addEventListener("scroll", H), () => {
            window.cancelAnimationFrame(e), window.removeEventListener("resize", H), window.removeEventListener("scroll", H, !0), window.visualViewport?.removeEventListener("resize", H), window.visualViewport?.removeEventListener("scroll", H)
          }
        }, [j, H]), (0, n.useEffect)(() => {
          if (!j) return;
          let e = e => {
            let a = e.target,
              t = F.current?.contains(a),
              s = I.current?.contains(a);
            t || s || C(!1)
          };
          return document.addEventListener("mousedown", e), document.addEventListener("touchstart", e), () => {
            document.removeEventListener("mousedown", e), document.removeEventListener("touchstart", e)
          }
        }, [j]), (0, n.useEffect)(() => {
          if (!j || E < 0) return;
          let e = M.current,
            a = e?.children[E];
          if (e && a) {
            let t = a.offsetTop,
              s = t + a.offsetHeight,
              o = e.scrollTop,
              n = o + e.clientHeight;
            t < o ? e.scrollTop = t : s > n && (e.scrollTop = s - e.clientHeight)
          }
        }, [E, j]);
        let K = e => {
            let a = w[e];
            if (a && !a.disabled) {
              var t;
              t = a.value, U || k(t), f?.(t), C(!1)
            }
          },
          Y = e => {
            if (!w.length || !w.some(e => !e.disabled)) return;
            let a = E;
            for (let t = 0; t < w.length; t += 1)
              if (a = (a + e + w.length) % w.length, !w[a].disabled) {
                T(a);
                break
              }
          },
          Z = q?.label ?? (X ? String(V ?? "") : t),
          Q = (0, s.jsx)("div", {
            ref: I,
            className: (0, o.A)(l().dropdown, m),
            "data-open": j,
            "data-placement": B?.placement ?? "bottom",
            id: W,
            style: {
              position: "fixed",
              width: B?.width,
              left: B?.left,
              top: B?.top
            },
            children: w.length > 0 ? (0, s.jsx)("ul", {
              ref: M,
              className: l().optionList,
              style: {
                maxHeight: B?.listMaxHeight ?? p
              },
              children: w.map((e, a) => {
                let t = `${W}-option-${a}`,
                  o = a === E,
                  n = e.value === V;
                return (0, s.jsx)("li", {
                  id: t,
                  "data-highlighted": o,
                  "data-selected": n,
                  "data-disabled": e.disabled,
                  className: l().option,
                  onMouseDown: e => e.preventDefault(),
                  onMouseEnter: () => {
                    e.disabled || T(a)
                  },
                  onClick: () => K(a),
                  children: (0, s.jsx)("span", {
                    children: e.label
                  })
                }, `${e.value}-${a}`)
              })
            }) : (0, s.jsx)("div", {
              className: l().emptyState,
              children: "No options available"
            })
          }),
          ee = O && "u" > typeof document ? (0, r.createPortal)(Q, document.body) : null,
          ea = "string" == typeof e ? e : void 0;
        return (0, s.jsxs)("div", {
          className: l().container,
          ref: F,
          "data-dashboard-feature-label": ea,
          children: [e && (0, s.jsx)("div", {
            className: l().label,
            children: e
          }), h && (0, s.jsx)("input", {
            type: "hidden",
            name: h,
            value: J,
            required: S
          }), (0, s.jsxs)("div", {
            className: (0, o.A)(l().shell, b),
            "data-open": j,
            "data-focused": A,
            "data-disabled": _,
            ref: R,
            children: [a && (0, s.jsx)("span", {
              className: l().iconSlot,
              children: a
            }), (0, s.jsx)("button", {
              ...y,
              id: z,
              type: "button",
              className: (0, o.A)(l().trigger, a ? l().triggerWithIcon : void 0),
              onFocus: e => {
                L(!0), N?.(e)
              },
              onBlur: e => {
                let a = e.relatedTarget;
                a && F.current?.contains(a) || (L(!1), C(!1)), v?.(e)
              },
              onClick: () => {
                _ || C(e => {
                  let a = !e;
                  return !e && a && H(), a
                })
              },
              onKeyDown: e => {
                _ || ("ArrowDown" === e.key ? (e.preventDefault(), j ? Y(1) : (H(), C(!0))) : "ArrowUp" === e.key ? (e.preventDefault(), j ? Y(-1) : (H(), C(!0))) : "Enter" === e.key || " " === e.key ? (e.preventDefault(), j ? E >= 0 && K(E) : (H(), C(!0))) : "Escape" === e.key ? j && (e.preventDefault(), C(!1)) : "Tab" === e.key && C(!1)), x?.(e)
              },
              disabled: _,
              children: (0, s.jsx)("span", {
                className: (0, o.A)(l().value, !X && l().placeholder),
                children: Z || t || "Select an option"
              })
            }), (0, s.jsxs)("span", {
              className: l().chevrons,
              children: [(0, s.jsx)("span", {
                children: "▲"
              }), (0, s.jsx)("span", {
                children: "▼"
              })]
            })]
          }), ee]
        })
      }
    },
    64266: (e, a, t) => {
      "use strict";
      t.d(a, {
        AI: () => n,
        gX: () => p,
        hN: () => f,
        oy: () => o,
        pG: () => c,
        vn: () => m
      });
      let s = [{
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
        o = s.map(e => e.id),
        n = .6,
        r = new Map,
        i = new Map;

      function l(e) {
        let a = r.get(e);
        return a || (a = Array.from({
          length: 4
        }, () => {
          let a = new Audio(e);
          return a.preload = "auto", a.volume = n, a
        }), r.set(e, a)), a
      }

      function c(e) {
        e && l(e).forEach(e => e.load())
      }

      function d(e) {
        if (!e) return;
        let a = l(e),
          t = i.get(e) || 0,
          s = a[t];
        i.set(e, (t + 1) % a.length), s.pause(), s.currentTime = 0, s.play().catch(() => void 0)
      }

      function u(e) {
        return s.find(a => a.id === e)?.url || ""
      }

      function f(e) {
        d(u(e))
      }

      function p(e, a = "") {
        "custom" === e ? d(a) : b(e) && f(e)
      }

      function m(e, a = "") {
        return "custom" === e ? a : b(e) ? u(e) : ""
      }

      function b(e) {
        return o.includes(e)
      }
    },
    65095: e => {
      e.exports = {
        wrapper: "GUNS__e1-f8f642a4-f6d47d23-fb654296",
        textInput: "GUNS__ab-a5d3bdab-cc778255-657e2cc4",
        textInputWithIcon: "GUNS__fc-40c58644-d0c31024-70c7140e",
        leftSwatchButton: "GUNS__3a-b829acea-47c748b8-50a13f3f",
        colorSwatch: "GUNS__2e-1339255d-a7d84b7f-0ea67142",
        leftIcon: "GUNS__aa-902256d4-5487d5f8-b9613ef0",
        pickerButton: "GUNS__92-4f4687b2-1e664613-974c4960",
        panel: "GUNS__38-a51c3e41-62cbb5a1-ccccab8b",
        svArea: "GUNS__2c-a7bb8984-7029b34c-14a9174a",
        svWhiteOverlay: "GUNS__b2-febba06e-61337463-5b9fb42c",
        svBlackOverlay: "GUNS__6b-ae93a09c-8aab347b-8e4436a2",
        svCursor: "GUNS__d1-b875ba75-f1517f91-aeffde62",
        hueSliderWrapper: "GUNS__f2-1b8470e4-71cc8038-7031f1f6",
        hueSlider: "GUNS__6c-f4fedfd4-da5b3cbc-6c77e2c2"
      }
    },
    67361: e => {
      e.exports = {
        accordion: "GUNS__12-be3077f3-a8f18deb-1bbe4bcd",
        item: "GUNS__ed-1f5db1b6-6e1c9e9a-9df02a11",
        control: "GUNS__27-485642c9-68e46e30-ba776f64",
        panel: "GUNS__84-639dc8cb-feb99d31-87968fa3",
        content: "GUNS__7f-f8ad7c54-d23abd9d-5b6e2871",
        contentInner: "GUNS__d9-e226e07f-f18301ba-9c54b47c"
      }
    },
    74808: (e, a, t) => {
      "use strict";
      t.r(a), t.d(a, {
        default: () => et
      });
      var s = t(95155),
        o = t(12115),
        n = t(39449),
        r = t(60884),
        i = t(43477),
        l = t.n(i),
        c = t(66609),
        d = t(9992),
        u = t(30184),
        f = t(13782),
        p = t(12555),
        m = t(82413),
        b = t(22834),
        _ = t(57157),
        h = t(5354),
        S = t(21924),
        g = t(86891);
      let N = ({
        fontData: e,
        fontSizeData: a,
        letterSpacingData: t
      }) => {
        let n = (0, g.kj)(),
          [r, i] = (0, o.useState)(!1),
          [d, u] = (0, o.useState)(!1),
          [N, v] = (0, o.useState)(e),
          [x, y] = (0, o.useState)("string" == typeof e ? e : ""),
          [w, U] = (0, o.useState)(a ?? 2),
          [G, k] = (0, o.useState)(t ?? 2),
          [j, C] = (0, o.useState)(null),
          A = [{
            value: "satoshi",
            label: n("dashboard.premium.fonts.default_fonts.options.satoshi")
          }, {
            value: "firacode",
            label: n("dashboard.premium.fonts.default_fonts.options.firacode")
          }, {
            value: "poppins",
            label: n("dashboard.premium.fonts.default_fonts.options.poppins")
          }, {
            value: "jetbrains_mono",
            label: n("dashboard.premium.fonts.default_fonts.options.jetbrains_mono")
          }, {
            value: "array",
            label: n("dashboard.premium.fonts.default_fonts.options.array")
          }, {
            value: "velocity",
            label: n("dashboard.premium.fonts.default_fonts.options.velocity")
          }, {
            value: "outfit",
            label: n("dashboard.premium.fonts.default_fonts.options.outfit")
          }, {
            value: "silkscreen",
            label: n("dashboard.premium.fonts.default_fonts.options.silkscreen")
          }, {
            value: "technor",
            label: n("dashboard.premium.fonts.default_fonts.options.technor")
          }, {
            value: "parkinsans",
            label: n("dashboard.premium.fonts.default_fonts.options.parkinsans")
          }, {
            value: "chillax",
            label: n("dashboard.premium.fonts.default_fonts.options.chillax")
          }, {
            value: "drippy",
            label: n("dashboard.premium.fonts.default_fonts.options.drippy")
          }, {
            value: "minecraft",
            label: n("dashboard.premium.fonts.default_fonts.options.minecraft")
          }];
        (0, o.useEffect)(() => {
          let e = document.head,
            a = {
              firacode: "https://fonts.googleapis.com/css2?family=Fira+Code:wght@500&display=swap",
              poppins: "https://fonts.googleapis.com/css2?family=Poppins&display=swap",
              array: "https://api.fontshare.com/v2/css?f[]=array@400&display=swap",
              drippy: "https://fonts.cdnfonts.com/css/were-beast-2",
              minecraft: "https://fonts.cdnfonts.com/css/minecraftia",
              outfit: "https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap",
              chillax: "https://api.fontshare.com/v2/css?f[]=chillax@500&display=swap",
              velocity: "https://api.fontshare.com/v2/css?f[]=panchang@500&display=swap",
              technor: "https://api.fontshare.com/v2/css?f[]=technor@400&display=swap",
              jetbrains_mono: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital@0;1&display=swap",
              silkscreen: "https://fonts.googleapis.com/css2?family=Silkscreen&display=swap",
              parkinsans: "https://fonts.googleapis.com/css2?family=Parkinsans:wght@500&display=swap"
            };
          Array.from(e.querySelectorAll("link[data-font]")).forEach(a => e.removeChild(a)), Object.keys(a).forEach(t => {
            let s = document.createElement("link");
            s.rel = "stylesheet", s.dataset.font = t, s.href = a[t], e.appendChild(s)
          })
        }, []);
        let L = async e => {
          let a = new FontFace("USERFONT", `url(${e})`);
          await a.load(), document.fonts.add(a), C(a.family)
        }, E = [{
          value: 1,
          label: n("dashboard.premium.fonts.letter_spacing.marks.compact")
        }, {
          value: 2,
          label: n("dashboard.premium.fonts.letter_spacing.marks.normal")
        }, {
          value: 3,
          label: n("dashboard.premium.fonts.letter_spacing.marks.extended")
        }], T = [{
          value: 1,
          label: n("dashboard.premium.fonts.font_size.marks.small")
        }, {
          value: 2,
          label: n("dashboard.premium.fonts.font_size.marks.normal")
        }, {
          value: 3,
          label: n("dashboard.premium.fonts.font_size.marks.large")
        }];
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsxs)(f.A, {
            opened: r,
            onClose: () => i(!1),
            centered: !0,
            title: n("dashboard.premium.fonts.modal.title"),
            size: "550px",
            bodyClassName: l().fontModalBody,
            children: [(0, s.jsx)("div", {
              className: l().fontModalContent,
              children: (0, s.jsxs)("div", {
                className: l().textFontWrapper,
                children: [(0, s.jsxs)("div", {
                  className: l().customFontWrapper,
                  children: [(0, s.jsxs)("div", {
                    className: l().customFontDescription,
                    children: [(0, s.jsx)(_.A, {
                      featureName: n("dashboard.premium.fonts.custom_font.label"),
                      helpDescription: n("dashboard.premium.fonts.custom_font.description")
                    }), (0, s.jsx)("h3", {
                      children: n("dashboard.premium.fonts.custom_font.subtitle")
                    })]
                  }), "string" == typeof N ? (0, s.jsxs)("div", {
                    className: l().uploadFontWrapper,
                    children: [d ? (0, s.jsx)("span", {
                      className: l().uploadFontButton,
                      children: p.A.loading
                    }) : (0, s.jsxs)("span", {
                      className: l().uploadFontButton,
                      children: [p.A.upload, " ", n("dashboard.premium.fonts.upload_button")]
                    }), (0, s.jsx)("input", {
                      type: "file",
                      accept: ".ttf,.otf,.woff",
                      onChange: e => {
                        (async e => {
                          u(!0), e.target.disabled = !0;
                          try {
                            let a, t = e.target.files?.[0];
                            if (!t) return;
                            let s = t.name.split(".").pop()?.toLowerCase();
                            if (!["ttf", "otf", "woff"].includes(s || "")) return void c.oR.error(n("dashboard.premium.fonts.errors.invalid_type"));
                            if (t.size > 5242880) return void c.oR.error(n("dashboard.premium.fonts.errors.max_size"));
                            let o = await (a = t, new Promise(e => {
                              let t = new FileReader;
                              t.onload = function() {
                                let a = t.result;
                                try {
                                  let t = h.qg(a);
                                  e(t)
                                } catch (a) {
                                  e(null)
                                }
                              }, t.readAsArrayBuffer(a)
                            }));
                            if (!o) return void c.oR.error(n("dashboard.premium.fonts.errors.invalid_font"));
                            let r = o.names.fullName?.en || n("dashboard.premium.fonts.custom_font_name"),
                              i = new FormData;
                            i.append("font", t), i.append("fontName", r), i.append("fontWeight", o.tables.os2.usWeightClass), i.append("fontStyle", o.names.fontSubfamily?.en || "Regular");
                            let l = await fetch("https://guns.lol/api/dashboard/premium/upload/font", {
                                method: "POST",
                                body: i
                              }),
                              d = await l.json();
                            l.ok ? (c.oR.success(n("dashboard.premium.fonts.upload_success")), v({
                              name: r,
                              weight: o.tables.os2.usWeightClass,
                              style: o.names.fontSubfamily?.en || "Regular"
                            }), y(""), await L(d.url)) : c.oR.error(d.error)
                          } finally {
                            e.target.disabled = !1, e.target.value = "", u(!1)
                          }
                        })(e)
                      }
                    })]
                  }) : (0, s.jsxs)("div", {
                    className: l().customFont,
                    children: [(0, s.jsx)("span", {
                      className: l().customFontText,
                      style: {
                        fontFamily: j || ""
                      },
                      children: N.name
                    }), (0, s.jsxs)("div", {
                      className: l().customFontInfo,
                      children: [(0, s.jsxs)("span", {
                        className: l().customFontWeight,
                        children: [p.A.fontWeight, " ", n("dashboard.premium.fonts.custom_font.weight_label", {
                          weight: N.weight
                        })]
                      }), (0, s.jsxs)("span", {
                        className: l().customFontStyle,
                        children: [p.A.fontStyle, " ", n("dashboard.premium.fonts.custom_font.style_label", {
                          style: N.style
                        })]
                      })]
                    }), (0, s.jsx)("div", {
                      className: l().customFontRemove,
                      onClick: async () => {
                        let e = await fetch("https://guns.lol/api/dashboard/premium/remove/font", {
                            method: "POST",
                            headers: {
                              "Content-Type": "application/json"
                            }
                          }),
                          a = await e.json();
                        e.ok ? (C(null), v(""), y("satoshi"), c.oR.success(n("dashboard.premium.fonts.remove_success"))) : c.oR.error(a.error)
                      },
                      children: (0, s.jsx)("span", {
                        children: p.A.deleteButton
                      })
                    })]
                  }), "string" != typeof N && (0, s.jsx)(b.n, {
                    children: (0, s.jsxs)(b.n.Item, {
                      value: "customFontSettings",
                      className: l().fontSettingsAccordionItem,
                      children: [(0, s.jsx)(b.n.Control, {
                        className: l().fontSettingsAccordionControl,
                        children: n("dashboard.premium.fonts.custom_font.settings_title")
                      }), (0, s.jsx)(b.n.Panel, {
                        children: (0, s.jsxs)("div", {
                          className: l().customFontSettings,
                          children: [(0, s.jsx)(S.A, {
                            featureName: n("dashboard.premium.fonts.font_size.label"),
                            step: 1,
                            max: 3,
                            min: 1,
                            label: e => {},
                            marks: T,
                            value: w,
                            onChangeFunction: U
                          }), (0, s.jsx)(S.A, {
                            featureName: n("dashboard.premium.fonts.letter_spacing.label"),
                            step: 1,
                            max: 3,
                            min: 1,
                            label: e => {},
                            marks: E,
                            value: G,
                            onChangeFunction: k
                          })]
                        })
                      })]
                    }, "customFontSettings")
                  })]
                }), (0, s.jsxs)("div", {
                  className: l().defaultFontsWrapper,
                  children: [(0, s.jsx)("h1", {
                    children: n("dashboard.premium.fonts.default_fonts.title")
                  }), (0, s.jsx)("div", {
                    className: l().defaultFontsContainer,
                    children: A.map(e => (0, s.jsx)("div", {
                      className: `${l().defaultFontItem} ${x===e.value&&l().activeFont}`,
                      onClick: () => y(e.value),
                      children: (0, s.jsx)("span", {
                        style: {
                          fontFamily: `${m.k[e.value]}`
                        },
                        children: e.label
                      })
                    }, e.value))
                  })]
                })]
              })
            }), (0, s.jsx)("div", {
              className: l().fontModalFooter,
              children: (0, s.jsx)("span", {
                className: l().saveChangesFonts,
                onClick: async () => {
                  let e = "" === x ? {
                      letterSpacing: G,
                      fontSize: w
                    } : {
                      font: x
                    },
                    a = "" === x,
                    t = await fetch("https://guns.lol/api/dashboard/premium/font", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json"
                      },
                      body: JSON.stringify(e)
                    }),
                    s = await t.json();
                  t.ok ? (c.oR.success(a ? n("dashboard.premium.fonts.save_success.settings") : n("dashboard.premium.fonts.save_success.default")), a || v(x)) : c.oR.error(s.error)
                },
                children: n("dashboard.premium.fonts.save_button")
              })
            })]
          }), (0, s.jsxs)("div", {
            className: l().manageFontsWrapper,
            children: [(0, s.jsx)("h1", {
              className: l().manageFontsText,
              children: n("dashboard.premium.fonts.section_title")
            }), (0, s.jsxs)("span", {
              className: l().manageFontsButton,
              onClick: () => {
                "string" != typeof N && L(N.url), i(!0)
              },
              children: [p.A.font, " ", n("dashboard.premium.fonts.section_button")]
            })]
          })]
        })
      };
      N.displayName = "FontSelectionComponent";
      var v = t(37206),
        x = t(54658),
        y = t(32240);
      let w = (0, v.default)(() => t.e(7532).then(t.bind(t, 75151)), {
          loadableGenerated: {
            webpack: () => [75151]
          },
          ssr: !1
        }),
        U = (0, v.default)(() => Promise.all([t.e(1831), t.e(9367), t.e(5802)]).then(t.bind(t, 5802)), {
          loadableGenerated: {
            webpack: () => [5802]
          },
          ssr: !1,
          loading: () => (0, s.jsx)(x.A, {})
        }),
        G = (0, v.default)(() => Promise.all([t.e(1831), t.e(9367), t.e(9676)]).then(t.bind(t, 69676)), {
          loadableGenerated: {
            webpack: () => [69676]
          },
          ssr: !1
        });

      function k({
        cursorEffects: e,
        setCursorEffects: a,
        cursorEffectsColor: n
      }) {
        let r = (0, g.kj)(),
          [i, c] = (0, o.useState)(!1),
          [d, u] = (0, o.useState)(e || "none");
        (0, o.useEffect)(() => (0, x.d)(() => {
          if (t.e(7532).then(t.bind(t, 75151)), Promise.all([t.e(1831), t.e(9367), t.e(5802)]).then(t.bind(t, 5802)), !document.querySelector("link[data-cursor-lib-prefetch]")) {
            let e = document.createElement("link");
            e.rel = "preload", e.as = "script", e.href = "https://assets.guns.lol/cursor-effects.js", e.dataset.cursorLibPrefetch = "true", document.head.appendChild(e)
          }
        }), []);
        let f = (0, o.useRef)(null),
          m = (0, o.useRef)([]),
          b = (0, o.useRef)(!1),
          _ = [{
            value: "none",
            label: r("dashboard.premium.special.cursor_effects.options.none")
          }, {
            value: "cat",
            label: r("dashboard.premium.special.cursor_effects.options.cat")
          }, {
            value: "snowflakes",
            label: r("dashboard.premium.special.cursor_effects.options.snowflakes")
          }, {
            value: "ghost",
            label: r("dashboard.premium.special.cursor_effects.options.ghost")
          }, {
            value: "dot",
            label: r("dashboard.premium.special.cursor_effects.options.dot")
          }, {
            value: "bubbles",
            label: r("dashboard.premium.special.cursor_effects.options.bubbles")
          }, {
            value: "particles",
            label: r("dashboard.premium.special.cursor_effects.options.particles")
          }, {
            value: "shooting_star",
            label: r("dashboard.premium.special.cursor_effects.options.shooting_star")
          }],
          h = (0, o.useCallback)(() => window.cursoreffects ? Promise.resolve(window.cursoreffects) : new Promise(e => {
            let a = document.querySelector('script[data-cursor-lib="true"]');
            a || ((a = document.createElement("script")).src = "https://assets.guns.lol/cursor-effects.js", a.dataset.cursorLib = "true", a.async = !0, document.head.appendChild(a));
            let t = a;
            t.addEventListener("load", () => e(window.cursoreffects ?? null), {
              once: !0
            }), t.addEventListener("error", () => {
              t.remove(), e(null)
            }, {
              once: !0
            })
          }), []),
          S = (0, o.useCallback)(e => window.gunsLolOneko ? (window.gunsLolOneko.start?.(e), e && window.gunsLolOneko.setColor?.(e), Promise.resolve(window.gunsLolOneko)) : new Promise(a => {
            let t = document.querySelector('script[data-oneko-lib="true"]');
            if (t) return window.gunsLolOneko ? a(window.gunsLolOneko) : void t.addEventListener("load", () => {
              a(window.gunsLolOneko)
            });
            let s = document.createElement("script");
            s.src = "/oneko-colorable.js", s.dataset.onekoLib = "true", s.dataset.autostart = "false", s.async = !0, e && (s.dataset.color = e), s.onload = () => {
              window.gunsLolOneko?.setColor?.(e), a(window.gunsLolOneko)
            }, s.onerror = () => a(null), document.head.appendChild(s)
          }), []),
          N = (0, o.useCallback)(() => {
            if (b.current) {
              if (b.current = !1, f.current?.destroy) try {
                f.current.destroy()
              } catch {}
              if (f.current = null, m.current.forEach(e => e.remove()), m.current = [], window.gunsLolOneko?.destroy) try {
                window.gunsLolOneko.destroy()
              } catch {}
              document.getElementById("oneko")?.remove()
            }
          }, []);
        (0, o.useEffect)(() => N, [N]), (0, o.useEffect)(() => {
          if (!i) return void N();
          let e = !0,
            a = n || "#7e2c8b";
          if ((N(), d && "none" !== d) && "shooting_star" !== d) {
            if ("cat" === d) {
              b.current = !0, S(a).then(t => {
                e && (t?.start?.(a), t?.setColor?.(a))
              });
              return
            }
            return b.current = !0, h().then(t => {
              if (e && t) try {
                let e = new Set(document.querySelectorAll("body > canvas")),
                  s = null;
                "bubbles" === d ? s = new t.bubbleCursor({
                  color: [a]
                }) : "dot" === d ? s = new t.followingDotCursor({
                  color: [a]
                }) : "snowflakes" === d ? s = new t.snowflakeCursor({
                  color: [a]
                }) : "particles" === d ? s = new t.fairyDustCursor({
                  colors: [a]
                }) : "ghost" === d && (s = new t.trailingCursor({
                  particles: 15,
                  rate: .6
                })), s && (f.current = s, document.querySelectorAll("body > canvas").forEach(a => {
                  e.has(a) || (a.style.zIndex = "2147483647", a.style.pointerEvents = "none", m.current.push(a))
                }))
              } catch {}
            }), () => {
              e = !1, N()
            }
          }
        }, [i, d, n, N, S, h]);
        let v = _.find(a => a.value === (e || "none"))?.label || r("dashboard.premium.special.cursor_effects.options.none"),
          j = n || "#7e2c8b",
          C = _.map(e => ({
            value: e.value,
            label: e.label,
            premium: "none" !== e.value,
            thumb: (0, s.jsx)(U, {
              effect: e.value,
              color: j
            })
          }));
        return (0, s.jsxs)(s.Fragment, {
          children: [i && "shooting_star" === d && (0, s.jsx)(G, {
            starColor: n || "#7e2c8b"
          }), (0, s.jsx)(w, {
            opened: i,
            onClose: () => {
              N(), c(!1), u(e || "none")
            },
            onSave: () => {
              N(), a(d), c(!1)
            },
            options: C,
            selected: d,
            onSelect: u,
            isPremium: !0,
            hidePremium: !0,
            noneDescription: r("dashboard.premium.special.cursor_effects.none_description"),
            labels: {
              title: r("dashboard.premium.special.cursor_effects.label"),
              cancel: r("dashboard.customize.general.username_effects.preview.buttons.cancel"),
              save: r("dashboard.customize.general.username_effects.preview.buttons.save"),
              buy: r("dashboard.customize.general.username_effects.preview.buttons.buy"),
              premiumLabel: r("dashboard.customize.general.username_effects.preview.premium_label"),
              freeLabel: r("dashboard.customize.general.username_effects.preview.free_label"),
              describe: e => r("dashboard.customize.general.username_effects.preview.description", {
                type: e
              })
            }
          }), (0, s.jsxs)("div", {
            className: l().manageFontsWrapper,
            "data-dashboard-feature-label": r("dashboard.premium.special.cursor_effects.label"),
            children: [(0, s.jsx)("div", {
              className: l().manageFontsText,
              children: r("dashboard.premium.special.cursor_effects.label")
            }), (0, s.jsxs)("span", {
              className: l().manageFontsButton,
              ...(0, y.A)(() => {
                u(e || "none"), c(!0)
              }),
              children: [p.A.cursorEffects, " ", v]
            })]
          })]
        })
      }
      k.displayName = "CursorEffectsSelectionComponent";
      var j = t(12521),
        C = t(37897);

      function A({
        value: e,
        onClose: a,
        onSaved: t
      }) {
        let n, r, i = (0, g.kj)(),
          [d, u] = (0, o.useState)(e.page_enter_text || ""),
          [f, m] = (0, o.useState)(e.page_enter_subtitle || ""),
          [b, _] = (0, o.useState)(e.page_enter_icon || ""),
          [h, S] = (0, o.useState)(null),
          [N, v] = (0, o.useState)(!1);
        return (0, o.useEffect)(() => () => {
          b.startsWith("blob:") && URL.revokeObjectURL(b)
        }, [b]), (0, s.jsxs)("div", {
          className: l().modalButtonGap,
          children: [(0, s.jsx)(C.A, {
            icon: p.A.pageEnterText,
            featureName: i("dashboard.premium.special.enter_screen.modal.text_label"),
            onChangeFunction: e => u(e.target.value),
            value: d,
            placeholder: i("dashboard.premium.special.enter_screen.modal.text_placeholder"),
            maxLength: 150
          }), (0, s.jsx)(C.A, {
            icon: p.A.typewriterDescripion,
            featureName: i("dashboard.premium.special.enter_screen.modal.subtitle_label"),
            onChangeFunction: e => m(e.target.value),
            value: f,
            placeholder: i("dashboard.premium.special.enter_screen.modal.subtitle_placeholder"),
            maxLength: 100
          }), (0, s.jsxs)("div", {
            className: l().iconUploadWrapper,
            children: [(0, s.jsx)("h1", {
              className: l().uploaderHeadingText,
              children: i("dashboard.premium.special.enter_screen.modal.icon_label")
            }), (0, s.jsx)("div", {
              className: l().iconUpload,
              children: b ? (0, s.jsxs)(s.Fragment, {
                children: [(0, s.jsxs)("div", {
                  className: l().fileBadge,
                  children: [(0, s.jsx)("span", {
                    children: (r = (n = (h?.name || b).split(/[?#]/)[0].split("/").pop() || "").lastIndexOf(".")) > -1 ? n.slice(r).toUpperCase() : ""
                  }), (0, s.jsx)("span", {
                    onClick: () => {
                      b.startsWith("blob:") && URL.revokeObjectURL(b), S(null), _("")
                    },
                    children: p.A.deleteFile
                  })]
                }), (0, s.jsx)("img", {
                  src: b,
                  alt: "",
                  className: l().uploadCardImage
                })]
              }) : (0, s.jsxs)(s.Fragment, {
                children: [(0, s.jsxs)("div", {
                  className: l().uploadCardText,
                  children: [p.A.image, (0, s.jsx)("h1", {
                    children: i("dashboard.premium.special.enter_screen.modal.icon_upload_prompt")
                  })]
                }), (0, s.jsx)("input", {
                  type: "file",
                  accept: j.vJ.icon.join(","),
                  onChange: e => {
                    let a = e.target.files?.[0];
                    if (e.target.value = "", !a) return;
                    let t = "." + a.name.split(".").pop()?.toLowerCase();
                    j.vJ.icon.includes(t) ? (b.startsWith("blob:") && URL.revokeObjectURL(b), S(a), _(URL.createObjectURL(a))) : c.oR.error(i("dashboard.premium.special.enter_screen.modal.invalid_file"))
                  }
                })]
              })
            })]
          }), (0, s.jsxs)("span", {
            className: l().addButtonSpan,
            onClick: async () => {
              if (!N) {
                v(!0);
                try {
                  let e = await async function(e, a, t, s) {
                    try {
                      let o = new FormData;
                      o.append("text", e), o.append("subtitle", a), t && o.append("icon", t);
                      let n = await fetch("https://guns.lol/api/dashboard/premium/special/enter-screen", {
                          method: "POST",
                          body: o
                        }),
                        r = await n.json();
                      if (!n.ok) return c.oR.error(r.error), null;
                      return c.oR.success(s("dashboard.premium.special.enter_screen.modal.save_success")), {
                        page_enter_text: r.page_enter_text,
                        page_enter_subtitle: r.page_enter_subtitle,
                        page_enter_icon: r.page_enter_icon
                      }
                    } catch (e) {
                      return console.error(e), c.oR.error(s("common.unsaved_changes.unknown_error")), null
                    }
                  }(d, f, h || b, i);
                  e && (t(e), a())
                } finally {
                  v(!1)
                }
              }
            },
            children: [N ? p.A.loading : p.A.editButton, " ", i("dashboard.premium.special.enter_screen.modal.save_button")]
          })]
        })
      }
      var L = t(54834),
        E = t(64266);

      function T(e) {
        if (!e) return;
        let a = new Audio(e);
        a.volume = E.AI, a.play().catch(() => void 0)
      }

      function F({
        value: e,
        customUrl: a,
        onClose: t,
        onSaved: n
      }) {
        let r = (0, g.kj)(),
          [i, d] = (0, o.useState)(e || "none"),
          [u, f] = (0, o.useState)(null),
          [m, b] = (0, o.useState)(a || ""),
          [_, h] = (0, o.useState)(!1),
          [S, N] = (0, o.useState)(!1),
          [v, x] = (0, o.useState)(!1),
          y = (0, o.useRef)(null);
        return (0, o.useEffect)(() => () => {
          m.startsWith("blob:") && URL.revokeObjectURL(m)
        }, [m]), (0, s.jsxs)("div", {
          className: l().modalButtonGap,
          children: [(0, s.jsxs)("div", {
            className: l().clickSoundList,
            children: [(0, s.jsx)("button", {
              type: "button",
              className: `${l().clickSoundOption} ${"none"===i?l().clickSoundOptionActive:""}`,
              onClick: () => d("none"),
              children: (0, s.jsx)("span", {
                className: l().clickSoundOptionLabel,
                children: r("dashboard.premium.special.click_sound.modal.presets.none")
              })
            }), E.oy.map(e => (0, s.jsxs)("button", {
              type: "button",
              className: `${l().clickSoundOption} ${i===e?l().clickSoundOptionActive:""}`,
              onClick: () => {
                d(e), (0, E.hN)(e)
              },
              children: [(0, s.jsx)("span", {
                className: l().clickSoundOptionLabel,
                children: r(`dashboard.premium.special.click_sound.modal.presets.${e}`)
              }), (0, s.jsx)("span", {
                className: l().clickSoundPreviewButton,
                children: L.A.play
              })]
            }, e)), (0, s.jsxs)("button", {
              type: "button",
              className: `${l().clickSoundOption} ${"custom"===i?l().clickSoundOptionActive:""}`,
              onClick: () => {
                if (!S && !v) {
                  if (!m) return void y.current?.click();
                  d("custom"), T(m)
                }
              },
              disabled: S || v,
              children: [(0, s.jsx)("span", {
                className: l().clickSoundOptionLabel,
                children: r("dashboard.premium.special.click_sound.modal.presets.custom")
              }), (0, s.jsx)("span", {
                className: `${l().clickSoundPreviewButton} ${!m?l().clickSoundUploadButton:""}`,
                children: m ? L.A.play : L.A.upload
              })]
            })]
          }), (0, s.jsxs)("div", {
            className: l().clickSoundUpload,
            children: [m ? (0, s.jsxs)(s.Fragment, {
              children: [(0, s.jsxs)("div", {
                className: l().clickSoundUploadDetails,
                children: [L.A.audioIcon, (0, s.jsx)("div", {
                  children: (0, s.jsx)("span", {
                    children: u?.name || r("dashboard.premium.special.click_sound.modal.current_custom")
                  })
                })]
              }), (0, s.jsx)("button", {
                type: "button",
                className: l().clickSoundRemoveButton,
                onClick: () => {
                  if (m.startsWith("blob:") && URL.revokeObjectURL(m), u) {
                    f(null), b(a || ""), h(!1), a || d("none");
                    return
                  }
                  b(""), h(!!a), "custom" === i && d("none")
                },
                children: L.A.deleteFile
              })]
            }) : (0, s.jsxs)("div", {
              className: l().clickSoundUploadDetails,
              children: [L.A.upload, (0, s.jsx)("div", {
                children: (0, s.jsx)("span", {
                  children: S ? r("dashboard.premium.special.click_sound.modal.checking") : r("dashboard.premium.special.click_sound.modal.upload_prompt")
                })
              })]
            }), (0, s.jsx)("input", {
              ref: y,
              type: "file",
              accept: j.vJ.clickSound.join(","),
              onChange: async e => {
                let a = e.target.files?.[0];
                if (e.target.value = "", !a) return;
                let t = "." + a.name.split(".").pop()?.toLowerCase();
                if (!j.vJ.clickSound.includes(t)) return void c.oR.error(r("dashboard.premium.special.click_sound.modal.invalid_file"));
                if (a.size > 1024 * j.dO.clickSound * 1024) return void c.oR.error(r("dashboard.premium.special.click_sound.modal.file_too_large"));
                N(!0);
                try {
                  if (await new Promise((e, t) => {
                      let s = URL.createObjectURL(a),
                        o = new Audio;
                      o.preload = "metadata", o.onloadedmetadata = () => {
                        let a = o.duration;
                        URL.revokeObjectURL(s), Number.isFinite(a) && a > 0 ? e(a) : t()
                      }, o.onerror = () => {
                        URL.revokeObjectURL(s), t()
                      }, o.src = s
                    }) > 1.05) return void c.oR.error(r("dashboard.premium.special.click_sound.modal.too_long"));
                  m.startsWith("blob:") && URL.revokeObjectURL(m);
                  let e = URL.createObjectURL(a);
                  f(a), b(e), h(!1), d("custom"), T(e)
                } catch {
                  c.oR.error(r("dashboard.premium.special.click_sound.modal.invalid_audio"))
                } finally {
                  N(!1)
                }
              },
              disabled: S || v
            })]
          }), (0, s.jsxs)("button", {
            type: "button",
            className: l().clickSoundSaveButton,
            onClick: async () => {
              if (!v && !S) {
                if ("custom" === i && !m) return void c.oR.error(r("dashboard.premium.special.click_sound.modal.custom_required"));
                x(!0);
                try {
                  let e = await async function(e, a, t, s) {
                    try {
                      let o = new FormData;
                      o.append("click_sound", e), a && o.append("file", a), t && o.append("remove_custom", "true");
                      let n = await fetch("https://guns.lol/api/dashboard/premium/special/click-sound", {
                          method: "POST",
                          body: o
                        }),
                        r = await n.json();
                      if (!n.ok) return c.oR.error(r.error), null;
                      return c.oR.success(s("dashboard.premium.special.click_sound.modal.save_success")), {
                        click_sound: r.click_sound,
                        click_sound_custom_url: r.click_sound_custom_url || ""
                      }
                    } catch (e) {
                      return console.error(e), c.oR.error(s("common.unsaved_changes.unknown_error")), null
                    }
                  }(i, "custom" === i ? u : null, _, r);
                  e && (n(e), t())
                } finally {
                  x(!1)
                }
              }
            },
            disabled: S || v,
            children: [v ? p.A.loading : p.A.editButton, " ", r("dashboard.premium.special.click_sound.modal.save_button")]
          })]
        })
      }
      var R = t(54535),
        M = t.n(R),
        I = t(81469),
        B = t(89440),
        D = t(26442);
      let O = (0, v.default)(() => t.e(7532).then(t.bind(t, 75151)), {
          loadableGenerated: {
            webpack: () => [75151]
          },
          ssr: !1
        }),
        P = (0, v.default)(() => t.e(6358).then(t.bind(t, 16358)), {
          loadableGenerated: {
            webpack: () => [16358]
          },
          ssr: !1,
          loading: () => (0, s.jsx)(x.A, {})
        });

      function $({
        clickAnimation: e,
        defaultColors: a = !1,
        size: n = 1,
        color: r,
        onSaved: i
      }) {
        let d = (0, g.kj)(),
          [u, f] = (0, o.useState)(!1),
          m = e => B.fq.includes(e) ? e : "none",
          [b, h] = (0, o.useState)(m(e || "none")),
          [N, v] = (0, o.useState)(a),
          [w, U] = (0, o.useState)(n),
          [G, k] = (0, o.useState)(!1),
          j = (0, o.useRef)(null),
          C = r || "#7e2c8b";
        (0, o.useEffect)(() => (0, x.d)(() => {
          t.e(7532).then(t.bind(t, 75151)), t.e(6358).then(t.bind(t, 16358)), t.e(6015).then(t.bind(t, 68396))
        }), []);
        let A = (0, o.useRef)({
          effect: b,
          natural: N,
          size: w
        });
        A.current = {
          effect: b,
          natural: N,
          size: w
        }, (0, o.useEffect)(() => {
          if (!u) return;
          let e = !1,
            a = null;
          return t.e(6015).then(t.bind(t, 68396)).then(({
            createClickFx: t
          }) => {
            if (e) return;
            let s = t({
              ...A.current,
              color: C,
              zIndex: 0x989681
            });
            j.current = s, a = (0, D._)(s.burst, e => !!e.closest("[data-effect-tile]"))
          }), () => {
            e = !0, a?.(), j.current?.destroy(), j.current = null
          }
        }, [u, C]), (0, o.useEffect)(() => {
          j.current?.setEffect(b)
        }, [b]), (0, o.useEffect)(() => {
          j.current?.setNatural(N)
        }, [N]), (0, o.useEffect)(() => {
          j.current?.setSize(w)
        }, [w]);
        let L = e => d(`dashboard.premium.special.click_animation.options.${e}`),
          E = B.fq.map(e => ({
            value: e,
            label: L(e),
            premium: "none" !== e,
            thumb: (0, s.jsx)(P, {
              effect: e,
              color: C,
              natural: N
            })
          }));
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsx)(O, {
            opened: u,
            onClose: () => {
              f(!1), h(m(e || "none")), v(a), U(n)
            },
            onSave: async () => {
              if (G) return;
              k(!0);
              let e = await async function(e, a, t, s) {
                try {
                  let o = await fetch("https://guns.lol/api/dashboard/premium/special/click-animation", {
                      method: "POST",
                      body: JSON.stringify({
                        click_animation: e,
                        default_colors: a,
                        size: t
                      })
                    }),
                    n = await o.json();
                  if (!o.ok) return c.oR.error(n.error), null;
                  return c.oR.success(s("dashboard.premium.special.click_animation.save_success")), {
                    click_animation: n.click_animation,
                    click_animation_default_colors: !!n.click_animation_default_colors,
                    click_animation_size: n.click_animation_size ?? 1
                  }
                } catch (e) {
                  return console.error(e), c.oR.error(s("common.unsaved_changes.unknown_error")), null
                }
              }(b, N, w, d);
              k(!1), e && (i(e), f(!1))
            },
            options: E,
            selected: b,
            onSelect: h,
            isPremium: !0,
            hidePremium: !0,
            extra: "none" !== b ? (0, s.jsxs)(s.Fragment, {
              children: [(0, s.jsxs)("div", {
                className: M().extraText,
                style: {
                  flex: 1
                },
                children: [(0, s.jsx)("span", {
                  className: M().extraTitle,
                  children: d("dashboard.premium.special.click_animation.default_colors.label")
                }), (0, s.jsx)("span", {
                  className: M().extraDescription,
                  children: d("dashboard.premium.special.click_animation.default_colors.description")
                })]
              }), (0, s.jsx)("div", {
                style: {
                  flexShrink: 0
                },
                children: (0, s.jsx)(I.A, {
                  checked: N,
                  onChangeFunction: e => v(e.target.checked)
                })
              }), (0, s.jsxs)("div", {
                style: {
                  width: "38%",
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 4
                },
                "data-vaul-no-drag": !0,
                children: [(0, s.jsx)("span", {
                  className: M().extraTitle,
                  children: d("dashboard.premium.special.click_animation.size.label")
                }), (0, s.jsx)(S.A, {
                  step: .05,
                  min: .5,
                  max: 1,
                  label: e => `${e.toFixed(2)}x`,
                  marks: [{
                    value: .5,
                    label: "0.5x"
                  }, {
                    value: .75,
                    label: "0.75x"
                  }, {
                    value: 1,
                    label: "1x"
                  }],
                  value: w,
                  onChangeFunction: U
                })]
              })]
            }) : null,
            noneDescription: d("dashboard.premium.special.click_animation.none_description"),
            labels: {
              title: d("dashboard.premium.special.click_animation.label"),
              cancel: d("dashboard.customize.general.username_effects.preview.buttons.cancel"),
              save: d("dashboard.customize.general.username_effects.preview.buttons.save"),
              buy: d("dashboard.customize.general.username_effects.preview.buttons.buy"),
              premiumLabel: d("dashboard.customize.general.username_effects.preview.premium_label"),
              freeLabel: d("dashboard.customize.general.username_effects.preview.free_label"),
              describe: e => d("dashboard.customize.general.username_effects.preview.description", {
                type: e
              })
            }
          }), (0, s.jsx)("div", {
            className: l().manageFontsWrapper,
            "data-dashboard-feature-label": d("dashboard.premium.special.click_animation.label"),
            children: (0, s.jsx)(_.A, {
              featureName: d("dashboard.premium.special.click_animation.label"),
              helpDescription: d("dashboard.premium.special.click_animation.description"),
              element: (0, s.jsxs)("span", {
                className: l().manageFontsButton,
                ...(0, y.A)(() => {
                  h(m(e || "none")), v(a), U(n), f(!0)
                }),
                children: [p.A.clickAnimation, " ", L(m(e || "none"))]
              })
            })
          })]
        })
      }
      let z = ({
        cursorEffectsColor: e,
        setCursorEffectsColor: a,
        cursorEffects: t,
        setCursorEffects: n,
        font: r,
        pageEnterText: i,
        pageEnterSubtitle: c,
        pageEnterIcon: d,
        onEnterScreenSaved: m,
        clickSound: b,
        clickSoundCustomUrl: _,
        onClickSoundSaved: h,
        clickAnimation: S,
        clickAnimationDefaultColors: v,
        clickAnimationSize: x,
        onClickAnimationSaved: y,
        fontSize: w,
        letterSpacing: U
      }) => {
        let G = (0, g.kj)(),
          [j, C] = (0, o.useState)(!1),
          [L, E] = (0, o.useState)(!1),
          [T, R] = (0, o.useState)({
            page_enter_text: i,
            page_enter_subtitle: c,
            page_enter_icon: d
          }),
          [M, I] = (0, o.useState)(b),
          [B, D] = (0, o.useState)(_);
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsx)(f.A, {
            opened: j,
            onClose: () => C(!1),
            centered: !0,
            title: G("dashboard.premium.special.enter_screen.modal.title"),
            size: "435px",
            children: (0, s.jsx)(A, {
              value: T,
              onClose: () => C(!1),
              onSaved: e => {
                R(e), m(e)
              }
            })
          }), (0, s.jsx)(f.A, {
            opened: L,
            onClose: () => E(!1),
            centered: !0,
            title: G("dashboard.premium.special.click_sound.modal.title"),
            size: "435px",
            children: (0, s.jsx)(F, {
              value: M,
              customUrl: B,
              onClose: () => E(!1),
              onSaved: e => {
                I(e.click_sound), D(e.click_sound_custom_url), h(e)
              }
            })
          }), (0, s.jsx)("div", {
            className: l().generalComponentContainer,
            children: (0, s.jsxs)("div", {
              className: l().generalComponentLeft,
              children: [(0, s.jsxs)("div", {
                className: l().featureRow,
                children: [(0, s.jsx)(k, {
                  cursorEffects: t,
                  setCursorEffects: n,
                  cursorEffectsColor: e
                }), (0, s.jsx)(u.A, {
                  featureName: G("dashboard.premium.special.cursor_effects_color"),
                  onChangeFunction: a,
                  value: e,
                  icon: p.A.cursorEffectsColor
                })]
              }), (0, s.jsxs)("div", {
                className: l().featureRow,
                children: [(0, s.jsx)(N, {
                  fontData: r,
                  fontSizeData: w,
                  letterSpacingData: U
                }), (0, s.jsxs)("div", {
                  className: l().manageFontsWrapper,
                  children: [(0, s.jsx)("h1", {
                    className: l().manageFontsText,
                    children: G("dashboard.premium.special.enter_screen.label")
                  }), (0, s.jsxs)("span", {
                    className: l().manageFontsButton,
                    onClick: () => C(!0),
                    children: [p.A.pageEnterText, " ", G("dashboard.premium.special.enter_screen.button")]
                  })]
                })]
              }), (0, s.jsxs)("div", {
                className: l().featureRow,
                children: [(0, s.jsxs)("div", {
                  className: l().manageFontsWrapper,
                  children: [(0, s.jsx)("h1", {
                    className: l().manageFontsText,
                    children: G("dashboard.premium.special.click_sound.label")
                  }), (0, s.jsxs)("span", {
                    className: l().manageFontsButton,
                    onClick: () => E(!0),
                    children: [p.A.clickSound, " ", G("dashboard.premium.special.click_sound.button")]
                  })]
                }), (0, s.jsx)($, {
                  clickAnimation: S,
                  defaultColors: v,
                  size: x,
                  color: e,
                  onSaved: y
                })]
              })]
            })
          })]
        })
      };
      var W = t(60141);
      let H = ({
        setLayout: e,
        layout: a,
        setAnimation: t,
        animation: o
      }) => {
        let n = (0, g.kj)(),
          r = [{
            value: "default",
            label: n("dashboard.premium.profile.layout.options.default")
          }, {
            value: "modern",
            label: n("dashboard.premium.profile.layout.options.modern")
          }, {
            value: "simplistic",
            label: n("dashboard.premium.profile.layout.options.simplistic")
          }, {
            value: "sleek",
            label: n("dashboard.premium.profile.layout.options.sleek")
          }, {
            value: "portfolio",
            label: n("dashboard.premium.profile.layout.options.portfolio")
          }],
          i = [{
            value: "fade",
            label: n("dashboard.premium.profile.animation.options.fade")
          }, {
            value: "unfold",
            label: n("dashboard.premium.profile.animation.options.unfold")
          }, {
            value: "pop",
            label: n("dashboard.premium.profile.animation.options.pop")
          }];
        return (0, s.jsx)(s.Fragment, {
          children: (0, s.jsx)("div", {
            className: l().generalComponentContainer,
            children: (0, s.jsx)("div", {
              className: l().generalComponentLeft,
              children: (0, s.jsxs)("div", {
                className: l().featureRow,
                children: [(0, s.jsx)(W.A, {
                  featureName: n("dashboard.premium.profile.layout.label"),
                  onChangeFunction: e,
                  value: a,
                  placeholder: n("dashboard.premium.profile.select_placeholder"),
                  icon: p.A.layout,
                  data: r
                }), (0, s.jsx)(W.A, {
                  featureName: n("dashboard.premium.profile.animation.label"),
                  onChangeFunction: t,
                  value: o,
                  placeholder: n("dashboard.premium.profile.select_placeholder"),
                  icon: p.A.animation,
                  data: i
                })]
              })
            })
          })
        })
      };
      var V = t(44923),
        J = t(87256),
        q = t(39768),
        X = t(47650);

      function K({
        item: e,
        isUpdating: a,
        isEditing: t,
        editingValue: o,
        onEditingValueChange: n,
        onEditKeyPress: r,
        onSaveEdit: i,
        onCancelEdit: c,
        onStartEdit: d,
        onRemove: u
      }) {
        let {
          attributes: f,
          listeners: m,
          setNodeRef: b,
          transform: _,
          transition: h,
          isDragging: S
        } = (0, J.gl)({
          id: e.id,
          animateLayoutChanges: () => !1
        }), g = {
          transform: q.Ks.Transform.toString(_),
          transition: h,
          opacity: +!S
        };
        return (0, s.jsxs)("div", {
          ref: b,
          style: g,
          className: l().typewriterTagContainer,
          children: [(0, s.jsx)("div", {
            className: l().typewriterDragHandle,
            ...!a && !t ? f : {},
            ...!a && !t ? m : {},
            children: p.A.dragHandle
          }), (0, s.jsx)("div", {
            className: l().tag,
            children: t ? (0, s.jsxs)(s.Fragment, {
              children: [(0, s.jsx)("input", {
                autoFocus: !0,
                type: "text",
                value: o,
                onChange: e => n(e.target.value),
                onKeyDown: r,
                maxLength: 100,
                className: l().tagEditInput
              }), (0, s.jsxs)("div", {
                className: l().tagActions,
                children: [(0, s.jsx)("button", {
                  type: "button",
                  className: l().tagActionButton,
                  onClick: i,
                  disabled: a,
                  children: p.A.confirm
                }), (0, s.jsx)("button", {
                  type: "button",
                  className: `${l().tagActionButton} ${l().removeTag}`,
                  onClick: c,
                  disabled: a,
                  children: p.A.removeTag
                })]
              })]
            }) : (0, s.jsxs)(s.Fragment, {
              children: [(0, s.jsx)("span", {
                className: l().tagName,
                children: e.text
              }), (0, s.jsxs)("div", {
                className: l().tagActions,
                children: [(0, s.jsx)("button", {
                  type: "button",
                  className: `${l().tagActionButton} ${l().editTagButton}`,
                  onClick: () => d(e.id),
                  disabled: a,
                  children: p.A.editButton
                }), (0, s.jsx)("button", {
                  type: "button",
                  className: `${l().tagActionButton} ${l().removeTag}`,
                  onClick: () => u(e.id),
                  disabled: a,
                  children: p.A.removeTag
                })]
              })]
            })
          })]
        })
      }
      let Y = ({
        onTagsChange: e,
        tagsList: a
      }) => {
        let t = (0, g.kj)(),
          [n, r] = (0, o.useState)(""),
          [i, d] = (0, o.useState)([]),
          [u, f] = (0, o.useState)(null),
          [m, b] = (0, o.useState)(null),
          [_, h] = (0, o.useState)(""),
          [S, N] = (0, o.useState)(!1),
          [v, x] = (0, o.useState)(!1),
          y = {
            margin: 0 === i.length ? "7px 0 0px 0" : "20px 0 15px 0"
          };
        (0, o.useEffect)(() => {
          x(!0)
        }, []), (0, o.useEffect)(() => {
          d(a.map((e, a) => ({
            id: `tag-${a}-${e.length}`,
            text: e
          })))
        }, [a]);
        let w = (0, V.FR)((0, V.MS)(V.AN, {
            activationConstraint: {
              distance: 10
            }
          })),
          U = e => "" === e.trim() ? (c.oR.error(t("dashboard.premium.settings.typewriter.tags.errors.empty")), !1) : !(e.trim().length > 100) || (c.oR.error(t("dashboard.premium.settings.typewriter.tags.errors.max_length")), !1),
          G = async (a, t = !0) => {
            N(!0);
            try {
              if (!await e(a.map(e => e.text))) return !1;
              return t && d(a), !0
            } catch {
              return !1
            } finally {
              N(!1)
            }
          }, k = async () => {
            S || !U(n) || (i.length > 4 ? c.oR.error(t("dashboard.premium.settings.typewriter.tags.errors.max_count")) : await G([...i, {
              id: `tag-new-${Date.now()}`,
              text: n.trim()
            }]) && r(""))
          }, j = async e => {
            if (S) return;
            let a = i.filter(a => a.id !== e);
            await G(a) && m === e && (b(null), h(""))
          }, A = e => {
            if (S) return;
            let a = i.find(a => a.id === e);
            a && (b(e), h(a.text))
          }, L = () => {
            b(null), h("")
          }, E = async () => {
            if (!m || S || !U(_)) return;
            let e = _.trim(),
              a = i.findIndex(e => e.id === m);
            if (-1 === a) return;
            if (e === i[a].text) return void L();
            let t = [...i];
            t[a] = {
              ...t[a],
              text: e
            }, await G(t) && L()
          }, T = async e => {
            if ("Enter" === e.key) {
              e.preventDefault(), await E();
              return
            }
            "Escape" === e.key && (e.preventDefault(), L())
          };
        return v ? (0, s.jsxs)("div", {
          className: l().tagsInputWrapper,
          children: [(0, s.jsxs)("div", {
            className: l().manageTypewriter,
            children: [(0, s.jsx)(C.A, {
              icon: p.A.typewriterDescripion,
              placeholder: t("dashboard.premium.settings.typewriter.tags.placeholder"),
              value: n,
              onChangeFunction: e => {
                r(e.target.value)
              },
              onKeyPress: async e => {
                "Enter" === e.key && (e.preventDefault(), await k())
              }
            }), (0, s.jsx)("button", {
              type: "button",
              className: l().addTag,
              onClick: k,
              disabled: S,
              children: p.A.addTag
            })]
          }), (0, s.jsx)("div", {
            className: l().tagsWrapper,
            style: y,
            children: 0 !== i.length && (0, s.jsxs)(s.Fragment, {
              children: [(0, s.jsx)("h1", {
                className: l().myTexts,
                children: t("dashboard.premium.settings.typewriter.tags.title")
              }), (0, s.jsxs)(V.Mp, {
                sensors: w,
                collisionDetection: V.fp,
                onDragStart: e => {
                  let {
                    active: a
                  } = e, t = i.find(e => e.id === a.id);
                  t && f(t)
                },
                onDragCancel: () => {
                  f(null)
                },
                onDragEnd: async e => {
                  if (f(null), S) return;
                  let {
                    active: a,
                    over: t
                  } = e;
                  if (!t || a.id === t.id) return;
                  let s = i.findIndex(e => e.id === a.id),
                    o = i.findIndex(e => e.id === t.id);
                  if (o === s || -1 === s || -1 === o) return;
                  let n = (0, J.be)(i, s, o);
                  d(n), await G(n, !1) || d(i)
                },
                autoScroll: !1,
                children: [(0, s.jsx)(J.gB, {
                  items: i.map(e => e.id),
                  strategy: J._G,
                  children: (0, s.jsx)("div", {
                    className: l().tags,
                    children: i.map(e => (0, s.jsx)(K, {
                      item: e,
                      isUpdating: S,
                      isEditing: m === e.id,
                      editingValue: _,
                      onEditingValueChange: h,
                      onEditKeyPress: T,
                      onSaveEdit: E,
                      onCancelEdit: L,
                      onStartEdit: A,
                      onRemove: j
                    }, e.id))
                  })
                }), v && (0, X.createPortal)((0, s.jsx)(V.Hd, {
                  zIndex: 0x7fffffff,
                  dropAnimation: null,
                  children: u ? (0, s.jsxs)("div", {
                    className: l().typewriterTagContainer,
                    children: [(0, s.jsx)("div", {
                      className: l().typewriterDragHandle,
                      children: p.A.dragHandle
                    }), (0, s.jsx)("div", {
                      className: l().tag,
                      children: (0, s.jsx)("span", {
                        className: l().tagName,
                        children: u.text
                      })
                    })]
                  }) : null
                }), document.body)]
              })]
            })
          })]
        }) : null
      };
      async function Z(e, a, t, s, o) {
        try {
          let n = JSON.stringify({
              typewriter_enabled: t
            }),
            r = JSON.stringify({
              typewriter_list: s
            }),
            i = await fetch("https://guns.lol/api/dashboard/premium/typewriter", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: a ? n : r
            }),
            l = await i.json();
          if (i.ok) return a ? c.oR.success(o("dashboard.premium.settings.typewriter.typewriter_toggle_success", {
            action: o(t ? "dashboard.premium.settings.typewriter.enabled_label" : "dashboard.premium.settings.typewriter.disabled_label")
          })) : e && c.oR.success(o("dashboard.premium.settings.typewriter.text_updated")), !0;
          return c.oR.error(l.error), !1
        } catch (e) {
          return console.error(e.message), !1
        }
      }
      let Q = ({
        hideViews: e,
        setHideViews: a,
        isTypewriterEnabled: t,
        setIsTypewriterEnabled: n,
        typewriterList: r,
        setParallaxAnimation: i,
        parallaxAnimation: d,
        setTypewriterSpeed: u,
        typewriterSpeed: m,
        typewriterDeleteSpeed: b,
        setTypewriterDeleteSpeed: h
      }) => {
        let N = (0, g.kj)(),
          [v, x] = (0, o.useState)(!1),
          [y, w] = (0, o.useState)(r),
          U = [{
            value: 3,
            label: N("dashboard.premium.settings.typewriter.speed_marks.slow")
          }, {
            value: 8,
            label: N("dashboard.premium.settings.typewriter.speed_marks.fast")
          }];
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsxs)(f.A, {
            opened: v,
            onClose: () => x(!1),
            centered: !0,
            title: N("dashboard.premium.settings.typewriter.modal_title"),
            size: "550px",
            children: [(0, s.jsxs)("div", {
              className: l().typewriterWrapper,
              children: [(0, s.jsx)("span", {
                className: t ? l().typewriterEnabled : l().typewriterDisabled,
                onClick: async function() {
                  t ? await Z(!1, !0, !1, [], N) && n(!1) : await Z(!1, !0, !0, [], N) && n(!0)
                },
                children: t ? N("dashboard.premium.settings.typewriter.disable_button") : N("dashboard.premium.settings.typewriter.enable_button")
              }), t && (0, s.jsx)(Y, {
                onTagsChange: async e => !!await Z(!0, !1, !1, e, N) && (w(e), !0),
                tagsList: y
              })]
            }), t && (0, s.jsxs)(s.Fragment, {
              children: [(0, s.jsxs)("div", {
                className: l().typewriterSettings,
                children: [(0, s.jsx)(S.A, {
                  featureName: N("dashboard.premium.settings.typewriter.speed_label"),
                  step: 1,
                  max: 10,
                  min: 1,
                  label: e => {},
                  marks: U,
                  value: m,
                  onChangeFunction: u
                }), (0, s.jsx)(S.A, {
                  featureName: N("dashboard.premium.settings.typewriter.delete_speed_label"),
                  step: 1,
                  max: 10,
                  min: 1,
                  label: e => {},
                  marks: U,
                  value: b,
                  onChangeFunction: h
                })]
              }), (0, s.jsx)("span", {
                className: l().saveChangesTypewriter,
                onClick: async () => {
                  let e = await fetch("https://guns.lol/api/dashboard/premium/typewriterSpeed", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json"
                      },
                      body: JSON.stringify({
                        typewriter_speed: m,
                        typewriter_delete_speed: b
                      })
                    }),
                    a = await e.json();
                  e.ok ? c.oR.success(N("dashboard.premium.settings.typewriter.save_success")) : c.oR.error(a.error)
                },
                children: N("dashboard.premium.settings.typewriter.save_button")
              })]
            })]
          }), (0, s.jsx)("div", {
            className: l().generalComponentContainer,
            children: (0, s.jsxs)("div", {
              className: `${l().generalComponentLeft} ${l().settingsComponent}`,
              children: [(0, s.jsx)("div", {
                className: `${l().featureRow} ${l().settingsComponent}`,
                children: (0, s.jsxs)("div", {
                  className: l().typewriter,
                  children: [(0, s.jsx)("h1", {
                    children: N("dashboard.premium.settings.typewriter.section_title")
                  }), (0, s.jsxs)("span", {
                    onClick: () => x(!0),
                    children: [p.A.typewriterDescripion, " ", N("dashboard.premium.settings.typewriter.section_button")]
                  })]
                })
              }), (0, s.jsxs)("div", {
                className: `${l().featureRow} ${l().settingsComponent}`,
                children: [(0, s.jsx)(_.A, {
                  featureName: N("dashboard.premium.settings.parallax.label"),
                  helpDescription: N("dashboard.premium.settings.parallax.description"),
                  element: (0, s.jsx)(I.A, {
                    onChangeFunction: e => i(e.currentTarget.checked),
                    checked: d
                  })
                }), (0, s.jsx)(I.A, {
                  featureName: N("dashboard.premium.settings.hide_views"),
                  onChangeFunction: e => a(e.currentTarget.checked),
                  checked: e
                })]
              })]
            })
          })]
        })
      };
      var ee = t(98241),
        ea = t.n(ee);
      let et = ({
        data: e
      }) => {
        let a = (0, g.kj)(),
          [t, i] = (0, o.useState)({
            ...e.config.premium
          }),
          [u, f] = (0, o.useState)(t),
          [p, m] = (0, o.useState)(!1),
          b = a("common.unsaved_changes.save_button"),
          [_, h] = (0, o.useState)(b);
        (0, o.useEffect)(() => {
          let {
            typewriter_enabled: e,
            typewriter_speed: a,
            typewriter_delete_speed: s,
            ...o
          } = u, {
            typewriter_enabled: n,
            typewriter_speed: r,
            typewriter_delete_speed: i,
            ...l
          } = t;
          m(JSON.stringify(o) !== JSON.stringify(l))
        }, [u, t]);
        let S = e => a => {
          f(t => ({
            ...t,
            [e]: a
          }))
        };
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsx)(c.l$, {
            richColors: !0,
            position: "top-center",
            theme: "dark",
            className: ea().toasterStyles,
            icons: {
              success: L.A.successToast
            },
            visibleToasts: 2
          }), (0, s.jsx)(n.N, {
            children: p && (0, s.jsx)("div", {
              className: ea().unsavedChangesWrapper,
              children: (0, s.jsxs)(r.P.div, {
                className: ea().unsavedChangesBar,
                initial: {
                  opacity: 0,
                  y: 40,
                  scale: .9
                },
                animate: {
                  opacity: 1,
                  y: 0,
                  scale: 1
                },
                exit: {
                  opacity: 0,
                  y: 40,
                  scale: .9
                },
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                },
                children: [(0, s.jsx)("h1", {
                  children: a("common.unsaved_changes.title")
                }), (0, s.jsx)("h1", {
                  className: ea().compactText,
                  children: a("common.unsaved_changes.compact")
                }), (0, s.jsxs)("div", {
                  className: ea().unsavedChangesButtons,
                  children: [(0, s.jsx)("span", {
                    className: ea().resetButton,
                    onClick: () => {
                      f({
                        ...t
                      }), m(!1)
                    },
                    children: a("common.unsaved_changes.reset")
                  }), (0, s.jsx)("span", {
                    className: ea().saveButton,
                    onClick: () => {
                      !async function(e, a, t, s, o) {
                        try {
                          a(L.A.loading);
                          let n = await fetch("https://guns.lol/api/dashboard/premium", {
                              method: "POST",
                              body: JSON.stringify({
                                page_enter_text: e.page_enter_text,
                                cursor_effects: e.cursor_effects,
                                effects_color: e.effects_color,
                                hide_views: e.hide_views,
                                layout: e.layout,
                                parallax_animation: e.parallax_animation ?? !1,
                                animation: e.animation ?? "fade"
                              })
                            }),
                            r = await n.json();
                          n.ok ? (c.oR.success(o("common.unsaved_changes.settings_saved")), setTimeout(() => {
                            s(e), t(!1)
                          }, 500)) : c.oR.error(r.error)
                        } catch (e) {
                          console.error(e.message)
                        } finally {
                          setTimeout(() => {
                            a(o("common.unsaved_changes.save_button"))
                          }, 500)
                        }
                      }(u, h, m, i, a)
                    },
                    children: _
                  })]
                })]
              })
            })
          }), (0, s.jsxs)("div", {
            className: l().featureGap,
            children: [(0, s.jsx)(d.A, {
              featureName: a("dashboard.premium.feature_names.profile"),
              className: l().purpleGlow,
              children: (0, s.jsx)(H, {
                layout: u.layout,
                setLayout: S("layout"),
                animation: u.animation,
                setAnimation: S("animation")
              })
            }), (0, s.jsx)(d.A, {
              featureName: a("dashboard.premium.feature_names.special"),
              children: (0, s.jsx)(z, {
                cursorEffectsColor: u.effects_color,
                setCursorEffectsColor: S("effects_color"),
                cursorEffects: u.cursor_effects,
                setCursorEffects: S("cursor_effects"),
                font: u.font,
                pageEnterText: t.page_enter_text ?? "",
                pageEnterSubtitle: t.page_enter_subtitle ?? "",
                pageEnterIcon: t.page_enter_icon ?? "",
                onEnterScreenSaved: e => {
                  i(a => ({
                    ...a,
                    ...e
                  })), f(a => ({
                    ...a,
                    ...e
                  }))
                },
                clickSound: t.click_sound ?? "none",
                clickSoundCustomUrl: t.click_sound_custom_url ?? "",
                onClickSoundSaved: e => {
                  i(a => ({
                    ...a,
                    ...e
                  })), f(a => ({
                    ...a,
                    ...e
                  }))
                },
                clickAnimation: t.click_animation ?? "none",
                clickAnimationDefaultColors: !!t.click_animation_default_colors,
                clickAnimationSize: t.click_animation_size ?? 1,
                onClickAnimationSaved: e => {
                  i(a => ({
                    ...a,
                    ...e
                  })), f(a => ({
                    ...a,
                    ...e
                  }))
                },
                fontSize: u.font_size,
                letterSpacing: u.font_letter_spacing
              })
            }), (0, s.jsx)(d.A, {
              featureName: a("dashboard.premium.feature_names.settings"),
              children: (0, s.jsx)(Q, {
                hideViews: u.hide_views,
                setHideViews: S("hide_views"),
                parallaxAnimation: u.parallax_animation,
                setParallaxAnimation: S("parallax_animation"),
                isTypewriterEnabled: u.typewriter_enabled,
                setIsTypewriterEnabled: S("typewriter_enabled"),
                typewriterList: u.typewriter,
                typewriterSpeed: u.typewriter_speed,
                setTypewriterSpeed: S("typewriter_speed"),
                typewriterDeleteSpeed: u.typewriter_delete_speed,
                setTypewriterDeleteSpeed: S("typewriter_delete_speed")
              })
            })]
          })]
        })
      }
    },
    82413: (e, a, t) => {
      "use strict";
      t.d(a, {
        A: () => n,
        k: () => o
      });
      var s = t(12115);
      let o = {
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

      function n({
        font: e,
        letterSpacing: a
      }) {
        let t = {
          1: "-0.5px",
          2: null,
          3: "1.5px"
        };
        return (0, s.useEffect)(() => {
          let s = document.head;
          if ("object" == typeof e) {
            let o = e.url;
            new FontFace("USERFONT", `url(${o})`).load().then(e => {
              document.fonts.add(e), document.body.style.fontFamily = "USERFONT, sans-serif";
              let o = document.createElement("style");
              o.innerHTML = `
                    button, input, select, textarea, span, a {
                        font-family: USERFONT, sans-serif;
                        font-size-adjust: initial;

                    }
                `, s.appendChild(o);
              let n = a ? t[a] : null;
              n && (document.body.style.letterSpacing = n)
            }).catch(e => {
              console.error("Failed to load font:", e)
            })
          } else {
            let a = document.createElement("link");
            switch (a.rel = "stylesheet", a.dataset.font = e, e) {
              case "firacode":
                a.href = "https://fonts.googleapis.com/css2?family=Fira+Code:wght@500&display=swap";
                break;
              case "poppins":
                a.href = "https://fonts.googleapis.com/css2?family=Poppins&display=swap";
                break;
              case "array":
                a.href = "https://api.fontshare.com/v2/css?f[]=array@400&display=swap";
                break;
              case "drippy":
                a.href = "https://fonts.cdnfonts.com/css/were-beast-2";
                break;
              case "minecraft":
                a.href = "https://fonts.cdnfonts.com/css/minecraftia";
                break;
              case "outfit":
                a.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap";
                break;
              case "chillax":
                a.href = "https://api.fontshare.com/v2/css?f[]=chillax@500&display=swap";
                break;
              case "velocity":
                a.href = "https://api.fontshare.com/v2/css?f[]=panchang@500&display=swap";
                break;
              case "technor":
                a.href = "https://api.fontshare.com/v2/css?f[]=technor@400&display=swap";
                break;
              case "jetbrains_mono":
                a.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital@0;1&display=swap";
                break;
              case "silkscreen":
                a.href = "https://fonts.googleapis.com/css2?family=Silkscreen&display=swap";
                break;
              case "parkinsans":
                a.href = "https://fonts.googleapis.com/css2?family=Parkinsans:wght@500&display=swap";
                break;
              default:
                a.href = ""
            }
            a.href && s.appendChild(a);
            let t = document.createElement("style");
            return t.dataset.font = e, t.innerHTML = `
                body, * {
                    font-family: ${o[e]||"sans-serif"} !important;
                }
            `, s.appendChild(t), () => {
              a.parentNode && s.removeChild(a), t.parentNode && s.removeChild(t)
            }
          }
        }, [e]), null
      }
    }
  }
]);
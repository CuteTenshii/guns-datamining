(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, (() => {
  "use strict";
  return [29717, a => {
    var b = a.i(29427),
      c = a.i(71330),
      d = a.i(71645),
      e = a.i(94487),
      f = a.i(1893),
      g = a.i(20);
    let h = (0, g.t)(function(a, h) {
      var i;
      let j = (0, f.f)(),
        {
          disabled: k = j || !1,
          autoFocus: l = !1,
          ...m
        } = a,
        {
          isFocusVisible: n,
          focusProps: o
        } = (0, b.f)({
          autoFocus: l
        }),
        {
          isHovered: p,
          hoverProps: q
        } = (0, c.f)({
          isDisabled: k
        }),
        {
          pressed: r,
          pressProps: s
        } = (0, e.f)({
          disabled: k
        }),
        t = (0, g.w)({
          ref: h,
          type: null != (i = m.type) ? i : "button",
          disabled: k || void 0,
          autoFocus: l
        }, o, q, s),
        u = (0, d.useMemo)(() => ({
          disabled: k,
          hover: p,
          focus: n,
          active: r,
          autofocus: l
        }), [k, p, n, r, l]);
      return (0, g.n)()({
        ourProps: t,
        theirProps: m,
        slot: u,
        defaultTag: "button",
        name: "Button"
      })
    });
    a.s(["f", 0, h])
  }, 22678, 35307, a => {
    var b = a.i(71645),
      c = a.i(14189),
      d = a.i(35696),
      e = a.i(94316),
      f = a.i(1893),
      g = a.i(42803),
      h = a.i(20);
    let i = (0, b.createContext)(null);

    function j() {
      let a = (0, b.useContext)(i);
      if (null === a) {
        let a = Error("You used a <Label /> component, but it is not inside a relevant parent.");
        throw Error.captureStackTrace && Error.captureStackTrace(a, j), a
      }
      return a
    }

    function k(a) {
      var c, d, e;
      let f = null != (d = null == (c = (0, b.useContext)(i)) ? void 0 : c.value) ? d : void 0;
      return (null != (e = null == a ? void 0 : a.length) ? e : 0) > 0 ? [f, ...a].filter(Boolean).join(" ") : f
    }
    i.displayName = "LabelContext";
    let l = Object.assign((0, h.t)(function(a, i) {
      var k;
      let l = (0, b.useId)(),
        m = j(),
        n = (0, g.f)(),
        o = (0, f.f)(),
        {
          id: p = `headlessui-label-${l}`,
          htmlFor: q = null != n ? n : null == (k = m.props) ? void 0 : k.htmlFor,
          passive: r = !1,
          ...s
        } = a,
        t = (0, e.V)(i);
      (0, d.f)(() => m.register(p), [p, m.register]);
      let u = (0, c.f)(a => {
          let b = a.currentTarget;
          if (b instanceof HTMLLabelElement && a.preventDefault(), m.props && "onClick" in m.props && "function" == typeof m.props.onClick && m.props.onClick(a), b instanceof HTMLLabelElement) {
            let a = document.getElementById(b.htmlFor);
            if (a) {
              let b = a.getAttribute("disabled");
              if ("true" === b || "" === b) return;
              let c = a.getAttribute("aria-disabled");
              if ("true" === c || "" === c) return;
              (a instanceof HTMLInputElement && ("radio" === a.type || "checkbox" === a.type) || "radio" === a.role || "checkbox" === a.role || "switch" === a.role) && a.click(), a.focus({
                preventScroll: !0
              })
            }
          }
        }),
        v = o || !1,
        w = (0, b.useMemo)(() => ({
          ...m.slot,
          disabled: v
        }), [m.slot, v]),
        x = {
          ref: t,
          ...m.props,
          id: p,
          htmlFor: q,
          onClick: u
        };
      return r && ("onClick" in x && (delete x.htmlFor, delete x.onClick), "onClick" in s && delete s.onClick), (0, h.n)()({
        ourProps: x,
        theirProps: s,
        slot: w,
        defaultTag: q ? "label" : "div",
        name: m.name || "Label"
      })
    }), {});
    a.s(["I", 0, k, "Q", 0, l, "e", 0, j, "m", 0, function({
      inherit: a = !1
    } = {}) {
      let d = k(),
        [e, f] = (0, b.useState)([]),
        g = a ? [d, ...e].filter(Boolean) : e;
      return [g.length > 0 ? g.join(" ") : void 0, (0, b.useMemo)(() => function(a) {
        let d = (0, c.f)(a => (f(b => [...b, a]), () => f(b => {
            let c = b.slice(),
              d = c.indexOf(a);
            return -1 !== d && c.splice(d, 1), c
          }))),
          e = (0, b.useMemo)(() => ({
            register: d,
            slot: a.slot,
            name: a.name,
            props: a.props,
            value: a.value
          }), [d, a.slot, a.name, a.props, a.value]);
        return b.default.createElement(i.Provider, {
          value: e
        }, a.children)
      }, [f])]
    }], 22678);
    var m = a.i(74080),
      n = a.i(68578),
      o = a.i(5083),
      p = a.i(80758);
    let q = (0, b.createContext)(!1),
      r = b.Fragment,
      s = (0, h.t)(function(a, f) {
        let g, i, j = (0, b.useRef)(null),
          k = (0, e.V)((0, e.f)(a => {
            j.current = a
          }), f),
          l = (0, o.f)(j),
          s = function(a) {
            let c = (0, b.useContext)(q),
              d = (0, b.useContext)(u),
              e = (0, o.f)(a),
              [f, g] = (0, b.useState)(() => {
                var a;
                if (!c && null !== d) return null != (a = d.current) ? a : null;
                if (p.f.isServer) return null;
                let b = null == e ? void 0 : e.getElementById("headlessui-portal-root");
                if (b) return b;
                if (null === e) return null;
                let f = e.createElement("div");
                return f.setAttribute("id", "headlessui-portal-root"), e.body.appendChild(f)
              });
            return (0, b.useEffect)(() => {
              null !== f && (null != e && e.body.contains(f) || null == e || e.body.appendChild(f))
            }, [f, e]), (0, b.useEffect)(() => {
              c || null !== d && g(d.current)
            }, [d, g, c]), f
          }(j),
          [t] = (0, b.useState)(() => {
            var a;
            return p.f.isServer ? null : null != (a = null == l ? void 0 : l.createElement("div")) ? a : null
          }),
          w = (0, b.useContext)(v),
          x = function() {
            let a, c = (a = "u" < typeof document, "useSyncExternalStore" in b && (0, b.useSyncExternalStore)(() => () => {}, () => !1, () => !a)),
              [d, e] = b.useState(p.f.isHandoffComplete);
            return d && !1 === p.f.isHandoffComplete && e(!1), b.useEffect(() => {
              !0 !== d && e(!0)
            }, [d]), b.useEffect(() => p.f.handoff(), []), !c && d
          }();
        (0, d.f)(() => {
          !s || !t || s.contains(t) || (t.setAttribute("data-headlessui-portal", ""), s.appendChild(t))
        }, [s, t]), (0, d.f)(() => {
          if (t && w) return w.register(t)
        }, [w, t]), g = (0, c.f)(() => {
          var a;
          s && t && (t instanceof Node && s.contains(t) && s.removeChild(t), s.childNodes.length <= 0 && (null == (a = s.parentElement) || a.removeChild(s)))
        }), i = (0, b.useRef)(!1), (0, b.useEffect)(() => (i.current = !1, () => {
          i.current = !0, (0, n.f)(() => {
            i.current && g()
          })
        }), [g]);
        let y = (0, h.n)();
        return x && s && t ? (0, m.createPortal)(y({
          ourProps: {
            ref: k
          },
          theirProps: a,
          slot: {},
          defaultTag: r,
          name: "Portal"
        }), t) : null
      }),
      t = b.Fragment,
      u = (0, b.createContext)(null),
      v = (0, b.createContext)(null),
      w = Object.assign((0, h.t)(function(a, c) {
        let d = (0, e.V)(c),
          {
            enabled: f = !0,
            ...g
          } = a,
          i = (0, h.n)();
        return f ? b.default.createElement(s, {
          ...g,
          ref: d
        }) : i({
          ourProps: {
            ref: d
          },
          theirProps: g,
          slot: {},
          defaultTag: r,
          name: "Portal"
        })
      }), {
        Group: (0, h.t)(function(a, c) {
          let {
            target: d,
            ...f
          } = a, g = {
            ref: (0, e.V)(c)
          }, i = (0, h.n)();
          return b.default.createElement(u.Provider, {
            value: d
          }, i({
            ourProps: g,
            theirProps: f,
            defaultTag: t,
            name: "Popover.Group"
          }))
        })
      });
    a.s(["f", 0, w], 35307)
  }, 36289, 3269, 14520, 94421, 40721, 4016, a => {
    let b;
    var c = a.i(71645);

    function d(a, b) {
      return null !== a && null !== b && "object" == typeof a && "object" == typeof b && "id" in a && "id" in b ? a.id === b.id : a === b
    }
    a.s(["f", 0, function(a = d) {
      return (0, c.useCallback)((b, c) => "string" == typeof a ? (null == b ? void 0 : b[a]) === (null == c ? void 0 : c[a]) : a(b, c), [a])
    }], 36289);
    var e = a.i(14189);
    a.s(["f", 0, function(a, b, d) {
      let [f, g] = (0, c.useState)(d), h = void 0 !== a, i = (0, c.useRef)(h), j = (0, c.useRef)(!1), k = (0, c.useRef)(!1);
      return !h || i.current || j.current ? h || !i.current || k.current || (k.current = !0, i.current = h, console.error("A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen.")) : (j.current = !0, i.current = h, console.error("A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen.")), [h ? a : f, (0, e.f)(a => (h || g(a), null == b ? void 0 : b(a)))]
    }], 3269), a.s(["f", 0, function(a) {
      let [b] = (0, c.useState)(a);
      return b
    }], 14520);
    var f = a.i(74080),
      g = a.i(46725);

    function h(a = {}, b = null, c = []) {
      for (let [d, e] of Object.entries(a)) ! function a(b, c, d) {
        if (Array.isArray(d))
          for (let [e, f] of d.entries()) a(b, i(c, e.toString()), f);
        else d instanceof Date ? b.push([c, d.toISOString()]) : "boolean" == typeof d ? b.push([c, d ? "1" : "0"]) : "string" == typeof d ? b.push([c, d]) : "number" == typeof d ? b.push([c, `${d}`]) : null == d ? b.push([c, ""]) : h(d, c, b)
      }(c, i(b, d), e);
      return c
    }

    function i(a, b) {
      return a ? a + "[" + b + "]" : b
    }
    a.s(["U", 0, h, "o", 0, function(a) {
      var b, c;
      let d = null != (b = null == a ? void 0 : a.form) ? b : a.closest("form");
      if (d) {
        for (let b of d.elements)
          if (b !== a && ("INPUT" === b.tagName && "submit" === b.type || "BUTTON" === b.tagName && "submit" === b.type || "INPUT" === b.nodeName && "image" === b.type)) return void b.click();
        null == (c = d.requestSubmit) || c.call(d)
      }
    }], 94421);
    var j = a.i(20),
      k = ((b = k || {})[b.None = 1] = "None", b[b.Focusable = 2] = "Focusable", b[b.Hidden = 4] = "Hidden", b);
    let l = (0, j.t)(function(a, b) {
        var c;
        let {
          features: d = 1,
          ...e
        } = a, f = {
          ref: b,
          "aria-hidden": (2 & d) == 2 || (null != (c = e["aria-hidden"]) ? c : void 0),
          hidden: (4 & d) == 4 || void 0,
          style: {
            position: "fixed",
            top: 1,
            left: 1,
            width: 1,
            height: 0,
            padding: 0,
            margin: -1,
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
            borderWidth: "0",
            ...(4 & d) == 4 && (2 & d) != 2 && {
              display: "none"
            }
          }
        };
        return (0, j.n)()({
          ourProps: f,
          theirProps: e,
          slot: {},
          defaultTag: "span",
          name: "Hidden"
        })
      }),
      m = (0, c.createContext)(null);

    function n({
      children: a
    }) {
      let b = (0, c.useContext)(m);
      if (!b) return c.default.createElement(c.default.Fragment, null, a);
      let {
        target: d
      } = b;
      return d ? (0, f.createPortal)(c.default.createElement(c.default.Fragment, null, a), d) : null
    }

    function o({
      setForm: a,
      formId: b
    }) {
      return (0, c.useEffect)(() => {
        if (b) {
          let c = document.getElementById(b);
          c && a(c)
        }
      }, [a, b]), b ? null : c.default.createElement(l, {
        features: k.Hidden,
        as: "input",
        type: "hidden",
        hidden: !0,
        readOnly: !0,
        ref: b => {
          if (!b) return;
          let c = b.closest("form");
          c && a(c)
        }
      })
    }

    function p(a, b) {
      let [d, e] = (0, c.useState)(b);
      return a || d === b || e(b), a ? d : b
    }
    a.s(["f", 0, function({
      data: a,
      form: b,
      disabled: d,
      onReset: e,
      overrides: f
    }) {
      let [i, m] = (0, c.useState)(null), p = (0, g.f)();
      return (0, c.useEffect)(() => {
        if (e && i) return p.addEventListener(i, "reset", e)
      }, [i, b, e]), c.default.createElement(n, null, c.default.createElement(o, {
        setForm: m,
        formId: b
      }), h(a).map(([a, e]) => c.default.createElement(l, {
        features: k.Hidden,
        ...(0, j.x)({
          key: a,
          as: "input",
          type: "hidden",
          hidden: !0,
          readOnly: !0,
          form: b,
          disabled: d,
          name: a,
          value: e,
          ...f
        })
      })))
    }], 40721), a.s(["o", 0, p, "r", 0, function({
      children: a,
      freeze: b
    }) {
      let d = p(b, a);
      return c.default.createElement(c.default.Fragment, null, d)
    }], 4016)
  }, 14379, 49578, a => {
    var b = a.i(71645),
      c = a.i(35696);
    a.s(["f", 0, function(a, d) {
      let e = (0, b.useRef)({
        left: 0,
        top: 0
      });
      if ((0, c.f)(() => {
          if (!d) return;
          let a = d.getBoundingClientRect();
          a && (e.current = a)
        }, [a, d]), null == d || !a || d === document.activeElement) return !1;
      let f = d.getBoundingClientRect();
      return f.top !== e.current.top || f.left !== e.current.left
    }], 14379);
    let d = /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g;

    function e(a) {
      var b, c;
      let e = null != (b = a.innerText) ? b : "",
        f = a.cloneNode(!0);
      if (!(f instanceof HTMLElement)) return e;
      let g = !1;
      for (let a of f.querySelectorAll('[hidden],[aria-hidden],[role="img"]')) a.remove(), g = !0;
      let h = g ? null != (c = f.innerText) ? c : "" : e;
      return d.test(h) && (h = h.replace(d, "")), h
    }
    var f = a.i(14189);
    a.s(["f", 0, function(a) {
      let c = (0, b.useRef)(""),
        d = (0, b.useRef)("");
      return (0, f.f)(() => {
        let b = a.current;
        if (!b) return "";
        let f = b.innerText;
        if (c.current === f) return d.current;
        let g = (function(a) {
          let b = a.getAttribute("aria-label");
          if ("string" == typeof b) return b.trim();
          let c = a.getAttribute("aria-labelledby");
          if (c) {
            let a = c.split(" ").map(a => {
              let b = document.getElementById(a);
              if (b) {
                let a = b.getAttribute("aria-label");
                return "string" == typeof a ? a.trim() : e(b).trim()
              }
              return null
            }).filter(Boolean);
            if (a.length > 0) return a.join(", ")
          }
          return e(a).trim()
        })(b).trim().toLowerCase();
        return c.current = f, d.current = g, g
      })
    }], 49578)
  }, 92704, 84653, 77891, 52265, 9507, 52744, 5083, 44279, 1852, 94316, 71616, 83733, 19751, a => {
    let b, c, d, e, f, g;
    var h, i, j = a.i(71645),
      k = a.i(35696);
    a.s(["f", 0, function(a, b = !1) {
      let [c, d] = (0, j.useReducer)(() => ({}), {}), e = (0, j.useMemo)(() => (function(a) {
        if (null === a) return {
          width: 0,
          height: 0
        };
        let {
          width: b,
          height: c
        } = a.getBoundingClientRect();
        return {
          width: b,
          height: c
        }
      })(a), [a, c]);
      return (0, k.f)(() => {
        if (!a) return;
        let b = new ResizeObserver(d);
        return b.observe(a), () => {
          b.disconnect()
        }
      }, [a]), b ? {
        width: `${e.width}px`,
        height: `${e.height}px`
      } : e
    }], 92704);
    var l = a.i(44508),
      m = a.i(2155);
    class n extends Map {
      constructor(a) {
        super(), this.factory = a
      }
      get(a) {
        let b = super.get(a);
        return void 0 === b && (b = this.factory(a), this.set(a, b)), b
      }
    }

    function o(a, b) {
      let c = a(),
        d = new Set;
      return {
        getSnapshot: () => c,
        subscribe: a => (d.add(a), () => d.delete(a)),
        dispatch(a, ...e) {
          let f = b[a].call(c, ...e);
          f && (c = f, d.forEach(a => a()))
        }
      }
    }

    function p(a) {
      return (0, j.useSyncExternalStore)(a.subscribe, a.getSnapshot, a.getSnapshot)
    }
    let q = new n(() => o(() => [], {
      ADD(a) {
        return this.includes(a) ? this : [...this, a]
      },
      REMOVE(a) {
        let b = this.indexOf(a);
        if (-1 === b) return this;
        let c = this.slice();
        return c.splice(b, 1), c
      }
    }));

    function r(a, b) {
      let c = q.get(b),
        d = (0, j.useId)(),
        e = p(c);
      if ((0, k.f)(() => {
          if (a) return c.dispatch("ADD", d), () => c.dispatch("REMOVE", d)
        }, [c, a]), !a) return !1;
      let f = e.indexOf(d),
        g = e.length;
      return -1 === f && (f = g, g += 1), f === g - 1
    }
    let s = new Map,
      t = new Map;

    function u(a) {
      var b;
      let c = null != (b = t.get(a)) ? b : 0;
      return t.set(a, c + 1), 0 !== c ? () => v(a) : (s.set(a, {
        "aria-hidden": a.getAttribute("aria-hidden"),
        inert: a.inert
      }), a.setAttribute("aria-hidden", "true"), a.inert = !0, () => v(a))
    }

    function v(a) {
      var b;
      let c = null != (b = t.get(a)) ? b : 1;
      if (1 === c ? t.delete(a) : t.set(a, c - 1), 1 !== c) return;
      let d = s.get(a);
      d && (null === d["aria-hidden"] ? a.removeAttribute("aria-hidden") : a.setAttribute("aria-hidden", d["aria-hidden"]), a.inert = d.inert, s.delete(a))
    }
    a.s(["f", 0, function(a, {
      allowed: b,
      disallowed: c
    } = {}) {
      let d = r(a, "inert-others");
      (0, k.f)(() => {
        var a, e;
        if (!d) return;
        let f = (0, l.f)();
        for (let b of null != (a = null == c ? void 0 : c()) ? a : []) b && f.add(u(b));
        let g = null != (e = null == b ? void 0 : b()) ? e : [];
        for (let a of g) {
          if (!a) continue;
          let b = (0, m.f)(a);
          if (!b) continue;
          let c = a.parentElement;
          for (; c && c !== b.body;) {
            for (let a of c.children) g.some(b => a.contains(b)) || f.add(u(a));
            c = c.parentElement
          }
        }
        return f.dispose
      }, [d, b, c])
    }], 84653);
    var w = a.i(41444);
    a.s(["f", 0, function(a, b, c) {
      let d = (0, w.f)(a => {
        let b = a.getBoundingClientRect();
        0 === b.x && 0 === b.y && 0 === b.width && 0 === b.height && c()
      });
      (0, j.useEffect)(() => {
        if (!a) return;
        let c = null === b ? null : b instanceof HTMLElement ? b : b.current;
        if (!c) return;
        let e = (0, l.f)();
        if ("u" > typeof ResizeObserver) {
          let a = new ResizeObserver(() => d.current(c));
          a.observe(c), e.add(() => a.disconnect())
        }
        if ("u" > typeof IntersectionObserver) {
          let a = new IntersectionObserver(() => d.current(c));
          a.observe(c), e.add(() => a.disconnect())
        }
        return () => e.dispose()
      }, [b, d, a])
    }], 77891);
    var x = a.i(97701);
    let y = ["[contentEditable=true]", "[tabindex]", "a[href]", "area[href]", "button:not([disabled])", "iframe", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])"].map(a => `${a}:not([tabindex='-1'])`).join(","),
      z = ["[data-autofocus]"].map(a => `${a}:not([tabindex='-1'])`).join(",");
    var A = ((b = A || {})[b.First = 1] = "First", b[b.Previous = 2] = "Previous", b[b.Next = 4] = "Next", b[b.Last = 8] = "Last", b[b.WrapAround = 16] = "WrapAround", b[b.NoScroll = 32] = "NoScroll", b[b.AutoFocus = 64] = "AutoFocus", b),
      B = ((c = B || {})[c.Error = 0] = "Error", c[c.Overflow = 1] = "Overflow", c[c.Success = 2] = "Success", c[c.Underflow = 3] = "Underflow", c),
      C = ((d = C || {})[d.Previous = -1] = "Previous", d[d.Next = 1] = "Next", d);

    function D(a = document.body) {
      return null == a ? [] : Array.from(a.querySelectorAll(y)).sort((a, b) => Math.sign((a.tabIndex || Number.MAX_SAFE_INTEGER) - (b.tabIndex || Number.MAX_SAFE_INTEGER)))
    }
    var E = ((e = E || {})[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e);

    function F(a, b = 0) {
      var c;
      return a !== (null == (c = (0, m.f)(a)) ? void 0 : c.body) && (0, x.f)(b, {
        0: () => a.matches(y),
        1() {
          let b = a;
          for (; null !== b;) {
            if (b.matches(y)) return !0;
            b = b.parentElement
          }
          return !1
        }
      })
    }
    var G = ((f = G || {})[f.Keyboard = 0] = "Keyboard", f[f.Mouse = 1] = "Mouse", f);

    function H(a, b = a => a) {
      return a.slice().sort((a, c) => {
        let d = b(a),
          e = b(c);
        if (null === d || null === e) return 0;
        let f = d.compareDocumentPosition(e);
        return f & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : f & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0
      })
    }

    function I() {
      return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0
    }

    function J() {
      return I() || /Android/gi.test(window.navigator.userAgent)
    }

    function K(a, b, c, d) {
      let e = (0, w.f)(c);
      (0, j.useEffect)(() => {
        if (a) return document.addEventListener(b, c, d), () => document.removeEventListener(b, c, d);

        function c(a) {
          e.current(a)
        }
      }, [a, b, d])
    }
    "u" > typeof window && "u" > typeof document && (document.addEventListener("keydown", a => {
      a.metaKey || a.altKey || a.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "")
    }, !0), document.addEventListener("click", a => {
      1 === a.detail ? delete document.documentElement.dataset.headlessuiFocusVisible : 0 === a.detail && (document.documentElement.dataset.headlessuiFocusVisible = "")
    }, !0)), a.s(["T", 0, H, "W", 0, function(a) {
      let b = (0, m.f)(a);
      (0, l.f)().nextFrame(() => {
        var c;
        b && !F(b.activeElement, 0) && (null == (c = a) || c.focus({
          preventScroll: !0
        }))
      })
    }, "a", 0, y, "b", 0, A, "d", 0, F, "e", 0, function(a, b) {
      return function(a, b, {
        sorted: c = !0,
        relativeTo: d = null,
        skipElements: e = []
      } = {}) {
        var f, g, h;
        let i = Array.isArray(a) ? a.length > 0 ? a[0].ownerDocument : document : a.ownerDocument,
          j = Array.isArray(a) ? c ? H(a) : a : 64 & b ? function(a = document.body) {
            return null == a ? [] : Array.from(a.querySelectorAll(z)).sort((a, b) => Math.sign((a.tabIndex || Number.MAX_SAFE_INTEGER) - (b.tabIndex || Number.MAX_SAFE_INTEGER)))
          }(a) : D(a);
        e.length > 0 && j.length > 1 && (j = j.filter(a => !e.some(b => null != b && "current" in b ? (null == b ? void 0 : b.current) === a : b === a))), d = null != d ? d : i.activeElement;
        let k = (() => {
            if (5 & b) return 1;
            if (10 & b) return -1;
            throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")
          })(),
          l = (() => {
            if (1 & b) return 0;
            if (2 & b) return Math.max(0, j.indexOf(d)) - 1;
            if (4 & b) return Math.max(0, j.indexOf(d)) + 1;
            if (8 & b) return j.length - 1;
            throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")
          })(),
          m = 32 & b ? {
            preventScroll: !0
          } : {},
          n = 0,
          o = j.length,
          p;
        do {
          if (n >= o || n + o <= 0) return 0;
          let a = l + n;
          if (16 & b) a = (a + o) % o;
          else {
            if (a < 0) return 3;
            if (a >= o) return 1
          }
          null == (p = j[a]) || p.focus(m), n += k
        } while (p !== i.activeElement) return 6 & b && null != (h = null == (g = null == (f = p) ? void 0 : f.matches) ? void 0 : g.call(f, "textarea,input")) && h && p.select(), 2
      }(D(), b, {
        relativeTo: a
      })
    }, "m", 0, E], 52265), a.s(["F", 0, J, "I", 0, I], 9507), a.s(["f", 0, function(a, b, c) {
      var d;
      let e, f = r(a, "outside-click"),
        g = (0, w.f)(c),
        h = (0, j.useCallback)(function(a, c) {
          if (a.defaultPrevented) return;
          let d = c(a);
          if (null !== d && d.getRootNode().contains(d) && d.isConnected) {
            for (let c of function a(b) {
                return "function" == typeof b ? a(b()) : Array.isArray(b) || b instanceof Set ? b : [b]
              }(b))
              if (null !== c && (c.contains(d) || a.composed && a.composedPath().includes(c))) return;
            return F(d, E.Loose) || -1 === d.tabIndex || a.preventDefault(), g.current(a, d)
          }
        }, [g, b]),
        i = (0, j.useRef)(null);
      K(f, "pointerdown", a => {
        var b, c;
        i.current = (null == (c = null == (b = a.composedPath) ? void 0 : b.call(a)) ? void 0 : c[0]) || a.target
      }, !0), K(f, "mousedown", a => {
        var b, c;
        i.current = (null == (c = null == (b = a.composedPath) ? void 0 : b.call(a)) ? void 0 : c[0]) || a.target
      }, !0), K(f, "click", a => {
        J() || i.current && (h(a, () => i.current), i.current = null)
      }, !0);
      let k = (0, j.useRef)({
        x: 0,
        y: 0
      });
      K(f, "touchstart", a => {
        k.current.x = a.touches[0].clientX, k.current.y = a.touches[0].clientY
      }, !0), K(f, "touchend", a => {
        let b = {
          x: a.changedTouches[0].clientX,
          y: a.changedTouches[0].clientY
        };
        if (!(Math.abs(b.x - k.current.x) >= 30 || Math.abs(b.y - k.current.y) >= 30)) return h(a, () => a.target instanceof HTMLElement ? a.target : null)
      }, !0), d = "blur", e = (0, w.f)(a => h(a, () => window.document.activeElement instanceof HTMLIFrameElement ? window.document.activeElement : null)), (0, j.useEffect)(() => {
        if (f) return window.addEventListener(d, a, !0), () => window.removeEventListener(d, a, !0);

        function a(a) {
          e.current(a)
        }
      }, [f, d, !0])
    }], 52744), a.s(["f", 0, function(...a) {
      return (0, j.useMemo)(() => (0, m.f)(...a), [...a])
    }], 5083), a.s(["f", 0, function(a, b) {
      return (0, j.useMemo)(() => {
        var c;
        if (a.type) return a.type;
        let d = null != (c = a.as) ? c : "button";
        if ("string" == typeof d && "button" === d.toLowerCase() || (null == b ? void 0 : b.tagName) === "BUTTON" && !b.hasAttribute("type")) return "button"
      }, [a.type, a.as, b])
    }], 44279);
    let L = o(() => new Map, {
      PUSH(a, b) {
        var c;
        let d = null != (c = this.get(a)) ? c : {
          doc: a,
          count: 0,
          d: (0, l.f)(),
          meta: new Set
        };
        return d.count++, d.meta.add(b), this.set(a, d), this
      },
      POP(a, b) {
        let c = this.get(a);
        return c && (c.count--, c.meta.delete(b)), this
      },
      SCROLL_PREVENT({
        doc: a,
        d: b,
        meta: c
      }) {
        let d, e = {
            doc: a,
            d: b,
            meta: function(a) {
              let b = {};
              for (let c of a) Object.assign(b, c(b));
              return b
            }(c)
          },
          f = [I() ? {
            before({
              doc: a,
              d: b,
              meta: c
            }) {
              function d(a) {
                return c.containers.flatMap(a => a()).some(b => b.contains(a))
              }
              b.microTask(() => {
                var c;
                if ("auto" !== window.getComputedStyle(a.documentElement).scrollBehavior) {
                  let c = (0, l.f)();
                  c.style(a.documentElement, "scrollBehavior", "auto"), b.add(() => b.microTask(() => c.dispose()))
                }
                let e = null != (c = window.scrollY) ? c : window.pageYOffset,
                  f = null;
                b.addEventListener(a, "click", b => {
                  if (b.target instanceof HTMLElement) try {
                    let c = b.target.closest("a");
                    if (!c) return;
                    let {
                      hash: e
                    } = new URL(c.href), g = a.querySelector(e);
                    g && !d(g) && (f = g)
                  } catch {}
                }, !0), b.addEventListener(a, "touchstart", a => {
                  if (a.target instanceof HTMLElement)
                    if (d(a.target)) {
                      let c = a.target;
                      for (; c.parentElement && d(c.parentElement);) c = c.parentElement;
                      b.style(c, "overscrollBehavior", "contain")
                    } else b.style(a.target, "touchAction", "none")
                }), b.addEventListener(a, "touchmove", a => {
                  if (a.target instanceof HTMLElement && "INPUT" !== a.target.tagName)
                    if (d(a.target)) {
                      let b = a.target;
                      for (; b.parentElement && "" !== b.dataset.headlessuiPortal && !(b.scrollHeight > b.clientHeight || b.scrollWidth > b.clientWidth);) b = b.parentElement;
                      "" === b.dataset.headlessuiPortal && a.preventDefault()
                    } else a.preventDefault()
                }, {
                  passive: !1
                }), b.add(() => {
                  var a;
                  e !== (null != (a = window.scrollY) ? a : window.pageYOffset) && window.scrollTo(0, e), f && f.isConnected && (f.scrollIntoView({
                    block: "nearest"
                  }), f = null)
                })
              })
            }
          } : {}, {
            before({
              doc: a
            }) {
              var b;
              let c = a.documentElement;
              d = Math.max(0, (null != (b = a.defaultView) ? b : window).innerWidth - c.clientWidth)
            },
            after({
              doc: a,
              d: b
            }) {
              let c = a.documentElement,
                e = Math.max(0, c.clientWidth - c.offsetWidth),
                f = Math.max(0, d - e);
              b.style(c, "paddingRight", `${f}px`)
            }
          }, {
            before({
              doc: a,
              d: b
            }) {
              b.style(a.documentElement, "overflow", "hidden")
            }
          }];
        f.forEach(({
          before: a
        }) => null == a ? void 0 : a(e)), f.forEach(({
          after: a
        }) => null == a ? void 0 : a(e))
      },
      SCROLL_ALLOW({
        d: a
      }) {
        a.dispose()
      },
      TEARDOWN({
        doc: a
      }) {
        this.delete(a)
      }
    });
    L.subscribe(() => {
      let a = L.getSnapshot(),
        b = new Map;
      for (let [c] of a) b.set(c, c.documentElement.style.overflow);
      for (let c of a.values()) {
        let a = "hidden" === b.get(c.doc),
          d = 0 !== c.count;
        (d && !a || !d && a) && L.dispatch(c.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", c), 0 === c.count && L.dispatch("TEARDOWN", c)
      }
    }), a.s(["f", 0, function(a, b, c = () => [document.body]) {
      ! function(a, b, c = () => ({
        containers: []
      })) {
        let d = p(L),
          e = b ? d.get(b) : void 0;
        e && e.count, (0, k.f)(() => {
          if (!(!b || !a)) return L.dispatch("PUSH", b, c), () => L.dispatch("POP", b, c)
        }, [a, b])
      }(r(a, "scroll-lock"), b, a => {
        var b;
        return {
          containers: [...null != (b = a.containers) ? b : [], c]
        }
      })
    }], 1852);
    var M = a.i(14189);
    let N = Symbol();

    function O(a) {
      return [a.screenX, a.screenY]
    }
    a.s(["V", 0, function(...a) {
      let b = (0, j.useRef)(a);
      (0, j.useEffect)(() => {
        b.current = a
      }, [a]);
      let c = (0, M.f)(a => {
        for (let c of b.current) null != c && ("function" == typeof c ? c(a) : c.current = a)
      });
      return a.every(a => null == a || (null == a ? void 0 : a[N])) ? void 0 : c
    }, "f", 0, function(a, b = !0) {
      return Object.assign(a, {
        [N]: b
      })
    }], 94316), a.s(["f", 0, function() {
      let a = (0, j.useRef)([-1, -1]);
      return {
        wasMoved(b) {
          let c = O(b);
          return (a.current[0] !== c[0] || a.current[1] !== c[1]) && (a.current = c, !0)
        },
        update(b) {
          a.current = O(b)
        }
      }
    }], 71616);
    var P = a.i(47167),
      Q = a.i(46725);
    void 0 !== P.default && "u" > typeof globalThis && "u" > typeof Element && (null == (h = null == P.default ? void 0 : P.default.env) ? void 0 : h.NODE_ENV) === "test" && void 0 === (null == (i = null == Element ? void 0 : Element.prototype) ? void 0 : i.getAnimations) && (Element.prototype.getAnimations = function() {
      return console.warn(["Headless UI has polyfilled `Element.prototype.getAnimations` for your tests.", "Please install a proper polyfill e.g. `jsdom-testing-mocks`, to silence these warnings.", "", "Example usage:", "```js", "import { mockAnimationsApi } from 'jsdom-testing-mocks'", "mockAnimationsApi()", "```"].join(`
`)), []
    });
    var R = ((g = R || {})[g.None = 0] = "None", g[g.Closed = 1] = "Closed", g[g.Enter = 2] = "Enter", g[g.Leave = 4] = "Leave", g);
    a.s(["S", 0, function(a, b, c, d) {
      let [e, f] = (0, j.useState)(c), {
        hasFlag: g,
        addFlag: h,
        removeFlag: i
      } = function(a = 0) {
        let [b, c] = (0, j.useState)(a), d = (0, j.useCallback)(a => c(a), [b]), e = (0, j.useCallback)(a => c(b => b | a), [b]), f = (0, j.useCallback)(a => (b & a) === a, [b]);
        return {
          flags: b,
          setFlag: d,
          addFlag: e,
          hasFlag: f,
          removeFlag: (0, j.useCallback)(a => c(b => b & ~a), [c]),
          toggleFlag: (0, j.useCallback)(a => c(b => b ^ a), [c])
        }
      }(a && e ? 3 : 0), m = (0, j.useRef)(!1), n = (0, j.useRef)(!1), o = (0, Q.f)();
      return (0, k.f)(() => {
        var e;
        if (a) {
          if (c && f(!0), !b) {
            c && h(3);
            return
          }
          return null == (e = null == d ? void 0 : d.start) || e.call(d, c),
            function(a, {
              prepare: b,
              run: c,
              done: d,
              inFlight: e
            }) {
              let f = (0, l.f)();
              return function(a, {
                inFlight: b,
                prepare: c
              }) {
                if (null != b && b.current) return c();
                let d = a.style.transition;
                a.style.transition = "none", c(), a.offsetHeight, a.style.transition = d
              }(a, {
                prepare: b,
                inFlight: e
              }), f.nextFrame(() => {
                c(), f.requestAnimationFrame(() => {
                  f.add(function(a, b) {
                    var c, d;
                    let e = (0, l.f)();
                    if (!a) return e.dispose;
                    let f = !1;
                    e.add(() => {
                      f = !0
                    });
                    let g = null != (d = null == (c = a.getAnimations) ? void 0 : c.call(a).filter(a => a instanceof CSSTransition)) ? d : [];
                    return 0 === g.length ? b() : Promise.allSettled(g.map(a => a.finished)).then(() => {
                      f || b()
                    }), e.dispose
                  }(a, d))
                })
              }), f.dispose
            }(b, {
              inFlight: m,
              prepare() {
                n.current ? n.current = !1 : n.current = m.current, m.current = !0, n.current || (c ? (h(3), i(4)) : (h(4), i(2)))
              },
              run() {
                n.current ? c ? (i(3), h(4)) : (i(4), h(3)) : c ? i(1) : h(1)
              },
              done() {
                var a;
                n.current && "function" == typeof b.getAnimations && b.getAnimations().length > 0 || (m.current = !1, i(7), c || f(!1), null == (a = null == d ? void 0 : d.end) || a.call(d, c))
              }
            })
        }
      }, [a, c, b, o]), a ? [e, {
        closed: g(1),
        enter: g(2),
        leave: g(4),
        transition: g(2) || g(4)
      }] : [c, {
        closed: void 0,
        enter: void 0,
        leave: void 0,
        transition: void 0
      }]
    }, "p", 0, function(a) {
      let b = {};
      for (let c in a) !0 === a[c] && (b[`data-${c}`] = "");
      return b
    }], 83733);
    let S = Math.min,
      T = Math.max,
      U = Math.round,
      V = Math.floor,
      W = a => ({
        x: a,
        y: a
      }),
      X = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
      },
      Y = {
        start: "end",
        end: "start"
      };

    function Z(a, b) {
      return "function" == typeof a ? a(b) : a
    }

    function $(a) {
      return a.split("-")[0]
    }

    function _(a) {
      return a.split("-")[1]
    }

    function aa(a) {
      return "x" === a ? "y" : "x"
    }

    function ab(a) {
      return "y" === a ? "height" : "width"
    }

    function ac(a) {
      return ["top", "bottom"].includes($(a)) ? "y" : "x"
    }

    function ad(a) {
      return a.replace(/start|end/g, a => Y[a])
    }

    function ae(a) {
      return a.replace(/left|right|bottom|top/g, a => X[a])
    }

    function af(a) {
      let {
        x: b,
        y: c,
        width: d,
        height: e
      } = a;
      return {
        width: d,
        height: e,
        top: c,
        left: b,
        right: b + d,
        bottom: c + e,
        x: b,
        y: c
      }
    }

    function ag(a, b, c) {
      let d, {
          reference: e,
          floating: f
        } = a,
        g = ac(b),
        h = aa(ac(b)),
        i = ab(h),
        j = $(b),
        k = "y" === g,
        l = e.x + e.width / 2 - f.width / 2,
        m = e.y + e.height / 2 - f.height / 2,
        n = e[i] / 2 - f[i] / 2;
      switch (j) {
        case "top":
          d = {
            x: l,
            y: e.y - f.height
          };
          break;
        case "bottom":
          d = {
            x: l,
            y: e.y + e.height
          };
          break;
        case "right":
          d = {
            x: e.x + e.width,
            y: m
          };
          break;
        case "left":
          d = {
            x: e.x - f.width,
            y: m
          };
          break;
        default:
          d = {
            x: e.x,
            y: e.y
          }
      }
      switch (_(b)) {
        case "start":
          d[h] -= n * (c && k ? -1 : 1);
          break;
        case "end":
          d[h] += n * (c && k ? -1 : 1)
      }
      return d
    }
    async function ah(a, b) {
      var c, d;
      void 0 === b && (b = {});
      let {
        x: e,
        y: f,
        platform: g,
        rects: h,
        elements: i,
        strategy: j
      } = a, {
        boundary: k = "clippingAncestors",
        rootBoundary: l = "viewport",
        elementContext: m = "floating",
        altBoundary: n = !1,
        padding: o = 0
      } = Z(b, a), p = "number" != typeof(d = o) ? {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...d
      } : {
        top: d,
        right: d,
        bottom: d,
        left: d
      }, q = i[n ? "floating" === m ? "reference" : "floating" : m], r = af(await g.getClippingRect({
        element: null == (c = await (null == g.isElement ? void 0 : g.isElement(q))) || c ? q : q.contextElement || await (null == g.getDocumentElement ? void 0 : g.getDocumentElement(i.floating)),
        boundary: k,
        rootBoundary: l,
        strategy: j
      })), s = "floating" === m ? {
        x: e,
        y: f,
        width: h.floating.width,
        height: h.floating.height
      } : h.reference, t = await (null == g.getOffsetParent ? void 0 : g.getOffsetParent(i.floating)), u = await (null == g.isElement ? void 0 : g.isElement(t)) && await (null == g.getScale ? void 0 : g.getScale(t)) || {
        x: 1,
        y: 1
      }, v = af(g.convertOffsetParentRelativeRectToViewportRelativeRect ? await g.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: i,
        rect: s,
        offsetParent: t,
        strategy: j
      }) : s);
      return {
        top: (r.top - v.top + p.top) / u.y,
        bottom: (v.bottom - r.bottom + p.bottom) / u.y,
        left: (r.left - v.left + p.left) / u.x,
        right: (v.right - r.right + p.right) / u.x
      }
    }

    function ai() {
      return "u" > typeof window
    }

    function aj(a) {
      return am(a) ? (a.nodeName || "").toLowerCase() : "#document"
    }

    function ak(a) {
      var b;
      return (null == a || null == (b = a.ownerDocument) ? void 0 : b.defaultView) || window
    }

    function al(a) {
      var b;
      return null == (b = (am(a) ? a.ownerDocument : a.document) || window.document) ? void 0 : b.documentElement
    }

    function am(a) {
      return !!ai() && (a instanceof Node || a instanceof ak(a).Node)
    }

    function an(a) {
      return !!ai() && (a instanceof Element || a instanceof ak(a).Element)
    }

    function ao(a) {
      return !!ai() && (a instanceof HTMLElement || a instanceof ak(a).HTMLElement)
    }

    function ap(a) {
      return !(!ai() || "u" < typeof ShadowRoot) && (a instanceof ShadowRoot || a instanceof ak(a).ShadowRoot)
    }

    function aq(a) {
      let {
        overflow: b,
        overflowX: c,
        overflowY: d,
        display: e
      } = av(a);
      return /auto|scroll|overlay|hidden|clip/.test(b + d + c) && !["inline", "contents"].includes(e)
    }

    function ar(a) {
      return [":popover-open", ":modal"].some(b => {
        try {
          return a.matches(b)
        } catch (a) {
          return !1
        }
      })
    }

    function as(a) {
      let b = at(),
        c = an(a) ? av(a) : a;
      return ["transform", "translate", "scale", "rotate", "perspective"].some(a => !!c[a] && "none" !== c[a]) || !!c.containerType && "normal" !== c.containerType || !b && !!c.backdropFilter && "none" !== c.backdropFilter || !b && !!c.filter && "none" !== c.filter || ["transform", "translate", "scale", "rotate", "perspective", "filter"].some(a => (c.willChange || "").includes(a)) || ["paint", "layout", "strict", "content"].some(a => (c.contain || "").includes(a))
    }

    function at() {
      return !("u" < typeof CSS) && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")
    }

    function au(a) {
      return ["html", "body", "#document"].includes(aj(a))
    }

    function av(a) {
      return ak(a).getComputedStyle(a)
    }

    function aw(a) {
      return an(a) ? {
        scrollLeft: a.scrollLeft,
        scrollTop: a.scrollTop
      } : {
        scrollLeft: a.scrollX,
        scrollTop: a.scrollY
      }
    }

    function ax(a) {
      if ("html" === aj(a)) return a;
      let b = a.assignedSlot || a.parentNode || ap(a) && a.host || al(a);
      return ap(b) ? b.host : b
    }

    function ay(a, b, c) {
      var d;
      void 0 === b && (b = []), void 0 === c && (c = !0);
      let e = function a(b) {
          let c = ax(b);
          return au(c) ? b.ownerDocument ? b.ownerDocument.body : b.body : ao(c) && aq(c) ? c : a(c)
        }(a),
        f = e === (null == (d = a.ownerDocument) ? void 0 : d.body),
        g = ak(e);
      if (f) {
        let a = az(g);
        return b.concat(g, g.visualViewport || [], aq(e) ? e : [], a && c ? ay(a) : [])
      }
      return b.concat(e, ay(e, [], c))
    }

    function az(a) {
      return a.parent && Object.getPrototypeOf(a.parent) ? a.frameElement : null
    }

    function aA(a) {
      let b = av(a),
        c = parseFloat(b.width) || 0,
        d = parseFloat(b.height) || 0,
        e = ao(a),
        f = e ? a.offsetWidth : c,
        g = e ? a.offsetHeight : d,
        h = U(c) !== f || U(d) !== g;
      return h && (c = f, d = g), {
        width: c,
        height: d,
        $: h
      }
    }

    function aB(a) {
      return an(a) ? a : a.contextElement
    }

    function aC(a) {
      let b = aB(a);
      if (!ao(b)) return W(1);
      let c = b.getBoundingClientRect(),
        {
          width: d,
          height: e,
          $: f
        } = aA(b),
        g = (f ? U(c.width) : c.width) / d,
        h = (f ? U(c.height) : c.height) / e;
      return g && Number.isFinite(g) || (g = 1), h && Number.isFinite(h) || (h = 1), {
        x: g,
        y: h
      }
    }
    let aD = W(0);

    function aE(a) {
      let b = ak(a);
      return at() && b.visualViewport ? {
        x: b.visualViewport.offsetLeft,
        y: b.visualViewport.offsetTop
      } : aD
    }

    function aF(a, b, c, d) {
      var e;
      void 0 === b && (b = !1), void 0 === c && (c = !1);
      let f = a.getBoundingClientRect(),
        g = aB(a),
        h = W(1);
      b && (d ? an(d) && (h = aC(d)) : h = aC(a));
      let i = (void 0 === (e = c) && (e = !1), d && (!e || d === ak(g)) && e) ? aE(g) : W(0),
        j = (f.left + i.x) / h.x,
        k = (f.top + i.y) / h.y,
        l = f.width / h.x,
        m = f.height / h.y;
      if (g) {
        let a = ak(g),
          b = d && an(d) ? ak(d) : d,
          c = a,
          e = az(c);
        for (; e && d && b !== c;) {
          let a = aC(e),
            b = e.getBoundingClientRect(),
            d = av(e),
            f = b.left + (e.clientLeft + parseFloat(d.paddingLeft)) * a.x,
            g = b.top + (e.clientTop + parseFloat(d.paddingTop)) * a.y;
          j *= a.x, k *= a.y, l *= a.x, m *= a.y, j += f, k += g, e = az(c = ak(e))
        }
      }
      return af({
        width: l,
        height: m,
        x: j,
        y: k
      })
    }

    function aG(a, b) {
      let c = aw(a).scrollLeft;
      return b ? b.left + c : aF(al(a)).left + c
    }

    function aH(a, b, c) {
      void 0 === c && (c = !1);
      let d = a.getBoundingClientRect();
      return {
        x: d.left + b.scrollLeft - (c ? 0 : aG(a, d)),
        y: d.top + b.scrollTop
      }
    }

    function aI(a, b, c) {
      var d;
      let e;
      if ("viewport" === b) e = function(a, b) {
        let c = ak(a),
          d = al(a),
          e = c.visualViewport,
          f = d.clientWidth,
          g = d.clientHeight,
          h = 0,
          i = 0;
        if (e) {
          f = e.width, g = e.height;
          let a = at();
          (!a || a && "fixed" === b) && (h = e.offsetLeft, i = e.offsetTop)
        }
        return {
          width: f,
          height: g,
          x: h,
          y: i
        }
      }(a, c);
      else if ("document" === b) {
        let b, c, f, g, h, i, j;
        d = al(a), b = al(d), c = aw(d), f = d.ownerDocument.body, g = T(b.scrollWidth, b.clientWidth, f.scrollWidth, f.clientWidth), h = T(b.scrollHeight, b.clientHeight, f.scrollHeight, f.clientHeight), i = -c.scrollLeft + aG(d), j = -c.scrollTop, "rtl" === av(f).direction && (i += T(b.clientWidth, f.clientWidth) - g), e = {
          width: g,
          height: h,
          x: i,
          y: j
        }
      } else if (an(b)) {
        let a, d, f, g, h, i;
        d = (a = aF(b, !0, "fixed" === c)).top + b.clientTop, f = a.left + b.clientLeft, g = ao(b) ? aC(b) : W(1), h = b.clientWidth * g.x, i = b.clientHeight * g.y, e = {
          width: h,
          height: i,
          x: f * g.x,
          y: d * g.y
        }
      } else {
        let c = aE(a);
        e = {
          x: b.x - c.x,
          y: b.y - c.y,
          width: b.width,
          height: b.height
        }
      }
      return af(e)
    }

    function aJ(a) {
      return "static" === av(a).position
    }

    function aK(a, b) {
      if (!ao(a) || "fixed" === av(a).position) return null;
      if (b) return b(a);
      let c = a.offsetParent;
      return al(a) === c && (c = c.ownerDocument.body), c
    }

    function aL(a, b) {
      let c = ak(a);
      if (ar(a)) return c;
      if (!ao(a)) {
        let b = ax(a);
        for (; b && !au(b);) {
          if (an(b) && !aJ(b)) return b;
          b = ax(b)
        }
        return c
      }
      let d = aK(a, b);
      for (; d && ["table", "td", "th"].includes(aj(d)) && aJ(d);) d = aK(d, b);
      return d && au(d) && aJ(d) && !as(d) ? c : d || function(a) {
        let b = ax(a);
        for (; ao(b) && !au(b);) {
          if (as(b)) return b;
          if (ar(b)) break;
          b = ax(b)
        }
        return null
      }(a) || c
    }
    let aM = {
      convertOffsetParentRelativeRectToViewportRelativeRect: function(a) {
        let {
          elements: b,
          rect: c,
          offsetParent: d,
          strategy: e
        } = a, f = "fixed" === e, g = al(d), h = !!b && ar(b.floating);
        if (d === g || h && f) return c;
        let i = {
            scrollLeft: 0,
            scrollTop: 0
          },
          j = W(1),
          k = W(0),
          l = ao(d);
        if ((l || !l && !f) && (("body" !== aj(d) || aq(g)) && (i = aw(d)), ao(d))) {
          let a = aF(d);
          j = aC(d), k.x = a.x + d.clientLeft, k.y = a.y + d.clientTop
        }
        let m = !g || l || f ? W(0) : aH(g, i, !0);
        return {
          width: c.width * j.x,
          height: c.height * j.y,
          x: c.x * j.x - i.scrollLeft * j.x + k.x + m.x,
          y: c.y * j.y - i.scrollTop * j.y + k.y + m.y
        }
      },
      getDocumentElement: al,
      getClippingRect: function(a) {
        let {
          element: b,
          boundary: c,
          rootBoundary: d,
          strategy: e
        } = a, f = [..."clippingAncestors" === c ? ar(b) ? [] : function(a, b) {
          let c = b.get(a);
          if (c) return c;
          let d = ay(a, [], !1).filter(a => an(a) && "body" !== aj(a)),
            e = null,
            f = "fixed" === av(a).position,
            g = f ? ax(a) : a;
          for (; an(g) && !au(g);) {
            let b = av(g),
              c = as(g);
            c || "fixed" !== b.position || (e = null), (f ? !c && !e : !c && "static" === b.position && !!e && ["absolute", "fixed"].includes(e.position) || aq(g) && !c && function a(b, c) {
              let d = ax(b);
              return !(d === c || !an(d) || au(d)) && ("fixed" === av(d).position || a(d, c))
            }(a, g)) ? d = d.filter(a => a !== g) : e = b, g = ax(g)
          }
          return b.set(a, d), d
        }(b, this._c) : [].concat(c), d], g = f[0], h = f.reduce((a, c) => {
          let d = aI(b, c, e);
          return a.top = T(d.top, a.top), a.right = S(d.right, a.right), a.bottom = S(d.bottom, a.bottom), a.left = T(d.left, a.left), a
        }, aI(b, g, e));
        return {
          width: h.right - h.left,
          height: h.bottom - h.top,
          x: h.left,
          y: h.top
        }
      },
      getOffsetParent: aL,
      getElementRects: async function(a) {
        let b = this.getOffsetParent || aL,
          c = this.getDimensions,
          d = await c(a.floating);
        return {
          reference: function(a, b, c) {
            let d = ao(b),
              e = al(b),
              f = "fixed" === c,
              g = aF(a, !0, f, b),
              h = {
                scrollLeft: 0,
                scrollTop: 0
              },
              i = W(0);
            if (d || !d && !f)
              if (("body" !== aj(b) || aq(e)) && (h = aw(b)), d) {
                let a = aF(b, !0, f, b);
                i.x = a.x + b.clientLeft, i.y = a.y + b.clientTop
              } else e && (i.x = aG(e));
            let j = !e || d || f ? W(0) : aH(e, h);
            return {
              x: g.left + h.scrollLeft - i.x - j.x,
              y: g.top + h.scrollTop - i.y - j.y,
              width: g.width,
              height: g.height
            }
          }(a.reference, await b(a.floating), a.strategy),
          floating: {
            x: 0,
            y: 0,
            width: d.width,
            height: d.height
          }
        }
      },
      getClientRects: function(a) {
        return Array.from(a.getClientRects())
      },
      getDimensions: function(a) {
        let {
          width: b,
          height: c
        } = aA(a);
        return {
          width: b,
          height: c
        }
      },
      getScale: aC,
      isElement: an,
      isRTL: function(a) {
        return "rtl" === av(a).direction
      }
    };

    function aN(a, b) {
      return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height
    }

    function aO(a, b, c, d) {
      let e;
      void 0 === d && (d = {});
      let {
        ancestorScroll: f = !0,
        ancestorResize: g = !0,
        elementResize: h = "function" == typeof ResizeObserver,
        layoutShift: i = "function" == typeof IntersectionObserver,
        animationFrame: j = !1
      } = d, k = aB(a), l = f || g ? [...k ? ay(k) : [], ...ay(b)] : [];
      l.forEach(a => {
        f && a.addEventListener("scroll", c, {
          passive: !0
        }), g && a.addEventListener("resize", c)
      });
      let m = k && i ? function(a, b) {
          let c, d = null,
            e = al(a);

          function f() {
            var a;
            clearTimeout(c), null == (a = d) || a.disconnect(), d = null
          }
          return ! function g(h, i) {
            void 0 === h && (h = !1), void 0 === i && (i = 1), f();
            let j = a.getBoundingClientRect(),
              {
                left: k,
                top: l,
                width: m,
                height: n
              } = j;
            if (h || b(), !m || !n) return;
            let o = {
                rootMargin: -V(l) + "px " + -V(e.clientWidth - (k + m)) + "px " + -V(e.clientHeight - (l + n)) + "px " + -V(k) + "px",
                threshold: T(0, S(1, i)) || 1
              },
              p = !0;

            function q(b) {
              let d = b[0].intersectionRatio;
              if (d !== i) {
                if (!p) return g();
                d ? g(!1, d) : c = setTimeout(() => {
                  g(!1, 1e-7)
                }, 1e3)
              }
              1 !== d || aN(j, a.getBoundingClientRect()) || g(), p = !1
            }
            try {
              d = new IntersectionObserver(q, {
                ...o,
                root: e.ownerDocument
              })
            } catch (a) {
              d = new IntersectionObserver(q, o)
            }
            d.observe(a)
          }(!0), f
        }(k, c) : null,
        n = -1,
        o = null;
      h && (o = new ResizeObserver(a => {
        let [d] = a;
        d && d.target === k && o && (o.unobserve(b), cancelAnimationFrame(n), n = requestAnimationFrame(() => {
          var a;
          null == (a = o) || a.observe(b)
        })), c()
      }), k && !j && o.observe(k), o.observe(b));
      let p = j ? aF(a) : null;
      return j && function b() {
        let d = aF(a);
        p && !aN(p, d) && c(), p = d, e = requestAnimationFrame(b)
      }(), c(), () => {
        var a;
        l.forEach(a => {
          f && a.removeEventListener("scroll", c), g && a.removeEventListener("resize", c)
        }), null == m || m(), null == (a = o) || a.disconnect(), o = null, j && cancelAnimationFrame(e)
      }
    }
    var aP = a.i(74080),
      aQ = "u" > typeof document ? j.useLayoutEffect : j.useEffect;

    function aR(a, b) {
      let c, d, e;
      if (a === b) return !0;
      if (typeof a != typeof b) return !1;
      if ("function" == typeof a && a.toString() === b.toString()) return !0;
      if (a && b && "object" == typeof a) {
        if (Array.isArray(a)) {
          if ((c = a.length) !== b.length) return !1;
          for (d = c; 0 != d--;)
            if (!aR(a[d], b[d])) return !1;
          return !0
        }
        if ((c = (e = Object.keys(a)).length) !== Object.keys(b).length) return !1;
        for (d = c; 0 != d--;)
          if (!({}).hasOwnProperty.call(b, e[d])) return !1;
        for (d = c; 0 != d--;) {
          let c = e[d];
          if (("_owner" !== c || !a.$$typeof) && !aR(a[c], b[c])) return !1
        }
        return !0
      }
      return a != a && b != b
    }

    function aS(a) {
      return "u" < typeof window ? 1 : (a.ownerDocument.defaultView || window).devicePixelRatio || 1
    }

    function aT(a, b) {
      let c = aS(a);
      return Math.round(b * c) / c
    }

    function aU(a) {
      let b = j.useRef(a);
      return aQ(() => {
        b.current = a
      }), b
    }
    let aV = (a, b) => {
      var c;
      return {
        ...(void 0 === (c = a) && (c = 0), {
          name: "offset",
          options: c,
          async fn(a) {
            var b, d;
            let {
              x: e,
              y: f,
              placement: g,
              middlewareData: h
            } = a, i = await async function(a, b) {
              let {
                placement: c,
                platform: d,
                elements: e
              } = a, f = await (null == d.isRTL ? void 0 : d.isRTL(e.floating)), g = $(c), h = _(c), i = "y" === ac(c), j = ["left", "top"].includes(g) ? -1 : 1, k = f && i ? -1 : 1, l = Z(b, a), {
                mainAxis: m,
                crossAxis: n,
                alignmentAxis: o
              } = "number" == typeof l ? {
                mainAxis: l,
                crossAxis: 0,
                alignmentAxis: null
              } : {
                mainAxis: l.mainAxis || 0,
                crossAxis: l.crossAxis || 0,
                alignmentAxis: l.alignmentAxis
              };
              return h && "number" == typeof o && (n = "end" === h ? -1 * o : o), i ? {
                x: n * k,
                y: m * j
              } : {
                x: m * j,
                y: n * k
              }
            }(a, c);
            return g === (null == (b = h.offset) ? void 0 : b.placement) && null != (d = h.arrow) && d.alignmentOffset ? {} : {
              x: e + i.x,
              y: f + i.y,
              data: {
                ...i,
                placement: g
              }
            }
          }
        }),
        options: [a, b]
      }
    };
    var aW = "u" < typeof Element;
    aW || Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector, aW || Element.prototype.getRootNode, (["input:not([inert])", "select:not([inert])", "textarea:not([inert])", "a[href]:not([inert])", "button:not([inert])", "[tabindex]:not(slot):not([inert])", "audio[controls]:not([inert])", "video[controls]:not([inert])", '[contenteditable]:not([contenteditable="false"]):not([inert])', "details>summary:first-of-type:not([inert])", "details:not([inert])"].concat("iframe")).join(",");
    let aX = {
        ...j
      },
      aY = aX.useInsertionEffect || (a => a());

    function aZ(a) {
      let b = j.useRef(() => {});
      return aY(() => {
        b.current = a
      }), j.useCallback(function() {
        for (var a = arguments.length, c = Array(a), d = 0; d < a; d++) c[d] = arguments[d];
        return null == b.current ? void 0 : b.current(...c)
      }, [])
    }
    var a$ = "u" > typeof document ? j.useLayoutEffect : j.useEffect;
    let a_ = !1,
      a0 = 0,
      a1 = () => "floating-ui-" + Math.random().toString(36).slice(2, 6) + a0++,
      a2 = aX.useId || function() {
        let [a, b] = j.useState(() => a_ ? a1() : void 0);
        return a$(() => {
          null == a && b(a1())
        }, []), j.useEffect(() => {
          a_ = !0
        }, []), a
      },
      a3 = j.createContext(null),
      a4 = j.createContext(null),
      a5 = "active",
      a6 = "selected";

    function a7(a, b, c) {
      let d = new Map,
        e = "item" === c,
        f = a;
      if (e && a) {
        let {
          [a5]: b, [a6]: c, ...d
        } = a;
        f = d
      }
      return {
        ..."floating" === c && {
          tabIndex: -1,
          "data-floating-ui-focusable": ""
        },
        ...f,
        ...b.map(b => {
          let d = b ? b[c] : null;
          return "function" == typeof d ? a ? d(a) : null : d
        }).concat(a).reduce((a, b) => (b && Object.entries(b).forEach(b => {
          let [c, f] = b;
          if (!(e && [a5, a6].includes(c)))
            if (0 === c.indexOf("on")) {
              if (d.has(c) || d.set(c, []), "function" == typeof f) {
                var g;
                null == (g = d.get(c)) || g.push(f), a[c] = function() {
                  for (var a, b = arguments.length, e = Array(b), f = 0; f < b; f++) e[f] = arguments[f];
                  return null == (a = d.get(c)) ? void 0 : a.map(a => a(...e)).find(a => void 0 !== a)
                }
              }
            } else a[c] = f
        }), a), {})
      }
    }

    function a8(a, b) {
      return {
        ...a,
        rects: {
          ...a.rects,
          floating: {
            ...a.rects.floating,
            height: b
          }
        }
      }
    }
    let a9 = (0, j.createContext)({
      styles: void 0,
      setReference: () => {},
      setFloating: () => {},
      getReferenceProps: () => ({}),
      getFloatingProps: () => ({}),
      slot: {}
    });
    a9.displayName = "FloatingContext";
    let ba = (0, j.createContext)(null);

    function bb(a, b, c) {
      let d = (0, Q.f)(),
        e = (0, M.f)((a, b) => {
          if (null == a) return [c, null];
          if ("number" == typeof a) return [a, null];
          if ("string" == typeof a) {
            if (!b) return [c, null];
            let e = bc(a, b);
            return [e, c => {
              let f = function a(b) {
                let c = /var\((.*)\)/.exec(b);
                if (c) {
                  let b = c[1].indexOf(",");
                  if (-1 === b) return [c[1]];
                  let d = c[1].slice(0, b).trim(),
                    e = c[1].slice(b + 1).trim();
                  return e ? [d, ...a(e)] : [d]
                }
                return []
              }(a);
              {
                let g = f.map(a => window.getComputedStyle(b).getPropertyValue(a));
                d.requestAnimationFrame(function h() {
                  d.nextFrame(h);
                  let i = !1;
                  for (let [a, c] of f.entries()) {
                    let d = window.getComputedStyle(b).getPropertyValue(c);
                    if (g[a] !== d) {
                      g[a] = d, i = !0;
                      break
                    }
                  }
                  if (!i) return;
                  let j = bc(a, b);
                  e !== j && (c(j), e = j)
                })
              }
              return d.dispose
            }]
          }
          return [c, null]
        }),
        f = (0, j.useMemo)(() => e(a, b)[0], [a, b]),
        [g = f, h] = (0, j.useState)();
      return (0, k.f)(() => {
        let [c, d] = e(a, b);
        if (h(c), d) return d(h)
      }, [a, b]), g
    }

    function bc(a, b) {
      let c = document.createElement("div");
      b.appendChild(c), c.style.setProperty("margin-top", "0px", "important"), c.style.setProperty("margin-top", a, "important");
      let d = parseFloat(window.getComputedStyle(c).marginTop) || 0;
      return b.removeChild(c), d
    }
    ba.displayName = "PlacementContext", a.s(["$", 0, function() {
      return (0, j.useContext)(a9).setReference
    }, "L", 0, function(a) {
      return (0, j.useMemo)(() => a ? "string" == typeof a ? {
        to: a
      } : a : null, [a])
    }, "S", 0, function() {
      let {
        getFloatingProps: a,
        slot: b
      } = (0, j.useContext)(a9);
      return (0, j.useCallback)((...c) => Object.assign({}, a(...c), {
        "data-anchor": b.anchor
      }), [a, b])
    }, "X", 0, function(a = null) {
      !1 === a && (a = null), "string" == typeof a && (a = {
        to: a
      });
      let b = (0, j.useContext)(ba),
        c = (0, j.useMemo)(() => a, [JSON.stringify(a, (a, b) => {
          var c;
          return null != (c = null == b ? void 0 : b.outerHTML) ? c : b
        })]);
      (0, k.f)(() => {
        null == b || b(null != c ? c : null)
      }, [b, c]);
      let d = (0, j.useContext)(a9);
      return (0, j.useMemo)(() => [d.setFloating, a ? d.styles : {}], [d.setFloating, a, d.styles])
    }, "f", 0, function() {
      return (0, j.useContext)(a9).getReferenceProps
    }, "j", 0, function({
      children: a,
      enabled: b = !0
    }) {
      var c, d, e, f, g, h, i, l, m, n, o, p, q;
      let r, s, t, u, v, w, x, y, z, A, [B, C] = (0, j.useState)(null),
        [D, E] = (0, j.useState)(0),
        F = (0, j.useRef)(null),
        [G, H] = (0, j.useState)(null);
      l = G, (0, k.f)(() => {
        if (!l) return;
        let a = new MutationObserver(() => {
          let a = window.getComputedStyle(l).maxHeight,
            b = parseFloat(a);
          if (isNaN(b)) return;
          let c = parseInt(a);
          isNaN(c) || b !== c && (l.style.maxHeight = `${Math.ceil(b)}px`)
        });
        return a.observe(l, {
          attributes: !0,
          attributeFilter: ["style"]
        }), () => {
          a.disconnect()
        }
      }, [l]);
      let I = b && null !== B && null !== G,
        {
          to: J = "bottom",
          gap: K = 0,
          offset: L = 0,
          padding: N = 0,
          inner: O
        } = (m = B, n = G, r = bb(null != (o = null == m ? void 0 : m.gap) ? o : "var(--anchor-gap, 0)", n), s = bb(null != (p = null == m ? void 0 : m.offset) ? p : "var(--anchor-offset, 0)", n), t = bb(null != (q = null == m ? void 0 : m.padding) ? q : "var(--anchor-padding, 0)", n), {
          ...m,
          gap: r,
          offset: s,
          padding: t
        }),
        [P, Q = "center"] = J.split(" ");
      (0, k.f)(() => {
        I && E(0)
      }, [I]);
      let {
        refs: R,
        floatingStyles: V,
        context: W
      } = function(a) {
        void 0 === a && (a = {});
        let {
          nodeId: b
        } = a, c = function(a) {
          var b;
          let {
            open: c = !1,
            onOpenChange: d,
            elements: e
          } = a, f = a2(), g = j.useRef({}), [h] = j.useState(() => {
            let a;
            return a = new Map, {
              emit(b, c) {
                var d;
                null == (d = a.get(b)) || d.forEach(a => a(c))
              },
              on(b, c) {
                a.set(b, [...a.get(b) || [], c])
              },
              off(b, c) {
                var d;
                a.set(b, (null == (d = a.get(b)) ? void 0 : d.filter(a => a !== c)) || [])
              }
            }
          }), i = null != ((null == (b = j.useContext(a3)) ? void 0 : b.id) || null), [k, l] = j.useState(e.reference), m = aZ((a, b, c) => {
            g.current.openEvent = a ? b : void 0, h.emit("openchange", {
              open: a,
              event: b,
              reason: c,
              nested: i
            }), null == d || d(a, b, c)
          }), n = j.useMemo(() => ({
            setPositionReference: l
          }), []), o = j.useMemo(() => ({
            reference: k || e.reference || null,
            floating: e.floating || null,
            domReference: e.reference
          }), [k, e.reference, e.floating]);
          return j.useMemo(() => ({
            dataRef: g,
            open: c,
            onOpenChange: m,
            elements: o,
            events: h,
            floatingId: f,
            refs: n
          }), [c, m, o, h, f, n])
        }({
          ...a,
          elements: {
            reference: null,
            floating: null,
            ...a.elements
          }
        }), d = a.rootContext || c, e = d.elements, [f, g] = j.useState(null), [h, i] = j.useState(null), k = (null == e ? void 0 : e.domReference) || f, l = j.useRef(null), m = j.useContext(a4);
        a$(() => {
          k && (l.current = k)
        }, [k]);
        let n = function(a) {
            void 0 === a && (a = {});
            let {
              placement: b = "bottom",
              strategy: c = "absolute",
              middleware: d = [],
              platform: e,
              elements: {
                reference: f,
                floating: g
              } = {},
              transform: h = !0,
              whileElementsMounted: i,
              open: k
            } = a, [l, m] = j.useState({
              x: 0,
              y: 0,
              strategy: c,
              placement: b,
              middlewareData: {},
              isPositioned: !1
            }), [n, o] = j.useState(d);
            aR(n, d) || o(d);
            let [p, q] = j.useState(null), [r, s] = j.useState(null), t = j.useCallback(a => {
              a !== x.current && (x.current = a, q(a))
            }, []), u = j.useCallback(a => {
              a !== y.current && (y.current = a, s(a))
            }, []), v = f || p, w = g || r, x = j.useRef(null), y = j.useRef(null), z = j.useRef(l), A = null != i, B = aU(i), C = aU(e), D = aU(k), E = j.useCallback(() => {
              var a, d;
              let e, f, g;
              if (!x.current || !y.current) return;
              let h = {
                placement: b,
                strategy: c,
                middleware: n
              };
              C.current && (h.platform = C.current), (a = x.current, d = y.current, e = new Map, g = {
                ...(f = {
                  platform: aM,
                  ...h
                }).platform,
                _c: e
              }, (async (a, b, c) => {
                let {
                  placement: d = "bottom",
                  strategy: e = "absolute",
                  middleware: f = [],
                  platform: g
                } = c, h = f.filter(Boolean), i = await (null == g.isRTL ? void 0 : g.isRTL(b)), j = await g.getElementRects({
                  reference: a,
                  floating: b,
                  strategy: e
                }), {
                  x: k,
                  y: l
                } = ag(j, d, i), m = d, n = {}, o = 0;
                for (let c = 0; c < h.length; c++) {
                  let {
                    name: f,
                    fn: p
                  } = h[c], {
                    x: q,
                    y: r,
                    data: s,
                    reset: t
                  } = await p({
                    x: k,
                    y: l,
                    initialPlacement: d,
                    placement: m,
                    strategy: e,
                    middlewareData: n,
                    rects: j,
                    platform: g,
                    elements: {
                      reference: a,
                      floating: b
                    }
                  });
                  k = null != q ? q : k, l = null != r ? r : l, n = {
                    ...n,
                    [f]: {
                      ...n[f],
                      ...s
                    }
                  }, t && o <= 50 && (o++, "object" == typeof t && (t.placement && (m = t.placement), t.rects && (j = !0 === t.rects ? await g.getElementRects({
                    reference: a,
                    floating: b,
                    strategy: e
                  }) : t.rects), {
                    x: k,
                    y: l
                  } = ag(j, m, i)), c = -1)
                }
                return {
                  x: k,
                  y: l,
                  placement: m,
                  strategy: e,
                  middlewareData: n
                }
              })(a, d, {
                ...f,
                platform: g
              })).then(a => {
                let b = {
                  ...a,
                  isPositioned: !1 !== D.current
                };
                F.current && !aR(z.current, b) && (z.current = b, aP.flushSync(() => {
                  m(b)
                }))
              })
            }, [n, b, c, C, D]);
            aQ(() => {
              !1 === k && z.current.isPositioned && (z.current.isPositioned = !1, m(a => ({
                ...a,
                isPositioned: !1
              })))
            }, [k]);
            let F = j.useRef(!1);
            aQ(() => (F.current = !0, () => {
              F.current = !1
            }), []), aQ(() => {
              if (v && (x.current = v), w && (y.current = w), v && w) {
                if (B.current) return B.current(v, w, E);
                E()
              }
            }, [v, w, E, B, A]);
            let G = j.useMemo(() => ({
                reference: x,
                floating: y,
                setReference: t,
                setFloating: u
              }), [t, u]),
              H = j.useMemo(() => ({
                reference: v,
                floating: w
              }), [v, w]),
              I = j.useMemo(() => {
                let a = {
                  position: c,
                  left: 0,
                  top: 0
                };
                if (!H.floating) return a;
                let b = aT(H.floating, l.x),
                  d = aT(H.floating, l.y);
                return h ? {
                  ...a,
                  transform: "translate(" + b + "px, " + d + "px)",
                  ...aS(H.floating) >= 1.5 && {
                    willChange: "transform"
                  }
                } : {
                  position: c,
                  left: b,
                  top: d
                }
              }, [c, h, H.floating, l.x, l.y]);
            return j.useMemo(() => ({
              ...l,
              update: E,
              refs: G,
              elements: H,
              floatingStyles: I
            }), [l, E, G, H, I])
          }({
            ...a,
            elements: {
              ...e,
              ...h && {
                reference: h
              }
            }
          }),
          o = j.useCallback(a => {
            let b = an(a) ? {
              getBoundingClientRect: () => a.getBoundingClientRect(),
              contextElement: a
            } : a;
            i(b), n.refs.setReference(b)
          }, [n.refs]),
          p = j.useCallback(a => {
            (an(a) || null === a) && (l.current = a, g(a)), (an(n.refs.reference.current) || null === n.refs.reference.current || null !== a && !an(a)) && n.refs.setReference(a)
          }, [n.refs]),
          q = j.useMemo(() => ({
            ...n.refs,
            setReference: p,
            setPositionReference: o,
            domReference: l
          }), [n.refs, p, o]),
          r = j.useMemo(() => ({
            ...n.elements,
            domReference: k
          }), [n.elements, k]),
          s = j.useMemo(() => ({
            ...n,
            ...d,
            refs: q,
            elements: r,
            nodeId: b
          }), [n, q, r, b, d]);
        return a$(() => {
          d.dataRef.current.floatingContext = s;
          let a = null == m ? void 0 : m.nodesRef.current.find(a => a.id === b);
          a && (a.context = s)
        }), j.useMemo(() => ({
          ...n,
          context: s,
          refs: q,
          elements: r
        }), [n, q, r, s])
      }({
        open: I,
        placement: "selection" === P ? "center" === Q ? "bottom" : `bottom-${Q}` : "center" === Q ? `${P}` : `${P}-${Q}`,
        strategy: "absolute",
        transform: !1,
        middleware: [aV({
          mainAxis: "selection" === P ? 0 : K,
          crossAxis: L
        }), {
          ...{
            name: "shift",
            options: d = c = {
              padding: N
            },
            async fn(a) {
              let {
                x: b,
                y: c,
                placement: e
              } = a, {
                mainAxis: f = !0,
                crossAxis: g = !1,
                limiter: h = {
                  fn: a => {
                    let {
                      x: b,
                      y: c
                    } = a;
                    return {
                      x: b,
                      y: c
                    }
                  }
                },
                ...i
              } = Z(d, a), j = {
                x: b,
                y: c
              }, k = await ah(a, i), l = ac($(e)), m = aa(l), n = j[m], o = j[l];
              if (f) {
                let a = "y" === m ? "top" : "left",
                  b = "y" === m ? "bottom" : "right",
                  c = n + k[a],
                  d = n - k[b];
                n = T(c, S(n, d))
              }
              if (g) {
                let a = "y" === l ? "top" : "left",
                  b = "y" === l ? "bottom" : "right",
                  c = o + k[a],
                  d = o - k[b];
                o = T(c, S(o, d))
              }
              let p = h.fn({
                ...a,
                [m]: n,
                [l]: o
              });
              return {
                ...p,
                data: {
                  x: p.x - b,
                  y: p.y - c,
                  enabled: {
                    [m]: f,
                    [l]: g
                  }
                }
              }
            }
          },
          options: [c, void 0]
        }, "selection" !== P && {
          ...{
            name: "flip",
            options: f = e = {
              padding: N
            },
            async fn(a) {
              var b, c, d, e, g, h, i, j;
              let k, l, m, {
                  placement: n,
                  middlewareData: o,
                  rects: p,
                  initialPlacement: q,
                  platform: r,
                  elements: s
                } = a,
                {
                  mainAxis: t = !0,
                  crossAxis: u = !0,
                  fallbackPlacements: v,
                  fallbackStrategy: w = "bestFit",
                  fallbackAxisSideDirection: x = "none",
                  flipAlignment: y = !0,
                  ...z
                } = Z(f, a);
              if (null != (b = o.arrow) && b.alignmentOffset) return {};
              let A = $(n),
                B = ac(q),
                C = $(q) === q,
                D = await (null == r.isRTL ? void 0 : r.isRTL(s.floating)),
                E = v || (C || !y ? [ae(q)] : (k = ae(q), [ad(q), k, ad(k)])),
                F = "none" !== x;
              !v && F && E.push(...(l = _(q), m = function(a, b, c) {
                let d = ["left", "right"],
                  e = ["right", "left"];
                switch (a) {
                  case "top":
                  case "bottom":
                    if (c) return b ? e : d;
                    return b ? d : e;
                  case "left":
                  case "right":
                    return b ? ["top", "bottom"] : ["bottom", "top"];
                  default:
                    return []
                }
              }($(q), "start" === x, D), l && (m = m.map(a => a + "-" + l), y && (m = m.concat(m.map(ad)))), m));
              let G = [q, ...E],
                H = await ah(a, z),
                I = [],
                J = (null == (c = o.flip) ? void 0 : c.overflows) || [];
              if (t && I.push(H[A]), u) {
                let a, b, c, d, e = (h = n, i = p, void 0 === (j = D) && (j = !1), a = _(h), c = ab(b = aa(ac(h))), d = "x" === b ? a === (j ? "end" : "start") ? "right" : "left" : "start" === a ? "bottom" : "top", i.reference[c] > i.floating[c] && (d = ae(d)), [d, ae(d)]);
                I.push(H[e[0]], H[e[1]])
              }
              if (J = [...J, {
                  placement: n,
                  overflows: I
                }], !I.every(a => a <= 0)) {
                let a = ((null == (d = o.flip) ? void 0 : d.index) || 0) + 1,
                  b = G[a];
                if (b) return {
                  data: {
                    index: a,
                    overflows: J
                  },
                  reset: {
                    placement: b
                  }
                };
                let c = null == (e = J.filter(a => a.overflows[0] <= 0).sort((a, b) => a.overflows[1] - b.overflows[1])[0]) ? void 0 : e.placement;
                if (!c) switch (w) {
                  case "bestFit": {
                    let a = null == (g = J.filter(a => {
                      if (F) {
                        let b = ac(a.placement);
                        return b === B || "y" === b
                      }
                      return !0
                    }).map(a => [a.placement, a.overflows.filter(a => a > 0).reduce((a, b) => a + b, 0)]).sort((a, b) => a[1] - b[1])[0]) ? void 0 : g[0];
                    a && (c = a);
                    break
                  }
                  case "initialPlacement":
                    c = q
                }
                if (n !== c) return {
                  reset: {
                    placement: c
                  }
                }
              }
              return {}
            }
          },
          options: [e, void 0]
        }, "selection" === P && O ? {
          name: "inner",
          options: u = {
            ...O,
            padding: N,
            overflowRef: F,
            offset: D,
            minItemsVisible: 4,
            referenceOverflowThreshold: N,
            onFallbackChange(a) {
              var b, c;
              if (!a) return;
              let d = W.elements.floating;
              if (!d) return;
              let e = parseFloat(getComputedStyle(d).scrollPaddingBottom) || 0,
                f = Math.min(4, d.childElementCount),
                g = 0,
                h = 0;
              for (let a of null != (c = null == (b = W.elements.floating) ? void 0 : b.childNodes) ? c : [])
                if (a instanceof HTMLElement) {
                  let b = a.offsetTop,
                    c = b + a.clientHeight + e,
                    i = d.scrollTop,
                    j = i + d.clientHeight;
                  if (b >= i && c <= j) f--;
                  else {
                    h = Math.max(0, Math.min(c, j) - Math.max(b, i)), g = a.clientHeight;
                    break
                  }
                } f >= 1 && E(a => {
                let b = g * f - h + e;
                return a >= b ? a : b
              })
            }
          },
          async fn(a) {
            let {
              listRef: b,
              overflowRef: c,
              onFallbackChange: d,
              offset: e = 0,
              index: f = 0,
              minItemsVisible: g = 4,
              referenceOverflowThreshold: h = 0,
              scrollRef: i,
              ...j
            } = Z(u, a), {
              rects: k,
              elements: {
                floating: l
              }
            } = a, m = b.current[f], n = (null == i ? void 0 : i.current) || l, o = l.clientTop || n.clientTop, p = 0 !== l.clientTop, q = 0 !== n.clientTop, r = l === n;
            if (!m) return {};
            let s = {
                ...a,
                ...await aV(-m.offsetTop - l.clientTop - k.reference.height / 2 - m.offsetHeight / 2 - e).fn(a)
              },
              t = await ah(a8(s, n.scrollHeight + o + l.clientTop), j),
              v = await ah(s, {
                ...j,
                elementContext: "reference"
              }),
              w = T(0, t.top),
              x = s.y + w,
              y = (n.scrollHeight > n.clientHeight ? a => a : U)(T(0, n.scrollHeight + (p && r || q ? 2 * o : 0) - w - T(0, t.bottom)));
            if (n.style.maxHeight = y + "px", n.scrollTop = w, d) {
              let a = n.offsetHeight < m.offsetHeight * S(g, b.current.length) - 1 || v.top >= -h || v.bottom >= -h;
              aP.flushSync(() => d(a))
            }
            return c && (c.current = await ah(a8({
              ...s,
              y: x
            }, n.offsetHeight + o + l.clientTop), j)), {
              y: x
            }
          }
        } : null, {
          ...{
            name: "size",
            options: h = g = {
              padding: N,
              apply({
                availableWidth: a,
                availableHeight: b,
                elements: c
              }) {
                Object.assign(c.floating.style, {
                  overflow: "auto",
                  maxWidth: `${a}px`,
                  maxHeight: `min(var(--anchor-max-height, 100vh), ${b}px)`
                })
              }
            },
            async fn(a) {
              var b, c;
              let d, e, {
                  placement: f,
                  rects: g,
                  platform: i,
                  elements: j
                } = a,
                {
                  apply: k = () => {},
                  ...l
                } = Z(h, a),
                m = await ah(a, l),
                n = $(f),
                o = _(f),
                p = "y" === ac(f),
                {
                  width: q,
                  height: r
                } = g.floating;
              "top" === n || "bottom" === n ? (d = n, e = o === (await (null == i.isRTL ? void 0 : i.isRTL(j.floating)) ? "start" : "end") ? "left" : "right") : (e = n, d = "end" === o ? "top" : "bottom");
              let s = r - m.top - m.bottom,
                t = q - m.left - m.right,
                u = S(r - m[d], s),
                v = S(q - m[e], t),
                w = !a.middlewareData.shift,
                x = u,
                y = v;
              if (null != (b = a.middlewareData.shift) && b.enabled.x && (y = t), null != (c = a.middlewareData.shift) && c.enabled.y && (x = s), w && !o) {
                let a = T(m.left, 0),
                  b = T(m.right, 0),
                  c = T(m.top, 0),
                  d = T(m.bottom, 0);
                p ? y = q - 2 * (0 !== a || 0 !== b ? a + b : T(m.left, m.right)) : x = r - 2 * (0 !== c || 0 !== d ? c + d : T(m.top, m.bottom))
              }
              await k({
                ...a,
                availableWidth: y,
                availableHeight: x
              });
              let z = await i.getDimensions(j.floating);
              return q !== z.width || r !== z.height ? {
                reset: {
                  rects: !0
                }
              } : {}
            }
          },
          options: [g, void 0]
        }].filter(Boolean),
        whileElementsMounted: aO
      }), [X = P, Y = Q] = W.placement.split("-");
      "selection" === P && (X = "selection");
      let af = (0, j.useMemo)(() => ({
          anchor: [X, Y].filter(Boolean).join(" ")
        }), [X, Y]),
        {
          getReferenceProps: ai,
          getFloatingProps: aj
        } = (v = (i = [function(a, b) {
          let {
            open: c,
            elements: d
          } = a, {
            enabled: e = !0,
            overflowRef: f,
            scrollRef: g,
            onChange: h
          } = b, i = aZ(h), k = j.useRef(!1), l = j.useRef(null), m = j.useRef(null);
          j.useEffect(() => {
            if (!e) return;

            function a(a) {
              if (a.ctrlKey || !b || null == f.current) return;
              let c = a.deltaY,
                d = f.current.top >= -.5,
                e = f.current.bottom >= -.5,
                g = b.scrollHeight - b.clientHeight,
                h = c < 0 ? -1 : 1,
                j = c < 0 ? "max" : "min";
              if (!(b.scrollHeight <= b.clientHeight))
                if (!d && c > 0 || !e && c < 0) a.preventDefault(), aP.flushSync(() => {
                  i(a => a + Math[j](c, g * h))
                });
                else {
                  let a;
                  /firefox/i.test((a = navigator.userAgentData) && Array.isArray(a.brands) ? a.brands.map(a => {
                    let {
                      brand: b,
                      version: c
                    } = a;
                    return b + "/" + c
                  }).join(" ") : navigator.userAgent) && (b.scrollTop += c)
                }
            }
            let b = (null == g ? void 0 : g.current) || d.floating;
            if (c && b) return b.addEventListener("wheel", a), requestAnimationFrame(() => {
              l.current = b.scrollTop, null != f.current && (m.current = {
                ...f.current
              })
            }), () => {
              l.current = null, m.current = null, b.removeEventListener("wheel", a)
            }
          }, [e, c, d.floating, f, g, i]);
          let n = j.useMemo(() => ({
            onKeyDown() {
              k.current = !0
            },
            onWheel() {
              k.current = !1
            },
            onPointerMove() {
              k.current = !1
            },
            onScroll() {
              let a = (null == g ? void 0 : g.current) || d.floating;
              if (f.current && a && k.current) {
                if (null !== l.current) {
                  let b = a.scrollTop - l.current;
                  (f.current.bottom < -.5 && b < -1 || f.current.top < -.5 && b > 1) && aP.flushSync(() => i(a => a + b))
                }
                requestAnimationFrame(() => {
                  l.current = a.scrollTop
                })
              }
            }
          }), [d.floating, i, f, g]);
          return j.useMemo(() => e ? {
            floating: n
          } : {}, [e, n])
        }(W, {
          overflowRef: F,
          onChange: E
        })]).map(a => null == a ? void 0 : a.reference), w = i.map(a => null == a ? void 0 : a.floating), x = i.map(a => null == a ? void 0 : a.item), y = j.useCallback(a => a7(a, i, "reference"), v), z = j.useCallback(a => a7(a, i, "floating"), w), A = j.useCallback(a => a7(a, i, "item"), x), j.useMemo(() => ({
          getReferenceProps: y,
          getFloatingProps: z,
          getItemProps: A
        }), [y, z, A])),
        ak = (0, M.f)(a => {
          H(a), R.setFloating(a)
        });
      return j.createElement(ba.Provider, {
        value: C
      }, j.createElement(a9.Provider, {
        value: {
          setFloating: ak,
          setReference: R.setReference,
          styles: V,
          getReferenceProps: ai,
          getFloatingProps: aj,
          slot: af
        }
      }, a))
    }], 19751)
  }, 40143, a => {
    var b = a.i(71645),
      c = a.i(2155),
      d = a.i(35696);
    a.s(["f", 0, function(a, {
      container: e,
      accept: f,
      walk: g
    }) {
      let h = (0, b.useRef)(f),
        i = (0, b.useRef)(g);
      (0, b.useEffect)(() => {
        h.current = f, i.current = g
      }, [f, g]), (0, d.f)(() => {
        if (!e || !a) return;
        let b = (0, c.f)(e);
        if (!b) return;
        let d = h.current,
          f = i.current,
          g = Object.assign(a => d(a), {
            acceptNode: d
          }),
          j = b.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, g, !1);
        for (; j.nextNode();) f(j.currentNode)
      }, [e, a, h, i])
    }])
  }, 1893, a => {
    var b = a.i(71645);
    let c = (0, b.createContext)(void 0);
    a.s(["f", 0, function() {
      return (0, b.useContext)(c)
    }])
  }, 42803, a => {
    var b = a.i(71645);
    let c = (0, b.createContext)(void 0);
    a.s(["f", 0, function() {
      return (0, b.useContext)(c)
    }])
  }, 33137, 33538, 65659, 35889, 98348, a => {
    let b, c, d;
    var e = a.i(71645);
    let f = (0, e.createContext)(null);
    f.displayName = "OpenClosedContext";
    var g = ((b = g || {})[b.Open = 1] = "Open", b[b.Closed = 2] = "Closed", b[b.Closing = 4] = "Closing", b[b.Opening = 8] = "Opening", b);
    a.s(["A", 0, g, "N", 0, function() {
      return (0, e.useContext)(f)
    }, "z", 0, function({
      value: a,
      children: b
    }) {
      return e.default.createElement(f.Provider, {
        value: a
      }, b)
    }], 33137), a.s(["f", 0, function(a) {
      let b = a.parentElement,
        c = null;
      for (; b && !(b instanceof HTMLFieldSetElement);) b instanceof HTMLLegendElement && (c = b), b = b.parentElement;
      let d = (null == b ? void 0 : b.getAttribute("disabled")) === "";
      return !(d && function(a) {
        if (!a) return !1;
        let b = a.previousElementSibling;
        for (; null !== b;) {
          if (b instanceof HTMLLegendElement) return !1;
          b = b.previousElementSibling
        }
        return !0
      }(c)) && d
    }], 33538);
    var h = ((c = h || {})[c.First = 0] = "First", c[c.Previous = 1] = "Previous", c[c.Next = 2] = "Next", c[c.Last = 3] = "Last", c[c.Specific = 4] = "Specific", c[c.Nothing = 5] = "Nothing", c);
    a.s(["b", 0, h, "j", 0, function(a, b) {
      let c = b.resolveItems();
      if (c.length <= 0) return null;
      let d = b.resolveActiveIndex(),
        e = null != d ? d : -1;
      switch (a.focus) {
        case 0:
          for (let a = 0; a < c.length; ++a)
            if (!b.resolveDisabled(c[a], a, c)) return a;
          return d;
        case 1:
          -1 === e && (e = c.length);
          for (let a = e - 1; a >= 0; --a)
            if (!b.resolveDisabled(c[a], a, c)) return a;
          return d;
        case 2:
          for (let a = e + 1; a < c.length; ++a)
            if (!b.resolveDisabled(c[a], a, c)) return a;
          return d;
        case 3:
          for (let a = c.length - 1; a >= 0; --a)
            if (!b.resolveDisabled(c[a], a, c)) return a;
          return d;
        case 4:
          for (let d = 0; d < c.length; ++d)
            if (b.resolveId(c[d], d, c) === a.id) return d;
          return d;
        case 5:
          return null;
        default:
          throw Error("Unexpected object: " + a)
      }
    }], 65659);
    var i = a.i(14189),
      j = a.i(35696),
      k = a.i(94316),
      l = a.i(1893),
      m = a.i(20);
    let n = (0, e.createContext)(null);
    n.displayName = "DescriptionContext", Object.assign((0, m.t)(function(a, b) {
      let c = (0, e.useId)(),
        d = (0, l.f)(),
        {
          id: f = `headlessui-description-${c}`,
          ...g
        } = a,
        h = function a() {
          let b = (0, e.useContext)(n);
          if (null === b) {
            let b = Error("You used a <Description /> component, but it is not inside a relevant parent.");
            throw Error.captureStackTrace && Error.captureStackTrace(b, a), b
          }
          return b
        }(),
        i = (0, k.V)(b);
      (0, j.f)(() => h.register(f), [f, h.register]);
      let o = d || !1,
        p = (0, e.useMemo)(() => ({
          ...h.slot,
          disabled: o
        }), [h.slot, o]),
        q = {
          ref: i,
          ...h.props,
          id: f
        };
      return (0, m.n)()({
        ourProps: q,
        theirProps: g,
        slot: p,
        defaultTag: "p",
        name: h.name || "Description"
      })
    }), {}), a.s(["A", 0, function() {
      var a, b;
      return null != (b = null == (a = (0, e.useContext)(n)) ? void 0 : a.value) ? b : void 0
    }, "s", 0, function() {
      let [a, b] = (0, e.useState)([]);
      return [a.length > 0 ? a.join(" ") : void 0, (0, e.useMemo)(() => function(a) {
        let c = (0, i.f)(a => (b(b => [...b, a]), () => b(b => {
            let c = b.slice(),
              d = c.indexOf(a);
            return -1 !== d && c.splice(d, 1), c
          }))),
          d = (0, e.useMemo)(() => ({
            register: c,
            slot: a.slot,
            name: a.name,
            props: a.props,
            value: a.value
          }), [c, a.slot, a.name, a.props, a.value]);
        return e.default.createElement(n.Provider, {
          value: d
        }, a.children)
      }, [b])]
    }], 35889);
    var o = ((d = o || {}).Space = " ", d.Enter = "Enter", d.Escape = "Escape", d.Backspace = "Backspace", d.Delete = "Delete", d.ArrowLeft = "ArrowLeft", d.ArrowUp = "ArrowUp", d.ArrowRight = "ArrowRight", d.ArrowDown = "ArrowDown", d.Home = "Home", d.End = "End", d.PageUp = "PageUp", d.PageDown = "PageDown", d.Tab = "Tab", d);
    a.s(["f", 0, o], 98348)
  }, 32607, a => {
    a.s(["f", 0, function(...a) {
      return Array.from(new Set(a.flatMap(a => "string" == typeof a ? a.split(" ") : []))).filter(Boolean).join(" ")
    }])
  }, 97701, a => {
    a.s(["f", 0, function a(b, c, ...d) {
      if (b in c) {
        let a = c[b];
        return "function" == typeof a ? a(...d) : a
      }
      let e = Error(`Tried to handle "${b}" but there is no handler defined. Only defined handlers are: ${Object.keys(c).map(a=>`"${a}"`).join(", ")}.`);
      throw Error.captureStackTrace && Error.captureStackTrace(e, a), e
    }])
  }, 20, a => {
    let b, c;
    var d = a.i(71645),
      e = a.i(32607),
      f = a.i(97701),
      g = ((b = g || {})[b.None = 0] = "None", b[b.RenderStrategy = 1] = "RenderStrategy", b[b.Static = 2] = "Static", b),
      h = ((c = h || {})[c.Unmount = 0] = "Unmount", c[c.Hidden = 1] = "Hidden", c);

    function i(a, b = {}, c, f, g) {
      let {
        as: h = c,
        children: j,
        refName: n = "ref",
        ...o
      } = m(a, ["unmount", "static"]), p = void 0 !== a.ref ? {
        [n]: a.ref
      } : {}, q = "function" == typeof j ? j(b) : j;
      "className" in o && o.className && "function" == typeof o.className && (o.className = o.className(b)), o["aria-labelledby"] && o["aria-labelledby"] === o.id && (o["aria-labelledby"] = void 0);
      let r = {};
      if (b) {
        let a = !1,
          c = [];
        for (let [d, e] of Object.entries(b)) "boolean" == typeof e && (a = !0), !0 === e && c.push(d.replace(/([A-Z])/g, a => `-${a.toLowerCase()}`));
        if (a)
          for (let a of (r["data-headlessui-state"] = c.join(" "), c)) r[`data-${a}`] = ""
      }
      if (h === d.Fragment && (Object.keys(l(o)).length > 0 || Object.keys(l(r)).length > 0))
        if (!(0, d.isValidElement)(q) || Array.isArray(q) && q.length > 1) {
          if (Object.keys(l(o)).length > 0) throw Error(['Passing props on "Fragment"!', "", `The current component <${f} /> is rendering a "Fragment".`, "However we need to passthrough the following props:", Object.keys(l(o)).concat(Object.keys(l(r))).map(a => `  - ${a}`).join(`
`), "", "You can apply a few solutions:", ['Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".', "Render a single element as the child so that we can forward the props onto that element."].map(a => `  - ${a}`).join(`
`)].join(`
`))
        } else {
          var s;
          let a = q.props,
            b = null == a ? void 0 : a.className,
            c = "function" == typeof b ? (...a) => (0, e.f)(b(...a), o.className) : (0, e.f)(b, o.className),
            f = k(q.props, l(m(o, ["ref"])));
          for (let a in r) a in f && delete r[a];
          return (0, d.cloneElement)(q, Object.assign({}, f, r, p, {
            ref: g((s = q, d.default.version.split(".")[0] >= "19" ? s.props.ref : s.ref), p.ref)
          }, c ? {
            className: c
          } : {}))
        } return (0, d.createElement)(h, Object.assign({}, m(o, ["ref"]), h !== d.Fragment && p, h !== d.Fragment && r), q)
    }

    function j(...a) {
      return a.every(a => null == a) ? void 0 : b => {
        for (let c of a) null != c && ("function" == typeof c ? c(b) : c.current = b)
      }
    }

    function k(...a) {
      if (0 === a.length) return {};
      if (1 === a.length) return a[0];
      let b = {},
        c = {};
      for (let d of a)
        for (let a in d) a.startsWith("on") && "function" == typeof d[a] ? (null != c[a] || (c[a] = []), c[a].push(d[a])) : b[a] = d[a];
      if (b.disabled || b["aria-disabled"])
        for (let a in c) /^(on(?:Click|Pointer|Mouse|Key)(?:Down|Up|Press)?)$/.test(a) && (c[a] = [a => {
          var b;
          return null == (b = null == a ? void 0 : a.preventDefault) ? void 0 : b.call(a)
        }]);
      for (let a in c) Object.assign(b, {
        [a](b, ...d) {
          for (let e of c[a]) {
            if ((b instanceof Event || (null == b ? void 0 : b.nativeEvent) instanceof Event) && b.defaultPrevented) return;
            e(b, ...d)
          }
        }
      });
      return b
    }

    function l(a) {
      let b = Object.assign({}, a);
      for (let a in b) void 0 === b[a] && delete b[a];
      return b
    }

    function m(a, b = []) {
      let c = Object.assign({}, a);
      for (let a of b) a in c && delete c[a];
      return c
    }
    a.s(["J", 0, g, "n", 0, function() {
      let a, b, c = (a = (0, d.useRef)([]), b = (0, d.useCallback)(b => {
        for (let c of a.current) null != c && ("function" == typeof c ? c(b) : c.current = b)
      }, []), (...c) => {
        if (!c.every(a => null == a)) return a.current = c, b
      });
      return (0, d.useCallback)(a => (function({
        ourProps: a,
        theirProps: b,
        slot: c,
        defaultTag: d,
        features: e,
        visible: g = !0,
        name: h,
        mergeRefs: l
      }) {
        l = null != l ? l : j;
        let m = k(b, a);
        if (g) return i(m, c, d, h, l);
        let n = null != e ? e : 0;
        if (2 & n) {
          let {
            static: a = !1,
            ...b
          } = m;
          if (a) return i(b, c, d, h, l)
        }
        if (1 & n) {
          let {
            unmount: a = !0,
            ...b
          } = m;
          return (0, f.f)(+!a, {
            0: () => null,
            1: () => i({
              ...b,
              hidden: !0,
              style: {
                display: "none"
              }
            }, c, d, h, l)
          })
        }
        return i(m, c, d, h, l)
      })({
        mergeRefs: c,
        ...a
      }), [c])
    }, "t", 0, function(a) {
      var b;
      return Object.assign((0, d.forwardRef)(a), {
        displayName: null != (b = a.displayName) ? b : a.name
      })
    }, "w", 0, function(...a) {
      if (0 === a.length) return {};
      if (1 === a.length) return a[0];
      let b = {},
        c = {};
      for (let d of a)
        for (let a in d) a.startsWith("on") && "function" == typeof d[a] ? (null != c[a] || (c[a] = []), c[a].push(d[a])) : b[a] = d[a];
      for (let a in c) Object.assign(b, {
        [a](...b) {
          for (let d of c[a]) null == d || d(...b)
        }
      });
      return b
    }, "x", 0, l])
  }, 29427, 71330, 80758, 2155, 68578, 44508, 46725, 35696, 41444, 14189, 94487, a => {
    let b;
    var c = a.i(71645);
    let d = "u" > typeof document ? c.default.useLayoutEffect : () => {},
      e = ["input:not([disabled]):not([type=hidden])", "select:not([disabled])", "textarea:not([disabled])", "button:not([disabled])", "a[href]", "area[href]", "summary", "iframe", "object", "embed", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable^="false"])'];
    e.join(":not([hidden]),"), e.push('[tabindex]:not([tabindex="-1"]):not([disabled])'), e.join(':not([hidden]):not([tabindex="-1"]),');
    let f = a => {
        var b;
        return null != (b = null == a ? void 0 : a.ownerDocument) ? b : document
      },
      g = a => a && "window" in a && a.window === a ? a : f(a).defaultView || window;
    class h {
      isDefaultPrevented() {
        return this.nativeEvent.defaultPrevented
      }
      preventDefault() {
        this.defaultPrevented = !0, this.nativeEvent.preventDefault()
      }
      stopPropagation() {
        this.nativeEvent.stopPropagation(), this.isPropagationStopped = () => !0
      }
      isPropagationStopped() {
        return !1
      }
      persist() {}
      constructor(a, b) {
        this.nativeEvent = b, this.target = b.target, this.currentTarget = b.currentTarget, this.relatedTarget = b.relatedTarget, this.bubbles = b.bubbles, this.cancelable = b.cancelable, this.defaultPrevented = b.defaultPrevented, this.eventPhase = b.eventPhase, this.isTrusted = b.isTrusted, this.timeStamp = b.timeStamp, this.type = a
      }
    }

    function i(a) {
      var b;
      let e, f = (0, c.useRef)({
        isFocused: !1,
        observer: null
      });
      d(() => {
        let a = f.current;
        return () => {
          a.observer && (a.observer.disconnect(), a.observer = null)
        }
      }, []);
      let g = (b = b => {
        null == a || a(b)
      }, e = (0, c.useRef)(null), d(() => {
        e.current = b
      }, [b]), (0, c.useCallback)((...a) => {
        let b = e.current;
        return null == b ? void 0 : b(...a)
      }, []));
      return (0, c.useCallback)(a => {
        if (a.target instanceof HTMLButtonElement || a.target instanceof HTMLInputElement || a.target instanceof HTMLTextAreaElement || a.target instanceof HTMLSelectElement) {
          f.current.isFocused = !0;
          let b = a.target;
          b.addEventListener("focusout", a => {
            f.current.isFocused = !1, b.disabled && g(new h("blur", a)), f.current.observer && (f.current.observer.disconnect(), f.current.observer = null)
          }, {
            once: !0
          }), f.current.observer = new MutationObserver(() => {
            if (f.current.isFocused && b.disabled) {
              var a;
              null == (a = f.current.observer) || a.disconnect();
              let c = b === document.activeElement ? null : document.activeElement;
              b.dispatchEvent(new FocusEvent("blur", {
                relatedTarget: c
              })), b.dispatchEvent(new FocusEvent("focusout", {
                bubbles: !0,
                relatedTarget: c
              }))
            }
          }), f.current.observer.observe(b, {
            attributes: !0,
            attributeFilter: ["disabled"]
          })
        }
      }, [g])
    }

    function j(a) {
      var b;
      return !("u" < typeof window) && null != window.navigator && ((null == (b = window.navigator.userAgentData) ? void 0 : b.brands.some(b => a.test(b.brand))) || a.test(window.navigator.userAgent))
    }

    function k(a) {
      var b;
      return "u" > typeof window && null != window.navigator && a.test((null == (b = window.navigator.userAgentData) ? void 0 : b.platform) || window.navigator.platform)
    }

    function l(a) {
      let b = null;
      return () => (null == b && (b = a()), b)
    }
    let m = l(function() {
        return k(/^Mac/i)
      }),
      n = l(function() {
        return k(/^iPhone/i)
      }),
      o = l(function() {
        return k(/^iPad/i) || m() && navigator.maxTouchPoints > 1
      }),
      p = l(function() {
        return n() || o()
      });
    l(function() {
      return m() || p()
    }), l(function() {
      return j(/AppleWebKit/i) && !q()
    });
    let q = l(function() {
        return j(/Chrome/i)
      }),
      r = l(function() {
        return j(/Android/i)
      });
    l(function() {
      return j(/Firefox/i)
    });
    let s = {
      prefix: String(Math.round(1e10 * Math.random())),
      current: 0
    };
    c.default.createContext(s), c.default.createContext(!1), "u" > typeof window && window.document && window.document.createElement, new WeakMap;
    c.default.useId;
    let t = null,
      u = new Set,
      v = new Map,
      w = !1,
      x = !1,
      y = {
        Tab: !0,
        Escape: !0
      };

    function z(a, b) {
      for (let c of u) c(a, b)
    }

    function A(a) {
      w = !0, a.metaKey || !m() && a.altKey || a.ctrlKey || "Control" === a.key || "Shift" === a.key || "Meta" === a.key || (t = "keyboard", z("keyboard", a))
    }

    function B(a) {
      t = "pointer", ("mousedown" === a.type || "pointerdown" === a.type) && (w = !0, z("pointer", a))
    }

    function C(a) {
      (0 === a.mozInputSource && a.isTrusted || (r() && a.pointerType ? "click" === a.type && 1 === a.buttons : 0 === a.detail && !a.pointerType)) && (w = !0, t = "virtual")
    }

    function D(a) {
      a.target !== window && a.target !== document && a.isTrusted && (w || x || (t = "virtual", z("virtual", a)), w = !1, x = !1)
    }

    function E() {
      w = !1, x = !0
    }

    function F(a) {
      if ("u" < typeof window || v.get(g(a))) return;
      let b = g(a),
        c = f(a),
        d = b.HTMLElement.prototype.focus;
      b.HTMLElement.prototype.focus = function() {
        w = !0, d.apply(this, arguments)
      }, c.addEventListener("keydown", A, !0), c.addEventListener("keyup", A, !0), c.addEventListener("click", C, !0), b.addEventListener("focus", D, !0), b.addEventListener("blur", E, !1), "u" > typeof PointerEvent ? (c.addEventListener("pointerdown", B, !0), c.addEventListener("pointermove", B, !0), c.addEventListener("pointerup", B, !0)) : (c.addEventListener("mousedown", B, !0), c.addEventListener("mousemove", B, !0), c.addEventListener("mouseup", B, !0)), b.addEventListener("beforeunload", () => {
        G(a)
      }, {
        once: !0
      }), v.set(b, {
        focus: d
      })
    }
    let G = (a, b) => {
      let c = g(a),
        d = f(a);
      b && d.removeEventListener("DOMContentLoaded", b), v.has(c) && (c.HTMLElement.prototype.focus = v.get(c).focus, d.removeEventListener("keydown", A, !0), d.removeEventListener("keyup", A, !0), d.removeEventListener("click", C, !0), c.removeEventListener("focus", D, !0), c.removeEventListener("blur", E, !1), "u" > typeof PointerEvent ? (d.removeEventListener("pointerdown", B, !0), d.removeEventListener("pointermove", B, !0), d.removeEventListener("pointerup", B, !0)) : (d.removeEventListener("mousedown", B, !0), d.removeEventListener("mousemove", B, !0), d.removeEventListener("mouseup", B, !0)), v.delete(c))
    };

    function H() {
      return "pointer" !== t
    }
    "u" > typeof document && ("loading" !== (b = f(void 0)).readyState ? F(void 0) : b.addEventListener("DOMContentLoaded", () => {
      F(void 0)
    }));
    let I = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);

    function J(a, b) {
      return !!b && !!a && a.contains(b)
    }

    function K() {
      let a = (0, c.useRef)(new Map),
        b = (0, c.useCallback)((b, c, d, e) => {
          let f = (null == e ? void 0 : e.once) ? (...b) => {
            a.current.delete(d), d(...b)
          } : d;
          a.current.set(d, {
            type: c,
            eventTarget: b,
            fn: f,
            options: e
          }), b.addEventListener(c, f, e)
        }, []),
        d = (0, c.useCallback)((b, c, d, e) => {
          var f;
          let g = (null == (f = a.current.get(d)) ? void 0 : f.fn) || d;
          b.removeEventListener(c, g, e), a.current.delete(d)
        }, []),
        e = (0, c.useCallback)(() => {
          a.current.forEach((a, b) => {
            d(a.eventTarget, a.type, b, a.options)
          })
        }, [d]);
      return (0, c.useEffect)(() => e, [e]), {
        addGlobalListener: b,
        removeGlobalListener: d,
        removeAllGlobalListeners: e
      }
    }
    a.s(["f", 0, function(a = {}) {
      var b;
      let {
        autoFocus: d = !1,
        isTextInput: e,
        within: j
      } = a, k = (0, c.useRef)({
        isFocused: !1,
        isFocusVisible: d || H()
      }), [l, m] = (0, c.useState)(!1), [n, o] = (0, c.useState)(() => k.current.isFocused && k.current.isFocusVisible), p = (0, c.useCallback)(() => o(k.current.isFocused && k.current.isFocusVisible), []), q = (0, c.useCallback)(a => {
        k.current.isFocused = a, m(a), p()
      }, [p]);
      b = {
        isTextInput: e
      }, F(), (0, c.useEffect)(() => {
        let a = (a, c) => {
          var d;
          let e, h, i, j, l;
          d = !!(null == b ? void 0 : b.isTextInput), e = f(null == c ? void 0 : c.target), h = "u" > typeof window ? g(null == c ? void 0 : c.target).HTMLInputElement : HTMLInputElement, i = "u" > typeof window ? g(null == c ? void 0 : c.target).HTMLTextAreaElement : HTMLTextAreaElement, j = "u" > typeof window ? g(null == c ? void 0 : c.target).HTMLElement : HTMLElement, l = "u" > typeof window ? g(null == c ? void 0 : c.target).KeyboardEvent : KeyboardEvent, (d = d || e.activeElement instanceof h && !I.has(e.activeElement.type) || e.activeElement instanceof i || e.activeElement instanceof j && e.activeElement.isContentEditable) && "keyboard" === a && c instanceof l && !y[c.key] || (a => {
            k.current.isFocusVisible = a, p()
          })(H())
        };
        return u.add(a), () => {
          u.delete(a)
        }
      }, []);
      let {
        focusProps: r
      } = function(a) {
        let {
          isDisabled: b,
          onFocus: d,
          onBlur: e,
          onFocusChange: g
        } = a, h = (0, c.useCallback)(a => {
          if (a.target === a.currentTarget) return e && e(a), g && g(!1), !0
        }, [e, g]), j = i(h), k = (0, c.useCallback)(a => {
          var b;
          let c = f(a.target),
            e = c ? ((a = document) => a.activeElement)(c) : ((a = document) => a.activeElement)();
          a.target === a.currentTarget && e === (b = a.nativeEvent, b.target) && (d && d(a), g && g(!0), j(a))
        }, [g, d, j]);
        return {
          focusProps: {
            onFocus: !b && (d || g || e) ? k : void 0,
            onBlur: !b && (e || g) ? h : void 0
          }
        }
      }({
        isDisabled: j,
        onFocusChange: q
      }), {
        focusWithinProps: s
      } = function(a) {
        let {
          isDisabled: b,
          onBlurWithin: d,
          onFocusWithin: e,
          onFocusWithinChange: g
        } = a, j = (0, c.useRef)({
          isFocusWithin: !1
        }), {
          addGlobalListener: k,
          removeAllGlobalListeners: l
        } = K(), m = (0, c.useCallback)(a => {
          a.currentTarget.contains(a.target) && j.current.isFocusWithin && !a.currentTarget.contains(a.relatedTarget) && (j.current.isFocusWithin = !1, l(), d && d(a), g && g(!1))
        }, [d, g, j, l]), n = i(m), o = (0, c.useCallback)(a => {
          var b;
          if (!a.currentTarget.contains(a.target)) return;
          let c = f(a.target),
            d = ((a = document) => a.activeElement)(c);
          if (!j.current.isFocusWithin && d === (b = a.nativeEvent, b.target)) {
            e && e(a), g && g(!0), j.current.isFocusWithin = !0, n(a);
            let b = a.currentTarget;
            k(c, "focus", a => {
              if (j.current.isFocusWithin && !J(b, a.target)) {
                let d = new h("blur", new c.defaultView.FocusEvent("blur", {
                  relatedTarget: a.target
                }));
                d.target = b, d.currentTarget = b, m(d)
              }
            }, {
              capture: !0
            })
          }
        }, [e, g, n, k, m]);
        return b ? {
          focusWithinProps: {
            onFocus: void 0,
            onBlur: void 0
          }
        } : {
          focusWithinProps: {
            onFocus: o,
            onBlur: m
          }
        }
      }({
        isDisabled: !j,
        onFocusWithinChange: q
      });
      return {
        isFocused: l,
        isFocusVisible: n,
        focusProps: j ? s : r
      }
    }], 29427);
    let L = !1,
      M = 0;

    function N() {
      L = !0, setTimeout(() => {
        L = !1
      }, 50)
    }

    function O(a) {
      "touch" === a.pointerType && N()
    }

    function P() {
      if ("u" > typeof document) return "u" > typeof PointerEvent ? document.addEventListener("pointerup", O) : document.addEventListener("touchend", N), M++, () => {
        --M > 0 || ("u" > typeof PointerEvent ? document.removeEventListener("pointerup", O) : document.removeEventListener("touchend", N))
      }
    }
    a.s(["f", 0, function(a) {
      let {
        onHoverStart: b,
        onHoverChange: d,
        onHoverEnd: e,
        isDisabled: g
      } = a, [h, i] = (0, c.useState)(!1), j = (0, c.useRef)({
        isHovered: !1,
        ignoreEmulatedMouseEvents: !1,
        pointerType: "",
        target: null
      }).current;
      (0, c.useEffect)(P, []);
      let {
        addGlobalListener: k,
        removeAllGlobalListeners: l
      } = K(), {
        hoverProps: m,
        triggerHoverEnd: n
      } = (0, c.useMemo)(() => {
        let a = (a, e) => {
            if (j.pointerType = e, g || "touch" === e || j.isHovered || !a.currentTarget.contains(a.target)) return;
            j.isHovered = !0;
            let h = a.currentTarget;
            j.target = h, k(f(a.target), "pointerover", a => {
              j.isHovered && j.target && !J(j.target, a.target) && c(a, a.pointerType)
            }, {
              capture: !0
            }), b && b({
              type: "hoverstart",
              target: h,
              pointerType: e
            }), d && d(!0), i(!0)
          },
          c = (a, b) => {
            let c = j.target;
            j.pointerType = "", j.target = null, "touch" !== b && j.isHovered && c && (j.isHovered = !1, l(), e && e({
              type: "hoverend",
              target: c,
              pointerType: b
            }), d && d(!1), i(!1))
          },
          h = {};
        return "u" > typeof PointerEvent ? (h.onPointerEnter = b => {
          L && "mouse" === b.pointerType || a(b, b.pointerType)
        }, h.onPointerLeave = a => {
          !g && a.currentTarget.contains(a.target) && c(a, a.pointerType)
        }) : (h.onTouchStart = () => {
          j.ignoreEmulatedMouseEvents = !0
        }, h.onMouseEnter = b => {
          j.ignoreEmulatedMouseEvents || L || a(b, "mouse"), j.ignoreEmulatedMouseEvents = !1
        }, h.onMouseLeave = a => {
          !g && a.currentTarget.contains(a.target) && c(a, "mouse")
        }), {
          hoverProps: h,
          triggerHoverEnd: c
        }
      }, [b, d, e, g, j, k, l]);
      return (0, c.useEffect)(() => {
        g && n({
          currentTarget: j.target
        }, j.pointerType)
      }, [g]), {
        hoverProps: m,
        isHovered: h
      }
    }], 71330);
    var Q = Object.defineProperty,
      R = (a, b, c) => {
        let d;
        return (d = "symbol" != typeof b ? b + "" : b) in a ? Q(a, d, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: c
        }) : a[d] = c, c
      };
    let S = new class {
      constructor() {
        R(this, "current", this.detect()), R(this, "handoffState", "pending"), R(this, "currentId", 0)
      }
      set(a) {
        this.current !== a && (this.handoffState = "pending", this.currentId = 0, this.current = a)
      }
      reset() {
        this.set(this.detect())
      }
      nextId() {
        return ++this.currentId
      }
      get isServer() {
        return "server" === this.current
      }
      get isClient() {
        return "client" === this.current
      }
      detect() {
        return "u" < typeof window || "u" < typeof document ? "server" : "client"
      }
      handoff() {
        "pending" === this.handoffState && (this.handoffState = "complete")
      }
      get isHandoffComplete() {
        return "complete" === this.handoffState
      }
    };

    function T(a) {
      return S.isServer ? null : a instanceof Node ? a.ownerDocument : null != a && a.hasOwnProperty("current") && a.current instanceof Node ? a.current.ownerDocument : document
    }

    function U(a) {
      "function" == typeof queueMicrotask ? queueMicrotask(a) : Promise.resolve().then(a).catch(a => setTimeout(() => {
        throw a
      }))
    }

    function V() {
      let a = [],
        b = {
          addEventListener: (a, c, d, e) => (a.addEventListener(c, d, e), b.add(() => a.removeEventListener(c, d, e))),
          requestAnimationFrame(...a) {
            let c = requestAnimationFrame(...a);
            return b.add(() => cancelAnimationFrame(c))
          },
          nextFrame: (...a) => b.requestAnimationFrame(() => b.requestAnimationFrame(...a)),
          setTimeout(...a) {
            let c = setTimeout(...a);
            return b.add(() => clearTimeout(c))
          },
          microTask(...a) {
            let c = {
              current: !0
            };
            return U(() => {
              c.current && a[0]()
            }), b.add(() => {
              c.current = !1
            })
          },
          style(a, b, c) {
            let d = a.style.getPropertyValue(b);
            return Object.assign(a.style, {
              [b]: c
            }), this.add(() => {
              Object.assign(a.style, {
                [b]: d
              })
            })
          },
          group(a) {
            let b = V();
            return a(b), this.add(() => b.dispose())
          },
          add: b => (a.includes(b) || a.push(b), () => {
            let c = a.indexOf(b);
            if (c >= 0)
              for (let b of a.splice(c, 1)) b()
          }),
          dispose() {
            for (let b of a.splice(0)) b()
          }
        };
      return b
    }

    function W() {
      let [a] = (0, c.useState)(V);
      return (0, c.useEffect)(() => () => a.dispose(), [a]), a
    }
    a.s(["f", 0, S], 80758), a.s(["f", 0, T], 2155), a.s(["f", 0, U], 68578), a.s(["f", 0, V], 44508), a.s(["f", 0, W], 46725);
    let X = (a, b) => {
      S.isServer ? (0, c.useEffect)(a, b) : (0, c.useLayoutEffect)(a, b)
    };

    function Y(a) {
      let b = (0, c.useRef)(a);
      return X(() => {
        b.current = a
      }, [a]), b
    }
    a.s(["f", 0, X], 35696), a.s(["f", 0, Y], 41444);
    let Z = function(a) {
      let b = Y(a);
      return c.default.useCallback((...a) => b.current(...a), [b])
    };
    a.s(["f", 0, Z], 14189), a.s(["f", 0, function({
      disabled: a = !1
    } = {}) {
      let b = (0, c.useRef)(null),
        [d, e] = (0, c.useState)(!1),
        f = W(),
        g = Z(() => {
          b.current = null, e(!1), f.dispose()
        }),
        h = Z(a => {
          if (f.dispose(), null === b.current) {
            b.current = a.currentTarget, e(!0);
            {
              let c = T(a.currentTarget);
              f.addEventListener(c, "pointerup", g, !1), f.addEventListener(c, "pointermove", a => {
                if (b.current) {
                  var c, d;
                  let f, g;
                  e((f = a.width / 2, g = a.height / 2, c = {
                    top: a.clientY - g,
                    right: a.clientX + f,
                    bottom: a.clientY + g,
                    left: a.clientX - f
                  }, d = b.current.getBoundingClientRect(), !(!c || !d || c.right < d.left || c.left > d.right || c.bottom < d.top || c.top > d.bottom)))
                }
              }, !1), f.addEventListener(c, "pointercancel", g, !1)
            }
          }
        });
      return {
        pressed: d,
        pressProps: a ? {} : {
          onPointerDown: h,
          onPointerUp: g,
          onClick: g
        }
      }
    }], 94487)
  }, 7670, a => {
    a.s(["f", 0, function() {
      for (var a, b, c = 0, d = "", e = arguments.length; c < e; c++)(a = arguments[c]) && (b = function a(b) {
        var c, d, e = "";
        if ("string" == typeof b || "number" == typeof b) e += b;
        else if ("object" == typeof b)
          if (Array.isArray(b)) {
            var f = b.length;
            for (c = 0; c < f; c++) b[c] && (d = a(b[c])) && (e && (e += " "), e += d)
          } else
            for (d in b) b[d] && (e && (e += " "), e += d);
        return e
      }(a)) && (d && (d += " "), d += b);
      return d
    }])
  }, 63178, a => {
    var b = a.i(71645),
      c = (a, b, c, d, e, f, g, h) => {
        let i = document.documentElement,
          j = ["light", "dark"];

        function k(b) {
          var c;
          (Array.isArray(a) ? a : [a]).forEach(a => {
            let c = "class" === a,
              d = c && f ? e.map(a => f[a] || a) : e;
            c ? (i.classList.remove(...d), i.classList.add(f && f[b] ? f[b] : b)) : i.setAttribute(a, b)
          }), c = b, h && j.includes(c) && (i.style.colorScheme = c)
        }
        if (d) k(d);
        else try {
          let a = localStorage.getItem(b) || c,
            d = g && "system" === a ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : a;
          k(d)
        } catch (a) {}
      },
      d = ["light", "dark"],
      e = "(prefers-color-scheme: dark)",
      f = "u" < typeof window,
      g = b.createContext(void 0),
      h = {
        setTheme: a => {},
        themes: []
      },
      i = ["light", "dark"],
      j = ({
        forcedTheme: a,
        disableTransitionOnChange: c = !1,
        enableSystem: f = !0,
        enableColorScheme: h = !0,
        storageKey: j = "theme",
        themes: o = i,
        defaultTheme: p = f ? "system" : "light",
        attribute: q = "data-theme",
        value: r,
        children: s,
        nonce: t,
        scriptProps: u
      }) => {
        let [v, w] = b.useState(() => l(j, p)), [x, y] = b.useState(() => "system" === v ? n() : v), z = r ? Object.values(r) : o, A = b.useCallback(a => {
          let b = a;
          if (!b) return;
          "system" === a && f && (b = n());
          let e = r ? r[b] : b,
            g = c ? m(t) : null,
            i = document.documentElement,
            j = a => {
              "class" === a ? (i.classList.remove(...z), e && i.classList.add(e)) : a.startsWith("data-") && (e ? i.setAttribute(a, e) : i.removeAttribute(a))
            };
          if (Array.isArray(q) ? q.forEach(j) : j(q), h) {
            let a = d.includes(p) ? p : null,
              c = d.includes(b) ? b : a;
            i.style.colorScheme = c
          }
          null == g || g()
        }, [t]), B = b.useCallback(a => {
          let b = "function" == typeof a ? a(v) : a;
          w(b);
          try {
            localStorage.setItem(j, b)
          } catch (a) {}
        }, [v]), C = b.useCallback(b => {
          y(n(b)), "system" === v && f && !a && A("system")
        }, [v, a]);
        b.useEffect(() => {
          let a = window.matchMedia(e);
          return a.addListener(C), C(a), () => a.removeListener(C)
        }, [C]), b.useEffect(() => {
          let a = a => {
            a.key === j && (a.newValue ? w(a.newValue) : B(p))
          };
          return window.addEventListener("storage", a), () => window.removeEventListener("storage", a)
        }, [B]), b.useEffect(() => {
          A(null != a ? a : v)
        }, [a, v]);
        let D = b.useMemo(() => ({
          theme: v,
          setTheme: B,
          forcedTheme: a,
          resolvedTheme: "system" === v ? x : v,
          themes: f ? [...o, "system"] : o,
          systemTheme: f ? x : void 0
        }), [v, B, a, x, f, o]);
        return b.createElement(g.Provider, {
          value: D
        }, b.createElement(k, {
          forcedTheme: a,
          storageKey: j,
          attribute: q,
          enableSystem: f,
          enableColorScheme: h,
          defaultTheme: p,
          value: r,
          themes: o,
          nonce: t,
          scriptProps: u
        }), s)
      },
      k = b.memo(({
        forcedTheme: a,
        storageKey: d,
        attribute: e,
        enableSystem: f,
        enableColorScheme: g,
        defaultTheme: h,
        value: i,
        themes: j,
        nonce: k,
        scriptProps: l
      }) => {
        let m = JSON.stringify([e, d, h, a, j, i, f, g]).slice(1, -1);
        return b.createElement("script", {
          ...l,
          suppressHydrationWarning: !0,
          nonce: "u" < typeof window ? k : "",
          dangerouslySetInnerHTML: {
            __html: `(${c.toString()})(${m})`
          }
        })
      }),
      l = (a, b) => {
        let c;
        if (!f) {
          try {
            c = localStorage.getItem(a) || void 0
          } catch (a) {}
          return c || b
        }
      },
      m = a => {
        let b = document.createElement("style");
        return a && b.setAttribute("nonce", a), b.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")), document.head.appendChild(b), () => {
          window.getComputedStyle(document.body), setTimeout(() => {
            document.head.removeChild(b)
          }, 1)
        }
      },
      n = a => (a || (a = window.matchMedia(e)), a.matches ? "dark" : "light");
    a.s(["ThemeProvider", 0, a => b.useContext(g) ? b.createElement(b.Fragment, null, a.children) : b.createElement(j, {
      ...a
    }), "useTheme", 0, () => {
      var a;
      return null != (a = b.useContext(g)) ? a : h
    }])
  }, 769, a => {
    var b = a.i(43476),
      c = a.i(81933),
      d = a.i(7670),
      e = a.i(18566),
      f = a.i(47355),
      g = a.i(40587),
      h = a.i(37643),
      i = a.i(37709),
      j = a.i(50231),
      k = a.i(5580);
    let l = a => {
      let d, e, f, g = (0, c.c)(4);
      return g[0] === Symbol.for("react.memo_cache_sentinel") ? (d = (0, b.jsx)("path", {
        d: "M4.177 7.823l2.396-2.396A.25.25 0 017 5.604v4.792a.25.25 0 01-.427.177L4.177 8.177a.25.25 0 010-.354z"
      }), e = (0, b.jsx)("path", {
        fillRule: "evenodd",
        d: "M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0114.25 16H1.75A1.75 1.75 0 010 14.25V1.75zm1.75-.25a.25.25 0 00-.25.25v12.5c0 .138.112.25.25.25H9.5v-13H1.75zm12.5 13H11v-13h3.25a.25.25 0 01.25.25v12.5a.25.25 0 01-.25.25z"
      }), g[0] = d, g[1] = e) : (d = g[0], e = g[1]), g[2] !== a ? (f = (0, b.jsxs)("svg", {
        viewBox: "0 0 16 16",
        fill: "currentColor",
        ...a,
        children: [d, e]
      }), g[2] = a, g[3] = f) : f = g[3], f
    };
    var m = a.i(71645),
      n = a.i(91909);
    let o = (0, a.i(68834).f)(() => ({
      focused: ""
    }));
    var p = a.i(69556),
      q = a.i(71175),
      r = a.i(37985),
      s = a.i(68386),
      t = a.i(55169),
      u = a.i(5550),
      v = a.i(9531);
    let w = a => {
        let d, e, f = (0, c.c)(3);
        return f[0] === Symbol.for("react.memo_cache_sentinel") ? (d = (0, b.jsx)("path", {
          fillRule: "evenodd",
          d: "M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z"
        }), f[0] = d) : d = f[0], f[1] !== a ? (e = (0, b.jsx)("svg", {
          viewBox: "2 2 16 16",
          fill: "currentColor",
          ...a,
          children: d
        }), f[1] = a, f[2] = e) : e = f[2], e
      },
      x = a => {
        let f, g, h, i, j, k, l, m, n = (0, c.c)(22),
          {
            lite: o,
            className: p
          } = a,
          {
            i18n: q
          } = (0, s.useThemeConfig)(),
          r = (0, e.usePathname)();
        if (!q.length) return null;
        n[0] !== r ? (f = r.split("/", 2), n[0] = r, n[1] = f) : f = n[1];
        let [, t] = f;
        return n[2] !== p ? (g = (0, d.f)("x:flex x:items-center x:gap-2", p), n[2] = p, n[3] = g) : g = n[3], n[4] !== t || n[5] !== r ? (h = a => {
          let b = new Date(Date.now() + 31536e6);
          document.cookie = `NEXT_LOCALE=${a}; expires=${b.toUTCString()}; path=/`, location.href = (0, u.addBasePath)(r.replace(`/${t}`, `/${a}`))
        }, n[4] = t, n[5] = r, n[6] = h) : h = n[6], n[7] === Symbol.for("react.memo_cache_sentinel") ? (i = (0, b.jsx)(w, {
          height: "12"
        }), n[7] = i) : i = n[7], n[8] !== q || n[9] !== o || n[10] !== t ? (j = !o && q.find(a => t === a.locale)?.name, n[8] = q, n[9] = o, n[10] = t, n[11] = j) : j = n[11], n[12] !== j ? (k = (0, b.jsxs)(b.Fragment, {
          children: [i, j]
        }), n[12] = j, n[13] = k) : k = n[13], n[14] !== q ? (l = q.map(y), n[14] = q, n[15] = l) : l = n[15], n[16] !== t || n[17] !== g || n[18] !== h || n[19] !== k || n[20] !== l ? (m = (0, b.jsx)(v.f, {
          title: "Change language",
          className: g,
          onChange: h,
          value: t,
          selectedOption: k,
          options: l
        }), n[16] = t, n[17] = g, n[18] = h, n[19] = k, n[20] = l, n[21] = m) : m = n[21], m
      };

    function y(a) {
      return {
        id: a.locale,
        name: a.name
      }
    }
    var z = a.i(63178),
      A = a.i(14329);
    let B = a => {
        let d, e, f = (0, c.c)(3);
        return f[0] === Symbol.for("react.memo_cache_sentinel") ? (d = (0, b.jsx)("path", {
          strokeLinejoin: "round",
          strokeWidth: 2,
          d: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        }), f[0] = d) : d = f[0], f[1] !== a ? (e = (0, b.jsx)("svg", {
          fill: "currentColor",
          viewBox: "2 2 20 20",
          stroke: "currentColor",
          ...a,
          children: d
        }), f[1] = a, f[2] = e) : e = f[2], e
      },
      C = a => {
        let d, e, f = (0, c.c)(3);
        return f[0] === Symbol.for("react.memo_cache_sentinel") ? (d = (0, b.jsx)("path", {
          strokeLinecap: "round",
          strokeWidth: 2,
          d: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        }), f[0] = d) : d = f[0], f[1] !== a ? (e = (0, b.jsx)("svg", {
          fill: "currentColor",
          viewBox: "2 2 20 20",
          stroke: "currentColor",
          ...a,
          children: d
        }), f[1] = a, f[2] = e) : e = f[2], e
      },
      D = a => {
        let e, f, g, h, i, j, k, l, m = (0, c.c)(23),
          {
            lite: n,
            className: o
          } = a,
          {
            setTheme: p,
            resolvedTheme: q,
            theme: r
          } = (0, z.useTheme)(),
          t = (0, A.f)(),
          {
            darkMode: u,
            themeSwitch: w
          } = (0, s.useThemeConfig)();
        if (!u) return null;
        let x = t && "dark" === q ? B : C,
          y = t ? r : "light";
        m[0] !== o ? (e = (0, d.f)("x:flex x:items-center x:gap-2", o), m[0] = o, m[1] = e) : e = m[1], m[2] !== w.light ? (f = {
          id: "light",
          name: w.light
        }, m[2] = w.light, m[3] = f) : f = m[3], m[4] !== w.dark ? (g = {
          id: "dark",
          name: w.dark
        }, m[4] = w.dark, m[5] = g) : g = m[5], m[6] !== w.system ? (h = {
          id: "system",
          name: w.system
        }, m[6] = w.system, m[7] = h) : h = m[7], m[8] !== f || m[9] !== g || m[10] !== h ? (i = [f, g, h], m[8] = f, m[9] = g, m[10] = h, m[11] = i) : i = m[11], m[12] !== x ? (j = (0, b.jsx)(x, {
          height: "12"
        }), m[12] = x, m[13] = j) : j = m[13];
        let D = !n && w[y];
        return m[14] !== j || m[15] !== D ? (k = (0, b.jsxs)(b.Fragment, {
          children: [j, D]
        }), m[14] = j, m[15] = D, m[16] = k) : k = m[16], m[17] !== y || m[18] !== p || m[19] !== e || m[20] !== i || m[21] !== k ? (l = (0, b.jsx)(v.f, {
          className: e,
          title: "Change theme",
          options: i,
          onChange: p,
          value: y,
          selectedOption: k
        }), m[17] = y, m[18] = p, m[19] = e, m[20] = i, m[21] = k, m[22] = l) : l = m[22], l
      },
      E = Object.create(null),
      F = {
        link: (0, d.f)("x:flex x:rounded x:px-2 x:py-1.5 x:text-sm x:transition-colors x:[word-break:break-word]", "x:cursor-pointer x:contrast-more:border"),
        inactive: (0, d.f)("x:text-gray-600 x:hover:bg-gray-100 x:hover:text-gray-900", "x:dark:text-neutral-400 x:dark:hover:bg-primary-100/5 x:dark:hover:text-gray-50", "x:contrast-more:text-gray-900 x:contrast-more:dark:text-gray-50", "x:contrast-more:border-transparent x:contrast-more:hover:border-gray-900 x:contrast-more:dark:hover:border-gray-50"),
        active: (0, d.f)("x:bg-primary-100 x:font-semibold x:text-primary-800 x:dark:bg-primary-400/10 x:dark:text-primary-600", "x:contrast-more:border-primary-500!"),
        list: (0, d.f)("x:grid x:gap-1"),
        border: (0, d.f)("x:relative x:before:absolute x:before:inset-y-1", 'x:before:w-px x:before:bg-gray-200 x:before:content-[""] x:dark:before:bg-neutral-800', "x:ps-3 x:before:start-0 x:pt-1 x:ms-3"),
        wrapper: (0, d.f)("x:p-4 x:overflow-y-auto nextra-scrollbar nextra-mask"),
        footer: (0, d.f)("nextra-sidebar-footer x:border-t nextra-border x:flex x:items-center x:gap-2 x:py-4 x:mx-4")
      },
      G = a => {
        var e;
        let j, l, n, p, q, r = (0, c.c)(10),
          {
            item: t,
            anchors: u,
            onFocus: v,
            level: w
          } = a,
          x = (0, i.f)();
        r[0] !== x ? (l = x.split("#", 1), r[0] = x, r[1] = l) : l = r[1];
        let y = l[0];
        r[2] !== t ? (n = "menu" === t.type ? (j = Object.fromEntries(((e = t).children || []).map(a => [a.name, a])), Object.entries(e.items || {}).map(([a, b]) => ({
          ...j[a] || {
            name: a
          },
          ...b
        }))) : t.children, r[2] = t, r[3] = n) : n = r[3];
        let z = {
            ...t,
            children: n
          },
          A = !!z.route,
          B = A && [y, y + "/"].includes(z.route + "/"),
          C = B || A && y.startsWith(z.route + "/"),
          D = o(a => a.focused).startsWith(z.route + "/"),
          {
            theme: G
          } = z,
          {
            defaultMenuCollapseLevel: H,
            autoCollapse: I
          } = (0, s.useThemeConfig)().sidebar,
          J = void 0 === E[z.route] ? B || C || D || (G && "collapsed" in G ? !G.collapsed : w < H) : E[z.route] || D,
          [, K] = (0, m.useState)();
        (0, m.useEffect)(() => {
          I ? C && D ? E[z.route] = !0 : delete E[z.route] : (C || D) && (E[z.route] = !0)
        }, [C, D, z.route, I]);
        let M = "frontMatter" in z,
          N = M ? f.f : g.f,
          O = (0, d.f)({
            open: J,
            active: B
          }),
          P = !M && "x:text-start x:w-full",
          Q = B ? F.active : F.inactive;
        r[4] !== P || r[5] !== Q ? (p = (0, d.f)("x:items-center x:justify-between x:gap-2", P, F.link, Q), r[4] = P, r[5] = Q, r[6] = p) : p = r[6];
        let R = z.title,
          S = k.f,
          T = (0, d.f)("x:shrink-0", "x:rounded-sm x:p-0.5 x:hover:bg-gray-800/5 x:dark:hover:bg-gray-100/5", "x:motion-reduce:transition-none x:origin-center x:transition-all x:rtl:-rotate-180", J && "x:ltr:rotate-90 x:rtl:-rotate-270");
        return r[7] !== S || r[8] !== T ? (q = (0, b.jsx)(S, {
          height: "18",
          className: T
        }), r[7] = S, r[8] = T, r[9] = q) : q = r[9], (0, b.jsxs)("li", {
          className: O,
          children: [(0, b.jsxs)(N, {
            ...M ? {
              href: z.route,
              prefetch: !1
            } : {
              "data-href": z.route
            },
            className: p,
            onClick: a => {
              let b = a.currentTarget,
                c = b !== a.target;
              c && a.preventDefault();
              let d = b.parentElement.classList.contains("open");
              E[z.route] = M && !c && !B || !d, K({})
            },
            onFocus: v,
            children: [R, q]
          }), z.children && (0, b.jsx)(h.f, {
            isOpen: J,
            children: (0, b.jsx)(L, {
              className: F.border,
              directories: z.children,
              anchors: u,
              level: w
            })
          })]
        })
      },
      H = a => {
        let e, f, g, h = (0, c.c)(7),
          {
            title: i
          } = a,
          j = i ? "x:not-first:mt-5 x:mb-2 x:px-2 x:py-1.5 x:text-sm x:font-semibold x:text-gray-900 x:dark:text-gray-100" : "x:my-4";
        return h[0] !== j ? (e = (0, d.f)("[word-break:break-word]", j), h[0] = j, h[1] = e) : e = h[1], h[2] !== i ? (f = i || (0, b.jsx)("hr", {
          className: "x:mx-2 x:border-t nextra-border"
        }), h[2] = i, h[3] = f) : f = h[3], h[4] !== e || h[5] !== f ? (g = (0, b.jsx)("li", {
          className: e,
          children: f
        }), h[4] = e, h[5] = f, h[6] = g) : g = h[6], g
      },
      I = () => {
        (0, p.T)(!1)
      },
      J = a => {
        let e, g, h, j, k, l, m = (0, c.c)(22),
          {
            item: n,
            anchors: o,
            onFocus: p
          } = a,
          r = (0, i.f)();
        m[0] !== n.route || m[1] !== r ? (e = n.route && [r, r + "/"].includes(n.route + "/"), m[0] = n.route, m[1] = r, m[2] = e) : e = m[2];
        let s = e,
          t = (0, q.X)();
        if ("separator" === n.type) {
          let a;
          return m[3] !== n.title ? (a = (0, b.jsx)(H, {
            title: n.title
          }), m[3] = n.title, m[4] = a) : a = m[4], a
        }
        let u = n.href || n.route;
        m[5] !== s ? (g = (0, d.f)({
          active: s
        }), m[5] = s, m[6] = g) : g = m[6];
        let v = s ? F.active : F.inactive;
        return m[7] !== v ? (h = (0, d.f)(F.link, v), m[7] = v, m[8] = h) : h = m[8], m[9] !== u || m[10] !== n.title || m[11] !== p || m[12] !== h ? (j = (0, b.jsx)(f.f, {
          href: u,
          className: h,
          onFocus: p,
          prefetch: !1,
          children: n.title
        }), m[9] = u, m[10] = n.title, m[11] = p, m[12] = h, m[13] = j) : j = m[13], m[14] !== s || m[15] !== t || m[16] !== o ? (k = s && o.length > 0 && (0, b.jsx)("ul", {
          className: (0, d.f)(F.list, F.border),
          children: o.map(a => {
            let {
              id: c,
              value: e
            } = a;
            return (0, b.jsx)("li", {
              children: (0, b.jsx)("a", {
                href: `#${c}`,
                className: (0, d.f)(F.link, 'x:focus-visible:nextra-focus x:flex x:gap-2 x:before:opacity-25 x:before:content-["#"]', c === t ? F.active : F.inactive),
                onClick: I,
                children: e
              })
            }, c)
          })
        }), m[14] = s, m[15] = t, m[16] = o, m[17] = k) : k = m[17], m[18] !== g || m[19] !== j || m[20] !== k ? (l = (0, b.jsxs)("li", {
          className: g,
          children: [j, k]
        }), m[18] = g, m[19] = j, m[20] = k, m[21] = l) : l = m[21], l
      },
      K = a => {
        var b;
        b = a.target.getAttribute("href") || a.target.dataset.href || "", o.setState({
          focused: b
        })
      },
      L = (0, m.forwardRef)((a, e) => {
        let f, g, h, i = (0, c.c)(13),
          {
            directories: j,
            anchors: k,
            className: l,
            level: m
          } = a;
        if (i[0] !== l ? (f = (0, d.f)(F.list, l), i[0] = l, i[1] = f) : f = i[1], i[2] !== k || i[3] !== j || i[4] !== m) {
          let a;
          i[6] !== k || i[7] !== m ? (a = a => {
            let c = "menu" === a.type || a.children?.length ? G : J;
            return (0, b.jsx)(c, {
              item: a,
              anchors: k,
              onFocus: K,
              level: m + 1
            }, a.name)
          }, i[6] = k, i[7] = m, i[8] = a) : a = i[8], g = j.map(a), i[2] = k, i[3] = j, i[4] = m, i[5] = g
        } else g = i[5];
        return i[9] !== e || i[10] !== f || i[11] !== g ? (h = (0, b.jsx)("ul", {
          className: f,
          ref: e,
          children: g
        }), i[9] = e, i[10] = f, i[11] = g, i[12] = h) : h = i[12], h
      });
    L.displayName = "Menu";
    let M = 0,
      N = a => {
        M = a.currentTarget.scrollTop
      };

    function O() {
      (0, p.T)(!1)
    }

    function P(a) {
      return 2 === a.depth
    }

    function Q(a) {
      return 2 === a.depth
    }

    function R(a) {
      let {
        hover: b
      } = a;
      return (0, d.f)("x:rounded-md x:p-2", b ? "x:bg-gray-200 x:text-gray-900 x:dark:bg-primary-100/5 x:dark:text-gray-50" : "x:text-gray-600 x:dark:text-gray-400")
    }

    function S(a) {
      return !a
    }
    a.s(["MobileNav", 0, () => {
      let a, f, g, h, i, k, l, o, q, u = (0, c.c)(22),
        {
          directories: v
        } = (0, r.useConfig)().normalizePagesResult,
        w = (0, t.useTOC)(),
        y = (0, p.F)(),
        z = (0, e.usePathname)(),
        A = (0, j.f)();
      u[0] !== A || u[1] !== z ? (a = [z, A], u[0] = A, u[1] = z, u[2] = a) : a = u[2], (0, m.useEffect)(O, a), u[3] !== w ? (f = w.filter(P), u[3] = w, u[4] = f) : f = u[4];
      let B = f,
        C = (0, m.useRef)(null);
      u[5] !== y ? (g = () => {
        let a = C.current,
          b = a.querySelector("li.active");
        b && y && (0, n.f)(b, {
          block: "center",
          inline: "center",
          scrollMode: "always",
          boundary: a.parentNode
        })
      }, h = [y], u[5] = y, u[6] = g, u[7] = h) : (g = u[6], h = u[7]), (0, m.useEffect)(g, h);
      let E = (0, s.useThemeConfig)(),
        G = E.i18n.length > 0,
        H = E.darkMode || G,
        I = y ? "x:[transform:translate3d(0,0,0)]" : "x:[transform:translate3d(0,-100%,0)]";
      return u[8] !== I ? (i = (0, d.f)("nextra-mobile-nav", "x:flex x:flex-col", "x:fixed x:inset-0 x:pt-(--nextra-navbar-height) x:z-20 x:overscroll-contain", "x:[contain:layout_style]", "x:md:hidden", "x:[.nextra-banner:not([class$=hidden])~&]:pt-[calc(var(--nextra-banner-height)+var(--nextra-navbar-height))]", "x:bg-nextra-bg", I), u[8] = I, u[9] = i) : i = u[9], u[10] !== E.search ? (k = E.search && (0, b.jsx)("div", {
        className: "x:px-4 x:pt-4",
        children: E.search
      }), u[10] = E.search, u[11] = k) : k = u[11], u[12] !== B || u[13] !== v ? (l = (0, b.jsx)(L, {
        ref: C,
        className: F.wrapper,
        directories: v,
        anchors: B,
        level: 0
      }), u[12] = B, u[13] = v, u[14] = l) : l = u[14], u[15] !== H ? (o = H && (0, b.jsxs)("div", {
        className: (0, d.f)(F.footer, "x:mt-auto"),
        children: [(0, b.jsx)(D, {
          className: "x:grow"
        }), (0, b.jsx)(x, {
          className: "x:grow x:justify-end"
        })]
      }), u[15] = H, u[16] = o) : o = u[16], u[17] !== i || u[18] !== k || u[19] !== l || u[20] !== o ? (q = (0, b.jsxs)("aside", {
        className: i,
        children: [k, l, o]
      }), u[17] = i, u[18] = k, u[19] = l, u[20] = o, u[21] = q) : q = u[21], q
    }, "Sidebar", 0, () => {
      let a, e, f, i, j, k, o, p, q, u, v, w = (0, c.c)(36),
        y = (0, t.useTOC)(),
        {
          normalizePagesResult: z,
          hideSidebar: A
        } = (0, r.useConfig)(),
        B = (0, s.useThemeConfig)(),
        [C, E] = (0, m.useState)(B.sidebar.defaultOpen),
        [G, H] = (0, m.useState)(!1),
        I = (0, m.useRef)(null),
        J = (0, m.useId)(),
        {
          docsDirectories: K,
          activeThemeContext: O
        } = z,
        P = "default" === O.layout;
      w[0] === Symbol.for("react.memo_cache_sentinel") ? (a = () => {
        if (window.innerWidth < 768) return;
        let a = I.current;
        if (M) {
          a.scrollTop = M;
          return
        }
        let b = a.querySelector("li.active");
        b && (0, n.f)(b, {
          block: "center",
          inline: "center",
          scrollMode: "always",
          boundary: a.parentNode
        })
      }, e = [], w[0] = a, w[1] = e) : (a = w[0], e = w[1]), (0, m.useEffect)(a, e), w[2] !== B.toc.float || w[3] !== y ? (f = B.toc.float ? [] : y.filter(Q), w[2] = B.toc.float, w[3] = y, w[4] = f) : f = w[4];
      let T = f,
        U = B.i18n.length > 0,
        V = B.darkMode || U || B.sidebar.toggleButton;
      w[5] !== A || w[6] !== P ? (i = P && A && (0, b.jsx)("div", {
        className: "x:max-xl:hidden x:h-0 x:w-64 x:shrink-0"
      }), w[5] = A, w[6] = P, w[7] = i) : i = w[7];
      let W = C ? "x:w-64" : "x:w-20",
        X = A ? "x:hidden" : "x:sticky";
      w[8] !== W || w[9] !== X ? (j = (0, d.f)("nextra-sidebar x:print:hidden", "x:transition-all x:ease-in-out", "x:max-md:hidden x:flex x:flex-col", "x:h-[calc(100dvh-var(--nextra-navbar-height))]", "x:top-(--nextra-navbar-height) x:shrink-0", W, X), w[8] = W, w[9] = X, w[10] = j) : j = w[10];
      let Y = !C && "no-scrollbar";
      return w[11] !== Y ? (k = (0, d.f)(F.wrapper, "x:grow", Y), w[11] = Y, w[12] = k) : k = w[12], w[13] !== T || w[14] !== K || w[15] !== A || w[16] !== C ? (o = (!A || !C) && (0, b.jsx)(h.f, {
        isOpen: C,
        horizontal: !0,
        children: (0, b.jsx)(L, {
          directories: K,
          anchors: T,
          level: 0
        })
      }), w[13] = T, w[14] = K, w[15] = A, w[16] = C, w[17] = o) : o = w[17], w[18] !== k || w[19] !== o ? (p = (0, b.jsx)("div", {
        className: k,
        ref: I,
        onScrollEnd: N,
        children: o
      }), w[18] = k, w[19] = o, w[20] = p) : p = w[20], w[21] !== U || w[22] !== V || w[23] !== C || w[24] !== G || w[25] !== J || w[26] !== B.sidebar.toggleButton ? (q = V && (0, b.jsxs)("div", {
        className: (0, d.f)("x:sticky x:bottom-0 x:bg-nextra-bg", F.footer, !C && "x:flex-wrap x:justify-center", G && ["x:*:opacity-0", C ? "x:*:animate-[fade-in_1s_ease_.2s_forwards]" : "x:*:animate-[fade-in2_1s_ease_.2s_forwards]"]),
        children: [(0, b.jsx)(x, {
          lite: !C,
          className: C ? "x:grow" : ""
        }), (0, b.jsx)(D, {
          lite: !C || U,
          className: !C || U ? "" : "x:grow"
        }), B.sidebar.toggleButton && (0, b.jsx)(g.f, {
          "aria-expanded": C,
          "aria-controls": J,
          title: C ? "Collapse sidebar" : "Expand sidebar",
          className: R,
          onClick: () => {
            E(S), H(!0)
          },
          children: (0, b.jsx)(l, {
            height: "12",
            className: (0, d.f)(!C && "x:*:first:origin-[35%] x:*:first:rotate-180")
          })
        })]
      }), w[21] = U, w[22] = V, w[23] = C, w[24] = G, w[25] = J, w[26] = B.sidebar.toggleButton, w[27] = q) : q = w[27], w[28] !== J || w[29] !== p || w[30] !== q || w[31] !== j ? (u = (0, b.jsxs)("aside", {
        id: J,
        className: j,
        children: [p, q]
      }), w[28] = J, w[29] = p, w[30] = q, w[31] = j, w[32] = u) : u = w[32], w[33] !== u || w[34] !== i ? (v = (0, b.jsxs)(b.Fragment, {
        children: [i, u]
      }), w[33] = u, w[34] = i, w[35] = v) : v = w[35], v
    }], 769)
  }, 71175, a => {
    let b = (0, a.i(68834).f)(() => ({
      activeSlug: ""
    }));
    a.s(["C", 0, a => {
      b.setState({
        activeSlug: a
      })
    }, "X", 0, () => b(a => a.activeSlug)])
  }, 37985, 37709, a => {
    var b = a.i(43476),
      c = a.i(81933),
      d = a.i(47167),
      e = a.i(18566);
    let f = d.default.env.NEXTRA_DEFAULT_LOCALE;

    function g() {
      let a, b = (0, c.c)(2),
        d = (0, e.usePathname)();
      return b[0] !== d ? (a = (f ? "/" + d.split("/").slice(2).join("/") : d).replace(/\.html$/, "").replace(/\/index(\/|$)/, "$1").replace(/\/$/, "") || "/", b[0] = d, b[1] = a) : a = b[1], a
    }
    a.s(["f", 0, g], 37709);
    let h = {
      breadcrumb: !0,
      collapsed: void 0,
      copyPage: !0,
      footer: !0,
      layout: "default",
      navbar: !0,
      pagination: !0,
      sidebar: !0,
      timestamp: !0,
      toc: !0,
      typesetting: "default"
    };
    var i = a.i(71645);
    let j = (0, i.createContext)(null);
    a.s(["ConfigProvider", 0, a => {
      let d, e, f = (0, c.c)(8),
        {
          children: i,
          pageMap: k,
          navbar: l,
          footer: m
        } = a,
        n = g();
      f[0] !== k || f[1] !== n ? (d = function a({
        list: b,
        route: c,
        docsRoot: d = "",
        pageThemeContext: e = h
      }) {
        let f = c.startsWith(d),
          g = [],
          i = [],
          j = [],
          k = [],
          l = b[0],
          m = "data" in l ? l.data : {},
          n = "data" in l ? b.slice(1) : b,
          o = m["*"] || {},
          p = o.type,
          q = 0,
          r = {
            ...e,
            ...o.theme
          },
          s = [];
        for (let b of n) {
          let h = function(a = {}, b, c = {}) {
              let d = {
                ...b.theme,
                ...a.theme,
                ...c.theme
              };
              return {
                ...b,
                ...a,
                display: c.display || a.display || b.display,
                theme: d
              }
            }(m[b.name], o, b.frontMatter),
            {
              display: l,
              type: n = "doc"
            } = h,
            t = {
              ...e,
              ...h.theme
            },
            u = "children" in b && a({
              list: b.children,
              route: c,
              docsRoot: "page" === n || "menu" === n ? b.route : d,
              underCurrentDocsRoot: f,
              pageThemeContext: t
            }),
            v = () => ({
              ...b,
              type: n,
              ..."title" in b && {
                title: b.title
              },
              ...l && {
                display: l
              },
              ...u && {
                children: []
              }
            }),
            w = v(),
            x = v();
          if ("children" in x) {
            let {
              collapsed: a
            } = h.theme;
            "boolean" == typeof a && (x.theme = {
              collapsed: a
            })
          }
          let y = v();
          if (x.isUnderCurrentDocsTree = f, "separator" === n && (w.isUnderCurrentDocsTree = f), b.route === c) switch (s = [w], p = n, r = {
              ...r,
              ...t
            }, n) {
            case "page":
            case "menu":
              q = k.length;
              break;
            case "doc":
              q = j.length
          }
          let z = "hidden" === l;
          if (u) {
            if (void 0 !== u.activeIndex && void 0 !== u.activeType) {
              if (r = u.activeThemeContext, p = u.activeType, z) continue;
              switch (s = [w, ...u.activePath.filter(a => "children" !== a.display)], p) {
                case "page":
                case "menu":
                  q = k.length + u.activeIndex;
                  break;
                case "doc":
                  q = j.length + u.activeIndex
              }
              "frontMatter" in b && "doc" === n && q++
            }
            switch (n) {
              case "page":
              case "menu":
                if (y.children.push(...u.directories), i.push(...u.docsDirectories), u.flatDocsDirectories.length) {
                  let a = function a(b) {
                    for (let c of b) {
                      if (c.route) return c.route;
                      if (c.children) {
                        let b = a(c.children);
                        if (b) return b
                      }
                    }
                  }(u.flatDocsDirectories);
                  a && (y.firstChildRoute = a), k.push(y)
                } else "frontMatter" in y && k.push(y);
                break;
              case "doc":
                x.children.push(...u.docsDirectories), "frontMatter" in w && "children" !== l && j.push(x)
            }
            j.push(...u.flatDocsDirectories), w.children.push(...u.directories)
          } else {
            if (z) continue;
            switch (n) {
              case "page":
              case "menu":
                k.push(y);
                break;
              case "doc":
                "href" in w || j.push(x)
            }
          }
          if (!z) switch ("doc" === n && "children" === l ? x.children && (g.push(...x.children), i.push(...x.children)) : g.push(w), n) {
            case "page":
            case "menu":
              i.push(y);
              break;
            case "doc":
              "children" !== l && i.push(x);
              break;
            case "separator":
              i.push(w)
          }
        }
        return {
          activeType: p,
          activeIndex: q,
          activeThemeContext: r,
          activeMetadata: s.at(-1)?.frontMatter,
          activePath: s,
          directories: g,
          docsDirectories: i.filter(a => a.isUnderCurrentDocsTree),
          flatDocsDirectories: j,
          topLevelNavbarItems: k
        }
      }({
        list: k,
        route: n
      }), f[0] = k, f[1] = n, f[2] = d) : d = f[2];
      let o = d,
        {
          activeThemeContext: p
        } = o,
        q = p.navbar && l,
        r = p.footer && m;
      return f[3] !== i || f[4] !== o || f[5] !== q || f[6] !== r ? (e = (0, b.jsxs)(j.Provider, {
        value: o,
        children: [q, i, r]
      }), f[3] = i, f[4] = o, f[5] = q, f[6] = r, f[7] = e) : e = f[7], e
    }, "useConfig", 0, function() {
      let a, b = (0, c.c)(3),
        d = (0, i.useContext)(j);
      if (!d) throw Error("Missing ConfigContext.Provider");
      let {
        activeThemeContext: e,
        activeType: f
      } = d, g = !e.sidebar || "page" === f;
      return b[0] !== d || b[1] !== g ? (a = {
        normalizePagesResult: d,
        hideSidebar: g
      }, b[0] = d, b[1] = g, b[2] = a) : a = b[2], a
    }], 37985)
  }, 69556, a => {
    let b = (0, a.i(68834).f)(() => ({
      hasMenu: !1
    }));
    a.s(["F", 0, () => b(a => a.hasMenu), "T", 0, a => {
      b.setState(b => {
        let c = "function" == typeof a ? a(b.hasMenu) : a;
        return document.documentElement.classList.toggle("x:max-md:overflow-hidden", c), {
          hasMenu: c
        }
      })
    }])
  }, 68386, a => {
    var b = a.i(71645);
    let c = (0, b.createContext)(null);
    a.s(["ThemeConfigProvider", 0, a => (0, b.createElement)(c.Provider, a), "useThemeConfig", 0, () => (0, b.useContext)(c)])
  }, 55169, a => {
    var b = a.i(71645);
    let c = (0, b.createContext)([]);
    a.s(["TOCProvider", 0, a => (0, b.createElement)(c.Provider, a), "useTOC", 0, () => (0, b.useContext)(c)])
  }, 40587, 83987, a => {
    a.s(["f", () => i], 40587), a.s(["ToggleWordWrapButton", () => g], 83987);
    var b = a.i(43476),
      c = a.i(81933),
      d = a.i(29717),
      e = a.i(7670);

    function f() {
      let a = document.documentElement.dataset;
      "nextraWordWrap" in a ? delete a.nextraWordWrap : a.nextraWordWrap = ""
    }
    a.i(26709), a.i(40493);
    let g = a => {
        let d, e = (0, c.c)(2),
          {
            children: g
          } = a;
        return e[0] !== g ? (d = (0, b.jsx)(i, {
          onClick: f,
          className: "x:md:hidden",
          title: "Toggle word wrap",
          variant: "outline",
          children: g
        }), e[0] = g, e[1] = d) : d = e[1], d
      },
      h = {
        border: (0, e.f)("x:border x:border-gray-300 x:dark:border-neutral-700", "x:contrast-more:border-gray-900 x:contrast-more:dark:border-gray-50")
      },
      i = a => {
        let f, g, i, j, k, l, m = (0, c.c)(12);
        m[0] !== a ? ({
          children: f,
          className: g,
          variant: j,
          ...i
        } = a, m[0] = a, m[1] = f, m[2] = g, m[3] = i, m[4] = j) : (f = m[1], g = m[2], i = m[3], j = m[4]);
        let n = void 0 === j ? "default" : j;
        return m[5] !== g || m[6] !== n ? (k = a => (0, e.f)("x:transition x:cursor-pointer", a.focus && "x:nextra-focus", "outline" === n && [h.border, "x:rounded-md x:p-1.5"], "function" == typeof g ? g(a) : g), m[5] = g, m[6] = n, m[7] = k) : k = m[7], m[8] !== f || m[9] !== i || m[10] !== k ? (l = (0, b.jsx)(d.f, {
          className: k,
          ...i,
          children: f
        }), m[8] = f, m[9] = i, m[10] = k, m[11] = l) : l = m[11], l
      }
  }, 37643, 50231, a => {
    var b = a.i(43476),
      c = a.i(81933),
      d = a.i(7670),
      e = a.i(71645);
    a.s(["f", 0, a => {
      let f, g, h, i, j, k, l, m, n, o = (0, c.c)(24),
        {
          className: p,
          children: q,
          isOpen: r,
          horizontal: s,
          openDuration: t,
          closeDuration: u
        } = a,
        v = void 0 !== s && s,
        w = void 0 === t ? 500 : t,
        x = (0, e.useRef)(null),
        [y] = (0, e.useState)(r),
        z = (0, e.useRef)(0),
        A = (0, e.useRef)(!0);
      o[0] !== v || o[1] !== r || o[2] !== w ? (f = () => {
        let a = z.current,
          b = x.current;
        if (a && (clearTimeout(a), z.current = 0), A.current) return;
        let c = b.children[0];
        v ? (c.style.width = `${c.clientWidth}px`, b.style.width = `${c.clientWidth}px`) : b.style.height = `${c.clientHeight}px`, r ? z.current = window.setTimeout(() => {
          b.style.removeProperty("height")
        }, w) : requestAnimationFrame(() => {
          v ? b.style.width = "0" : b.style.height = "0"
        })
      }, g = [v, r, w], o[0] = v, o[1] = r, o[2] = w, o[3] = f, o[4] = g) : (f = o[3], g = o[4]), (0, e.useEffect)(f, g), o[5] !== v || o[6] !== r ? (h = () => {
        (r || !v) && (A.current = !1)
      }, i = [v, r], o[5] = v, o[6] = r, o[7] = h, o[8] = i) : (h = o[7], i = o[8]), (0, e.useEffect)(h, i), o[9] !== q ? (j = 1 === e.Children.count(q) && q && "object" == typeof q && "type" in q ? q : (0, b.jsx)("div", {
        children: q
      }), o[9] = q, o[10] = j) : j = o[10];
      let B = j,
        C = r ? "x:opacity-100" : "x:opacity-0 x:overflow-hidden";
      o[11] !== p || o[12] !== C ? (k = (0, d.f)("x:transform-gpu x:transition-all x:ease-in-out x:motion-reduce:transition-none", C, p), o[11] = p, o[12] = C, o[13] = k) : k = o[13], o[14] !== v || o[15] !== y ? (l = y || v ? void 0 : {
        height: 0
      }, o[14] = v, o[15] = y, o[16] = l) : l = o[16];
      let D = (r ? w : void 0 === u ? 300 : u) + "ms";
      return o[17] !== l || o[18] !== D ? (m = {
        ...l,
        transitionDuration: D
      }, o[17] = l, o[18] = D, o[19] = m) : m = o[19], o[20] !== B || o[21] !== k || o[22] !== m ? (n = (0, b.jsx)("div", {
        ref: x,
        className: k,
        style: m,
        children: B
      }), o[20] = B, o[21] = k, o[22] = m, o[23] = n) : n = o[23], n
    }], 37643), a.s(["f", 0, function() {
      let [a, b] = (0, e.useState)("");
      return (0, e.useEffect)(() => {
        function a() {
          b(location.hash.replace("#", ""))
        }
        return a(), window.addEventListener("hashchange", a), () => {
          window.removeEventListener("hashchange", a)
        }
      }, []), a
    }], 50231)
  }, 98091, a => {
    let b, c, d, e, f;
    var g = a.i(43476),
      h = a.i(81933),
      i = a.i(29427),
      j = a.i(71330),
      k = a.i(71645),
      l = a.i(74080);

    function m(a, b, c) {
      let d, e = c.initialDeps ?? [];

      function f() {
        var f, g, h, i;
        let j, k;
        c.key && (null == (f = c.debug) ? void 0 : f.call(c)) && (j = Date.now());
        let l = a();
        if (!(l.length !== e.length || l.some((a, b) => e[b] !== a))) return d;
        if (e = l, c.key && (null == (g = c.debug) ? void 0 : g.call(c)) && (k = Date.now()), d = b(...l), c.key && (null == (h = c.debug) ? void 0 : h.call(c))) {
          let a = Math.round((Date.now() - j) * 100) / 100,
            b = Math.round((Date.now() - k) * 100) / 100,
            d = b / 16,
            e = (a, b) => {
              for (a = String(a); a.length < b;) a = " " + a;
              return a
            };
          console.info(`%c⏱ ${e(b,5)} /${e(a,5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0,Math.min(120-120*d,120))}deg 100% 31%);`, null == c ? void 0 : c.key)
        }
        return null == (i = null == c ? void 0 : c.onChange) || i.call(c, d), d
      }
      return f.updateDeps = a => {
        e = a
      }, f
    }

    function n(a, b) {
      if (void 0 !== a) return a;
      throw Error(`Unexpected undefined${b?`: ${b}`:""}`)
    }
    let o = a => a,
      p = a => {
        let b = Math.max(a.startIndex - a.overscan, 0),
          c = Math.min(a.endIndex + a.overscan, a.count - 1),
          d = [];
        for (let a = b; a <= c; a++) d.push(a);
        return d
      },
      q = (a, b) => {
        let c = a.scrollElement;
        if (!c) return;
        let d = a.targetWindow;
        if (!d) return;
        let e = a => {
          let {
            width: c,
            height: d
          } = a;
          b({
            width: Math.round(c),
            height: Math.round(d)
          })
        };
        if (e(c.getBoundingClientRect()), !d.ResizeObserver) return () => {};
        let f = new d.ResizeObserver(b => {
          let d = () => {
            let a = b[0];
            if (null == a ? void 0 : a.borderBoxSize) {
              let b = a.borderBoxSize[0];
              if (b) return void e({
                width: b.inlineSize,
                height: b.blockSize
              })
            }
            e(c.getBoundingClientRect())
          };
          a.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(d) : d()
        });
        return f.observe(c, {
          box: "border-box"
        }), () => {
          f.unobserve(c)
        }
      },
      r = {
        passive: !0
      },
      s = "u" < typeof window || "onscrollend" in window,
      t = (a, b) => {
        var c, d;
        let e, f = a.scrollElement;
        if (!f) return;
        let g = a.targetWindow;
        if (!g) return;
        let h = 0,
          i = a.options.useScrollendEvent && s ? () => void 0 : (c = () => {
            b(h, !1)
          }, d = a.options.isScrollingResetDelay, function(...a) {
            g.clearTimeout(e), e = g.setTimeout(() => c.apply(this, a), d)
          }),
          j = c => () => {
            let {
              horizontal: d,
              isRtl: e
            } = a.options;
            h = d ? f.scrollLeft * (e && -1 || 1) : f.scrollTop, i(), b(h, c)
          },
          k = j(!0),
          l = j(!1);
        l(), f.addEventListener("scroll", k, r);
        let m = a.options.useScrollendEvent && s;
        return m && f.addEventListener("scrollend", l, r), () => {
          f.removeEventListener("scroll", k), m && f.removeEventListener("scrollend", l)
        }
      },
      u = (a, b, c) => {
        if (null == b ? void 0 : b.borderBoxSize) {
          let a = b.borderBoxSize[0];
          if (a) return Math.round(a[c.options.horizontal ? "inlineSize" : "blockSize"])
        }
        return Math.round(a.getBoundingClientRect()[c.options.horizontal ? "width" : "height"])
      },
      v = (a, {
        adjustments: b = 0,
        behavior: c
      }, d) => {
        var e, f;
        null == (f = null == (e = d.scrollElement) ? void 0 : e.scrollTo) || f.call(e, {
          [d.options.horizontal ? "left" : "top"]: a + b,
          behavior: c
        })
      };
    class w {
      constructor(a) {
        let b, c;
        this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollToIndexTimeoutId = null, this.measurementsCache = [], this.itemSizeCache = new Map, this.pendingMeasuredCacheIndexes = [], this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this.elementsCache = new Map, this.observer = (b = null, c = () => b || (this.targetWindow && this.targetWindow.ResizeObserver ? b = new this.targetWindow.ResizeObserver(a => {
          a.forEach(a => {
            let b = () => {
              this._measureElement(a.target, a)
            };
            this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(b) : b()
          })
        }) : null), {
          disconnect: () => {
            var a;
            null == (a = c()) || a.disconnect(), b = null
          },
          observe: a => {
            var b;
            return null == (b = c()) ? void 0 : b.observe(a, {
              box: "border-box"
            })
          },
          unobserve: a => {
            var b;
            return null == (b = c()) ? void 0 : b.unobserve(a)
          }
        }), this.range = null, this.setOptions = a => {
          Object.entries(a).forEach(([b, c]) => {
            void 0 === c && delete a[b]
          }), this.options = {
            debug: !1,
            initialOffset: 0,
            overscan: 1,
            paddingStart: 0,
            paddingEnd: 0,
            scrollPaddingStart: 0,
            scrollPaddingEnd: 0,
            horizontal: !1,
            getItemKey: o,
            rangeExtractor: p,
            onChange: () => {},
            measureElement: u,
            initialRect: {
              width: 0,
              height: 0
            },
            scrollMargin: 0,
            gap: 0,
            indexAttribute: "data-index",
            initialMeasurementsCache: [],
            lanes: 1,
            isScrollingResetDelay: 150,
            enabled: !0,
            isRtl: !1,
            useScrollendEvent: !1,
            useAnimationFrameWithResizeObserver: !1,
            ...a
          }
        }, this.notify = a => {
          var b, c;
          null == (c = (b = this.options).onChange) || c.call(b, this, a)
        }, this.maybeNotify = m(() => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]), a => {
          this.notify(a)
        }, {
          key: !1,
          debug: () => this.options.debug,
          initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]
        }), this.cleanup = () => {
          this.unsubs.filter(Boolean).forEach(a => a()), this.unsubs = [], this.observer.disconnect(), this.scrollElement = null, this.targetWindow = null
        }, this._didMount = () => () => {
          this.cleanup()
        }, this._willUpdate = () => {
          var a;
          let b = this.options.enabled ? this.options.getScrollElement() : null;
          if (this.scrollElement !== b) {
            if (this.cleanup(), !b) return void this.maybeNotify();
            this.scrollElement = b, this.scrollElement && "ownerDocument" in this.scrollElement ? this.targetWindow = this.scrollElement.ownerDocument.defaultView : this.targetWindow = (null == (a = this.scrollElement) ? void 0 : a.window) ?? null, this.elementsCache.forEach(a => {
              this.observer.observe(a)
            }), this._scrollToOffset(this.getScrollOffset(), {
              adjustments: void 0,
              behavior: void 0
            }), this.unsubs.push(this.options.observeElementRect(this, a => {
              this.scrollRect = a, this.maybeNotify()
            })), this.unsubs.push(this.options.observeElementOffset(this, (a, b) => {
              this.scrollAdjustments = 0, this.scrollDirection = b ? this.getScrollOffset() < a ? "forward" : "backward" : null, this.scrollOffset = a, this.isScrolling = b, this.maybeNotify()
            }))
          }
        }, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? ("function" == typeof this.options.initialOffset ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (a, b) => {
          let c = new Map,
            d = new Map;
          for (let e = b - 1; e >= 0; e--) {
            let b = a[e];
            if (c.has(b.lane)) continue;
            let f = d.get(b.lane);
            if (null == f || b.end > f.end ? d.set(b.lane, b) : b.end < f.end && c.set(b.lane, !0), c.size === this.options.lanes) break
          }
          return d.size === this.options.lanes ? Array.from(d.values()).sort((a, b) => a.end === b.end ? a.index - b.index : a.end - b.end)[0] : void 0
        }, this.getMeasurementOptions = m(() => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled], (a, b, c, d, e) => (this.pendingMeasuredCacheIndexes = [], {
          count: a,
          paddingStart: b,
          scrollMargin: c,
          getItemKey: d,
          enabled: e
        }), {
          key: !1
        }), this.getMeasurements = m(() => [this.getMeasurementOptions(), this.itemSizeCache], ({
          count: a,
          paddingStart: b,
          scrollMargin: c,
          getItemKey: d,
          enabled: e
        }, f) => {
          if (!e) return this.measurementsCache = [], this.itemSizeCache.clear(), [];
          0 === this.measurementsCache.length && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach(a => {
            this.itemSizeCache.set(a.key, a.size)
          }));
          let g = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
          this.pendingMeasuredCacheIndexes = [];
          let h = this.measurementsCache.slice(0, g);
          for (let e = g; e < a; e++) {
            let a = d(e),
              g = 1 === this.options.lanes ? h[e - 1] : this.getFurthestMeasurement(h, e),
              i = g ? g.end + this.options.gap : b + c,
              j = f.get(a),
              k = "number" == typeof j ? j : this.options.estimateSize(e),
              l = i + k,
              m = g ? g.lane : e % this.options.lanes;
            h[e] = {
              index: e,
              start: i,
              size: k,
              end: l,
              key: a,
              lane: m
            }
          }
          return this.measurementsCache = h, h
        }, {
          key: !1,
          debug: () => this.options.debug
        }), this.calculateRange = m(() => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes], (a, b, c, d) => this.range = a.length > 0 && b > 0 ? function({
          measurements: a,
          outerSize: b,
          scrollOffset: c,
          lanes: d
        }) {
          let e = a.length - 1;
          if (a.length <= d) return {
            startIndex: 0,
            endIndex: e
          };
          let f = x(0, e, b => a[b].start, c),
            g = f;
          if (1 === d)
            for (; g < e && a[g].end < c + b;) g++;
          else if (d > 1) {
            let h = Array(d).fill(0);
            for (; g < e && h.some(a => a < c + b);) {
              let b = a[g];
              h[b.lane] = b.end, g++
            }
            let i = Array(d).fill(c + b);
            for (; f > 0 && i.some(a => a >= c);) {
              let b = a[f];
              i[b.lane] = b.start, f--
            }
            f = Math.max(0, f - f % d), g = Math.min(e, g + (d - 1 - g % d))
          }
          return {
            startIndex: f,
            endIndex: g
          }
        }({
          measurements: a,
          outerSize: b,
          scrollOffset: c,
          lanes: d
        }) : null, {
          key: !1,
          debug: () => this.options.debug
        }), this.getVirtualIndexes = m(() => {
          let a = null,
            b = null,
            c = this.calculateRange();
          return c && (a = c.startIndex, b = c.endIndex), this.maybeNotify.updateDeps([this.isScrolling, a, b]), [this.options.rangeExtractor, this.options.overscan, this.options.count, a, b]
        }, (a, b, c, d, e) => null === d || null === e ? [] : a({
          startIndex: d,
          endIndex: e,
          overscan: b,
          count: c
        }), {
          key: !1,
          debug: () => this.options.debug
        }), this.indexFromElement = a => {
          let b = this.options.indexAttribute,
            c = a.getAttribute(b);
          return c ? parseInt(c, 10) : (console.warn(`Missing attribute name '${b}={index}' on measured element.`), -1)
        }, this._measureElement = (a, b) => {
          let c = this.indexFromElement(a),
            d = this.measurementsCache[c];
          if (!d) return;
          let e = d.key,
            f = this.elementsCache.get(e);
          f !== a && (f && this.observer.unobserve(f), this.observer.observe(a), this.elementsCache.set(e, a)), a.isConnected && this.resizeItem(c, this.options.measureElement(a, b, this))
        }, this.resizeItem = (a, b) => {
          let c = this.measurementsCache[a];
          if (!c) return;
          let d = b - (this.itemSizeCache.get(c.key) ?? c.size);
          0 !== d && ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange ? this.shouldAdjustScrollPositionOnItemSizeChange(c, d, this) : c.start < this.getScrollOffset() + this.scrollAdjustments) && this._scrollToOffset(this.getScrollOffset(), {
            adjustments: this.scrollAdjustments += d,
            behavior: void 0
          }), this.pendingMeasuredCacheIndexes.push(c.index), this.itemSizeCache = new Map(this.itemSizeCache.set(c.key, b)), this.notify(!1))
        }, this.measureElement = a => {
          a ? this._measureElement(a, void 0) : this.elementsCache.forEach((a, b) => {
            a.isConnected || (this.observer.unobserve(a), this.elementsCache.delete(b))
          })
        }, this.getVirtualItems = m(() => [this.getVirtualIndexes(), this.getMeasurements()], (a, b) => {
          let c = [];
          for (let d = 0, e = a.length; d < e; d++) {
            let e = b[a[d]];
            c.push(e)
          }
          return c
        }, {
          key: !1,
          debug: () => this.options.debug
        }), this.getVirtualItemForOffset = a => {
          let b = this.getMeasurements();
          if (0 !== b.length) return n(b[x(0, b.length - 1, a => n(b[a]).start, a)])
        }, this.getOffsetForAlignment = (a, b, c = 0) => {
          let d = this.getSize(),
            e = this.getScrollOffset();
          "auto" === b && (b = a >= e + d ? "end" : "start"), "center" === b ? a += (c - d) / 2 : "end" === b && (a -= d);
          let f = this.options.horizontal ? "scrollWidth" : "scrollHeight";
          return Math.max(Math.min((this.scrollElement ? "document" in this.scrollElement ? this.scrollElement.document.documentElement[f] : this.scrollElement[f] : 0) - d, a), 0)
        }, this.getOffsetForIndex = (a, b = "auto") => {
          a = Math.max(0, Math.min(a, this.options.count - 1));
          let c = this.measurementsCache[a];
          if (!c) return;
          let d = this.getSize(),
            e = this.getScrollOffset();
          if ("auto" === b)
            if (c.end >= e + d - this.options.scrollPaddingEnd) b = "end";
            else {
              if (!(c.start <= e + this.options.scrollPaddingStart)) return [e, b];
              b = "start"
            } let f = "end" === b ? c.end + this.options.scrollPaddingEnd : c.start - this.options.scrollPaddingStart;
          return [this.getOffsetForAlignment(f, b, c.size), b]
        }, this.isDynamicMode = () => this.elementsCache.size > 0, this.cancelScrollToIndex = () => {
          null !== this.scrollToIndexTimeoutId && this.targetWindow && (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), this.scrollToIndexTimeoutId = null)
        }, this.scrollToOffset = (a, {
          align: b = "start",
          behavior: c
        } = {}) => {
          this.cancelScrollToIndex(), "smooth" === c && this.isDynamicMode() && console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."), this._scrollToOffset(this.getOffsetForAlignment(a, b), {
            adjustments: void 0,
            behavior: c
          })
        }, this.scrollToIndex = (a, {
          align: b = "auto",
          behavior: c
        } = {}) => {
          a = Math.max(0, Math.min(a, this.options.count - 1)), this.cancelScrollToIndex(), "smooth" === c && this.isDynamicMode() && console.warn("The `smooth` scroll behavior is not fully supported with dynamic size.");
          let d = this.getOffsetForIndex(a, b);
          if (!d) return;
          let [e, f] = d;
          this._scrollToOffset(e, {
            adjustments: void 0,
            behavior: c
          }), "smooth" !== c && this.isDynamicMode() && this.targetWindow && (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
            if (this.scrollToIndexTimeoutId = null, this.elementsCache.has(this.options.getItemKey(a))) {
              let [b] = n(this.getOffsetForIndex(a, f));
              1 > Math.abs(b - this.getScrollOffset()) || this.scrollToIndex(a, {
                align: f,
                behavior: c
              })
            } else this.scrollToIndex(a, {
              align: f,
              behavior: c
            })
          }))
        }, this.scrollBy = (a, {
          behavior: b
        } = {}) => {
          this.cancelScrollToIndex(), "smooth" === b && this.isDynamicMode() && console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."), this._scrollToOffset(this.getScrollOffset() + a, {
            adjustments: void 0,
            behavior: b
          })
        }, this.getTotalSize = () => {
          var a;
          let b, c = this.getMeasurements();
          if (0 === c.length) b = this.options.paddingStart;
          else if (1 === this.options.lanes) b = (null == (a = c[c.length - 1]) ? void 0 : a.end) ?? 0;
          else {
            let a = Array(this.options.lanes).fill(null),
              d = c.length - 1;
            for (; d > 0 && a.some(a => null === a);) {
              let b = c[d];
              null === a[b.lane] && (a[b.lane] = b.end), d--
            }
            b = Math.max(...a.filter(a => null !== a))
          }
          return Math.max(b - this.options.scrollMargin + this.options.paddingEnd, 0)
        }, this._scrollToOffset = (a, {
          adjustments: b,
          behavior: c
        }) => {
          this.options.scrollToFn(a, {
            behavior: c,
            adjustments: b
          }, this)
        }, this.measure = () => {
          this.itemSizeCache = new Map, this.notify(!1)
        }, this.setOptions(a)
      }
    }
    let x = (a, b, c, d) => {
        for (; a <= b;) {
          let e = (a + b) / 2 | 0,
            f = c(e);
          if (f < d) a = e + 1;
          else {
            if (!(f > d)) return e;
            b = e - 1
          }
        }
        return a > 0 ? a - 1 : 0
      },
      y = "u" > typeof document ? k.useLayoutEffect : k.useEffect;
    var z = a.i(94487),
      A = a.i(36289),
      B = a.i(3269),
      C = a.i(14520),
      D = a.i(46725),
      E = a.i(92704),
      F = a.i(14189),
      G = a.i(84653),
      H = a.i(35696),
      I = a.i(41444),
      J = a.i(77891),
      K = a.i(52744),
      L = a.i(5083);

    function M(a) {
      var b, c, d;
      let e, f = (0, k.useRef)({
        value: "",
        selectionStart: null,
        selectionEnd: null
      });
      return b = a, c = "blur", d = a => {
        let b = a.target;
        b instanceof HTMLInputElement && (f.current = {
          value: b.value,
          selectionStart: b.selectionStart,
          selectionEnd: b.selectionEnd
        })
      }, e = (0, I.f)(d), (0, k.useEffect)(() => {
        function a(a) {
          e.current(a)
        }
        return (b = null != b ? b : window).addEventListener(c, a, void 0), () => b.removeEventListener(c, a, void 0)
      }, [b, c, void 0]), (0, F.f)(() => {
        if (document.activeElement !== a && a instanceof HTMLInputElement && a.isConnected) {
          if (a.focus({
              preventScroll: !0
            }), a.value !== f.current.value) a.setSelectionRange(a.value.length, a.value.length);
          else {
            let {
              selectionStart: b,
              selectionEnd: c
            } = f.current;
            null !== b && null !== c && a.setSelectionRange(b, c)
          }
          f.current = {
            value: "",
            selectionStart: null,
            selectionEnd: null
          }
        }
      })
    }
    var N = a.i(44279),
      O = a.i(1852),
      P = a.i(94316),
      Q = a.i(71616),
      R = a.i(83733),
      S = a.i(40143);

    function T(a, b) {
      let c = (0, k.useRef)([]),
        d = (0, F.f)(a);
      (0, k.useEffect)(() => {
        let a = [...c.current];
        for (let [e, f] of b.entries())
          if (c.current[e] !== f) {
            let e = d(b, a);
            return c.current = b, e
          }
      }, [d, ...b])
    }
    var U = a.i(1893),
      V = a.i(19751),
      W = a.i(40721),
      X = a.i(4016),
      Y = a.i(42803),
      Z = a.i(33137),
      $ = a.i(52265);
    let _ = [];

    function aa() {
      "loading" !== document.readyState && ((() => {
        function a(a) {
          if (!(a.target instanceof HTMLElement) || a.target === document.body || _[0] === a.target) return;
          let b = a.target;
          b = b.closest($.a), _.unshift(null != b ? b : a.target), (_ = _.filter(a => null != a && a.isConnected)).splice(10)
        }
        window.addEventListener("click", a, {
          capture: !0
        }), window.addEventListener("mousedown", a, {
          capture: !0
        }), window.addEventListener("focus", a, {
          capture: !0
        }), document.body.addEventListener("click", a, {
          capture: !0
        }), document.body.addEventListener("mousedown", a, {
          capture: !0
        }), document.body.addEventListener("focus", a, {
          capture: !0
        })
      })(), document.removeEventListener("DOMContentLoaded", aa))
    }
    "u" > typeof window && "u" > typeof document && (document.addEventListener("DOMContentLoaded", aa), aa());
    var ab = a.i(33538),
      ac = a.i(65659),
      ad = a.i(44508),
      ae = a.i(97701),
      af = a.i(9507),
      ag = a.i(20),
      ah = a.i(35889),
      ai = a.i(98348),
      aj = a.i(22678),
      ak = ((b = ak || {})[b.Left = 0] = "Left", b[b.Right = 2] = "Right", b),
      al = a.i(35307),
      am = ((c = am || {})[c.Open = 0] = "Open", c[c.Closed = 1] = "Closed", c),
      an = ((d = an || {})[d.Single = 0] = "Single", d[d.Multi = 1] = "Multi", d),
      ao = ((e = ao || {})[e.Pointer = 0] = "Pointer", e[e.Focus = 1] = "Focus", e[e.Other = 2] = "Other", e),
      ap = ((f = ap || {})[f.OpenCombobox = 0] = "OpenCombobox", f[f.CloseCombobox = 1] = "CloseCombobox", f[f.GoToOption = 2] = "GoToOption", f[f.SetTyping = 3] = "SetTyping", f[f.RegisterOption = 4] = "RegisterOption", f[f.UnregisterOption = 5] = "UnregisterOption", f[f.SetActivationTrigger = 6] = "SetActivationTrigger", f[f.UpdateVirtualConfiguration = 7] = "UpdateVirtualConfiguration", f[f.SetInputElement = 8] = "SetInputElement", f[f.SetButtonElement = 9] = "SetButtonElement", f[f.SetOptionsElement = 10] = "SetOptionsElement", f);

    function aq(a, b = a => a) {
      let c = null !== a.activeOptionIndex ? a.options[a.activeOptionIndex] : null,
        d = b(a.options.slice()),
        e = d.length > 0 && null !== d[0].dataRef.current.order ? d.sort((a, b) => a.dataRef.current.order - b.dataRef.current.order) : (0, $.T)(d, a => a.dataRef.current.domRef.current),
        f = c ? e.indexOf(c) : null;
      return -1 === f && (f = null), {
        options: e,
        activeOptionIndex: f
      }
    }
    let ar = {
        1(a) {
          var b;
          return null != (b = a.dataRef.current) && b.disabled || 1 === a.comboboxState ? a : {
            ...a,
            activeOptionIndex: null,
            comboboxState: 1,
            isTyping: !1,
            activationTrigger: 2,
            __demoMode: !1
          }
        },
        0(a) {
          var b, c;
          if (null != (b = a.dataRef.current) && b.disabled || 0 === a.comboboxState) return a;
          if (null != (c = a.dataRef.current) && c.value) {
            let b = a.dataRef.current.calculateIndex(a.dataRef.current.value);
            if (-1 !== b) return {
              ...a,
              activeOptionIndex: b,
              comboboxState: 0,
              __demoMode: !1
            }
          }
          return {
            ...a,
            comboboxState: 0,
            __demoMode: !1
          }
        },
        3: (a, b) => a.isTyping === b.isTyping ? a : {
          ...a,
          isTyping: b.isTyping
        },
        2(a, b) {
          var c, d, e, f;
          if (null != (c = a.dataRef.current) && c.disabled || a.optionsElement && !(null != (d = a.dataRef.current) && d.optionsPropsRef.current.static) && 1 === a.comboboxState) return a;
          if (a.virtual) {
            let {
              options: c,
              disabled: d
            } = a.virtual, f = b.focus === ac.b.Specific ? b.idx : (0, ac.j)(b, {
              resolveItems: () => c,
              resolveActiveIndex: () => {
                var b, e;
                return null != (e = null != (b = a.activeOptionIndex) ? b : c.findIndex(a => !d(a))) ? e : null
              },
              resolveDisabled: d,
              resolveId() {
                throw Error("Function not implemented.")
              }
            }), g = null != (e = b.trigger) ? e : 2;
            return a.activeOptionIndex === f && a.activationTrigger === g ? a : {
              ...a,
              activeOptionIndex: f,
              activationTrigger: g,
              isTyping: !1,
              __demoMode: !1
            }
          }
          let g = aq(a);
          if (null === g.activeOptionIndex) {
            let a = g.options.findIndex(a => !a.dataRef.current.disabled); - 1 !== a && (g.activeOptionIndex = a)
          }
          let h = b.focus === ac.b.Specific ? b.idx : (0, ac.j)(b, {
              resolveItems: () => g.options,
              resolveActiveIndex: () => g.activeOptionIndex,
              resolveId: a => a.id,
              resolveDisabled: a => a.dataRef.current.disabled
            }),
            i = null != (f = b.trigger) ? f : 2;
          return a.activeOptionIndex === h && a.activationTrigger === i ? a : {
            ...a,
            ...g,
            isTyping: !1,
            activeOptionIndex: h,
            activationTrigger: i,
            __demoMode: !1
          }
        },
        4: (a, b) => {
          var c, d, e;
          if (null != (c = a.dataRef.current) && c.virtual) return {
            ...a,
            options: [...a.options, b.payload]
          };
          let f = b.payload,
            g = aq(a, a => (a.push(f), a));
          null === a.activeOptionIndex && null != (d = a.dataRef.current) && d.isSelected(b.payload.dataRef.current.value) && (g.activeOptionIndex = g.options.indexOf(f));
          let h = {
            ...a,
            ...g,
            activationTrigger: 2
          };
          return null != (e = a.dataRef.current) && e.__demoMode && void 0 === a.dataRef.current.value && (h.activeOptionIndex = 0), h
        },
        5: (a, b) => {
          var c;
          if (null != (c = a.dataRef.current) && c.virtual) return {
            ...a,
            options: a.options.filter(a => a.id !== b.id)
          };
          let d = aq(a, a => {
            let c = a.findIndex(a => a.id === b.id);
            return -1 !== c && a.splice(c, 1), a
          });
          return {
            ...a,
            ...d,
            activationTrigger: 2
          }
        },
        6: (a, b) => a.activationTrigger === b.trigger ? a : {
          ...a,
          activationTrigger: b.trigger
        },
        7: (a, b) => {
          var c, d;
          if (null === a.virtual) return {
            ...a,
            virtual: {
              options: b.options,
              disabled: null != (c = b.disabled) ? c : () => !1
            }
          };
          if (a.virtual.options === b.options && a.virtual.disabled === b.disabled) return a;
          let e = a.activeOptionIndex;
          if (null !== a.activeOptionIndex) {
            let c = b.options.indexOf(a.virtual.options[a.activeOptionIndex]);
            e = -1 !== c ? c : null
          }
          return {
            ...a,
            activeOptionIndex: e,
            virtual: {
              options: b.options,
              disabled: null != (d = b.disabled) ? d : () => !1
            }
          }
        },
        8: (a, b) => a.inputElement === b.element ? a : {
          ...a,
          inputElement: b.element
        },
        9: (a, b) => a.buttonElement === b.element ? a : {
          ...a,
          buttonElement: b.element
        },
        10: (a, b) => a.optionsElement === b.element ? a : {
          ...a,
          optionsElement: b.element
        }
      },
      as = (0, k.createContext)(null);

    function at(a) {
      let b = (0, k.useContext)(as);
      if (null === b) {
        let b = Error(`<${a} /> is missing a parent <Combobox /> component.`);
        throw Error.captureStackTrace && Error.captureStackTrace(b, at), b
      }
      return b
    }
    as.displayName = "ComboboxActionsContext";
    let au = (0, k.createContext)(null);

    function av(a) {
      let b = ax("VirtualProvider"),
        {
          options: c
        } = b.virtual,
        [d, e] = (0, k.useMemo)(() => {
          let a = b.optionsElement;
          if (!a) return [0, 0];
          let c = window.getComputedStyle(a);
          return [parseFloat(c.paddingBlockStart || c.paddingTop), parseFloat(c.paddingBlockEnd || c.paddingBottom)]
        }, [b.optionsElement]),
        f = function(a) {
          let b = k.useReducer(() => ({}), {})[1],
            c = {
              ...a,
              onChange: (c, d) => {
                var e;
                d ? (0, l.flushSync)(b) : b(), null == (e = a.onChange) || e.call(a, c, d)
              }
            },
            [d] = k.useState(() => new w(c));
          return d.setOptions(c), y(() => d._didMount(), []), y(() => d._willUpdate()), d
        }({
          observeElementRect: q,
          observeElementOffset: t,
          scrollToFn: v,
          ...{
            enabled: 0 !== c.length,
            scrollPaddingStart: d,
            scrollPaddingEnd: e,
            count: c.length,
            estimateSize: () => 40,
            getScrollElement: () => b.optionsElement,
            overscan: 12
          }
        }),
        [g, h] = (0, k.useState)(0);
      (0, H.f)(() => {
        h(a => a + 1)
      }, [c]);
      let i = f.getVirtualItems();
      return 0 === i.length ? null : k.default.createElement(au.Provider, {
        value: f
      }, k.default.createElement("div", {
        style: {
          position: "relative",
          width: "100%",
          height: `${f.getTotalSize()}px`
        },
        ref: a => {
          a && 0 !== b.activationTrigger && null !== b.activeOptionIndex && c.length > b.activeOptionIndex && f.scrollToIndex(b.activeOptionIndex)
        }
      }, i.map(b => {
        var d;
        return k.default.createElement(k.Fragment, {
          key: b.key
        }, k.default.cloneElement(null == (d = a.children) ? void 0 : d.call(a, {
          ...a.slot,
          option: c[b.index]
        }), {
          key: `${g}-${b.key}`,
          "data-index": b.index,
          "aria-setsize": c.length,
          "aria-posinset": b.index + 1,
          style: {
            position: "absolute",
            top: 0,
            left: 0,
            transform: `translateY(${b.start}px)`,
            overflowAnchor: "none"
          }
        }))
      })))
    }
    let aw = (0, k.createContext)(null);

    function ax(a) {
      let b = (0, k.useContext)(aw);
      if (null === b) {
        let b = Error(`<${a} /> is missing a parent <Combobox /> component.`);
        throw Error.captureStackTrace && Error.captureStackTrace(b, ax), b
      }
      return b
    }

    function ay(a, b) {
      return (0, ae.f)(b.type, ar, a, b)
    }
    aw.displayName = "ComboboxDataContext";
    let az = k.Fragment,
      aA = ag.J.RenderStrategy | ag.J.Static,
      aB = (0, ag.t)(function(a, b) {
        var c, d;
        let e = (0, U.f)(),
          {
            value: f,
            defaultValue: g,
            onChange: h,
            form: i,
            name: j,
            by: l,
            disabled: m = e || !1,
            onClose: n,
            __demoMode: o = !1,
            multiple: p = !1,
            immediate: q = !1,
            virtual: r = null,
            nullable: s,
            ...t
          } = a,
          u = (0, C.f)(g),
          [v = p ? [] : void 0, w] = (0, B.f)(f, h, u),
          [x, y] = (0, k.useReducer)(ay, {
            dataRef: (0, k.createRef)(),
            comboboxState: +!o,
            isTyping: !1,
            options: [],
            virtual: r ? {
              options: r.options,
              disabled: null != (c = r.disabled) ? c : () => !1
            } : null,
            activeOptionIndex: null,
            activationTrigger: 2,
            inputElement: null,
            buttonElement: null,
            optionsElement: null,
            __demoMode: o
          }),
          z = (0, k.useRef)(!1),
          D = (0, k.useRef)({
            static: !1,
            hold: !1
          }),
          E = (0, A.f)(l),
          G = (0, F.f)(a => r ? null === l ? r.options.indexOf(a) : r.options.findIndex(b => E(b, a)) : x.options.findIndex(b => E(b.dataRef.current.value, a))),
          I = (0, k.useCallback)(a => (0, ae.f)(L.mode, {
            1: () => v.some(b => E(b, a)),
            0: () => E(v, a)
          }), [v]),
          J = (0, F.f)(a => x.activeOptionIndex === G(a)),
          L = (0, k.useMemo)(() => ({
            ...x,
            immediate: q,
            optionsPropsRef: D,
            value: v,
            defaultValue: u,
            disabled: m,
            mode: +!!p,
            virtual: r ? x.virtual : null,
            get activeOptionIndex() {
              if (z.current && null === x.activeOptionIndex && (r ? r.options.length > 0 : x.options.length > 0)) {
                if (r) {
                  let a = r.options.findIndex(a => {
                    var b, c;
                    return !(null != (c = null == (b = r.disabled) ? void 0 : b.call(r, a)) && c)
                  });
                  if (-1 !== a) return a
                }
                let a = x.options.findIndex(a => !a.dataRef.current.disabled);
                if (-1 !== a) return a
              }
              return x.activeOptionIndex
            },
            calculateIndex: G,
            compare: E,
            isSelected: I,
            isActive: J
          }), [v, u, m, p, o, x, r]);
        (0, H.f)(() => {
          var a;
          r && y({
            type: 7,
            options: r.options,
            disabled: null != (a = r.disabled) ? a : null
          })
        }, [r, null == r ? void 0 : r.options, null == r ? void 0 : r.disabled]), (0, H.f)(() => {
          x.dataRef.current = L
        }, [L]);
        let M = 0 === L.comboboxState;
        (0, K.f)(M, [L.buttonElement, L.inputElement, L.optionsElement], () => ab.closeCombobox());
        let N = (0, k.useMemo)(() => {
            var a, b, c;
            return {
              open: 0 === L.comboboxState,
              disabled: m,
              activeIndex: L.activeOptionIndex,
              activeOption: null === L.activeOptionIndex ? null : L.virtual ? L.virtual.options[null != (a = L.activeOptionIndex) ? a : 0] : null != (c = null == (b = L.options[L.activeOptionIndex]) ? void 0 : b.dataRef.current.value) ? c : null,
              value: v
            }
          }, [L, m, v]),
          O = (0, F.f)(() => {
            if (null !== L.activeOptionIndex) {
              if (ab.setIsTyping(!1), L.virtual) X(L.virtual.options[L.activeOptionIndex]);
              else {
                let {
                  dataRef: a
                } = L.options[L.activeOptionIndex];
                X(a.current.value)
              }
              ab.goToOption(ac.b.Specific, L.activeOptionIndex)
            }
          }),
          P = (0, F.f)(() => {
            y({
              type: 0
            }), z.current = !0
          }),
          Q = (0, F.f)(() => {
            y({
              type: 1
            }), z.current = !1, null == n || n()
          }),
          R = (0, F.f)(a => {
            y({
              type: 3,
              isTyping: a
            })
          }),
          S = (0, F.f)((a, b, c) => (z.current = !1, a === ac.b.Specific ? y({
            type: 2,
            focus: ac.b.Specific,
            idx: b,
            trigger: c
          }) : y({
            type: 2,
            focus: a,
            trigger: c
          }))),
          T = (0, F.f)((a, b) => (y({
            type: 4,
            payload: {
              id: a,
              dataRef: b
            }
          }), () => {
            L.isActive(b.current.value) && (z.current = !0), y({
              type: 5,
              id: a
            })
          })),
          X = (0, F.f)(a => (0, ae.f)(L.mode, {
            0: () => null == w ? void 0 : w(a),
            1() {
              let b = L.value.slice(),
                c = b.findIndex(b => E(b, a));
              return -1 === c ? b.push(a) : b.splice(c, 1), null == w ? void 0 : w(b)
            }
          })),
          Y = (0, F.f)(a => {
            y({
              type: 6,
              trigger: a
            })
          }),
          $ = (0, F.f)(a => {
            y({
              type: 8,
              element: a
            })
          }),
          _ = (0, F.f)(a => {
            y({
              type: 9,
              element: a
            })
          }),
          aa = (0, F.f)(a => {
            y({
              type: 10,
              element: a
            })
          }),
          ab = (0, k.useMemo)(() => ({
            onChange: X,
            registerOption: T,
            goToOption: S,
            setIsTyping: R,
            closeCombobox: Q,
            openCombobox: P,
            setActivationTrigger: Y,
            selectActiveOption: O,
            setInputElement: $,
            setButtonElement: _,
            setOptionsElement: aa
          }), []),
          [ad, af] = (0, aj.m)(),
          ah = (0, k.useCallback)(() => {
            if (void 0 !== u) return null == w ? void 0 : w(u)
          }, [w, u]),
          ai = (0, ag.n)();
        return k.default.createElement(af, {
          value: ad,
          props: {
            htmlFor: null == (d = L.inputElement) ? void 0 : d.id
          },
          slot: {
            open: 0 === L.comboboxState,
            disabled: m
          }
        }, k.default.createElement(V.j, null, k.default.createElement(as.Provider, {
          value: ab
        }, k.default.createElement(aw.Provider, {
          value: L
        }, k.default.createElement(Z.z, {
          value: (0, ae.f)(L.comboboxState, {
            0: Z.A.Open,
            1: Z.A.Closed
          })
        }, null != j && k.default.createElement(W.f, {
          disabled: m,
          data: null != v ? {
            [j]: v
          } : {},
          form: i,
          onReset: ah
        }), ai({
          ourProps: null === b ? {} : {
            ref: b
          },
          theirProps: t,
          slot: N,
          defaultTag: az,
          name: "Combobox"
        }))))))
      }),
      aC = (0, ag.t)(function(a, b) {
        var c;
        let d = ax("Combobox.Button"),
          e = at("Combobox.Button"),
          f = (0, P.V)(b, e.setButtonElement),
          g = (0, k.useId)(),
          {
            id: h = `headlessui-combobox-button-${g}`,
            disabled: m = d.disabled || !1,
            autoFocus: n = !1,
            ...o
          } = a,
          p = M(d.inputElement),
          q = (0, F.f)(a => {
            switch (a.key) {
              case ai.f.Space:
              case ai.f.Enter:
                a.preventDefault(), a.stopPropagation(), 1 === d.comboboxState && (0, l.flushSync)(() => e.openCombobox()), p();
                return;
              case ai.f.ArrowDown:
                a.preventDefault(), a.stopPropagation(), 1 === d.comboboxState && ((0, l.flushSync)(() => e.openCombobox()), d.value || e.goToOption(ac.b.First)), p();
                return;
              case ai.f.ArrowUp:
                a.preventDefault(), a.stopPropagation(), 1 === d.comboboxState && ((0, l.flushSync)(() => e.openCombobox()), d.value || e.goToOption(ac.b.Last)), p();
                return;
              case ai.f.Escape:
                if (0 !== d.comboboxState) return;
                a.preventDefault(), d.optionsElement && !d.optionsPropsRef.current.static && a.stopPropagation(), (0, l.flushSync)(() => e.closeCombobox()), p();
                return;
              default:
                return
            }
          }),
          r = (0, F.f)(a => {
            a.preventDefault(), (0, ab.f)(a.currentTarget) || (a.button === ak.Left && (0 === d.comboboxState ? e.closeCombobox() : e.openCombobox()), p())
          }),
          s = (0, aj.I)([h]),
          {
            isFocusVisible: t,
            focusProps: u
          } = (0, i.f)({
            autoFocus: n
          }),
          {
            isHovered: v,
            hoverProps: w
          } = (0, j.f)({
            isDisabled: m
          }),
          {
            pressed: x,
            pressProps: y
          } = (0, z.f)({
            disabled: m
          }),
          A = (0, k.useMemo)(() => ({
            open: 0 === d.comboboxState,
            active: x || 0 === d.comboboxState,
            disabled: m,
            value: d.value,
            hover: v,
            focus: t
          }), [d, v, t, x, m]),
          B = (0, ag.w)({
            ref: f,
            id: h,
            type: (0, N.f)(a, d.buttonElement),
            tabIndex: -1,
            "aria-haspopup": "listbox",
            "aria-controls": null == (c = d.optionsElement) ? void 0 : c.id,
            "aria-expanded": 0 === d.comboboxState,
            "aria-labelledby": s,
            disabled: m || void 0,
            autoFocus: n,
            onMouseDown: r,
            onKeyDown: q
          }, u, w, y);
        return (0, ag.n)()({
          ourProps: B,
          theirProps: o,
          slot: A,
          defaultTag: "button",
          name: "Combobox.Button"
        })
      }),
      aD = (0, ag.t)(function(a, b) {
        var c, d, e, f, g;
        let h = ax("Combobox.Input"),
          m = at("Combobox.Input"),
          n = (0, k.useId)(),
          o = (0, Y.f)(),
          {
            id: p = o || `headlessui-combobox-input-${n}`,
            onChange: q,
            displayValue: r,
            disabled: s = h.disabled || !1,
            autoFocus: t = !1,
            type: u = "text",
            ...v
          } = a,
          w = (0, k.useRef)(null),
          x = (0, P.V)(w, b, (0, V.$)(), m.setInputElement),
          y = (0, L.f)(h.inputElement),
          z = (0, D.f)(),
          A = (0, F.f)(() => {
            m.onChange(null), h.optionsElement && (h.optionsElement.scrollTop = 0), m.goToOption(ac.b.Nothing)
          });
        T(([a, b], [c, d]) => {
          if (h.isTyping) return;
          let e = w.current;
          e && ((0 === d && 1 === b || a !== c) && (e.value = a), requestAnimationFrame(() => {
            if (h.isTyping || !e || (null == y ? void 0 : y.activeElement) !== e) return;
            let {
              selectionStart: a,
              selectionEnd: b
            } = e;
            0 === Math.abs((null != b ? b : 0) - (null != a ? a : 0)) && 0 === a && e.setSelectionRange(e.value.length, e.value.length)
          }))
        }, [(0, k.useMemo)(() => {
          var a;
          return "function" == typeof r && void 0 !== h.value ? null != (a = r(h.value)) ? a : "" : "string" == typeof h.value ? h.value : ""
        }, [h.value, r]), h.comboboxState, y, h.isTyping]), T(([a], [b]) => {
          if (0 === a && 1 === b) {
            if (h.isTyping) return;
            let a = w.current;
            if (!a) return;
            let b = a.value,
              {
                selectionStart: c,
                selectionEnd: d,
                selectionDirection: e
              } = a;
            a.value = "", a.value = b, null !== e ? a.setSelectionRange(c, d, e) : a.setSelectionRange(c, d)
          }
        }, [h.comboboxState]);
        let B = (0, k.useRef)(!1),
          C = (0, F.f)(() => {
            B.current = !0
          }),
          E = (0, F.f)(() => {
            z.nextFrame(() => {
              B.current = !1
            })
          }),
          G = (0, F.f)(a => {
            switch (m.setIsTyping(!0), a.key) {
              case ai.f.Enter:
                if (0 !== h.comboboxState || B.current) return;
                if (a.preventDefault(), a.stopPropagation(), null === h.activeOptionIndex) return void m.closeCombobox();
                m.selectActiveOption(), 0 === h.mode && m.closeCombobox();
                break;
              case ai.f.ArrowDown:
                return a.preventDefault(), a.stopPropagation(), (0, ae.f)(h.comboboxState, {
                  0: () => m.goToOption(ac.b.Next),
                  1: () => m.openCombobox()
                });
              case ai.f.ArrowUp:
                return a.preventDefault(), a.stopPropagation(), (0, ae.f)(h.comboboxState, {
                  0: () => m.goToOption(ac.b.Previous),
                  1: () => {
                    (0, l.flushSync)(() => m.openCombobox()), h.value || m.goToOption(ac.b.Last)
                  }
                });
              case ai.f.Home:
                if (a.shiftKey) break;
                return a.preventDefault(), a.stopPropagation(), m.goToOption(ac.b.First);
              case ai.f.PageUp:
                return a.preventDefault(), a.stopPropagation(), m.goToOption(ac.b.First);
              case ai.f.End:
                if (a.shiftKey) break;
                return a.preventDefault(), a.stopPropagation(), m.goToOption(ac.b.Last);
              case ai.f.PageDown:
                return a.preventDefault(), a.stopPropagation(), m.goToOption(ac.b.Last);
              case ai.f.Escape:
                return 0 !== h.comboboxState ? void 0 : (a.preventDefault(), h.optionsElement && !h.optionsPropsRef.current.static && a.stopPropagation(), 0 === h.mode && null === h.value && A(), m.closeCombobox());
              case ai.f.Tab:
                if (0 !== h.comboboxState) return;
                0 === h.mode && 1 !== h.activationTrigger && m.selectActiveOption(), m.closeCombobox()
            }
          }),
          H = (0, F.f)(a => {
            null == q || q(a), 0 === h.mode && "" === a.target.value && A(), m.openCombobox()
          }),
          I = (0, F.f)(a => {
            var b, c, d;
            let e = null != (b = a.relatedTarget) ? b : _.find(b => b !== a.currentTarget);
            if (!(null != (c = h.optionsElement) && c.contains(e)) && !(null != (d = h.buttonElement) && d.contains(e)) && 0 === h.comboboxState) return a.preventDefault(), 0 === h.mode && null === h.value && A(), m.closeCombobox()
          }),
          J = (0, F.f)(a => {
            var b, c, d;
            let e = null != (b = a.relatedTarget) ? b : _.find(b => b !== a.currentTarget);
            null != (c = h.buttonElement) && c.contains(e) || null != (d = h.optionsElement) && d.contains(e) || h.disabled || h.immediate && 0 !== h.comboboxState && z.microTask(() => {
              (0, l.flushSync)(() => m.openCombobox()), m.setActivationTrigger(1)
            })
          }),
          K = (0, aj.I)(),
          M = (0, ah.A)(),
          {
            isFocused: N,
            focusProps: O
          } = (0, i.f)({
            autoFocus: t
          }),
          {
            isHovered: Q,
            hoverProps: R
          } = (0, j.f)({
            isDisabled: s
          }),
          S = (0, k.useMemo)(() => ({
            open: 0 === h.comboboxState,
            disabled: s,
            hover: Q,
            focus: N,
            autofocus: t
          }), [h, Q, N, t, s]),
          U = (0, ag.w)({
            ref: x,
            id: p,
            role: "combobox",
            type: u,
            "aria-controls": null == (c = h.optionsElement) ? void 0 : c.id,
            "aria-expanded": 0 === h.comboboxState,
            "aria-activedescendant": null === h.activeOptionIndex ? void 0 : h.virtual ? null == (d = h.options.find(a => !a.dataRef.current.disabled && h.compare(a.dataRef.current.value, h.virtual.options[h.activeOptionIndex]))) ? void 0 : d.id : null == (e = h.options[h.activeOptionIndex]) ? void 0 : e.id,
            "aria-labelledby": K,
            "aria-describedby": M,
            "aria-autocomplete": "list",
            defaultValue: null != (g = null != (f = a.defaultValue) ? f : void 0 !== h.defaultValue ? null == r ? void 0 : r(h.defaultValue) : null) ? g : h.defaultValue,
            disabled: s || void 0,
            autoFocus: t,
            onCompositionStart: C,
            onCompositionEnd: E,
            onKeyDown: G,
            onChange: H,
            onFocus: J,
            onBlur: I
          }, O, R);
        return (0, ag.n)()({
          ourProps: U,
          theirProps: v,
          slot: S,
          defaultTag: "input",
          name: "Combobox.Input"
        })
      }),
      aE = aj.Q,
      aF = (0, ag.t)(function(a, b) {
        var c, d, e;
        let f = (0, k.useId)(),
          {
            id: g = `headlessui-combobox-options-${f}`,
            hold: h = !1,
            anchor: i,
            portal: j = !1,
            modal: l = !0,
            transition: m = !1,
            ...n
          } = a,
          o = ax("Combobox.Options"),
          p = at("Combobox.Options"),
          q = (0, V.L)(i);
        q && (j = !0);
        let [r, s] = (0, V.X)(q), [t, u] = (0, k.useState)(null), v = (0, V.S)(), w = (0, P.V)(b, q ? r : null, p.setOptionsElement, u), x = (0, L.f)(o.optionsElement), y = (0, Z.N)(), [z, A] = (0, R.S)(m, t, null !== y ? (y & Z.A.Open) === Z.A.Open : 0 === o.comboboxState);
        (0, J.f)(z, o.inputElement, p.closeCombobox);
        let B = !o.__demoMode && l && 0 === o.comboboxState;
        (0, O.f)(B, x);
        let C = !o.__demoMode && l && 0 === o.comboboxState;
        (0, G.f)(C, {
          allowed: (0, k.useCallback)(() => [o.inputElement, o.buttonElement, o.optionsElement], [o.inputElement, o.buttonElement, o.optionsElement])
        }), (0, H.f)(() => {
          var b;
          o.optionsPropsRef.current.static = null != (b = a.static) && b
        }, [o.optionsPropsRef, a.static]), (0, H.f)(() => {
          o.optionsPropsRef.current.hold = h
        }, [o.optionsPropsRef, h]), (0, S.f)(0 === o.comboboxState, {
          container: o.optionsElement,
          accept: a => "option" === a.getAttribute("role") ? NodeFilter.FILTER_REJECT : a.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT,
          walk(a) {
            a.setAttribute("role", "none")
          }
        });
        let D = (0, aj.I)([null == (c = o.buttonElement) ? void 0 : c.id]),
          I = (0, k.useMemo)(() => ({
            open: 0 === o.comboboxState,
            option: void 0
          }), [o.comboboxState]),
          K = (0, F.f)(() => {
            p.setActivationTrigger(0)
          }),
          M = (0, F.f)(a => {
            a.preventDefault(), p.setActivationTrigger(0)
          }),
          N = (0, ag.w)(q ? v() : {}, {
            "aria-labelledby": D,
            role: "listbox",
            "aria-multiselectable": 1 === o.mode || void 0,
            id: g,
            ref: w,
            style: {
              ...n.style,
              ...s,
              "--input-width": (0, E.f)(o.inputElement, !0).width,
              "--button-width": (0, E.f)(o.buttonElement, !0).width
            },
            onWheel: 0 === o.activationTrigger ? void 0 : K,
            onMouseDown: M,
            ...(0, R.p)(A)
          }),
          Q = z && 1 === o.comboboxState,
          T = (0, X.o)(Q, null == (d = o.virtual) ? void 0 : d.options),
          U = (0, X.o)(Q, o.value),
          W = (0, F.f)(a => o.compare(U, a));
        if (o.virtual) {
          if (void 0 === T) throw Error("Missing `options` in virtual mode");
          Object.assign(n, {
            children: k.default.createElement(aw.Provider, {
              value: T !== o.virtual.options ? {
                ...o,
                virtual: {
                  ...o.virtual,
                  options: T
                }
              } : o
            }, k.default.createElement(av, {
              slot: I
            }, n.children))
          })
        }
        let Y = (0, ag.n)();
        return k.default.createElement(al.f, {
          enabled: !!j && (a.static || z)
        }, k.default.createElement(aw.Provider, {
          value: 1 === o.mode ? o : {
            ...o,
            isSelected: W
          }
        }, Y({
          ourProps: N,
          theirProps: {
            ...n,
            children: k.default.createElement(X.r, {
              freeze: Q
            }, "function" == typeof n.children ? null == (e = n.children) ? void 0 : e.call(n, I) : n.children)
          },
          slot: I,
          defaultTag: "div",
          features: aA,
          visible: z,
          name: "Combobox.Options"
        })))
      }),
      aG = (0, ag.t)(function(a, b) {
        var c, d, e, f;
        let g = ax("Combobox.Option"),
          h = at("Combobox.Option"),
          i = (0, k.useId)(),
          {
            id: j = `headlessui-combobox-option-${i}`,
            value: l,
            disabled: m = null != (e = null == (d = null == (c = g.virtual) ? void 0 : c.disabled) ? void 0 : d.call(c, l)) && e,
            order: n = null,
            ...o
          } = a,
          p = M(g.inputElement),
          q = g.virtual ? g.activeOptionIndex === g.calculateIndex(l) : null !== g.activeOptionIndex && (null == (f = g.options[g.activeOptionIndex]) ? void 0 : f.id) === j,
          r = g.isSelected(l),
          s = (0, k.useRef)(null),
          t = (0, I.f)({
            disabled: m,
            value: l,
            domRef: s,
            order: n
          }),
          u = (0, k.useContext)(au),
          v = (0, P.V)(b, s, u ? u.measureElement : null),
          w = (0, F.f)(() => {
            h.setIsTyping(!1), h.onChange(l)
          });
        (0, H.f)(() => h.registerOption(j, t), [t, j]);
        let x = (0, k.useRef)(!(g.virtual || g.__demoMode));
        (0, H.f)(() => {
          if (!g.virtual && !g.__demoMode) return (0, ad.f)().requestAnimationFrame(() => {
            x.current = !0
          })
        }, [g.virtual, g.__demoMode]), (0, H.f)(() => {
          if (x.current && 0 === g.comboboxState && q && 0 !== g.activationTrigger) return (0, ad.f)().requestAnimationFrame(() => {
            var a, b;
            null == (b = null == (a = s.current) ? void 0 : a.scrollIntoView) || b.call(a, {
              block: "nearest"
            })
          })
        }, [s, q, g.comboboxState, g.activationTrigger, g.activeOptionIndex]);
        let y = (0, F.f)(a => {
            a.preventDefault(), a.button === ak.Left && (m || (w(), (0, af.F)() || requestAnimationFrame(() => p()), 0 === g.mode && h.closeCombobox()))
          }),
          z = (0, F.f)(() => {
            if (m) return h.goToOption(ac.b.Nothing);
            let a = g.calculateIndex(l);
            h.goToOption(ac.b.Specific, a)
          }),
          A = (0, Q.f)(),
          B = (0, F.f)(a => A.update(a)),
          C = (0, F.f)(a => {
            if (!A.wasMoved(a) || m || q) return;
            let b = g.calculateIndex(l);
            h.goToOption(ac.b.Specific, b, 0)
          }),
          D = (0, F.f)(a => {
            A.wasMoved(a) && (m || q && (g.optionsPropsRef.current.hold || h.goToOption(ac.b.Nothing)))
          }),
          E = (0, k.useMemo)(() => ({
            active: q,
            focus: q,
            selected: r,
            disabled: m
          }), [q, r, m]);
        return (0, ag.n)()({
          ourProps: {
            id: j,
            ref: v,
            role: "option",
            tabIndex: !0 === m ? void 0 : -1,
            "aria-disabled": !0 === m || void 0,
            "aria-selected": r,
            disabled: void 0,
            onMouseDown: y,
            onFocus: z,
            onPointerEnter: B,
            onMouseEnter: B,
            onPointerMove: C,
            onMouseMove: C,
            onPointerLeave: D,
            onMouseLeave: D
          },
          theirProps: o,
          slot: E,
          defaultTag: "div",
          name: "Combobox.Option"
        })
      }),
      aH = Object.assign(aB, {
        Input: aD,
        Button: aC,
        Label: aE,
        Options: aF,
        Option: aG
      });
    var aI = a.i(7670),
      aJ = a.i(5550),
      aK = a.i(22016),
      aL = a.i(18566),
      aM = a.i(14329);
    let aN = a => {
        let b, c, d = (0, h.c)(3);
        return d[0] === Symbol.for("react.memo_cache_sentinel") ? (b = (0, g.jsx)("path", {
          d: "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
        }), d[0] = b) : b = d[0], d[1] !== a ? (c = (0, g.jsx)("svg", {
          viewBox: "0 0 16 16",
          fill: "currentColor",
          ...a,
          children: b
        }), d[1] = a, d[2] = c) : c = d[2], c
      },
      aO = a => {
        let b, c, d, e = (0, h.c)(4);
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = (0, g.jsx)("circle", {
          className: "x:opacity-25",
          cx: 12,
          cy: 12,
          r: 10,
          strokeWidth: 4
        }), c = (0, g.jsx)("path", {
          className: "x:opacity-75",
          fill: "currentColor",
          stroke: "none",
          d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        }), e[0] = b, e[1] = c) : (b = e[0], c = e[1]), e[2] !== a ? (d = (0, g.jsxs)("svg", {
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          ...a,
          children: [b, c]
        }), e[2] = a, e[3] = d) : d = e[3], d
      },
      aP = new Set(["INPUT", "SELECT", "BUTTON", "TEXTAREA"]);
    g.Fragment;
    let aQ = a => {
      let b, c, d, e, f = (0, h.c)(8),
        {
          data: i
        } = a;
      return f[0] === Symbol.for("react.memo_cache_sentinel") ? (b = (0, aI.f)("x:mx-2.5 x:mb-2 x:not-first:mt-6 x:select-none x:border-b x:border-black/10 x:px-2.5 x:pb-1.5 x:text-xs x:font-semibold x:uppercase x:text-gray-600 x:dark:border-white/20 x:dark:text-gray-300", "x:contrast-more:border-gray-600 x:contrast-more:text-gray-900 x:contrast-more:dark:border-gray-50 x:contrast-more:dark:text-gray-50"), f[0] = b) : b = f[0], f[1] !== i.meta.title ? (c = (0, g.jsx)("div", {
        className: b,
        children: i.meta.title
      }), f[1] = i.meta.title, f[2] = c) : c = f[2], f[3] !== i.sub_results ? (d = i.sub_results.map(aX), f[3] = i.sub_results, f[4] = d) : d = f[4], f[5] !== c || f[6] !== d ? (e = (0, g.jsxs)(g.Fragment, {
        children: [c, d]
      }), f[5] = c, f[6] = d, f[7] = e) : e = f[7], e
    };

    function aR(a) {
      return a.data()
    }

    function aS(a) {
      let b = a.url.replace(/\.html$/, "").replace(/\.html#/, "#");
      return {
        ...a,
        url: b
      }
    }

    function aT(a) {
      return {
        ...a,
        sub_results: a.sub_results.map(aS)
      }
    }

    function aU(a) {
      let {
        focus: b
      } = a;
      return (0, aI.f)("x:rounded-lg x:px-3 x:py-2 x:transition-all", "x:w-full x:md:w-64", "x:text-base x:leading-tight x:md:text-sm", b ? "x:bg-transparent x:nextra-focus" : "x:bg-black/[.05] x:dark:bg-gray-50/10", "x:placeholder:text-gray-600 x:dark:placeholder:text-gray-400", "x:contrast-more:border x:contrast-more:border-current", "x:[&::-webkit-search-cancel-button]:appearance-none")
    }

    function aV(a) {
      return (0, g.jsx)(aQ, {
        data: a
      }, a.url)
    }

    function aW(a) {
      let {
        focus: b
      } = a;
      return (0, aI.f)("x:mx-2.5 x:break-words x:rounded-md", "x:contrast-more:border", b ? "x:text-primary-600 x:contrast-more:border-current x:bg-primary-500/10" : "x:text-gray-800 x:dark:text-gray-300 x:contrast-more:border-transparent", "x:block x:scroll-m-12 x:px-2.5 x:py-2")
    }

    function aX(a) {
      return (0, g.jsxs)(aG, {
        as: aK.default,
        value: a,
        href: a.url,
        className: aW,
        children: [(0, g.jsx)("div", {
          className: "x:text-base x:font-semibold x:leading-5",
          children: a.title
        }), (0, g.jsx)("div", {
          className: (0, aI.f)("x:mt-1 x:text-sm x:leading-[1.35rem] x:text-gray-600 x:dark:text-gray-400 x:contrast-more:dark:text-gray-50", "x:[&_mark]:bg-primary-600/80 x:[&_mark]:text-white"),
          dangerouslySetInnerHTML: {
            __html: a.excerpt
          }
        })]
      }, a.url)
    }
    a.s(["Search", 0, a => {
      let b, c, d, e, f, i, j, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, A, B, C, D, E, F = (0, h.c)(60);
      F[0] !== a ? ({
        className: b,
        emptyResult: f,
        errorText: i,
        loading: j,
        placeholder: l,
        searchOptions: e,
        onSearch: c,
        ...d
      } = a, F[0] = a, F[1] = b, F[2] = c, F[3] = d, F[4] = e, F[5] = f, F[6] = i, F[7] = j, F[8] = l) : (b = F[1], c = F[2], d = F[3], e = F[4], f = F[5], i = F[6], j = F[7], l = F[8]);
      let G = void 0 === f ? "No results found." : f,
        H = void 0 === i ? "Failed to load search index." : i,
        I = void 0 === j ? "Loading…" : j,
        J = void 0 === l ? "Search documentation…" : l,
        [K, L] = (0, k.useState)(!0),
        [M, N] = (0, k.useState)("");
      F[9] === Symbol.for("react.memo_cache_sentinel") ? (m = [], F[9] = m) : m = F[9];
      let [O, P] = (0, k.useState)(m), [Q, R] = (0, k.useState)(""), S = (0, k.useDeferredValue)(Q);
      F[10] !== S || F[11] !== e ? (n = () => {
        (async a => {
          if (!a) {
            P([]), N("");
            return
          }
          if (L(!0), !window.pagefind) try {
            await async function() {
              window.pagefind = await import((0, aJ.addBasePath)("/_pagefind/pagefind.js")), await window.pagefind.options({
                baseUrl: "/"
              })
            }()
          } catch (a) {
            N(a instanceof Error ? `${a.constructor.name}: ${a.message}` : String(a)), L(!1);
            return
          }
          let b = await window.pagefind.debouncedSearch(a, e);
          if (!b) return;
          let c = await Promise.all(b.results.map(aR));
          L(!1), N(""), P(c.map(aT))
        })(S)
      }, F[10] = S, F[11] = e, F[12] = n) : n = F[12], F[13] !== S ? (o = [S], F[13] = S, F[14] = o) : o = F[14], (0, k.useEffect)(n, o);
      let T = (0, aL.useRouter)(),
        [U, V] = (0, k.useState)(!1),
        W = (0, aM.f)(),
        X = (0, k.useRef)(null);
      F[15] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
        let a = function(a) {
          let b = document.activeElement;
          !b || aP.has(b.tagName) || b.isContentEditable || ("/" === a.key || "k" === a.key && !a.shiftKey && (navigator.userAgent.includes("Mac") ? a.metaKey : a.ctrlKey)) && (a.preventDefault(), X.current.focus({
            preventScroll: !0
          }))
        };
        return window.addEventListener("keydown", a), () => {
          window.removeEventListener("keydown", a)
        }
      }, q = [], F[15] = p, F[16] = q) : (p = F[15], q = F[16]), (0, k.useEffect)(p, q);
      let Y = (!W || U) && "x:invisible x:opacity-0";
      F[17] !== Y ? (r = (0, aI.f)("x:absolute x:my-1.5 x:select-none x:pointer-events-none x:end-1.5 x:transition-all", "x:h-5 x:rounded x:bg-nextra-bg x:px-1.5 x:font-mono x:text-[11px] x:font-medium x:text-gray-600 x:dark:text-gray-400", "x:border nextra-border", "x:contrast-more:text-current", "x:items-center x:gap-1 x:flex", "x:max-sm:hidden not-prose", Y), F[17] = Y, F[18] = r) : r = F[18], F[19] !== W ? (s = W && navigator.userAgent.includes("Mac") ? (0, g.jsxs)(g.Fragment, {
        children: [(0, g.jsx)("span", {
          className: "x:text-xs",
          children: "⌘"
        }), "K"]
      }) : "CTRL K", F[19] = W, F[20] = s) : s = F[20], F[21] !== r || F[22] !== s ? (t = (0, g.jsx)("kbd", {
        className: r,
        children: s
      }), F[21] = r, F[22] = s, F[23] = t) : t = F[23];
      let Z = t;
      F[24] === Symbol.for("react.memo_cache_sentinel") ? (u = a => {
        V("focus" === a.type)
      }, F[24] = u) : u = F[24];
      let $ = u;
      F[25] !== c ? (v = a => {
        let {
          value: b
        } = a.currentTarget;
        R(b), c?.(b)
      }, F[25] = c, F[26] = v) : v = F[26];
      let _ = v;
      F[27] !== T ? (w = a => {
        if (!a) return;
        X.current.blur();
        let [b, c] = a.url.split("#");
        location.pathname === b ? location.href = `#${c}` : T.push(a.url), R("")
      }, F[27] = T, F[28] = w) : w = F[28];
      let aa = w;
      return F[29] !== b ? (x = (0, aI.f)("nextra-search", "x:relative x:flex x:items-center", "x:text-gray-900 x:dark:text-gray-300", "x:contrast-more:text-gray-800 x:contrast-more:dark:text-gray-300", b), F[29] = b, F[30] = x) : x = F[30], F[31] !== _ || F[32] !== J || F[33] !== d || F[34] !== Q ? (y = (0, g.jsx)(aD, {
        spellCheck: !1,
        autoComplete: "off",
        type: "search",
        ...d,
        ref: X,
        className: aU,
        onChange: _,
        onFocus: $,
        onBlur: $,
        value: Q,
        placeholder: J
      }), F[31] = _, F[32] = J, F[33] = d, F[34] = Q, F[35] = y) : y = F[35], F[36] !== Z || F[37] !== x || F[38] !== y ? (z = (0, g.jsxs)("div", {
        className: x,
        children: [y, Z]
      }), F[36] = Z, F[37] = x, F[38] = y, F[39] = z) : z = F[39], F[40] === Symbol.for("react.memo_cache_sentinel") ? (A = {
        to: "top end",
        gap: 10,
        padding: 16
      }, F[40] = A) : A = F[40], F[41] !== M || F[42] !== K || F[43] !== O ? (B = (0, aI.f)("nextra-search-results", "nextra-scrollbar x:max-md:h-full", "x:border x:border-gray-200 x:text-gray-100 x:dark:border-neutral-800", "x:z-30 x:rounded-xl x:py-2.5 x:shadow-xl", "x:contrast-more:border x:contrast-more:border-gray-900 x:contrast-more:dark:border-gray-50", "x:backdrop-blur-md x:bg-nextra-bg/70", "x:motion-reduce:transition-none", "x:origin-top x:transition x:duration-200 x:ease-out x:data-closed:scale-95 x:data-closed:opacity-0 x:empty:invisible", M || K || !O.length ? ["x:md:min-h-28 x:grow x:flex x:justify-center x:text-sm x:gap-2 x:px-8", M ? "x:text-red-500 x:items-start" : "x:text-gray-400 x:items-center"] : "x:md:max-h-[min(calc(100vh-5rem),400px)]!", "x:w-full x:md:w-[576px]"), F[41] = M, F[42] = K, F[43] = O, F[44] = B) : B = F[44], F[45] !== S || F[46] !== G || F[47] !== M || F[48] !== H || F[49] !== K || F[50] !== I || F[51] !== O ? (C = M ? (0, g.jsxs)(g.Fragment, {
        children: [(0, g.jsx)(aN, {
          height: "1.25em",
          className: "x:shrink-0"
        }), (0, g.jsxs)("div", {
          className: "x:grid",
          children: [(0, g.jsx)("b", {
            className: "x:mb-2",
            children: H
          }), M]
        })]
      }) : K ? (0, g.jsxs)(g.Fragment, {
        children: [(0, g.jsx)(aO, {
          height: "20",
          className: "x:shrink-0 x:animate-spin"
        }), I]
      }) : O.length ? O.map(aV) : S && G, F[45] = S, F[46] = G, F[47] = M, F[48] = H, F[49] = K, F[50] = I, F[51] = O, F[52] = C) : C = F[52], F[53] !== B || F[54] !== C ? (D = (0, g.jsx)(aF, {
        transition: !0,
        anchor: A,
        className: B,
        children: C
      }), F[53] = B, F[54] = C, F[55] = D) : D = F[55], F[56] !== aa || F[57] !== z || F[58] !== D ? (E = (0, g.jsxs)(aH, {
        onChange: aa,
        children: [z, D]
      }), F[56] = aa, F[57] = z, F[58] = D, F[59] = E) : E = F[59], E
    }], 98091)
  }, 91675, a => {
    var b = a.i(43476),
      c = a.i(81933),
      d = a.i(29717),
      e = a.i(7670);
    a.s(["SkipNavLink", 0, a => {
      let f, g, h = (0, c.c)(6),
        {
          className: i,
          id: j,
          children: k
        } = a,
        l = void 0 === k ? "Skip to Content" : k,
        m = `#${void 0===j?"nextra-skip-nav":j}`;
      return h[0] !== i ? (f = a => {
        let {
          focus: b
        } = a;
        return (0, e.f)("nextra-skip-nav", b ? "x:nextra-focus x:fixed x:z-50 x:my-3 x:mx-4 x:rounded-lg x:px-3 x:py-2 x:text-sm x:font-bold x:bg-nextra-bg x:border x:border-current" : "x:sr-only", i)
      }, h[0] = i, h[1] = f) : f = h[1], h[2] !== l || h[3] !== m || h[4] !== f ? (g = (0, b.jsx)(d.f, {
        as: "a",
        href: m,
        className: f,
        children: l
      }), h[2] = l, h[3] = m, h[4] = f, h[5] = g) : g = h[5], g
    }])
  }, 14329, a => {
    var b = a.i(71645);
    a.s(["f", 0, function() {
      let [a, c] = (0, b.useState)(!1);
      return (0, b.useEffect)(() => {
        c(!0)
      }, []), a
    }])
  }, 26709, a => {
    var b = a.i(43476),
      c = a.i(81933);
    a.s(["f", 0, a => {
      let d, e, f = (0, c.c)(3);
      return f[0] === Symbol.for("react.memo_cache_sentinel") ? (d = (0, b.jsx)("path", {
        d: "M4 19h6v-2H4v2zM20 5H4v2h16V5zm-3 6H4v2h13.25c1.1 0 2 .9 2 2s-.9 2-2 2H15v-2l-3 3l3 3v-2h2c2.21 0 4-1.79 4-4s-1.79-4-4-4z"
      }), f[0] = d) : d = f[0], f[1] !== a ? (e = (0, b.jsx)("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor",
        ...a,
        children: d
      }), f[1] = a, f[2] = e) : e = f[2], e
    }], 26709)
  }, 47355, 51419, 5580, a => {
    var b = a.i(43476),
      c = a.i(81933),
      d = a.i(7670),
      e = a.i(22016);
    (a.i(47167)).default.cwd();
    let f = /^https?:\/\//,
      g = a => {
        let d, e, f, g = (0, c.c)(4);
        return g[0] === Symbol.for("react.memo_cache_sentinel") ? (d = (0, b.jsx)("path", {
          d: "M7 17L17 7"
        }), e = (0, b.jsx)("path", {
          d: "M7 7h10v10"
        }), g[0] = d, g[1] = e) : (d = g[0], e = g[1]), g[2] !== a ? (f = (0, b.jsxs)("svg", {
          fill: "none",
          stroke: "currentColor",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          strokeWidth: 1.7,
          viewBox: "0 0 24 24",
          ...a,
          children: [d, e]
        }), g[2] = a, g[3] = f) : f = g[3], f
      };
    a.s(["f", 0, g], 51419), a.s(["f", 0, a => {
      let h, i, j, k, l, m, n = (0, c.c)(23);
      n[0] !== a ? ({
        href: j,
        prefetch: h,
        ...i
      } = a, n[0] = a, n[1] = h, n[2] = i, n[3] = j) : (h = n[1], i = n[2], j = n[3]);
      let o = void 0 === j ? "" : j,
        p = i;
      if (n[4] !== i.className ? (k = (0, d.f)("x:focus-visible:nextra-focus", i.className), n[4] = i.className, n[5] = k) : k = n[5], n[6] !== i || n[7] !== k ? (l = {
          ...p,
          className: k
        }, n[6] = i, n[7] = k, n[8] = l) : l = n[8], i = l, "string" == typeof o) {
        if (o.startsWith("#")) {
          let a;
          return n[9] !== o || n[10] !== i ? (a = (0, b.jsx)("a", {
            href: o,
            ...i
          }), n[9] = o, n[10] = i, n[11] = a) : a = n[11], a
        }
        if (f.test(o)) {
          let a, c, {
            children: d
          } = i;
          return n[12] !== d ? (a = "string" == typeof d && (0, b.jsxs)(b.Fragment, {
            children: [" ", (0, b.jsx)(g, {
              height: "1em",
              className: "x:inline x:align-baseline x:shrink-0"
            })]
          }), n[12] = d, n[13] = a) : a = n[13], n[14] !== d || n[15] !== o || n[16] !== i || n[17] !== a ? (c = (0, b.jsxs)("a", {
            href: o,
            target: "_blank",
            rel: "noreferrer",
            ...i,
            children: [d, a]
          }), n[14] = d, n[15] = o, n[16] = i, n[17] = a, n[18] = c) : c = n[18], c
        }
      }
      return n[19] !== o || n[20] !== h || n[21] !== i ? (m = (0, b.jsx)(e.default, {
        href: o,
        prefetch: h,
        ...i
      }), n[19] = o, n[20] = h, n[21] = i, n[22] = m) : m = n[22], m
    }], 47355), a.s(["f", 0, a => {
      let d, e, f = (0, c.c)(3);
      return f[0] === Symbol.for("react.memo_cache_sentinel") ? (d = (0, b.jsx)("path", {
        d: "M9 5l7 7-7 7",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }), f[0] = d) : d = f[0], f[1] !== a ? (e = (0, b.jsx)("svg", {
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        fill: "none",
        strokeWidth: 2,
        ...a,
        children: d
      }), f[1] = a, f[2] = e) : e = f[2], e
    }], 5580)
  }, 40493, 64069, 38824, 42267, a => {
    a.s(["CopyToClipboard", () => i], 40493);
    var b = a.i(43476),
      c = a.i(81933),
      d = a.i(40587),
      e = a.i(71645);

    function f(a) {
      let b, d, f, g, h, i = (0, c.c)(10);
      i[0] !== a ? (b = void 0 === a ? {} : a, i[0] = a, i[1] = b) : b = i[1];
      let {
        timeout: j
      } = b, k = void 0 === j ? 2e3 : j, [l, m] = (0, e.useState)(!1);
      i[2] !== l || i[3] !== k ? (d = () => {
        if (!l) return;
        let a = setTimeout(() => {
          m(!1)
        }, k);
        return () => {
          clearTimeout(a)
        }
      }, i[2] = l, i[3] = k, i[4] = d) : d = i[4], i[5] !== l ? (f = [l], i[5] = l, i[6] = f) : f = i[6], (0, e.useEffect)(d, f), i[7] === Symbol.for("react.memo_cache_sentinel") ? (g = async function(a) {
        m(!0);
        try {
          await navigator.clipboard.writeText(a)
        } catch {
          console.error("Failed to copy!")
        }
      }, i[7] = g) : g = i[7];
      let n = g;
      return i[8] !== l ? (h = {
        copy: n,
        isCopied: l
      }, i[8] = l, i[9] = h) : h = i[9], h
    }
    a.s(["f", 0, f], 64069);
    let g = a => {
      let d, e, f = (0, c.c)(3);
      return f[0] === Symbol.for("react.memo_cache_sentinel") ? (d = (0, b.jsx)("path", {
        d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
      }), f[0] = d) : d = f[0], f[1] !== a ? (e = (0, b.jsx)("svg", {
        viewBox: "0 0 20 20",
        fill: "currentColor",
        ...a,
        children: d
      }), f[1] = a, f[2] = e) : e = f[2], e
    };
    a.s(["f", 0, g], 38824);
    let h = a => {
      let d, e, f, g = (0, c.c)(4);
      return g[0] === Symbol.for("react.memo_cache_sentinel") ? (d = (0, b.jsx)("rect", {
        x: 9,
        y: 9,
        width: 13,
        height: 13,
        rx: 2
      }), e = (0, b.jsx)("path", {
        d: "M5 15H4C2.89543 15 2 14.1046 2 13V4C2 2.89543 2.89543 2 4 2H13C14.1046 2 15 2.89543 15 4V5"
      }), g[0] = d, g[1] = e) : (d = g[0], e = g[1]), g[2] !== a ? (f = (0, b.jsxs)("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        ...a,
        children: [d, e]
      }), g[2] = a, g[3] = f) : f = g[3], f
    };
    a.s(["f", 0, h], 42267);
    let i = a => {
      let e, i, j, k = (0, c.c)(8),
        {
          copy: l,
          isCopied: m
        } = f();
      k[0] !== l ? (e = async a => {
        let b = a.currentTarget.parentNode.parentNode;
        l(b.querySelector("pre code")?.textContent || "")
      }, k[0] = l, k[1] = e) : e = k[1];
      let n = e,
        o = m ? g : h;
      return k[2] !== o ? (i = (0, b.jsx)(o, {
        height: "1em",
        className: "nextra-copy-icon"
      }), k[2] = o, k[3] = i) : i = k[3], k[4] !== n || k[5] !== a || k[6] !== i ? (j = (0, b.jsx)(d.f, {
        onClick: n,
        title: "Copy code",
        variant: "outline",
        ...a,
        children: i
      }), k[4] = n, k[5] = a, k[6] = i, k[7] = j) : j = k[7], j
    }
  }, 81933, (a, b, c) => {
    let d, e;
    var f, g, h = Object.create,
      i = Object.defineProperty,
      j = Object.getOwnPropertyDescriptor,
      k = Object.getOwnPropertyNames,
      l = Object.getPrototypeOf,
      m = Object.prototype.hasOwnProperty,
      n = (a, b, c, d) => {
        if (b && "object" == typeof b || "function" == typeof b)
          for (let e of k(b)) m.call(a, e) || e === c || i(a, e, {
            get: () => b[e],
            enumerable: !(d = j(b, e)) || d.enumerable
          });
        return a
      },
      o = {},
      p = {
        $dispatcherGuard: () => C,
        $makeReadOnly: () => E,
        $reset: () => D,
        $structuralCheck: () => J,
        c: () => x,
        clearRenderCounterRegistry: () => G,
        renderCounterRegistry: () => F,
        useRenderCounter: () => H
      };
    for (var q in p) i(o, q, {
      get: p[q],
      enumerable: !0
    });
    b.exports = n(i({}, "__esModule", {
      value: !0
    }), o);
    var r = (e = null != (d = a.r(71645)) ? h(l(d)) : {}, n(d && d.__esModule ? e : i(e, "default", {
        value: d,
        enumerable: !0
      }), d)),
      {
        useRef: s,
        useEffect: t,
        isValidElement: u
      } = r,
      v = null != (f = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE) ? f : r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
      w = Symbol.for("react.memo_cache_sentinel"),
      x = "function" == typeof(null == (g = r.__COMPILER_RUNTIME) ? void 0 : g.c) ? r.__COMPILER_RUNTIME.c : function(a) {
        return r.useMemo(() => {
          let b = Array(a);
          for (let c = 0; c < a; c++) b[c] = w;
          return b[w] = !0, b
        }, [])
      },
      y = {};
    ["readContext", "useCallback", "useContext", "useEffect", "useImperativeHandle", "useInsertionEffect", "useLayoutEffect", "useMemo", "useReducer", "useRef", "useState", "useDebugValue", "useDeferredValue", "useTransition", "useMutableSource", "useSyncExternalStore", "useId", "unstable_isNewReconciler", "getCacheSignal", "getCacheForType", "useCacheRefresh"].forEach(a => {
      y[a] = () => {
        throw Error(`[React] Unexpected React hook call (${a}) from a React compiled function. Check that all hooks are called directly and named according to convention ('use[A-Z]') `)
      }
    });
    var z = null;

    function A(a) {
      return v.ReactCurrentDispatcher.current = a, v.ReactCurrentDispatcher.current
    }
    y.useMemoCache = a => {
      if (null != z) return z.useMemoCache(a);
      throw Error("React Compiler internal invariant violation: unexpected null dispatcher")
    };
    var B = [];

    function C(a) {
      let b = v.ReactCurrentDispatcher.current;
      if (0 === a) {
        if (B.push(b), 1 === B.length && (z = b), b === y) throw Error("[React] Unexpected call to custom hook or component from a React compiled function. Check that (1) all hooks are called directly and named according to convention ('use[A-Z]') and (2) components are returned as JSX instead of being directly invoked.");
        A(y)
      } else if (1 === a) {
        let a = B.pop();
        if (null == a) throw Error("React Compiler internal error: unexpected null in guard stack");
        0 === B.length && (z = null), A(a)
      } else if (2 === a) B.push(b), A(z);
      else if (3 === a) {
        let a = B.pop();
        if (null == a) throw Error("React Compiler internal error: unexpected null in guard stack");
        A(a)
      } else throw Error("React Compiler internal error: unreachable block" + a)
    }

    function D(a) {
      for (let b = 0; b < a.length; b++) a[b] = w
    }

    function E() {
      throw Error("TODO: implement $makeReadOnly in react-compiler-runtime")
    }
    var F = new Map;

    function G() {
      for (let a of F.values()) a.forEach(a => {
        a.count = 0
      })
    }

    function H(a) {
      let b = s(null);
      null != b.current && (b.current.count += 1), t(() => {
        if (null == b.current) {
          let c, d = {
            count: 0
          };
          null == (c = F.get(a)) && (c = new Set, F.set(a, c)), c.add(d), b.current = d
        }
        return () => {
          var c;
          let d;
          null !== b.current && (c = b.current, null != (d = F.get(a)) && d.delete(c))
        }
      })
    }
    var I = new Set;

    function J(a, b, c, d, e, f) {
      function g(a, b, g, h) {
        let i = `${d}:${f} [${e}] ${c}${g} changed from ${a} to ${b} at depth ${h}`;
        I.has(i) || (I.add(i), console.error(i))
      }! function a(b, c, d, e) {
        if (!(e > 2)) {
          if (b !== c)
            if (typeof b != typeof c) g(`type ${typeof b}`, `type ${typeof c}`, d, e);
            else if ("object" == typeof b) {
            let f = Array.isArray(b),
              h = Array.isArray(c);
            if (null === b && null !== c) g("null", `type ${typeof c}`, d, e);
            else if (null === c) g(`type ${typeof b}`, "null", d, e);
            else if (b instanceof Map)
              if (c instanceof Map)
                if (b.size !== c.size) g(`Map instance with size ${b.size}`, `Map instance with size ${c.size}`, d, e);
                else
                  for (let [f, h] of b) c.has(f) ? a(h, c.get(f), `${d}.get(${f})`, e + 1) : g(`Map instance with key ${f}`, `Map instance without key ${f}`, d, e);
            else g("Map instance", "other value", d, e);
            else if (c instanceof Map) g("other value", "Map instance", d, e);
            else if (b instanceof Set)
              if (c instanceof Set)
                if (b.size !== c.size) g(`Set instance with size ${b.size}`, `Set instance with size ${c.size}`, d, e);
                else
                  for (let a of c) b.has(a) || g(`Set instance without element ${a}`, `Set instance with element ${a}`, d, e);
            else g("Set instance", "other value", d, e);
            else if (c instanceof Set) g("other value", "Set instance", d, e);
            else if (f || h)
              if (f !== h) g(`type ${f?"array":"object"}`, `type ${h?"array":"object"}`, d, e);
              else if (b.length !== c.length) g(`array with length ${b.length}`, `array with length ${c.length}`, d, e);
            else
              for (let f = 0; f < b.length; f++) a(b[f], c[f], `${d}[${f}]`, e + 1);
            else if (u(b) || u(c)) u(b) !== u(c) ? g(`type ${u(b)?"React element":"object"}`, `type ${u(c)?"React element":"object"}`, d, e) : b.type !== c.type ? g(`React element of type ${b.type}`, `React element of type ${c.type}`, d, e) : a(b.props, c.props, `[props of ${d}]`, e + 1);
            else {
              for (let a in c) a in b || g(`object without key ${a}`, `object with key ${a}`, d, e);
              for (let f in b) f in c ? a(b[f], c[f], `${d}.${f}`, e + 1) : g(`object with key ${f}`, `object without key ${f}`, d, e)
            }
          } else {
            if ("function" == typeof b) return;
            isNaN(b) || isNaN(c) ? isNaN(b) !== isNaN(c) && g(`${isNaN(b)?"NaN":"non-NaN value"}`, `${isNaN(c)?"NaN":"non-NaN value"}`, d, e) : b !== c && g(b, c, d, e)
          }
        }
      }(a, b, "", 0)
    }
  }, 91909, 9531, a => {
    let b, c, d, e, f = a => "object" == typeof a && null != a && 1 === a.nodeType,
      g = (a, b) => (!b || "hidden" !== a) && "visible" !== a && "clip" !== a,
      h = (a, b) => {
        if (a.clientHeight < a.scrollHeight || a.clientWidth < a.scrollWidth) {
          let c, d = getComputedStyle(a, null);
          return g(d.overflowY, b) || g(d.overflowX, b) || !!(c = (a => {
            if (!a.ownerDocument || !a.ownerDocument.defaultView) return null;
            try {
              return a.ownerDocument.defaultView.frameElement
            } catch (a) {
              return null
            }
          })(a)) && (c.clientHeight < a.scrollHeight || c.clientWidth < a.scrollWidth)
        }
        return !1
      },
      i = (a, b, c, d, e, f, g, h) => f < a && g > b || f > a && g < b ? 0 : f <= a && h <= c || g >= b && h >= c ? f - a - d : g > b && h < c || f < a && h > c ? g - b + e : 0,
      j = a => {
        let b = a.parentElement;
        return null == b ? a.getRootNode().host || null : b
      },
      k = (a, b) => {
        var c, d, e, g;
        let k;
        if ("u" < typeof document) return [];
        let {
          scrollMode: l,
          block: m,
          inline: n,
          boundary: o,
          skipOverflowHiddenElements: p
        } = b, q = "function" == typeof o ? o : a => a !== o;
        if (!f(a)) throw TypeError("Invalid target");
        let r = document.scrollingElement || document.documentElement,
          s = [],
          t = a;
        for (; f(t) && q(t);) {
          if ((t = j(t)) === r) {
            s.push(t);
            break
          }
          null != t && t === document.body && h(t) && !h(document.documentElement) || null != t && h(t, p) && s.push(t)
        }
        let u = null != (d = null == (c = window.visualViewport) ? void 0 : c.width) ? d : innerWidth,
          v = null != (g = null == (e = window.visualViewport) ? void 0 : e.height) ? g : innerHeight,
          {
            scrollX: w,
            scrollY: x
          } = window,
          {
            height: y,
            width: z,
            top: A,
            right: B,
            bottom: C,
            left: D
          } = a.getBoundingClientRect(),
          {
            top: E,
            right: F,
            bottom: G,
            left: H
          } = {
            top: parseFloat((k = window.getComputedStyle(a)).scrollMarginTop) || 0,
            right: parseFloat(k.scrollMarginRight) || 0,
            bottom: parseFloat(k.scrollMarginBottom) || 0,
            left: parseFloat(k.scrollMarginLeft) || 0
          },
          I = "start" === m || "nearest" === m ? A - E : "end" === m ? C + G : A + y / 2 - E + G,
          J = "center" === n ? D + z / 2 - H + F : "end" === n ? B + F : D - H,
          K = [];
        for (let a = 0; a < s.length; a++) {
          let b = s[a],
            {
              height: c,
              width: d,
              top: e,
              right: f,
              bottom: g,
              left: j
            } = b.getBoundingClientRect();
          if ("if-needed" === l && A >= 0 && D >= 0 && C <= v && B <= u && (b === r && !h(b) || A >= e && C <= g && D >= j && B <= f)) break;
          let k = getComputedStyle(b),
            o = parseInt(k.borderLeftWidth, 10),
            p = parseInt(k.borderTopWidth, 10),
            q = parseInt(k.borderRightWidth, 10),
            t = parseInt(k.borderBottomWidth, 10),
            E = 0,
            F = 0,
            G = "offsetWidth" in b ? b.offsetWidth - b.clientWidth - o - q : 0,
            H = "offsetHeight" in b ? b.offsetHeight - b.clientHeight - p - t : 0,
            L = "offsetWidth" in b ? 0 === b.offsetWidth ? 0 : d / b.offsetWidth : 0,
            M = "offsetHeight" in b ? 0 === b.offsetHeight ? 0 : c / b.offsetHeight : 0;
          if (r === b) E = "start" === m ? I : "end" === m ? I - v : "nearest" === m ? i(x, x + v, v, p, t, x + I, x + I + y, y) : I - v / 2, F = "start" === n ? J : "center" === n ? J - u / 2 : "end" === n ? J - u : i(w, w + u, u, o, q, w + J, w + J + z, z), E = Math.max(0, E + x), F = Math.max(0, F + w);
          else {
            E = "start" === m ? I - e - p : "end" === m ? I - g + t + H : "nearest" === m ? i(e, g, c, p, t + H, I, I + y, y) : I - (e + c / 2) + H / 2, F = "start" === n ? J - j - o : "center" === n ? J - (j + d / 2) + G / 2 : "end" === n ? J - f + q + G : i(j, f, d, o, q + G, J, J + z, z);
            let {
              scrollLeft: a,
              scrollTop: h
            } = b;
            E = 0 === M ? 0 : Math.max(0, Math.min(h + E / M, b.scrollHeight - c / M + H)), F = 0 === L ? 0 : Math.max(0, Math.min(a + F / L, b.scrollWidth - d / L + G)), I += h - E, J += a - F
          }
          K.push({
            el: b,
            top: E,
            left: F
          })
        }
        return K
      };
    a.s(["f", 0, function(a, b) {
      let c;
      if (!a.isConnected || !(a => {
          let b = a;
          for (; b && b.parentNode;) {
            if (b.parentNode === document) return !0;
            b = b.parentNode instanceof ShadowRoot ? b.parentNode.host : b.parentNode
          }
          return !1
        })(a)) return;
      let d = {
        top: parseFloat((c = window.getComputedStyle(a)).scrollMarginTop) || 0,
        right: parseFloat(c.scrollMarginRight) || 0,
        bottom: parseFloat(c.scrollMarginBottom) || 0,
        left: parseFloat(c.scrollMarginLeft) || 0
      };
      if ("object" == typeof b && "function" == typeof b.behavior) return b.behavior(k(a, b));
      let e = "boolean" == typeof b || null == b ? void 0 : b.behavior;
      for (let {
          el: c,
          top: f,
          left: g
        }
        of k(a, !1 === b ? {
          block: "end",
          inline: "nearest"
        } : b === Object(b) && 0 !== Object.keys(b).length ? b : {
          block: "start",
          inline: "nearest"
        })) {
        let a = f - d.top + d.bottom,
          b = g - d.left + d.right;
        c.scroll({
          top: a,
          left: b,
          behavior: e
        })
      }
    }], 91909);
    var l = a.i(43476),
      m = a.i(81933),
      n = a.i(29427),
      o = a.i(71330),
      p = a.i(71645),
      q = a.i(74080),
      r = a.i(94487),
      s = a.i(36289),
      t = a.i(3269),
      u = a.i(14520),
      v = a.i(14379),
      w = a.i(46725),
      x = a.i(92704),
      y = a.i(14189),
      z = a.i(84653),
      A = a.i(35696),
      B = a.i(41444),
      C = a.i(77891),
      D = a.i(52744),
      E = a.i(5083),
      F = a.i(44279),
      G = a.i(1852),
      H = a.i(94316),
      I = a.i(49578),
      J = a.i(71616),
      K = a.i(83733),
      L = a.i(1893),
      M = a.i(19751),
      N = a.i(40721),
      O = a.i(4016),
      P = a.i(42803),
      Q = a.i(33137),
      R = a.i(33538),
      S = a.i(65659),
      T = a.i(44508),
      U = a.i(52265),
      V = a.i(94421),
      W = a.i(97701),
      X = a.i(2155),
      Y = a.i(20),
      Z = a.i(35889),
      $ = a.i(98348),
      _ = a.i(22678),
      aa = a.i(35307),
      ab = ((b = ab || {})[b.Open = 0] = "Open", b[b.Closed = 1] = "Closed", b),
      ac = ((c = ac || {})[c.Single = 0] = "Single", c[c.Multi = 1] = "Multi", c),
      ad = ((d = ad || {})[d.Pointer = 0] = "Pointer", d[d.Other = 1] = "Other", d),
      ae = ((e = ae || {})[e.OpenListbox = 0] = "OpenListbox", e[e.CloseListbox = 1] = "CloseListbox", e[e.GoToOption = 2] = "GoToOption", e[e.Search = 3] = "Search", e[e.ClearSearch = 4] = "ClearSearch", e[e.RegisterOption = 5] = "RegisterOption", e[e.UnregisterOption = 6] = "UnregisterOption", e[e.SetButtonElement = 7] = "SetButtonElement", e[e.SetOptionsElement = 8] = "SetOptionsElement", e);

    function af(a, b = a => a) {
      let c = null !== a.activeOptionIndex ? a.options[a.activeOptionIndex] : null,
        d = (0, U.T)(b(a.options.slice()), a => a.dataRef.current.domRef.current),
        e = c ? d.indexOf(c) : null;
      return -1 === e && (e = null), {
        options: d,
        activeOptionIndex: e
      }
    }
    let ag = {
        1: a => a.dataRef.current.disabled || 1 === a.listboxState ? a : {
          ...a,
          activeOptionIndex: null,
          listboxState: 1,
          __demoMode: !1
        },
        0(a) {
          if (a.dataRef.current.disabled || 0 === a.listboxState) return a;
          let b = a.activeOptionIndex,
            {
              isSelected: c
            } = a.dataRef.current,
            d = a.options.findIndex(a => c(a.dataRef.current.value));
          return -1 !== d && (b = d), {
            ...a,
            listboxState: 0,
            activeOptionIndex: b,
            __demoMode: !1
          }
        },
        2(a, b) {
          var c, d, e, f, g;
          if (a.dataRef.current.disabled || 1 === a.listboxState) return a;
          let h = {
            ...a,
            searchQuery: "",
            activationTrigger: null != (c = b.trigger) ? c : 1,
            __demoMode: !1
          };
          if (b.focus === S.b.Nothing) return {
            ...h,
            activeOptionIndex: null
          };
          if (b.focus === S.b.Specific) return {
            ...h,
            activeOptionIndex: a.options.findIndex(a => a.id === b.id)
          };
          if (b.focus === S.b.Previous) {
            let c = a.activeOptionIndex;
            if (null !== c) {
              let f = a.options[c].dataRef.current.domRef,
                g = (0, S.j)(b, {
                  resolveItems: () => a.options,
                  resolveActiveIndex: () => a.activeOptionIndex,
                  resolveId: a => a.id,
                  resolveDisabled: a => a.dataRef.current.disabled
                });
              if (null !== g) {
                let b = a.options[g].dataRef.current.domRef;
                if ((null == (d = f.current) ? void 0 : d.previousElementSibling) === b.current || (null == (e = b.current) ? void 0 : e.previousElementSibling) === null) return {
                  ...h,
                  activeOptionIndex: g
                }
              }
            }
          } else if (b.focus === S.b.Next) {
            let c = a.activeOptionIndex;
            if (null !== c) {
              let d = a.options[c].dataRef.current.domRef,
                e = (0, S.j)(b, {
                  resolveItems: () => a.options,
                  resolveActiveIndex: () => a.activeOptionIndex,
                  resolveId: a => a.id,
                  resolveDisabled: a => a.dataRef.current.disabled
                });
              if (null !== e) {
                let b = a.options[e].dataRef.current.domRef;
                if ((null == (f = d.current) ? void 0 : f.nextElementSibling) === b.current || (null == (g = b.current) ? void 0 : g.nextElementSibling) === null) return {
                  ...h,
                  activeOptionIndex: e
                }
              }
            }
          }
          let i = af(a),
            j = (0, S.j)(b, {
              resolveItems: () => i.options,
              resolveActiveIndex: () => i.activeOptionIndex,
              resolveId: a => a.id,
              resolveDisabled: a => a.dataRef.current.disabled
            });
          return {
            ...h,
            ...i,
            activeOptionIndex: j
          }
        },
        3: (a, b) => {
          if (a.dataRef.current.disabled || 1 === a.listboxState) return a;
          let c = +("" === a.searchQuery),
            d = a.searchQuery + b.value.toLowerCase(),
            e = (null !== a.activeOptionIndex ? a.options.slice(a.activeOptionIndex + c).concat(a.options.slice(0, a.activeOptionIndex + c)) : a.options).find(a => {
              var b;
              return !a.dataRef.current.disabled && (null == (b = a.dataRef.current.textValue) ? void 0 : b.startsWith(d))
            }),
            f = e ? a.options.indexOf(e) : -1;
          return -1 === f || f === a.activeOptionIndex ? {
            ...a,
            searchQuery: d
          } : {
            ...a,
            searchQuery: d,
            activeOptionIndex: f,
            activationTrigger: 1
          }
        },
        4: a => a.dataRef.current.disabled || 1 === a.listboxState || "" === a.searchQuery ? a : {
          ...a,
          searchQuery: ""
        },
        5: (a, b) => {
          let c = {
              id: b.id,
              dataRef: b.dataRef
            },
            d = af(a, a => [...a, c]);
          return null === a.activeOptionIndex && a.dataRef.current.isSelected(b.dataRef.current.value) && (d.activeOptionIndex = d.options.indexOf(c)), {
            ...a,
            ...d
          }
        },
        6: (a, b) => {
          let c = af(a, a => {
            let c = a.findIndex(a => a.id === b.id);
            return -1 !== c && a.splice(c, 1), a
          });
          return {
            ...a,
            ...c,
            activationTrigger: 1
          }
        },
        7: (a, b) => a.buttonElement === b.element ? a : {
          ...a,
          buttonElement: b.element
        },
        8: (a, b) => a.optionsElement === b.element ? a : {
          ...a,
          optionsElement: b.element
        }
      },
      ah = (0, p.createContext)(null);

    function ai(a) {
      let b = (0, p.useContext)(ah);
      if (null === b) {
        let b = Error(`<${a} /> is missing a parent <Listbox /> component.`);
        throw Error.captureStackTrace && Error.captureStackTrace(b, ai), b
      }
      return b
    }
    ah.displayName = "ListboxActionsContext";
    let aj = (0, p.createContext)(null);

    function ak(a) {
      let b = (0, p.useContext)(aj);
      if (null === b) {
        let b = Error(`<${a} /> is missing a parent <Listbox /> component.`);
        throw Error.captureStackTrace && Error.captureStackTrace(b, ak), b
      }
      return b
    }

    function al(a, b) {
      return (0, W.f)(b.type, ag, a, b)
    }
    aj.displayName = "ListboxDataContext";
    let am = p.Fragment,
      an = (0, p.createContext)(!1),
      ao = Y.J.RenderStrategy | Y.J.Static,
      ap = p.Fragment,
      aq = (0, Y.t)(function(a, b) {
        var c;
        let d = (0, L.f)(),
          {
            value: e,
            defaultValue: f,
            form: g,
            name: h,
            onChange: i,
            by: j,
            invalid: k = !1,
            disabled: l = d || !1,
            horizontal: m = !1,
            multiple: n = !1,
            __demoMode: o = !1,
            ...q
          } = a,
          r = m ? "horizontal" : "vertical",
          v = (0, H.V)(b),
          x = (0, u.f)(f),
          [z = n ? [] : void 0, B] = (0, t.f)(e, i, x),
          [C, E] = (0, p.useReducer)(al, {
            dataRef: (0, p.createRef)(),
            listboxState: +!o,
            options: [],
            searchQuery: "",
            activeOptionIndex: null,
            activationTrigger: 1,
            optionsVisible: !1,
            buttonElement: null,
            optionsElement: null,
            __demoMode: o
          }),
          F = (0, p.useRef)({
            static: !1,
            hold: !1
          }),
          G = (0, p.useRef)(new Map),
          I = (0, s.f)(j),
          J = (0, p.useCallback)(a => (0, W.f)(K.mode, {
            1: () => z.some(b => I(b, a)),
            0: () => I(z, a)
          }), [z]),
          K = (0, p.useMemo)(() => ({
            ...C,
            value: z,
            disabled: l,
            invalid: k,
            mode: +!!n,
            orientation: r,
            compare: I,
            isSelected: J,
            optionsPropsRef: F,
            listRef: G
          }), [z, l, k, n, C, G]);
        (0, A.f)(() => {
          C.dataRef.current = K
        }, [K]);
        let O = 0 === K.listboxState;
        (0, D.f)(O, [K.buttonElement, K.optionsElement], (a, b) => {
          var c;
          E({
            type: 1
          }), (0, U.d)(b, U.m.Loose) || (a.preventDefault(), null == (c = K.buttonElement) || c.focus())
        });
        let P = (0, p.useMemo)(() => ({
            open: 0 === K.listboxState,
            disabled: l,
            invalid: k,
            value: z
          }), [K, l, z, k]),
          R = (0, y.f)(a => {
            let b = K.options.find(b => b.id === a);
            b && ab(b.dataRef.current.value)
          }),
          T = (0, y.f)(() => {
            if (null !== K.activeOptionIndex) {
              let {
                dataRef: a,
                id: b
              } = K.options[K.activeOptionIndex];
              ab(a.current.value), E({
                type: 2,
                focus: S.b.Specific,
                id: b
              })
            }
          }),
          V = (0, y.f)(() => E({
            type: 0
          })),
          X = (0, y.f)(() => E({
            type: 1
          })),
          Z = (0, w.f)(),
          $ = (0, y.f)((a, b, c) => {
            Z.dispose(), Z.microTask(() => a === S.b.Specific ? E({
              type: 2,
              focus: S.b.Specific,
              id: b,
              trigger: c
            }) : E({
              type: 2,
              focus: a,
              trigger: c
            }))
          }),
          aa = (0, y.f)((a, b) => (E({
            type: 5,
            id: a,
            dataRef: b
          }), () => E({
            type: 6,
            id: a
          }))),
          ab = (0, y.f)(a => (0, W.f)(K.mode, {
            0: () => null == B ? void 0 : B(a),
            1() {
              let b = K.value.slice(),
                c = b.findIndex(b => I(b, a));
              return -1 === c ? b.push(a) : b.splice(c, 1), null == B ? void 0 : B(b)
            }
          })),
          ac = (0, y.f)(a => E({
            type: 3,
            value: a
          })),
          ad = (0, y.f)(() => E({
            type: 4
          })),
          ae = (0, y.f)(a => {
            E({
              type: 7,
              element: a
            })
          }),
          af = (0, y.f)(a => {
            E({
              type: 8,
              element: a
            })
          }),
          ag = (0, p.useMemo)(() => ({
            onChange: ab,
            registerOption: aa,
            goToOption: $,
            closeListbox: X,
            openListbox: V,
            selectActiveOption: T,
            selectOption: R,
            search: ac,
            clearSearch: ad,
            setButtonElement: ae,
            setOptionsElement: af
          }), []),
          [ai, ak] = (0, _.m)({
            inherit: !0
          }),
          an = (0, p.useCallback)(() => {
            if (void 0 !== x) return null == B ? void 0 : B(x)
          }, [B, x]),
          ao = (0, Y.n)();
        return p.default.createElement(ak, {
          value: ai,
          props: {
            htmlFor: null == (c = K.buttonElement) ? void 0 : c.id
          },
          slot: {
            open: 0 === K.listboxState,
            disabled: l
          }
        }, p.default.createElement(M.j, null, p.default.createElement(ah.Provider, {
          value: ag
        }, p.default.createElement(aj.Provider, {
          value: K
        }, p.default.createElement(Q.z, {
          value: (0, W.f)(K.listboxState, {
            0: Q.A.Open,
            1: Q.A.Closed
          })
        }, null != h && null != z && p.default.createElement(N.f, {
          disabled: l,
          data: {
            [h]: z
          },
          form: g,
          onReset: an
        }), ao({
          ourProps: {
            ref: v
          },
          theirProps: q,
          slot: P,
          defaultTag: am,
          name: "Listbox"
        }))))))
      }),
      ar = (0, Y.t)(function(a, b) {
        var c;
        let d = ak("Listbox.Button"),
          e = ai("Listbox.Button"),
          f = (0, p.useId)(),
          g = (0, P.f)(),
          {
            id: h = g || `headlessui-listbox-button-${f}`,
            disabled: i = d.disabled || !1,
            autoFocus: j = !1,
            ...k
          } = a,
          l = (0, H.V)(b, (0, M.$)(), e.setButtonElement),
          m = (0, M.f)(),
          s = (0, y.f)(a => {
            switch (a.key) {
              case $.f.Enter:
                (0, V.o)(a.currentTarget);
                break;
              case $.f.Space:
              case $.f.ArrowDown:
                a.preventDefault(), (0, q.flushSync)(() => e.openListbox()), d.value || e.goToOption(S.b.First);
                break;
              case $.f.ArrowUp:
                a.preventDefault(), (0, q.flushSync)(() => e.openListbox()), d.value || e.goToOption(S.b.Last)
            }
          }),
          t = (0, y.f)(a => {
            a.key === $.f.Space && a.preventDefault()
          }),
          u = (0, y.f)(a => {
            var b;
            if ((0, R.f)(a.currentTarget)) return a.preventDefault();
            0 === d.listboxState ? ((0, q.flushSync)(() => e.closeListbox()), null == (b = d.buttonElement) || b.focus({
              preventScroll: !0
            })) : (a.preventDefault(), e.openListbox())
          }),
          v = (0, y.f)(a => a.preventDefault()),
          w = (0, _.I)([h]),
          x = (0, Z.A)(),
          {
            isFocusVisible: z,
            focusProps: A
          } = (0, n.f)({
            autoFocus: j
          }),
          {
            isHovered: B,
            hoverProps: C
          } = (0, o.f)({
            isDisabled: i
          }),
          {
            pressed: D,
            pressProps: E
          } = (0, r.f)({
            disabled: i
          }),
          G = (0, p.useMemo)(() => ({
            open: 0 === d.listboxState,
            active: D || 0 === d.listboxState,
            disabled: i,
            invalid: d.invalid,
            value: d.value,
            hover: B,
            focus: z,
            autofocus: j
          }), [d.listboxState, d.value, i, B, z, D, d.invalid, j]),
          I = (0, Y.w)(m(), {
            ref: l,
            id: h,
            type: (0, F.f)(a, d.buttonElement),
            "aria-haspopup": "listbox",
            "aria-controls": null == (c = d.optionsElement) ? void 0 : c.id,
            "aria-expanded": 0 === d.listboxState,
            "aria-labelledby": w,
            "aria-describedby": x,
            disabled: i || void 0,
            autoFocus: j,
            onKeyDown: s,
            onKeyUp: t,
            onKeyPress: v,
            onClick: u
          }, A, C, E);
        return (0, Y.n)()({
          ourProps: I,
          theirProps: k,
          slot: G,
          defaultTag: "button",
          name: "Listbox.Button"
        })
      }),
      as = _.Q,
      at = (0, Y.t)(function(a, b) {
        var c, d;
        let e = (0, p.useId)(),
          {
            id: f = `headlessui-listbox-options-${e}`,
            anchor: g,
            portal: h = !1,
            modal: i = !0,
            transition: j = !1,
            ...k
          } = a,
          l = (0, M.L)(g),
          [m, n] = (0, p.useState)(null);
        l && (h = !0);
        let o = ak("Listbox.Options"),
          r = ai("Listbox.Options"),
          s = (0, E.f)(o.optionsElement),
          t = (0, Q.N)(),
          [u, A] = (0, K.S)(j, m, null !== t ? (t & Q.A.Open) === Q.A.Open : 0 === o.listboxState);
        (0, C.f)(u, o.buttonElement, r.closeListbox);
        let B = !o.__demoMode && i && 0 === o.listboxState;
        (0, G.f)(B, s);
        let D = !o.__demoMode && i && 0 === o.listboxState;
        (0, z.f)(D, {
          allowed: (0, p.useCallback)(() => [o.buttonElement, o.optionsElement], [o.buttonElement, o.optionsElement])
        });
        let F = 0 !== o.listboxState,
          I = !(0, v.f)(F, o.buttonElement) && u,
          J = u && 1 === o.listboxState,
          L = (0, O.o)(J, o.value),
          N = (0, y.f)(a => o.compare(L, a)),
          P = (0, p.useMemo)(() => {
            var a;
            if (null == l || !(null != (a = null == l ? void 0 : l.to) && a.includes("selection"))) return null;
            let b = o.options.findIndex(a => N(a.dataRef.current.value));
            return -1 === b && (b = 0), b
          }, [l, o.options]),
          R = (() => {
            if (null == l) return;
            if (null === P) return {
              ...l,
              inner: void 0
            };
            let a = Array.from(o.listRef.current.values());
            return {
              ...l,
              inner: {
                listRef: {
                  current: a
                },
                index: P
              }
            }
          })(),
          [T, V] = (0, M.X)(R),
          Z = (0, M.S)(),
          _ = (0, H.V)(b, l ? T : null, r.setOptionsElement, n),
          ab = (0, w.f)();
        (0, p.useEffect)(() => {
          var a;
          let b = o.optionsElement;
          b && 0 === o.listboxState && b !== (null == (a = (0, X.f)(b)) ? void 0 : a.activeElement) && (null == b || b.focus({
            preventScroll: !0
          }))
        }, [o.listboxState, o.optionsElement]);
        let ac = (0, y.f)(a => {
            var b, c;
            switch (ab.dispose(), a.key) {
              case $.f.Space:
                if ("" !== o.searchQuery) return a.preventDefault(), a.stopPropagation(), r.search(a.key);
              case $.f.Enter:
                if (a.preventDefault(), a.stopPropagation(), null !== o.activeOptionIndex) {
                  let {
                    dataRef: a
                  } = o.options[o.activeOptionIndex];
                  r.onChange(a.current.value)
                }
                0 === o.mode && ((0, q.flushSync)(() => r.closeListbox()), null == (b = o.buttonElement) || b.focus({
                  preventScroll: !0
                }));
                break;
              case (0, W.f)(o.orientation, {
                vertical: $.f.ArrowDown,
                horizontal: $.f.ArrowRight
              }):
                return a.preventDefault(), a.stopPropagation(), r.goToOption(S.b.Next);
              case (0, W.f)(o.orientation, {
                vertical: $.f.ArrowUp,
                horizontal: $.f.ArrowLeft
              }):
                return a.preventDefault(), a.stopPropagation(), r.goToOption(S.b.Previous);
              case $.f.Home:
              case $.f.PageUp:
                return a.preventDefault(), a.stopPropagation(), r.goToOption(S.b.First);
              case $.f.End:
              case $.f.PageDown:
                return a.preventDefault(), a.stopPropagation(), r.goToOption(S.b.Last);
              case $.f.Escape:
                a.preventDefault(), a.stopPropagation(), (0, q.flushSync)(() => r.closeListbox()), null == (c = o.buttonElement) || c.focus({
                  preventScroll: !0
                });
                return;
              case $.f.Tab:
                a.preventDefault(), a.stopPropagation(), (0, q.flushSync)(() => r.closeListbox()), (0, U.e)(o.buttonElement, a.shiftKey ? U.b.Previous : U.b.Next);
                break;
              default:
                1 === a.key.length && (r.search(a.key), ab.setTimeout(() => r.clearSearch(), 350))
            }
          }),
          ad = null == (c = o.buttonElement) ? void 0 : c.id,
          ae = (0, p.useMemo)(() => ({
            open: 0 === o.listboxState
          }), [o.listboxState]),
          af = (0, Y.w)(l ? Z() : {}, {
            id: f,
            ref: _,
            "aria-activedescendant": null === o.activeOptionIndex || null == (d = o.options[o.activeOptionIndex]) ? void 0 : d.id,
            "aria-multiselectable": 1 === o.mode || void 0,
            "aria-labelledby": ad,
            "aria-orientation": o.orientation,
            onKeyDown: ac,
            role: "listbox",
            tabIndex: 0 === o.listboxState ? 0 : void 0,
            style: {
              ...k.style,
              ...V,
              "--button-width": (0, x.f)(o.buttonElement, !0).width
            },
            ...(0, K.p)(A)
          }),
          ag = (0, Y.n)();
        return p.default.createElement(aa.f, {
          enabled: !!h && (a.static || u)
        }, p.default.createElement(aj.Provider, {
          value: 1 === o.mode ? o : {
            ...o,
            isSelected: N
          }
        }, ag({
          ourProps: af,
          theirProps: k,
          slot: ae,
          defaultTag: "div",
          features: ao,
          visible: I,
          name: "Listbox.Options"
        })))
      }),
      au = (0, Y.t)(function(a, b) {
        let c = (0, p.useId)(),
          {
            id: d = `headlessui-listbox-option-${c}`,
            disabled: e = !1,
            value: f,
            ...g
          } = a,
          h = !0 === (0, p.useContext)(an),
          i = ak("Listbox.Option"),
          j = ai("Listbox.Option"),
          k = null !== i.activeOptionIndex && i.options[i.activeOptionIndex].id === d,
          l = i.isSelected(f),
          m = (0, p.useRef)(null),
          n = (0, I.f)(m),
          o = (0, B.f)({
            disabled: e,
            value: f,
            domRef: m,
            get textValue() {
              return n()
            }
          }),
          r = (0, H.V)(b, m, a => {
            a ? i.listRef.current.set(d, a) : i.listRef.current.delete(d)
          });
        (0, A.f)(() => {
          if (!i.__demoMode && 0 === i.listboxState && k && 0 !== i.activationTrigger) return (0, T.f)().requestAnimationFrame(() => {
            var a, b;
            null == (b = null == (a = m.current) ? void 0 : a.scrollIntoView) || b.call(a, {
              block: "nearest"
            })
          })
        }, [m, k, i.__demoMode, i.listboxState, i.activationTrigger, i.activeOptionIndex]), (0, A.f)(() => {
          if (!h) return j.registerOption(d, o)
        }, [o, d, h]);
        let s = (0, y.f)(a => {
            var b;
            if (e) return a.preventDefault();
            j.onChange(f), 0 === i.mode && ((0, q.flushSync)(() => j.closeListbox()), null == (b = i.buttonElement) || b.focus({
              preventScroll: !0
            }))
          }),
          t = (0, y.f)(() => {
            if (e) return j.goToOption(S.b.Nothing);
            j.goToOption(S.b.Specific, d)
          }),
          u = (0, J.f)(),
          v = (0, y.f)(a => {
            u.update(a), !e && (k || j.goToOption(S.b.Specific, d, 0))
          }),
          w = (0, y.f)(a => {
            u.wasMoved(a) && (e || k || j.goToOption(S.b.Specific, d, 0))
          }),
          x = (0, y.f)(a => {
            u.wasMoved(a) && (e || k && j.goToOption(S.b.Nothing))
          }),
          z = (0, p.useMemo)(() => ({
            active: k,
            focus: k,
            selected: l,
            disabled: e,
            selectedOption: l && h
          }), [k, l, e, h]),
          C = h ? {} : {
            id: d,
            ref: r,
            role: "option",
            tabIndex: !0 === e ? void 0 : -1,
            "aria-disabled": !0 === e || void 0,
            "aria-selected": l,
            disabled: void 0,
            onClick: s,
            onFocus: t,
            onPointerEnter: v,
            onMouseEnter: v,
            onPointerMove: w,
            onMouseMove: w,
            onPointerLeave: x,
            onMouseLeave: x
          },
          D = (0, Y.n)();
        return !l && h ? null : D({
          ourProps: C,
          theirProps: g,
          slot: z,
          defaultTag: "div",
          name: "Listbox.Option"
        })
      }),
      av = Object.assign(aq, {
        Button: ar,
        Label: as,
        Options: at,
        Option: au,
        SelectedOption: (0, Y.t)(function(a, b) {
          let {
            options: c,
            placeholder: d,
            ...e
          } = a, f = {
            ref: (0, H.V)(b)
          }, g = ak("ListboxSelectedOption"), h = (0, p.useMemo)(() => ({}), []), i = void 0 === g.value || null === g.value || 1 === g.mode && Array.isArray(g.value) && 0 === g.value.length, j = (0, Y.n)();
          return p.default.createElement(an.Provider, {
            value: !0
          }, j({
            ourProps: f,
            theirProps: {
              ...e,
              children: p.default.createElement(p.default.Fragment, null, d && i ? d : c)
            },
            slot: h,
            defaultTag: ap,
            name: "ListboxSelectedOption"
          }))
        })
      });
    var aw = a.i(7670),
      ax = a.i(38824);

    function ay(a) {
      let {
        open: b
      } = a;
      return (0, aw.f)("x:focus-visible:nextra-focus", b ? "x:opacity-100" : "x:opacity-0", "x:motion-reduce:transition-none x:transition-opacity x:min-w-(--button-width) x:z-30 x:max-h-64 x:rounded-md x:border x:border-black/5 x:backdrop-blur-md x:bg-nextra-bg/70 x:py-1 x:text-sm x:shadow-lg x:dark:border-white/20")
    }

    function az(a) {
      return (0, l.jsx)(au, {
        value: a.id,
        as: p.Fragment,
        children: b => {
          let {
            selected: c,
            focus: d
          } = b;
          return (0, l.jsxs)("li", {
            className: (0, aw.f)(d ? "x:bg-primary-100 x:text-primary-800 x:dark:text-primary-500 x:dark:bg-primary-500/10" : "x:text-gray-800 x:dark:text-gray-100", "x:cursor-pointer x:whitespace-nowrap x:py-1.5 x:px-3", "x:transition-colors", c && "x:flex x:items-center x:justify-between x:gap-3"),
            children: [a.name, c && (0, l.jsx)(ax.f, {
              height: "1em"
            })]
          })
        }
      }, a.id)
    }
    a.s(["f", 0, a => {
      let b, c, d, e, f, g, h = (0, m.c)(18),
        {
          options: i,
          onChange: j,
          selectedOption: k,
          value: n,
          title: o,
          className: p,
          anchor: q
        } = a;
      h[0] !== q ? (b = void 0 === q ? {
        to: "top start",
        gap: 10
      } : q, h[0] = q, h[1] = b) : b = h[1];
      let r = b;
      return h[2] !== p ? (c = a => {
        let {
          hover: b,
          open: c,
          focus: d
        } = a;
        return (0, aw.f)("x:cursor-pointer", "x:h-7 x:rounded-md x:px-2 x:text-xs x:font-medium x:transition-colors", c ? "x:bg-gray-200 x:text-gray-900 x:dark:bg-primary-100/10 x:dark:text-gray-50" : b ? "x:bg-gray-200 x:text-gray-900 x:dark:bg-primary-100/5 x:dark:text-gray-50" : "x:text-gray-600 x:dark:text-gray-400", d && "x:nextra-focus", p)
      }, h[2] = p, h[3] = c) : c = h[3], h[4] !== k || h[5] !== c || h[6] !== o ? (d = (0, l.jsx)(ar, {
        title: o,
        className: c,
        children: k
      }), h[4] = k, h[5] = c, h[6] = o, h[7] = d) : d = h[7], h[8] !== i ? (e = i.map(az), h[8] = i, h[9] = e) : e = h[9], h[10] !== r || h[11] !== e ? (f = (0, l.jsx)(at, {
        as: "ul",
        transition: !0,
        anchor: r,
        className: ay,
        children: e
      }), h[10] = r, h[11] = e, h[12] = f) : f = h[12], h[13] !== j || h[14] !== d || h[15] !== f || h[16] !== n ? (g = (0, l.jsxs)(av, {
        value: n,
        onChange: j,
        children: [d, f]
      }), h[13] = j, h[14] = d, h[15] = f, h[16] = n, h[17] = g) : g = h[17], g
    }], 9531)
  }, 68834, a => {
    var b = a.i(71645);
    let c = a => {
        let b, c = new Set,
          d = (a, d) => {
            let e = "function" == typeof a ? a(b) : a;
            if (!Object.is(e, b)) {
              let a = b;
              b = (null != d ? d : "object" != typeof e || null === e) ? e : Object.assign({}, b, e), c.forEach(c => c(b, a))
            }
          },
          e = () => b,
          f = {
            setState: d,
            getState: e,
            getInitialState: () => g,
            subscribe: a => (c.add(a), () => c.delete(a))
          },
          g = b = a(d, e, f);
        return f
      },
      d = a => a,
      e = a => {
        let e = a ? c(a) : c,
          f = a => (function(a, c = d) {
            let e = b.default.useSyncExternalStore(a.subscribe, () => c(a.getState()), () => c(a.getInitialState()));
            return b.default.useDebugValue(e), e
          })(e, a);
        return Object.assign(f, e), f
      };
    a.s(["f", 0, a => a ? e(a) : e], 68834)
  }]
})(), 18566, (a, b, c) => {
  b.exports = a.r(76562)
}]);
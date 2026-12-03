(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 63178, e => {
  "use strict";
  var t = e.i(71645),
    n = (e, t, n, r, o, i, l, s) => {
      let a = document.documentElement,
        u = ["light", "dark"];

      function c(t) {
        var n;
        (Array.isArray(e) ? e : [e]).forEach(e => {
          let n = "class" === e,
            r = n && i ? o.map(e => i[e] || e) : o;
          n ? (a.classList.remove(...r), a.classList.add(i && i[t] ? i[t] : t)) : a.setAttribute(e, t)
        }), n = t, s && u.includes(n) && (a.style.colorScheme = n)
      }
      if (r) c(r);
      else try {
        let e = localStorage.getItem(t) || n,
          r = l && "system" === e ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : e;
        c(r)
      } catch (e) {}
    },
    r = ["light", "dark"],
    o = "(prefers-color-scheme: dark)",
    i = "u" < typeof window,
    l = t.createContext(void 0),
    s = {
      setTheme: e => {},
      themes: []
    },
    a = () => {
      var e;
      return null != (e = t.useContext(l)) ? e : s
    },
    u = e => t.useContext(l) ? t.createElement(t.Fragment, null, e.children) : t.createElement(d, {
      ...e
    }),
    c = ["light", "dark"],
    d = ({
      forcedTheme: e,
      disableTransitionOnChange: n = !1,
      enableSystem: i = !0,
      enableColorScheme: s = !0,
      storageKey: a = "theme",
      themes: u = c,
      defaultTheme: d = i ? "system" : "light",
      attribute: v = "data-theme",
      value: g,
      children: x,
      nonce: b,
      scriptProps: y
    }) => {
      let [E, w] = t.useState(() => p(a, d)), [S, C] = t.useState(() => "system" === E ? h() : E), T = g ? Object.values(g) : u, O = t.useCallback(e => {
        let t = e;
        if (!t) return;
        "system" === e && i && (t = h());
        let o = g ? g[t] : t,
          l = n ? m(b) : null,
          a = document.documentElement,
          u = e => {
            "class" === e ? (a.classList.remove(...T), o && a.classList.add(o)) : e.startsWith("data-") && (o ? a.setAttribute(e, o) : a.removeAttribute(e))
          };
        if (Array.isArray(v) ? v.forEach(u) : u(v), s) {
          let e = r.includes(d) ? d : null,
            n = r.includes(t) ? t : e;
          a.style.colorScheme = n
        }
        null == l || l()
      }, [b]), R = t.useCallback(e => {
        let t = "function" == typeof e ? e(E) : e;
        w(t);
        try {
          localStorage.setItem(a, t)
        } catch (e) {}
      }, [E]), M = t.useCallback(t => {
        C(h(t)), "system" === E && i && !e && O("system")
      }, [E, e]);
      t.useEffect(() => {
        let e = window.matchMedia(o);
        return e.addListener(M), M(e), () => e.removeListener(M)
      }, [M]), t.useEffect(() => {
        let e = e => {
          e.key === a && (e.newValue ? w(e.newValue) : R(d))
        };
        return window.addEventListener("storage", e), () => window.removeEventListener("storage", e)
      }, [R]), t.useEffect(() => {
        O(null != e ? e : E)
      }, [e, E]);
      let k = t.useMemo(() => ({
        theme: E,
        setTheme: R,
        forcedTheme: e,
        resolvedTheme: "system" === E ? S : E,
        themes: i ? [...u, "system"] : u,
        systemTheme: i ? S : void 0
      }), [E, R, e, S, i, u]);
      return t.createElement(l.Provider, {
        value: k
      }, t.createElement(f, {
        forcedTheme: e,
        storageKey: a,
        attribute: v,
        enableSystem: i,
        enableColorScheme: s,
        defaultTheme: d,
        value: g,
        themes: u,
        nonce: b,
        scriptProps: y
      }), x)
    },
    f = t.memo(({
      forcedTheme: e,
      storageKey: r,
      attribute: o,
      enableSystem: i,
      enableColorScheme: l,
      defaultTheme: s,
      value: a,
      themes: u,
      nonce: c,
      scriptProps: d
    }) => {
      let f = JSON.stringify([o, r, s, e, u, a, i, l]).slice(1, -1);
      return t.createElement("script", {
        ...d,
        suppressHydrationWarning: !0,
        nonce: "u" < typeof window ? c : "",
        dangerouslySetInnerHTML: {
          __html: `(${n.toString()})(${f})`
        }
      })
    }),
    p = (e, t) => {
      let n;
      if (!i) {
        try {
          n = localStorage.getItem(e) || void 0
        } catch (e) {}
        return n || t
      }
    },
    m = e => {
      let t = document.createElement("style");
      return e && t.setAttribute("nonce", e), t.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")), document.head.appendChild(t), () => {
        window.getComputedStyle(document.body), setTimeout(() => {
          document.head.removeChild(t)
        }, 1)
      }
    },
    h = e => (e || (e = window.matchMedia(o)), e.matches ? "dark" : "light");
  e.s(["ThemeProvider", () => u, "useTheme", () => a])
}, 81933, (e, t, n) => {
  "use strict";
  let r, o, i;
  var l, s, a = Object.create,
    u = Object.defineProperty,
    c = Object.getOwnPropertyDescriptor,
    d = Object.getOwnPropertyNames,
    f = Object.getPrototypeOf,
    p = Object.prototype.hasOwnProperty,
    m = (e, t, n, r) => {
      if (t && "object" == typeof t || "function" == typeof t)
        for (let o of d(t)) p.call(e, o) || o === n || u(e, o, {
          get: () => t[o],
          enumerable: !(r = c(t, o)) || r.enumerable
        });
      return e
    },
    h = {},
    v = {
      $dispatcherGuard: () => k,
      $makeReadOnly: () => I,
      $reset: () => F,
      $structuralCheck: () => N,
      c: () => C,
      clearRenderCounterRegistry: () => L,
      renderCounterRegistry: () => P,
      useRenderCounter: () => A
    };
  for (var g in v) u(h, g, {
    get: v[g],
    enumerable: !0
  });
  t.exports = m(u({}, "__esModule", {
    value: !0
  }), h);
  var x = (i = null != (r = e.r(71645)) ? a(f(r)) : {}, m(!o && r && r.__esModule ? i : u(i, "default", {
      value: r,
      enumerable: !0
    }), r)),
    {
      useRef: b,
      useEffect: y,
      isValidElement: E
    } = x,
    w = null != (l = x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE) ? l : x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    S = Symbol.for("react.memo_cache_sentinel"),
    C = "function" == typeof(null == (s = x.__COMPILER_RUNTIME) ? void 0 : s.c) ? x.__COMPILER_RUNTIME.c : function(e) {
      return x.useMemo(() => {
        let t = Array(e);
        for (let n = 0; n < e; n++) t[n] = S;
        return t[S] = !0, t
      }, [])
    },
    T = {};
  ["readContext", "useCallback", "useContext", "useEffect", "useImperativeHandle", "useInsertionEffect", "useLayoutEffect", "useMemo", "useReducer", "useRef", "useState", "useDebugValue", "useDeferredValue", "useTransition", "useMutableSource", "useSyncExternalStore", "useId", "unstable_isNewReconciler", "getCacheSignal", "getCacheForType", "useCacheRefresh"].forEach(e => {
    T[e] = () => {
      throw Error(`[React] Unexpected React hook call (${e}) from a React compiled function. Check that all hooks are called directly and named according to convention ('use[A-Z]') `)
    }
  });
  var O = null;

  function R(e) {
    return w.ReactCurrentDispatcher.current = e, w.ReactCurrentDispatcher.current
  }
  T.useMemoCache = e => {
    if (null != O) return O.useMemoCache(e);
    throw Error("React Compiler internal invariant violation: unexpected null dispatcher")
  };
  var M = [];

  function k(e) {
    let t = w.ReactCurrentDispatcher.current;
    if (0 === e) {
      if (M.push(t), 1 === M.length && (O = t), t === T) throw Error("[React] Unexpected call to custom hook or component from a React compiled function. Check that (1) all hooks are called directly and named according to convention ('use[A-Z]') and (2) components are returned as JSX instead of being directly invoked.");
      R(T)
    } else if (1 === e) {
      let e = M.pop();
      if (null == e) throw Error("React Compiler internal error: unexpected null in guard stack");
      0 === M.length && (O = null), R(e)
    } else if (2 === e) M.push(t), R(O);
    else if (3 === e) {
      let e = M.pop();
      if (null == e) throw Error("React Compiler internal error: unexpected null in guard stack");
      R(e)
    } else throw Error("React Compiler internal error: unreachable block" + e)
  }

  function F(e) {
    for (let t = 0; t < e.length; t++) e[t] = S
  }

  function I() {
    throw Error("TODO: implement $makeReadOnly in react-compiler-runtime")
  }
  var P = new Map;

  function L() {
    for (let e of P.values()) e.forEach(e => {
      e.count = 0
    })
  }

  function A(e) {
    let t = b(null);
    null != t.current && (t.current.count += 1), y(() => {
      if (null == t.current) {
        let n, r = {
          count: 0
        };
        null == (n = P.get(e)) && (n = new Set, P.set(e, n)), n.add(r), t.current = r
      }
      return () => {
        var n;
        let r;
        null !== t.current && (n = t.current, null != (r = P.get(e)) && r.delete(n))
      }
    })
  }
  var D = new Set;

  function N(e, t, n, r, o, i) {
    function l(e, t, l, s) {
      let a = `${r}:${i} [${o}] ${n}${l} changed from ${e} to ${t} at depth ${s}`;
      D.has(a) || (D.add(a), console.error(a))
    }! function e(t, n, r, o) {
      if (!(o > 2)) {
        if (t !== n)
          if (typeof t != typeof n) l(`type ${typeof t}`, `type ${typeof n}`, r, o);
          else if ("object" == typeof t) {
          let i = Array.isArray(t),
            s = Array.isArray(n);
          if (null === t && null !== n) l("null", `type ${typeof n}`, r, o);
          else if (null === n) l(`type ${typeof t}`, "null", r, o);
          else if (t instanceof Map)
            if (n instanceof Map)
              if (t.size !== n.size) l(`Map instance with size ${t.size}`, `Map instance with size ${n.size}`, r, o);
              else
                for (let [i, s] of t) n.has(i) ? e(s, n.get(i), `${r}.get(${i})`, o + 1) : l(`Map instance with key ${i}`, `Map instance without key ${i}`, r, o);
          else l("Map instance", "other value", r, o);
          else if (n instanceof Map) l("other value", "Map instance", r, o);
          else if (t instanceof Set)
            if (n instanceof Set)
              if (t.size !== n.size) l(`Set instance with size ${t.size}`, `Set instance with size ${n.size}`, r, o);
              else
                for (let e of n) t.has(e) || l(`Set instance without element ${e}`, `Set instance with element ${e}`, r, o);
          else l("Set instance", "other value", r, o);
          else if (n instanceof Set) l("other value", "Set instance", r, o);
          else if (i || s)
            if (i !== s) l(`type ${i?"array":"object"}`, `type ${s?"array":"object"}`, r, o);
            else if (t.length !== n.length) l(`array with length ${t.length}`, `array with length ${n.length}`, r, o);
          else
            for (let i = 0; i < t.length; i++) e(t[i], n[i], `${r}[${i}]`, o + 1);
          else if (E(t) || E(n)) E(t) !== E(n) ? l(`type ${E(t)?"React element":"object"}`, `type ${E(n)?"React element":"object"}`, r, o) : t.type !== n.type ? l(`React element of type ${t.type}`, `React element of type ${n.type}`, r, o) : e(t.props, n.props, `[props of ${r}]`, o + 1);
          else {
            for (let e in n) e in t || l(`object without key ${e}`, `object with key ${e}`, r, o);
            for (let i in t) i in n ? e(t[i], n[i], `${r}.${i}`, o + 1) : l(`object with key ${i}`, `object without key ${i}`, r, o)
          }
        } else {
          if ("function" == typeof t) return;
          isNaN(t) || isNaN(n) ? isNaN(t) !== isNaN(n) && l(`${isNaN(t)?"NaN":"non-NaN value"}`, `${isNaN(n)?"NaN":"non-NaN value"}`, r, o) : t !== n && l(t, n, r, o)
        }
      }
    }(e, t, "", 0)
  }
}, 29427, 71330, 80758, 2155, 68578, 44508, 46725, 35696, 41444, 14189, 94487, 1893, 97701, 20, e => {
  "use strict";
  let t, n, r;
  var o = e.i(71645);
  let i = "u" > typeof document ? o.default.useLayoutEffect : () => {},
    l = ["input:not([disabled]):not([type=hidden])", "select:not([disabled])", "textarea:not([disabled])", "button:not([disabled])", "a[href]", "area[href]", "summary", "iframe", "object", "embed", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable^="false"])'];
  l.join(":not([hidden]),"), l.push('[tabindex]:not([tabindex="-1"]):not([disabled])'), l.join(':not([hidden]):not([tabindex="-1"]),');
  let s = e => {
      var t;
      return null != (t = null == e ? void 0 : e.ownerDocument) ? t : document
    },
    a = e => e && "window" in e && e.window === e ? e : s(e).defaultView || window;
  class u {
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
    constructor(e, t) {
      this.nativeEvent = t, this.target = t.target, this.currentTarget = t.currentTarget, this.relatedTarget = t.relatedTarget, this.bubbles = t.bubbles, this.cancelable = t.cancelable, this.defaultPrevented = t.defaultPrevented, this.eventPhase = t.eventPhase, this.isTrusted = t.isTrusted, this.timeStamp = t.timeStamp, this.type = e
    }
  }

  function c(e) {
    var t;
    let n, r = (0, o.useRef)({
      isFocused: !1,
      observer: null
    });
    i(() => {
      let e = r.current;
      return () => {
        e.observer && (e.observer.disconnect(), e.observer = null)
      }
    }, []);
    let l = (t = t => {
      null == e || e(t)
    }, n = (0, o.useRef)(null), i(() => {
      n.current = t
    }, [t]), (0, o.useCallback)((...e) => {
      let t = n.current;
      return null == t ? void 0 : t(...e)
    }, []));
    return (0, o.useCallback)(e => {
      if (e.target instanceof HTMLButtonElement || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        r.current.isFocused = !0;
        let t = e.target;
        t.addEventListener("focusout", e => {
          r.current.isFocused = !1, t.disabled && l(new u("blur", e)), r.current.observer && (r.current.observer.disconnect(), r.current.observer = null)
        }, {
          once: !0
        }), r.current.observer = new MutationObserver(() => {
          if (r.current.isFocused && t.disabled) {
            var e;
            null == (e = r.current.observer) || e.disconnect();
            let n = t === document.activeElement ? null : document.activeElement;
            t.dispatchEvent(new FocusEvent("blur", {
              relatedTarget: n
            })), t.dispatchEvent(new FocusEvent("focusout", {
              bubbles: !0,
              relatedTarget: n
            }))
          }
        }), r.current.observer.observe(t, {
          attributes: !0,
          attributeFilter: ["disabled"]
        })
      }
    }, [l])
  }

  function d(e) {
    var t;
    return !("u" < typeof window) && null != window.navigator && ((null == (t = window.navigator.userAgentData) ? void 0 : t.brands.some(t => e.test(t.brand))) || e.test(window.navigator.userAgent))
  }

  function f(e) {
    var t;
    return "u" > typeof window && null != window.navigator && e.test((null == (t = window.navigator.userAgentData) ? void 0 : t.platform) || window.navigator.platform)
  }

  function p(e) {
    let t = null;
    return () => (null == t && (t = e()), t)
  }
  let m = p(function() {
      return f(/^Mac/i)
    }),
    h = p(function() {
      return f(/^iPhone/i)
    }),
    v = p(function() {
      return f(/^iPad/i) || m() && navigator.maxTouchPoints > 1
    }),
    g = p(function() {
      return h() || v()
    });
  p(function() {
    return m() || g()
  }), p(function() {
    return d(/AppleWebKit/i) && !x()
  });
  let x = p(function() {
      return d(/Chrome/i)
    }),
    b = p(function() {
      return d(/Android/i)
    });
  p(function() {
    return d(/Firefox/i)
  }), e.i(47167);
  let y = {
    prefix: String(Math.round(1e10 * Math.random())),
    current: 0
  };
  o.default.createContext(y), o.default.createContext(!1), "u" > typeof window && window.document && window.document.createElement, new WeakMap;
  o.default.useId;
  let E = null,
    w = new Set,
    S = new Map,
    C = !1,
    T = !1,
    O = {
      Tab: !0,
      Escape: !0
    };

  function R(e, t) {
    for (let n of w) n(e, t)
  }

  function M(e) {
    C = !0, e.metaKey || !m() && e.altKey || e.ctrlKey || "Control" === e.key || "Shift" === e.key || "Meta" === e.key || (E = "keyboard", R("keyboard", e))
  }

  function k(e) {
    E = "pointer", ("mousedown" === e.type || "pointerdown" === e.type) && (C = !0, R("pointer", e))
  }

  function F(e) {
    (0 === e.mozInputSource && e.isTrusted || (b() && e.pointerType ? "click" === e.type && 1 === e.buttons : 0 === e.detail && !e.pointerType)) && (C = !0, E = "virtual")
  }

  function I(e) {
    e.target !== window && e.target !== document && e.isTrusted && (C || T || (E = "virtual", R("virtual", e)), C = !1, T = !1)
  }

  function P() {
    C = !1, T = !0
  }

  function L(e) {
    if ("u" < typeof window || S.get(a(e))) return;
    let t = a(e),
      n = s(e),
      r = t.HTMLElement.prototype.focus;
    t.HTMLElement.prototype.focus = function() {
      C = !0, r.apply(this, arguments)
    }, n.addEventListener("keydown", M, !0), n.addEventListener("keyup", M, !0), n.addEventListener("click", F, !0), t.addEventListener("focus", I, !0), t.addEventListener("blur", P, !1), "u" > typeof PointerEvent ? (n.addEventListener("pointerdown", k, !0), n.addEventListener("pointermove", k, !0), n.addEventListener("pointerup", k, !0)) : (n.addEventListener("mousedown", k, !0), n.addEventListener("mousemove", k, !0), n.addEventListener("mouseup", k, !0)), t.addEventListener("beforeunload", () => {
      A(e)
    }, {
      once: !0
    }), S.set(t, {
      focus: r
    })
  }
  let A = (e, t) => {
    let n = a(e),
      r = s(e);
    t && r.removeEventListener("DOMContentLoaded", t), S.has(n) && (n.HTMLElement.prototype.focus = S.get(n).focus, r.removeEventListener("keydown", M, !0), r.removeEventListener("keyup", M, !0), r.removeEventListener("click", F, !0), n.removeEventListener("focus", I, !0), n.removeEventListener("blur", P, !1), "u" > typeof PointerEvent ? (r.removeEventListener("pointerdown", k, !0), r.removeEventListener("pointermove", k, !0), r.removeEventListener("pointerup", k, !0)) : (r.removeEventListener("mousedown", k, !0), r.removeEventListener("mousemove", k, !0), r.removeEventListener("mouseup", k, !0)), S.delete(n))
  };

  function D() {
    return "pointer" !== E
  }
  "u" > typeof document && ("loading" !== (t = s(void 0)).readyState ? L(void 0) : t.addEventListener("DOMContentLoaded", () => {
    L(void 0)
  }));
  let N = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);

  function j(e, t) {
    return !!t && !!e && e.contains(t)
  }

  function _() {
    let e = (0, o.useRef)(new Map),
      t = (0, o.useCallback)((t, n, r, o) => {
        let i = (null == o ? void 0 : o.once) ? (...t) => {
          e.current.delete(r), r(...t)
        } : r;
        e.current.set(r, {
          type: n,
          eventTarget: t,
          fn: i,
          options: o
        }), t.addEventListener(n, i, o)
      }, []),
      n = (0, o.useCallback)((t, n, r, o) => {
        var i;
        let l = (null == (i = e.current.get(r)) ? void 0 : i.fn) || r;
        t.removeEventListener(n, l, o), e.current.delete(r)
      }, []),
      r = (0, o.useCallback)(() => {
        e.current.forEach((e, t) => {
          n(e.eventTarget, e.type, t, e.options)
        })
      }, [n]);
    return (0, o.useEffect)(() => r, [r]), {
      addGlobalListener: t,
      removeGlobalListener: n,
      removeAllGlobalListeners: r
    }
  }

  function H(e = {}) {
    var t;
    let {
      autoFocus: n = !1,
      isTextInput: r,
      within: i
    } = e, l = (0, o.useRef)({
      isFocused: !1,
      isFocusVisible: n || D()
    }), [d, f] = (0, o.useState)(!1), [p, m] = (0, o.useState)(() => l.current.isFocused && l.current.isFocusVisible), h = (0, o.useCallback)(() => m(l.current.isFocused && l.current.isFocusVisible), []), v = (0, o.useCallback)(e => {
      l.current.isFocused = e, f(e), h()
    }, [h]);
    t = {
      isTextInput: r
    }, L(), (0, o.useEffect)(() => {
      let e = (e, n) => {
        var r;
        let o, i, u, c, d;
        r = !!(null == t ? void 0 : t.isTextInput), o = s(null == n ? void 0 : n.target), i = "u" > typeof window ? a(null == n ? void 0 : n.target).HTMLInputElement : HTMLInputElement, u = "u" > typeof window ? a(null == n ? void 0 : n.target).HTMLTextAreaElement : HTMLTextAreaElement, c = "u" > typeof window ? a(null == n ? void 0 : n.target).HTMLElement : HTMLElement, d = "u" > typeof window ? a(null == n ? void 0 : n.target).KeyboardEvent : KeyboardEvent, (r = r || o.activeElement instanceof i && !N.has(o.activeElement.type) || o.activeElement instanceof u || o.activeElement instanceof c && o.activeElement.isContentEditable) && "keyboard" === e && n instanceof d && !O[n.key] || (e => {
          l.current.isFocusVisible = e, h()
        })(D())
      };
      return w.add(e), () => {
        w.delete(e)
      }
    }, []);
    let {
      focusProps: g
    } = function(e) {
      let {
        isDisabled: t,
        onFocus: n,
        onBlur: r,
        onFocusChange: i
      } = e, l = (0, o.useCallback)(e => {
        if (e.target === e.currentTarget) return r && r(e), i && i(!1), !0
      }, [r, i]), a = c(l), u = (0, o.useCallback)(e => {
        var t;
        let r = s(e.target),
          o = r ? ((e = document) => e.activeElement)(r) : ((e = document) => e.activeElement)();
        e.target === e.currentTarget && o === (t = e.nativeEvent, t.target) && (n && n(e), i && i(!0), a(e))
      }, [i, n, a]);
      return {
        focusProps: {
          onFocus: !t && (n || i || r) ? u : void 0,
          onBlur: !t && (r || i) ? l : void 0
        }
      }
    }({
      isDisabled: i,
      onFocusChange: v
    }), {
      focusWithinProps: x
    } = function(e) {
      let {
        isDisabled: t,
        onBlurWithin: n,
        onFocusWithin: r,
        onFocusWithinChange: i
      } = e, l = (0, o.useRef)({
        isFocusWithin: !1
      }), {
        addGlobalListener: a,
        removeAllGlobalListeners: d
      } = _(), f = (0, o.useCallback)(e => {
        e.currentTarget.contains(e.target) && l.current.isFocusWithin && !e.currentTarget.contains(e.relatedTarget) && (l.current.isFocusWithin = !1, d(), n && n(e), i && i(!1))
      }, [n, i, l, d]), p = c(f), m = (0, o.useCallback)(e => {
        var t;
        if (!e.currentTarget.contains(e.target)) return;
        let n = s(e.target),
          o = ((e = document) => e.activeElement)(n);
        if (!l.current.isFocusWithin && o === (t = e.nativeEvent, t.target)) {
          r && r(e), i && i(!0), l.current.isFocusWithin = !0, p(e);
          let t = e.currentTarget;
          a(n, "focus", e => {
            if (l.current.isFocusWithin && !j(t, e.target)) {
              let r = new u("blur", new n.defaultView.FocusEvent("blur", {
                relatedTarget: e.target
              }));
              r.target = t, r.currentTarget = t, f(r)
            }
          }, {
            capture: !0
          })
        }
      }, [r, i, p, a, f]);
      return t ? {
        focusWithinProps: {
          onFocus: void 0,
          onBlur: void 0
        }
      } : {
        focusWithinProps: {
          onFocus: m,
          onBlur: f
        }
      }
    }({
      isDisabled: !i,
      onFocusWithinChange: v
    });
    return {
      isFocused: d,
      isFocusVisible: p,
      focusProps: i ? x : g
    }
  }
  e.s(["useFocusRing", () => H], 29427);
  let W = !1,
    B = 0;

  function $() {
    W = !0, setTimeout(() => {
      W = !1
    }, 50)
  }

  function z(e) {
    "touch" === e.pointerType && $()
  }

  function V() {
    if ("u" > typeof document) return "u" > typeof PointerEvent ? document.addEventListener("pointerup", z) : document.addEventListener("touchend", $), B++, () => {
      --B > 0 || ("u" > typeof PointerEvent ? document.removeEventListener("pointerup", z) : document.removeEventListener("touchend", $))
    }
  }

  function K(e) {
    let {
      onHoverStart: t,
      onHoverChange: n,
      onHoverEnd: r,
      isDisabled: i
    } = e, [l, a] = (0, o.useState)(!1), u = (0, o.useRef)({
      isHovered: !1,
      ignoreEmulatedMouseEvents: !1,
      pointerType: "",
      target: null
    }).current;
    (0, o.useEffect)(V, []);
    let {
      addGlobalListener: c,
      removeAllGlobalListeners: d
    } = _(), {
      hoverProps: f,
      triggerHoverEnd: p
    } = (0, o.useMemo)(() => {
      let e = (e, r) => {
          if (u.pointerType = r, i || "touch" === r || u.isHovered || !e.currentTarget.contains(e.target)) return;
          u.isHovered = !0;
          let l = e.currentTarget;
          u.target = l, c(s(e.target), "pointerover", e => {
            u.isHovered && u.target && !j(u.target, e.target) && o(e, e.pointerType)
          }, {
            capture: !0
          }), t && t({
            type: "hoverstart",
            target: l,
            pointerType: r
          }), n && n(!0), a(!0)
        },
        o = (e, t) => {
          let o = u.target;
          u.pointerType = "", u.target = null, "touch" !== t && u.isHovered && o && (u.isHovered = !1, d(), r && r({
            type: "hoverend",
            target: o,
            pointerType: t
          }), n && n(!1), a(!1))
        },
        l = {};
      return "u" > typeof PointerEvent ? (l.onPointerEnter = t => {
        W && "mouse" === t.pointerType || e(t, t.pointerType)
      }, l.onPointerLeave = e => {
        !i && e.currentTarget.contains(e.target) && o(e, e.pointerType)
      }) : (l.onTouchStart = () => {
        u.ignoreEmulatedMouseEvents = !0
      }, l.onMouseEnter = t => {
        u.ignoreEmulatedMouseEvents || W || e(t, "mouse"), u.ignoreEmulatedMouseEvents = !1
      }, l.onMouseLeave = e => {
        !i && e.currentTarget.contains(e.target) && o(e, "mouse")
      }), {
        hoverProps: l,
        triggerHoverEnd: o
      }
    }, [t, n, r, i, u, c, d]);
    return (0, o.useEffect)(() => {
      i && p({
        currentTarget: u.target
      }, u.pointerType)
    }, [i]), {
      hoverProps: f,
      isHovered: l
    }
  }
  e.s(["useHover", () => K], 71330);
  var U = Object.defineProperty,
    q = (e, t, n) => {
      let r;
      return (r = "symbol" != typeof t ? t + "" : t) in e ? U(e, r, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[r] = n, n
    };
  let G = new class {
    constructor() {
      q(this, "current", this.detect()), q(this, "handoffState", "pending"), q(this, "currentId", 0)
    }
    set(e) {
      this.current !== e && (this.handoffState = "pending", this.currentId = 0, this.current = e)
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

  function Y(e) {
    return G.isServer ? null : e instanceof Node ? e.ownerDocument : null != e && e.hasOwnProperty("current") && e.current instanceof Node ? e.current.ownerDocument : document
  }

  function X(e) {
    "function" == typeof queueMicrotask ? queueMicrotask(e) : Promise.resolve().then(e).catch(e => setTimeout(() => {
      throw e
    }))
  }

  function Q() {
    let e = [],
      t = {
        addEventListener: (e, n, r, o) => (e.addEventListener(n, r, o), t.add(() => e.removeEventListener(n, r, o))),
        requestAnimationFrame(...e) {
          let n = requestAnimationFrame(...e);
          return t.add(() => cancelAnimationFrame(n))
        },
        nextFrame: (...e) => t.requestAnimationFrame(() => t.requestAnimationFrame(...e)),
        setTimeout(...e) {
          let n = setTimeout(...e);
          return t.add(() => clearTimeout(n))
        },
        microTask(...e) {
          let n = {
            current: !0
          };
          return X(() => {
            n.current && e[0]()
          }), t.add(() => {
            n.current = !1
          })
        },
        style(e, t, n) {
          let r = e.style.getPropertyValue(t);
          return Object.assign(e.style, {
            [t]: n
          }), this.add(() => {
            Object.assign(e.style, {
              [t]: r
            })
          })
        },
        group(e) {
          let t = Q();
          return e(t), this.add(() => t.dispose())
        },
        add: t => (e.includes(t) || e.push(t), () => {
          let n = e.indexOf(t);
          if (n >= 0)
            for (let t of e.splice(n, 1)) t()
        }),
        dispose() {
          for (let t of e.splice(0)) t()
        }
      };
    return t
  }

  function Z() {
    let [e] = (0, o.useState)(Q);
    return (0, o.useEffect)(() => () => e.dispose(), [e]), e
  }
  e.s(["env", () => G], 80758), e.s(["getOwnerDocument", () => Y], 2155), e.s(["microTask", () => X], 68578), e.s(["disposables", () => Q], 44508), e.s(["useDisposables", () => Z], 46725);
  let J = (e, t) => {
    G.isServer ? (0, o.useEffect)(e, t) : (0, o.useLayoutEffect)(e, t)
  };

  function ee(e) {
    let t = (0, o.useRef)(e);
    return J(() => {
      t.current = e
    }, [e]), t
  }
  e.s(["useIsoMorphicEffect", () => J], 35696), e.s(["useLatestValue", () => ee], 41444);
  let et = function(e) {
    let t = ee(e);
    return o.default.useCallback((...e) => t.current(...e), [t])
  };

  function en({
    disabled: e = !1
  } = {}) {
    let t = (0, o.useRef)(null),
      [n, r] = (0, o.useState)(!1),
      i = Z(),
      l = et(() => {
        t.current = null, r(!1), i.dispose()
      }),
      s = et(e => {
        if (i.dispose(), null === t.current) {
          t.current = e.currentTarget, r(!0);
          {
            let n = Y(e.currentTarget);
            i.addEventListener(n, "pointerup", l, !1), i.addEventListener(n, "pointermove", e => {
              if (t.current) {
                var n, o;
                let i, l;
                r((i = e.width / 2, l = e.height / 2, n = {
                  top: e.clientY - l,
                  right: e.clientX + i,
                  bottom: e.clientY + l,
                  left: e.clientX - i
                }, o = t.current.getBoundingClientRect(), !(!n || !o || n.right < o.left || n.left > o.right || n.bottom < o.top || n.top > o.bottom)))
              }
            }, !1), i.addEventListener(n, "pointercancel", l, !1)
          }
        }
      });
    return {
      pressed: n,
      pressProps: e ? {} : {
        onPointerDown: s,
        onPointerUp: l,
        onClick: l
      }
    }
  }
  e.s(["useEvent", () => et], 14189), e.s(["useActivePress", () => en], 94487);
  let er = (0, o.createContext)(void 0);

  function eo() {
    return (0, o.useContext)(er)
  }

  function ei(...e) {
    return Array.from(new Set(e.flatMap(e => "string" == typeof e ? e.split(" ") : []))).filter(Boolean).join(" ")
  }

  function el(e, t, ...n) {
    if (e in t) {
      let r = t[e];
      return "function" == typeof r ? r(...n) : r
    }
    let r = Error(`Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(t).map(e=>`"${e}"`).join(", ")}.`);
    throw Error.captureStackTrace && Error.captureStackTrace(r, el), r
  }
  e.s(["useDisabled", () => eo], 1893), e.s(["match", () => el], 97701);
  var es = ((n = es || {})[n.None = 0] = "None", n[n.RenderStrategy = 1] = "RenderStrategy", n[n.Static = 2] = "Static", n),
    ea = ((r = ea || {})[r.Unmount = 0] = "Unmount", r[r.Hidden = 1] = "Hidden", r);

  function eu() {
    let e, t, n = (e = (0, o.useRef)([]), t = (0, o.useCallback)(t => {
      for (let n of e.current) null != n && ("function" == typeof n ? n(t) : n.current = t)
    }, []), (...n) => {
      if (!n.every(e => null == e)) return e.current = n, t
    });
    return (0, o.useCallback)(e => (function({
      ourProps: e,
      theirProps: t,
      slot: n,
      defaultTag: r,
      features: o,
      visible: i = !0,
      name: l,
      mergeRefs: s
    }) {
      s = null != s ? s : ed;
      let a = ef(t, e);
      if (i) return ec(a, n, r, l, s);
      let u = null != o ? o : 0;
      if (2 & u) {
        let {
          static: e = !1,
          ...t
        } = a;
        if (e) return ec(t, n, r, l, s)
      }
      if (1 & u) {
        let {
          unmount: e = !0,
          ...t
        } = a;
        return el(+!e, {
          0: () => null,
          1: () => ec({
            ...t,
            hidden: !0,
            style: {
              display: "none"
            }
          }, n, r, l, s)
        })
      }
      return ec(a, n, r, l, s)
    })({
      mergeRefs: n,
      ...e
    }), [n])
  }

  function ec(e, t = {}, n, r, i) {
    let {
      as: l = n,
      children: s,
      refName: a = "ref",
      ...u
    } = ev(e, ["unmount", "static"]), c = void 0 !== e.ref ? {
      [a]: e.ref
    } : {}, d = "function" == typeof s ? s(t) : s;
    "className" in u && u.className && "function" == typeof u.className && (u.className = u.className(t)), u["aria-labelledby"] && u["aria-labelledby"] === u.id && (u["aria-labelledby"] = void 0);
    let f = {};
    if (t) {
      let e = !1,
        n = [];
      for (let [r, o] of Object.entries(t)) "boolean" == typeof o && (e = !0), !0 === o && n.push(r.replace(/([A-Z])/g, e => `-${e.toLowerCase()}`));
      if (e)
        for (let e of (f["data-headlessui-state"] = n.join(" "), n)) f[`data-${e}`] = ""
    }
    if (l === o.Fragment && (Object.keys(eh(u)).length > 0 || Object.keys(eh(f)).length > 0))
      if (!(0, o.isValidElement)(d) || Array.isArray(d) && d.length > 1) {
        if (Object.keys(eh(u)).length > 0) throw Error(['Passing props on "Fragment"!', "", `The current component <${r} /> is rendering a "Fragment".`, "However we need to passthrough the following props:", Object.keys(eh(u)).concat(Object.keys(eh(f))).map(e => `  - ${e}`).join(`
`), "", "You can apply a few solutions:", ['Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".', "Render a single element as the child so that we can forward the props onto that element."].map(e => `  - ${e}`).join(`
`)].join(`
`))
      } else {
        var p;
        let e = d.props,
          t = null == e ? void 0 : e.className,
          n = "function" == typeof t ? (...e) => ei(t(...e), u.className) : ei(t, u.className),
          r = ef(d.props, eh(ev(u, ["ref"])));
        for (let e in f) e in r && delete f[e];
        return (0, o.cloneElement)(d, Object.assign({}, r, f, c, {
          ref: i((p = d, o.default.version.split(".")[0] >= "19" ? p.props.ref : p.ref), c.ref)
        }, n ? {
          className: n
        } : {}))
      } return (0, o.createElement)(l, Object.assign({}, ev(u, ["ref"]), l !== o.Fragment && c, l !== o.Fragment && f), d)
  }

  function ed(...e) {
    return e.every(e => null == e) ? void 0 : t => {
      for (let n of e) null != n && ("function" == typeof n ? n(t) : n.current = t)
    }
  }

  function ef(...e) {
    if (0 === e.length) return {};
    if (1 === e.length) return e[0];
    let t = {},
      n = {};
    for (let r of e)
      for (let e in r) e.startsWith("on") && "function" == typeof r[e] ? (null != n[e] || (n[e] = []), n[e].push(r[e])) : t[e] = r[e];
    if (t.disabled || t["aria-disabled"])
      for (let e in n) /^(on(?:Click|Pointer|Mouse|Key)(?:Down|Up|Press)?)$/.test(e) && (n[e] = [e => {
        var t;
        return null == (t = null == e ? void 0 : e.preventDefault) ? void 0 : t.call(e)
      }]);
    for (let e in n) Object.assign(t, {
      [e](t, ...r) {
        for (let o of n[e]) {
          if ((t instanceof Event || (null == t ? void 0 : t.nativeEvent) instanceof Event) && t.defaultPrevented) return;
          o(t, ...r)
        }
      }
    });
    return t
  }

  function ep(...e) {
    if (0 === e.length) return {};
    if (1 === e.length) return e[0];
    let t = {},
      n = {};
    for (let r of e)
      for (let e in r) e.startsWith("on") && "function" == typeof r[e] ? (null != n[e] || (n[e] = []), n[e].push(r[e])) : t[e] = r[e];
    for (let e in n) Object.assign(t, {
      [e](...t) {
        for (let r of n[e]) null == r || r(...t)
      }
    });
    return t
  }

  function em(e) {
    var t;
    return Object.assign((0, o.forwardRef)(e), {
      displayName: null != (t = e.displayName) ? t : e.name
    })
  }

  function eh(e) {
    let t = Object.assign({}, e);
    for (let e in t) void 0 === t[e] && delete t[e];
    return t
  }

  function ev(e, t = []) {
    let n = Object.assign({}, e);
    for (let e of t) e in n && delete n[e];
    return n
  }
  e.s(["RenderFeatures", () => es, "compact", () => eh, "forwardRefWithAs", () => em, "mergeProps", () => ep, "useRender", () => eu], 20)
}, 29717, e => {
  "use strict";
  var t = e.i(29427),
    n = e.i(71330),
    r = e.i(71645),
    o = e.i(94487),
    i = e.i(1893),
    l = e.i(20);
  let s = (0, l.forwardRefWithAs)(function(e, s) {
    var a;
    let u = (0, i.useDisabled)(),
      {
        disabled: c = u || !1,
        autoFocus: d = !1,
        ...f
      } = e,
      {
        isFocusVisible: p,
        focusProps: m
      } = (0, t.useFocusRing)({
        autoFocus: d
      }),
      {
        isHovered: h,
        hoverProps: v
      } = (0, n.useHover)({
        isDisabled: c
      }),
      {
        pressed: g,
        pressProps: x
      } = (0, o.useActivePress)({
        disabled: c
      }),
      b = (0, l.mergeProps)({
        ref: s,
        type: null != (a = f.type) ? a : "button",
        disabled: c || void 0,
        autoFocus: d
      }, m, v, x),
      y = (0, r.useMemo)(() => ({
        disabled: c,
        hover: h,
        focus: p,
        active: g,
        autofocus: d
      }), [c, h, p, g, d]);
    return (0, l.useRender)()({
      ourProps: b,
      theirProps: f,
      slot: y,
      defaultTag: "button",
      name: "Button"
    })
  });
  e.s(["Button", () => s])
}, 7670, e => {
  "use strict";
  e.s(["default", 0, function() {
    for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)(e = arguments[n]) && (t = function e(t) {
      var n, r, o = "";
      if ("string" == typeof t || "number" == typeof t) o += t;
      else if ("object" == typeof t)
        if (Array.isArray(t)) {
          var i = t.length;
          for (n = 0; n < i; n++) t[n] && (r = e(t[n])) && (o && (o += " "), o += r)
        } else
          for (r in t) t[r] && (o && (o += " "), o += r);
      return o
    }(e)) && (r && (r += " "), r += t);
    return r
  }])
}, 91675, e => {
  "use strict";
  var t = e.i(43476),
    n = e.i(81933),
    r = e.i(29717),
    o = e.i(7670);
  let i = e => {
    let i, l, s = (0, n.c)(6),
      {
        className: a,
        id: u,
        children: c
      } = e,
      d = void 0 === c ? "Skip to Content" : c,
      f = `#${void 0===u?"nextra-skip-nav":u}`;
    return s[0] !== a ? (i = e => {
      let {
        focus: t
      } = e;
      return (0, o.default)("nextra-skip-nav", t ? "x:nextra-focus x:fixed x:z-50 x:my-3 x:mx-4 x:rounded-lg x:px-3 x:py-2 x:text-sm x:font-bold x:bg-nextra-bg x:border x:border-current" : "x:sr-only", a)
    }, s[0] = a, s[1] = i) : i = s[1], s[2] !== d || s[3] !== f || s[4] !== i ? (l = (0, t.jsx)(r.Button, {
      as: "a",
      href: f,
      className: i,
      children: d
    }), s[2] = d, s[3] = f, s[4] = i, s[5] = l) : l = s[5], l
  };
  e.s(["SkipNavLink", () => i])
}, 18566, (e, t, n) => {
  t.exports = e.r(76562)
}, 40587, 64069, 38824, 42267, 40493, 83987, e => {
  "use strict";
  e.s(["Button", () => p], 40587);
  var t = e.i(43476),
    n = e.i(81933),
    r = e.i(29717),
    o = e.i(7670);
  e.s(["CopyToClipboard", () => u], 40493);
  var i = e.i(71645);

  function l(e) {
    let t, r, o, l, s, a = (0, n.c)(10);
    a[0] !== e ? (t = void 0 === e ? {} : e, a[0] = e, a[1] = t) : t = a[1];
    let {
      timeout: u
    } = t, c = void 0 === u ? 2e3 : u, [d, f] = (0, i.useState)(!1);
    a[2] !== d || a[3] !== c ? (r = () => {
      if (!d) return;
      let e = setTimeout(() => {
        f(!1)
      }, c);
      return () => {
        clearTimeout(e)
      }
    }, a[2] = d, a[3] = c, a[4] = r) : r = a[4], a[5] !== d ? (o = [d], a[5] = d, a[6] = o) : o = a[6], (0, i.useEffect)(r, o), a[7] === Symbol.for("react.memo_cache_sentinel") ? (l = async function(e) {
      f(!0);
      try {
        await navigator.clipboard.writeText(e)
      } catch {
        console.error("Failed to copy!")
      }
    }, a[7] = l) : l = a[7];
    let p = l;
    return a[8] !== d ? (s = {
      copy: p,
      isCopied: d
    }, a[8] = d, a[9] = s) : s = a[9], s
  }
  e.s(["useCopy", () => l], 64069);
  let s = e => {
    let r, o, i = (0, n.c)(3);
    return i[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (0, t.jsx)("path", {
      d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
    }), i[0] = r) : r = i[0], i[1] !== e ? (o = (0, t.jsx)("svg", {
      viewBox: "0 0 20 20",
      fill: "currentColor",
      ...e,
      children: r
    }), i[1] = e, i[2] = o) : o = i[2], o
  };
  e.s(["CheckIcon", () => s], 38824);
  let a = e => {
    let r, o, i, l = (0, n.c)(4);
    return l[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (0, t.jsx)("rect", {
      x: 9,
      y: 9,
      width: 13,
      height: 13,
      rx: 2
    }), o = (0, t.jsx)("path", {
      d: "M5 15H4C2.89543 15 2 14.1046 2 13V4C2 2.89543 2.89543 2 4 2H13C14.1046 2 15 2.89543 15 4V5"
    }), l[0] = r, l[1] = o) : (r = l[0], o = l[1]), l[2] !== e ? (i = (0, t.jsxs)("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      ...e,
      children: [r, o]
    }), l[2] = e, l[3] = i) : i = l[3], i
  };
  e.s(["CopyIcon", () => a], 42267);
  let u = e => {
    let r, o, i, u = (0, n.c)(8),
      {
        copy: c,
        isCopied: d
      } = l();
    u[0] !== c ? (r = async e => {
      let t = e.currentTarget.parentNode.parentNode;
      c(t.querySelector("pre code")?.textContent || "")
    }, u[0] = c, u[1] = r) : r = u[1];
    let f = r,
      m = d ? s : a;
    return u[2] !== m ? (o = (0, t.jsx)(m, {
      height: "1em",
      className: "nextra-copy-icon"
    }), u[2] = m, u[3] = o) : o = u[3], u[4] !== f || u[5] !== e || u[6] !== o ? (i = (0, t.jsx)(p, {
      onClick: f,
      title: "Copy code",
      variant: "outline",
      ...e,
      children: o
    }), u[4] = f, u[5] = e, u[6] = o, u[7] = i) : i = u[7], i
  };

  function c() {
    let e = document.documentElement.dataset;
    "nextraWordWrap" in e ? delete e.nextraWordWrap : e.nextraWordWrap = ""
  }
  e.s(["ToggleWordWrapButton", () => d], 83987);
  let d = e => {
      let r, o = (0, n.c)(2),
        {
          children: i
        } = e;
      return o[0] !== i ? (r = (0, t.jsx)(p, {
        onClick: c,
        className: "x:md:hidden",
        title: "Toggle word wrap",
        variant: "outline",
        children: i
      }), o[0] = i, o[1] = r) : r = o[1], r
    },
    f = {
      border: (0, o.default)("x:border x:border-gray-300 x:dark:border-neutral-700", "x:contrast-more:border-gray-900 x:contrast-more:dark:border-gray-50")
    },
    p = e => {
      let i, l, s, a, u, c, d = (0, n.c)(12);
      d[0] !== e ? ({
        children: i,
        className: l,
        variant: a,
        ...s
      } = e, d[0] = e, d[1] = i, d[2] = l, d[3] = s, d[4] = a) : (i = d[1], l = d[2], s = d[3], a = d[4]);
      let p = void 0 === a ? "default" : a;
      return d[5] !== l || d[6] !== p ? (u = e => (0, o.default)("x:transition x:cursor-pointer", e.focus && "x:nextra-focus", "outline" === p && [f.border, "x:rounded-md x:p-1.5"], "function" == typeof l ? l(e) : l), d[5] = l, d[6] = p, d[7] = u) : u = d[7], d[8] !== i || d[9] !== s || d[10] !== u ? (c = (0, t.jsx)(r.Button, {
        className: u,
        ...s,
        children: i
      }), d[8] = i, d[9] = s, d[10] = u, d[11] = c) : c = d[11], c
    }
}, 37643, 50231, e => {
  "use strict";
  var t = e.i(43476),
    n = e.i(81933),
    r = e.i(7670),
    o = e.i(71645);
  let i = e => {
    let i, l, s, a, u, c, d, f, p, m = (0, n.c)(24),
      {
        className: h,
        children: v,
        isOpen: g,
        horizontal: x,
        openDuration: b,
        closeDuration: y
      } = e,
      E = void 0 !== x && x,
      w = void 0 === b ? 500 : b,
      S = (0, o.useRef)(null),
      [C] = (0, o.useState)(g),
      T = (0, o.useRef)(0),
      O = (0, o.useRef)(!0);
    m[0] !== E || m[1] !== g || m[2] !== w ? (i = () => {
      let e = T.current,
        t = S.current;
      if (e && (clearTimeout(e), T.current = 0), O.current) return;
      let n = t.children[0];
      E ? (n.style.width = `${n.clientWidth}px`, t.style.width = `${n.clientWidth}px`) : t.style.height = `${n.clientHeight}px`, g ? T.current = window.setTimeout(() => {
        t.style.removeProperty("height")
      }, w) : requestAnimationFrame(() => {
        E ? t.style.width = "0" : t.style.height = "0"
      })
    }, l = [E, g, w], m[0] = E, m[1] = g, m[2] = w, m[3] = i, m[4] = l) : (i = m[3], l = m[4]), (0, o.useEffect)(i, l), m[5] !== E || m[6] !== g ? (s = () => {
      (g || !E) && (O.current = !1)
    }, a = [E, g], m[5] = E, m[6] = g, m[7] = s, m[8] = a) : (s = m[7], a = m[8]), (0, o.useEffect)(s, a), m[9] !== v ? (u = 1 === o.Children.count(v) && v && "object" == typeof v && "type" in v ? v : (0, t.jsx)("div", {
      children: v
    }), m[9] = v, m[10] = u) : u = m[10];
    let R = u,
      M = g ? "x:opacity-100" : "x:opacity-0 x:overflow-hidden";
    m[11] !== h || m[12] !== M ? (c = (0, r.default)("x:transform-gpu x:transition-all x:ease-in-out x:motion-reduce:transition-none", M, h), m[11] = h, m[12] = M, m[13] = c) : c = m[13], m[14] !== E || m[15] !== C ? (d = C || E ? void 0 : {
      height: 0
    }, m[14] = E, m[15] = C, m[16] = d) : d = m[16];
    let k = (g ? w : void 0 === y ? 300 : y) + "ms";
    return m[17] !== d || m[18] !== k ? (f = {
      ...d,
      transitionDuration: k
    }, m[17] = d, m[18] = k, m[19] = f) : f = m[19], m[20] !== R || m[21] !== c || m[22] !== f ? (p = (0, t.jsx)("div", {
      ref: S,
      className: c,
      style: f,
      children: R
    }), m[20] = R, m[21] = c, m[22] = f, m[23] = p) : p = m[23], p
  };

  function l() {
    let [e, t] = (0, o.useState)("");
    return (0, o.useEffect)(() => {
      function e() {
        t(location.hash.replace("#", ""))
      }
      return e(), window.addEventListener("hashchange", e), () => {
        window.removeEventListener("hashchange", e)
      }
    }, []), e
  }
  e.s(["Collapse", () => i], 37643), e.s(["useHash", () => l], 50231)
}, 68834, e => {
  "use strict";
  var t = e.i(71645);
  let n = e => {
      let t, n = new Set,
        r = (e, r) => {
          let o = "function" == typeof e ? e(t) : e;
          if (!Object.is(o, t)) {
            let e = t;
            t = (null != r ? r : "object" != typeof o || null === o) ? o : Object.assign({}, t, o), n.forEach(n => n(t, e))
          }
        },
        o = () => t,
        i = {
          setState: r,
          getState: o,
          getInitialState: () => l,
          subscribe: e => (n.add(e), () => n.delete(e))
        },
        l = t = e(r, o, i);
      return i
    },
    r = e => {
      let r = e ? n(e) : n,
        o = e => (function(e, n = e => e) {
          let r = t.default.useSyncExternalStore(e.subscribe, () => n(e.getState()), () => n(e.getInitialState()));
          return t.default.useDebugValue(r), r
        })(r, e);
      return Object.assign(o, r), o
    },
    o = e => e ? r(e) : r;
  e.s(["create", () => o], 68834)
}, 69556, e => {
  "use strict";
  let t = (0, e.i(68834).create)(() => ({
      hasMenu: !1
    })),
    n = () => t(e => e.hasMenu),
    r = e => {
      t.setState(t => {
        let n = "function" == typeof e ? e(t.hasMenu) : e;
        return document.documentElement.classList.toggle("x:max-md:overflow-hidden", n), {
          hasMenu: n
        }
      })
    };
  e.s(["setMenu", () => r, "useMenu", () => n])
}, 71175, e => {
  "use strict";
  let t = (0, e.i(68834).create)(() => ({
      activeSlug: ""
    })),
    n = () => t(e => e.activeSlug),
    r = e => {
      t.setState({
        activeSlug: e
      })
    };
  e.s(["setActiveSlug", () => r, "useActiveAnchor", () => n])
}, 37985, 37709, e => {
  "use strict";
  var t = e.i(43476),
    n = e.i(81933),
    r = e.i(47167),
    o = e.i(18566);
  let i = r.default.env.NEXTRA_DEFAULT_LOCALE;

  function l() {
    let e, t = (0, n.c)(2),
      r = (0, o.usePathname)();
    return t[0] !== r ? (e = (i ? "/" + r.split("/").slice(2).join("/") : r).replace(/\.html$/, "").replace(/\/index(\/|$)/, "$1").replace(/\/$/, "") || "/", t[0] = r, t[1] = e) : e = t[1], e
  }
  e.s(["useFSRoute", () => l], 37709);
  let s = {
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
  var a = e.i(71645);
  let u = (0, a.createContext)(null);

  function c() {
    let e, t = (0, n.c)(3),
      r = (0, a.useContext)(u);
    if (!r) throw Error("Missing ConfigContext.Provider");
    let {
      activeThemeContext: o,
      activeType: i
    } = r, l = !o.sidebar || "page" === i;
    return t[0] !== r || t[1] !== l ? (e = {
      normalizePagesResult: r,
      hideSidebar: l
    }, t[0] = r, t[1] = l, t[2] = e) : e = t[2], e
  }
  let d = e => {
    let r, o, i = (0, n.c)(8),
      {
        children: a,
        pageMap: c,
        navbar: d,
        footer: f
      } = e,
      p = l();
    i[0] !== c || i[1] !== p ? (r = function e({
      list: t,
      route: n,
      docsRoot: r = "",
      pageThemeContext: o = s
    }) {
      let i = n.startsWith(r),
        l = [],
        a = [],
        u = [],
        c = [],
        d = t[0],
        f = "data" in d ? d.data : {},
        p = "data" in d ? t.slice(1) : t,
        m = f["*"] || {},
        h = m.type,
        v = 0,
        g = {
          ...o,
          ...m.theme
        },
        x = [];
      for (let t of p) {
        let s = function(e = {}, t, n = {}) {
            let r = {
              ...t.theme,
              ...e.theme,
              ...n.theme
            };
            return {
              ...t,
              ...e,
              display: n.display || e.display || t.display,
              theme: r
            }
          }(f[t.name], m, t.frontMatter),
          {
            display: d,
            type: p = "doc"
          } = s,
          b = {
            ...o,
            ...s.theme
          },
          y = "children" in t && e({
            list: t.children,
            route: n,
            docsRoot: "page" === p || "menu" === p ? t.route : r,
            underCurrentDocsRoot: i,
            pageThemeContext: b
          }),
          E = () => ({
            ...t,
            type: p,
            ..."title" in t && {
              title: t.title
            },
            ...d && {
              display: d
            },
            ...y && {
              children: []
            }
          }),
          w = E(),
          S = E();
        if ("children" in S) {
          let {
            collapsed: e
          } = s.theme;
          "boolean" == typeof e && (S.theme = {
            collapsed: e
          })
        }
        let C = E();
        if (S.isUnderCurrentDocsTree = i, "separator" === p && (w.isUnderCurrentDocsTree = i), t.route === n) switch (x = [w], h = p, g = {
            ...g,
            ...b
          }, p) {
          case "page":
          case "menu":
            v = c.length;
            break;
          case "doc":
            v = u.length
        }
        let T = "hidden" === d;
        if (y) {
          if (void 0 !== y.activeIndex && void 0 !== y.activeType) {
            if (g = y.activeThemeContext, h = y.activeType, T) continue;
            switch (x = [w, ...y.activePath.filter(e => "children" !== e.display)], h) {
              case "page":
              case "menu":
                v = c.length + y.activeIndex;
                break;
              case "doc":
                v = u.length + y.activeIndex
            }
            "frontMatter" in t && "doc" === p && v++
          }
          switch (p) {
            case "page":
            case "menu":
              if (C.children.push(...y.directories), a.push(...y.docsDirectories), y.flatDocsDirectories.length) {
                let e = function e(t) {
                  for (let n of t) {
                    if (n.route) return n.route;
                    if (n.children) {
                      let t = e(n.children);
                      if (t) return t
                    }
                  }
                }(y.flatDocsDirectories);
                e && (C.firstChildRoute = e), c.push(C)
              } else "frontMatter" in C && c.push(C);
              break;
            case "doc":
              S.children.push(...y.docsDirectories), "frontMatter" in w && "children" !== d && u.push(S)
          }
          u.push(...y.flatDocsDirectories), w.children.push(...y.directories)
        } else {
          if (T) continue;
          switch (p) {
            case "page":
            case "menu":
              c.push(C);
              break;
            case "doc":
              "href" in w || u.push(S)
          }
        }
        if (!T) switch ("doc" === p && "children" === d ? S.children && (l.push(...S.children), a.push(...S.children)) : l.push(w), p) {
          case "page":
          case "menu":
            a.push(C);
            break;
          case "doc":
            "children" !== d && a.push(S);
            break;
          case "separator":
            a.push(w)
        }
      }
      return {
        activeType: h,
        activeIndex: v,
        activeThemeContext: g,
        activeMetadata: x.at(-1)?.frontMatter,
        activePath: x,
        directories: l,
        docsDirectories: a.filter(e => e.isUnderCurrentDocsTree),
        flatDocsDirectories: u,
        topLevelNavbarItems: c
      }
    }({
      list: c,
      route: p
    }), i[0] = c, i[1] = p, i[2] = r) : r = i[2];
    let m = r,
      {
        activeThemeContext: h
      } = m,
      v = h.navbar && d,
      g = h.footer && f;
    return i[3] !== a || i[4] !== m || i[5] !== v || i[6] !== g ? (o = (0, t.jsxs)(u.Provider, {
      value: m,
      children: [v, a, g]
    }), i[3] = a, i[4] = m, i[5] = v, i[6] = g, i[7] = o) : o = i[7], o
  };
  e.s(["ConfigProvider", () => d, "useConfig", () => c], 37985)
}, 68386, e => {
  "use strict";
  var t = e.i(71645);
  let n = (0, t.createContext)(null),
    r = () => (0, t.useContext)(n),
    o = e => (0, t.createElement)(n.Provider, e);
  e.s(["ThemeConfigProvider", () => o, "useThemeConfig", () => r])
}, 55169, e => {
  "use strict";
  var t = e.i(71645);
  let n = (0, t.createContext)([]),
    r = () => (0, t.useContext)(n),
    o = e => (0, t.createElement)(n.Provider, e);
  e.s(["TOCProvider", () => o, "useTOC", () => r])
}, 47355, 51419, 5580, 14379, 49578, e => {
  "use strict";
  var t = e.i(43476),
    n = e.i(81933),
    r = e.i(7670),
    o = e.i(22016);
  e.i(47167).default.cwd();
  let i = /^https?:\/\//,
    l = e => {
      let r, o, i, l = (0, n.c)(4);
      return l[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (0, t.jsx)("path", {
        d: "M7 17L17 7"
      }), o = (0, t.jsx)("path", {
        d: "M7 7h10v10"
      }), l[0] = r, l[1] = o) : (r = l[0], o = l[1]), l[2] !== e ? (i = (0, t.jsxs)("svg", {
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: 1.7,
        viewBox: "0 0 24 24",
        ...e,
        children: [r, o]
      }), l[2] = e, l[3] = i) : i = l[3], i
    };
  e.s(["LinkArrowIcon", () => l], 51419);
  let s = e => {
    let s, a, u, c, d, f, p = (0, n.c)(23);
    p[0] !== e ? ({
      href: u,
      prefetch: s,
      ...a
    } = e, p[0] = e, p[1] = s, p[2] = a, p[3] = u) : (s = p[1], a = p[2], u = p[3]);
    let m = void 0 === u ? "" : u,
      h = a;
    if (p[4] !== a.className ? (c = (0, r.default)("x:focus-visible:nextra-focus", a.className), p[4] = a.className, p[5] = c) : c = p[5], p[6] !== a || p[7] !== c ? (d = {
        ...h,
        className: c
      }, p[6] = a, p[7] = c, p[8] = d) : d = p[8], a = d, "string" == typeof m) {
      if (m.startsWith("#")) {
        let e;
        return p[9] !== m || p[10] !== a ? (e = (0, t.jsx)("a", {
          href: m,
          ...a
        }), p[9] = m, p[10] = a, p[11] = e) : e = p[11], e
      }
      if (i.test(m)) {
        let e, n, {
          children: r
        } = a;
        return p[12] !== r ? (e = "string" == typeof r && (0, t.jsxs)(t.Fragment, {
          children: [" ", (0, t.jsx)(l, {
            height: "1em",
            className: "x:inline x:align-baseline x:shrink-0"
          })]
        }), p[12] = r, p[13] = e) : e = p[13], p[14] !== r || p[15] !== m || p[16] !== a || p[17] !== e ? (n = (0, t.jsxs)("a", {
          href: m,
          target: "_blank",
          rel: "noreferrer",
          ...a,
          children: [r, e]
        }), p[14] = r, p[15] = m, p[16] = a, p[17] = e, p[18] = n) : n = p[18], n
      }
    }
    return p[19] !== m || p[20] !== s || p[21] !== a ? (f = (0, t.jsx)(o.default, {
      href: m,
      prefetch: s,
      ...a
    }), p[19] = m, p[20] = s, p[21] = a, p[22] = f) : f = p[22], f
  };
  e.s(["Anchor", () => s], 47355);
  let a = e => {
    let r, o, i = (0, n.c)(3);
    return i[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (0, t.jsx)("path", {
      d: "M9 5l7 7-7 7",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), i[0] = r) : r = i[0], i[1] !== e ? (o = (0, t.jsx)("svg", {
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      fill: "none",
      strokeWidth: 2,
      ...e,
      children: r
    }), i[1] = e, i[2] = o) : o = i[2], o
  };
  e.s(["ArrowRightIcon", () => a], 5580);
  var u = e.i(71645),
    c = e.i(35696);

  function d(e, t) {
    let n = (0, u.useRef)({
      left: 0,
      top: 0
    });
    if ((0, c.useIsoMorphicEffect)(() => {
        if (!t) return;
        let e = t.getBoundingClientRect();
        e && (n.current = e)
      }, [e, t]), null == t || !e || t === document.activeElement) return !1;
    let r = t.getBoundingClientRect();
    return r.top !== n.current.top || r.left !== n.current.left
  }
  e.s(["useDidElementMove", () => d], 14379);
  let f = /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g;

  function p(e) {
    var t, n;
    let r = null != (t = e.innerText) ? t : "",
      o = e.cloneNode(!0);
    if (!(o instanceof HTMLElement)) return r;
    let i = !1;
    for (let e of o.querySelectorAll('[hidden],[aria-hidden],[role="img"]')) e.remove(), i = !0;
    let l = i ? null != (n = o.innerText) ? n : "" : r;
    return f.test(l) && (l = l.replace(f, "")), l
  }
  var m = e.i(14189);

  function h(e) {
    let t = (0, u.useRef)(""),
      n = (0, u.useRef)("");
    return (0, m.useEvent)(() => {
      let r = e.current;
      if (!r) return "";
      let o = r.innerText;
      if (t.current === o) return n.current;
      let i = (function(e) {
        let t = e.getAttribute("aria-label");
        if ("string" == typeof t) return t.trim();
        let n = e.getAttribute("aria-labelledby");
        if (n) {
          let e = n.split(" ").map(e => {
            let t = document.getElementById(e);
            if (t) {
              let e = t.getAttribute("aria-label");
              return "string" == typeof e ? e.trim() : p(t).trim()
            }
            return null
          }).filter(Boolean);
          if (e.length > 0) return e.join(", ")
        }
        return p(e).trim()
      })(r).trim().toLowerCase();
      return t.current = o, n.current = i, i
    })
  }
  e.s(["useTextValue", () => h], 49578)
}, 36289, 3269, 14520, 94421, 40721, 4016, e => {
  "use strict";
  let t;
  var n = e.i(71645);

  function r(e, t) {
    return null !== e && null !== t && "object" == typeof e && "object" == typeof t && "id" in e && "id" in t ? e.id === t.id : e === t
  }

  function o(e = r) {
    return (0, n.useCallback)((t, n) => "string" == typeof e ? (null == t ? void 0 : t[e]) === (null == n ? void 0 : n[e]) : e(t, n), [e])
  }
  e.s(["useByComparator", () => o], 36289);
  var i = e.i(14189);

  function l(e, t, r) {
    let [o, l] = (0, n.useState)(r), s = void 0 !== e, a = (0, n.useRef)(s), u = (0, n.useRef)(!1), c = (0, n.useRef)(!1);
    return !s || a.current || u.current ? s || !a.current || c.current || (c.current = !0, a.current = s, console.error("A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen.")) : (u.current = !0, a.current = s, console.error("A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen.")), [s ? e : o, (0, i.useEvent)(e => (s || l(e), null == t ? void 0 : t(e)))]
  }

  function s(e) {
    let [t] = (0, n.useState)(e);
    return t
  }
  e.s(["useControllable", () => l], 3269), e.s(["useDefaultValue", () => s], 14520);
  var a = e.i(74080),
    u = e.i(46725);

  function c(e = {}, t = null, n = []) {
    for (let [r, o] of Object.entries(e)) ! function e(t, n, r) {
      if (Array.isArray(r))
        for (let [o, i] of r.entries()) e(t, d(n, o.toString()), i);
      else r instanceof Date ? t.push([n, r.toISOString()]) : "boolean" == typeof r ? t.push([n, r ? "1" : "0"]) : "string" == typeof r ? t.push([n, r]) : "number" == typeof r ? t.push([n, `${r}`]) : null == r ? t.push([n, ""]) : c(r, n, t)
    }(n, d(t, r), o);
    return n
  }

  function d(e, t) {
    return e ? e + "[" + t + "]" : t
  }

  function f(e) {
    var t, n;
    let r = null != (t = null == e ? void 0 : e.form) ? t : e.closest("form");
    if (r) {
      for (let t of r.elements)
        if (t !== e && ("INPUT" === t.tagName && "submit" === t.type || "BUTTON" === t.tagName && "submit" === t.type || "INPUT" === t.nodeName && "image" === t.type)) return void t.click();
      null == (n = r.requestSubmit) || n.call(r)
    }
  }
  e.s(["attemptSubmit", () => f, "objectToFormEntries", () => c], 94421);
  var p = e.i(20),
    m = ((t = m || {})[t.None = 1] = "None", t[t.Focusable = 2] = "Focusable", t[t.Hidden = 4] = "Hidden", t);
  let h = (0, p.forwardRefWithAs)(function(e, t) {
      var n;
      let {
        features: r = 1,
        ...o
      } = e, i = {
        ref: t,
        "aria-hidden": (2 & r) == 2 || (null != (n = o["aria-hidden"]) ? n : void 0),
        hidden: (4 & r) == 4 || void 0,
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
          ...(4 & r) == 4 && (2 & r) != 2 && {
            display: "none"
          }
        }
      };
      return (0, p.useRender)()({
        ourProps: i,
        theirProps: o,
        slot: {},
        defaultTag: "span",
        name: "Hidden"
      })
    }),
    v = (0, n.createContext)(null);

  function g({
    children: e
  }) {
    let t = (0, n.useContext)(v);
    if (!t) return n.default.createElement(n.default.Fragment, null, e);
    let {
      target: r
    } = t;
    return r ? (0, a.createPortal)(n.default.createElement(n.default.Fragment, null, e), r) : null
  }

  function x({
    data: e,
    form: t,
    disabled: r,
    onReset: o,
    overrides: i
  }) {
    let [l, s] = (0, n.useState)(null), a = (0, u.useDisposables)();
    return (0, n.useEffect)(() => {
      if (o && l) return a.addEventListener(l, "reset", o)
    }, [l, t, o]), n.default.createElement(g, null, n.default.createElement(b, {
      setForm: s,
      formId: t
    }), c(e).map(([e, o]) => n.default.createElement(h, {
      features: m.Hidden,
      ...(0, p.compact)({
        key: e,
        as: "input",
        type: "hidden",
        hidden: !0,
        readOnly: !0,
        form: t,
        disabled: r,
        name: e,
        value: o,
        ...i
      })
    })))
  }

  function b({
    setForm: e,
    formId: t
  }) {
    return (0, n.useEffect)(() => {
      if (t) {
        let n = document.getElementById(t);
        n && e(n)
      }
    }, [e, t]), t ? null : n.default.createElement(h, {
      features: m.Hidden,
      as: "input",
      type: "hidden",
      hidden: !0,
      readOnly: !0,
      ref: t => {
        if (!t) return;
        let n = t.closest("form");
        n && e(n)
      }
    })
  }

  function y({
    children: e,
    freeze: t
  }) {
    let r = E(t, e);
    return n.default.createElement(n.default.Fragment, null, r)
  }

  function E(e, t) {
    let [r, o] = (0, n.useState)(t);
    return e || r === t || o(t), e ? r : t
  }
  e.s(["FormFields", () => x], 40721), e.s(["Frozen", () => y, "useFrozenData", () => E], 4016)
}, 92704, 84653, 77891, 52265, 9507, 52744, 5083, 44279, 1852, 94316, 71616, 83733, 19751, 42803, 33137, 33538, 65659, 35889, 98348, 22678, 35307, e => {
  "use strict";
  let t, n, r, o, i, l, s, a, u;
  var c, d, f = e.i(71645),
    p = e.i(35696);

  function m(e, t = !1) {
    let [n, r] = (0, f.useReducer)(() => ({}), {}), o = (0, f.useMemo)(() => (function(e) {
      if (null === e) return {
        width: 0,
        height: 0
      };
      let {
        width: t,
        height: n
      } = e.getBoundingClientRect();
      return {
        width: t,
        height: n
      }
    })(e), [e, n]);
    return (0, p.useIsoMorphicEffect)(() => {
      if (!e) return;
      let t = new ResizeObserver(r);
      return t.observe(e), () => {
        t.disconnect()
      }
    }, [e]), t ? {
      width: `${o.width}px`,
      height: `${o.height}px`
    } : o
  }
  e.s(["useElementSize", () => m], 92704);
  var h = e.i(44508),
    v = e.i(2155);
  class g extends Map {
    constructor(e) {
      super(), this.factory = e
    }
    get(e) {
      let t = super.get(e);
      return void 0 === t && (t = this.factory(e), this.set(e, t)), t
    }
  }

  function x(e, t) {
    let n = e(),
      r = new Set;
    return {
      getSnapshot: () => n,
      subscribe: e => (r.add(e), () => r.delete(e)),
      dispatch(e, ...o) {
        let i = t[e].call(n, ...o);
        i && (n = i, r.forEach(e => e()))
      }
    }
  }

  function b(e) {
    return (0, f.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot)
  }
  let y = new g(() => x(() => [], {
    ADD(e) {
      return this.includes(e) ? this : [...this, e]
    },
    REMOVE(e) {
      let t = this.indexOf(e);
      if (-1 === t) return this;
      let n = this.slice();
      return n.splice(t, 1), n
    }
  }));

  function E(e, t) {
    let n = y.get(t),
      r = (0, f.useId)(),
      o = b(n);
    if ((0, p.useIsoMorphicEffect)(() => {
        if (e) return n.dispatch("ADD", r), () => n.dispatch("REMOVE", r)
      }, [n, e]), !e) return !1;
    let i = o.indexOf(r),
      l = o.length;
    return -1 === i && (i = l, l += 1), i === l - 1
  }
  let w = new Map,
    S = new Map;

  function C(e) {
    var t;
    let n = null != (t = S.get(e)) ? t : 0;
    return S.set(e, n + 1), 0 !== n || (w.set(e, {
      "aria-hidden": e.getAttribute("aria-hidden"),
      inert: e.inert
    }), e.setAttribute("aria-hidden", "true"), e.inert = !0), () => (function(e) {
      var t;
      let n = null != (t = S.get(e)) ? t : 1;
      if (1 === n ? S.delete(e) : S.set(e, n - 1), 1 !== n) return;
      let r = w.get(e);
      r && (null === r["aria-hidden"] ? e.removeAttribute("aria-hidden") : e.setAttribute("aria-hidden", r["aria-hidden"]), e.inert = r.inert, w.delete(e))
    })(e)
  }

  function T(e, {
    allowed: t,
    disallowed: n
  } = {}) {
    let r = E(e, "inert-others");
    (0, p.useIsoMorphicEffect)(() => {
      var e, o;
      if (!r) return;
      let i = (0, h.disposables)();
      for (let t of null != (e = null == n ? void 0 : n()) ? e : []) t && i.add(C(t));
      let l = null != (o = null == t ? void 0 : t()) ? o : [];
      for (let e of l) {
        if (!e) continue;
        let t = (0, v.getOwnerDocument)(e);
        if (!t) continue;
        let n = e.parentElement;
        for (; n && n !== t.body;) {
          for (let e of n.children) l.some(t => e.contains(t)) || i.add(C(e));
          n = n.parentElement
        }
      }
      return i.dispose
    }, [r, t, n])
  }
  e.s(["useInertOthers", () => T], 84653);
  var O = e.i(41444);

  function R(e, t, n) {
    let r = (0, O.useLatestValue)(e => {
      let t = e.getBoundingClientRect();
      0 === t.x && 0 === t.y && 0 === t.width && 0 === t.height && n()
    });
    (0, f.useEffect)(() => {
      if (!e) return;
      let n = null === t ? null : t instanceof HTMLElement ? t : t.current;
      if (!n) return;
      let o = (0, h.disposables)();
      if ("u" > typeof ResizeObserver) {
        let e = new ResizeObserver(() => r.current(n));
        e.observe(n), o.add(() => e.disconnect())
      }
      if ("u" > typeof IntersectionObserver) {
        let e = new IntersectionObserver(() => r.current(n));
        e.observe(n), o.add(() => e.disconnect())
      }
      return () => o.dispose()
    }, [t, r, e])
  }
  e.s(["useOnDisappear", () => R], 77891);
  var M = e.i(97701);
  let k = ["[contentEditable=true]", "[tabindex]", "a[href]", "area[href]", "button:not([disabled])", "iframe", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])"].map(e => `${e}:not([tabindex='-1'])`).join(","),
    F = ["[data-autofocus]"].map(e => `${e}:not([tabindex='-1'])`).join(",");
  var I = ((t = I || {})[t.First = 1] = "First", t[t.Previous = 2] = "Previous", t[t.Next = 4] = "Next", t[t.Last = 8] = "Last", t[t.WrapAround = 16] = "WrapAround", t[t.NoScroll = 32] = "NoScroll", t[t.AutoFocus = 64] = "AutoFocus", t),
    P = ((n = P || {})[n.Error = 0] = "Error", n[n.Overflow = 1] = "Overflow", n[n.Success = 2] = "Success", n[n.Underflow = 3] = "Underflow", n),
    L = ((r = L || {})[r.Previous = -1] = "Previous", r[r.Next = 1] = "Next", r);

  function A(e = document.body) {
    return null == e ? [] : Array.from(e.querySelectorAll(k)).sort((e, t) => Math.sign((e.tabIndex || Number.MAX_SAFE_INTEGER) - (t.tabIndex || Number.MAX_SAFE_INTEGER)))
  }
  var D = ((o = D || {})[o.Strict = 0] = "Strict", o[o.Loose = 1] = "Loose", o);

  function N(e, t = 0) {
    var n;
    return e !== (null == (n = (0, v.getOwnerDocument)(e)) ? void 0 : n.body) && (0, M.match)(t, {
      0: () => e.matches(k),
      1() {
        let t = e;
        for (; null !== t;) {
          if (t.matches(k)) return !0;
          t = t.parentElement
        }
        return !1
      }
    })
  }

  function j(e) {
    let t = (0, v.getOwnerDocument)(e);
    (0, h.disposables)().nextFrame(() => {
      var n;
      t && !N(t.activeElement, 0) && (null == (n = e) || n.focus({
        preventScroll: !0
      }))
    })
  }
  var _ = ((i = _ || {})[i.Keyboard = 0] = "Keyboard", i[i.Mouse = 1] = "Mouse", i);

  function H(e, t = e => e) {
    return e.slice().sort((e, n) => {
      let r = t(e),
        o = t(n);
      if (null === r || null === o) return 0;
      let i = r.compareDocumentPosition(o);
      return i & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : i & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0
    })
  }

  function W(e, t) {
    return function(e, t, {
      sorted: n = !0,
      relativeTo: r = null,
      skipElements: o = []
    } = {}) {
      var i, l, s;
      let a = Array.isArray(e) ? e.length > 0 ? e[0].ownerDocument : document : e.ownerDocument,
        u = Array.isArray(e) ? n ? H(e) : e : 64 & t ? function(e = document.body) {
          return null == e ? [] : Array.from(e.querySelectorAll(F)).sort((e, t) => Math.sign((e.tabIndex || Number.MAX_SAFE_INTEGER) - (t.tabIndex || Number.MAX_SAFE_INTEGER)))
        }(e) : A(e);
      o.length > 0 && u.length > 1 && (u = u.filter(e => !o.some(t => null != t && "current" in t ? (null == t ? void 0 : t.current) === e : t === e))), r = null != r ? r : a.activeElement;
      let c = (() => {
          if (5 & t) return 1;
          if (10 & t) return -1;
          throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")
        })(),
        d = (() => {
          if (1 & t) return 0;
          if (2 & t) return Math.max(0, u.indexOf(r)) - 1;
          if (4 & t) return Math.max(0, u.indexOf(r)) + 1;
          if (8 & t) return u.length - 1;
          throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")
        })(),
        f = 32 & t ? {
          preventScroll: !0
        } : {},
        p = 0,
        m = u.length,
        h;
      do {
        if (p >= m || p + m <= 0) return 0;
        let e = d + p;
        if (16 & t) e = (e + m) % m;
        else {
          if (e < 0) return 3;
          if (e >= m) return 1
        }
        null == (h = u[e]) || h.focus(f), p += c
      } while (h !== a.activeElement) return 6 & t && null != (s = null == (l = null == (i = h) ? void 0 : i.matches) ? void 0 : l.call(i, "textarea,input")) && s && h.select(), 2
    }(A(), t, {
      relativeTo: e
    })
  }

  function B() {
    return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0
  }

  function $() {
    return B() || /Android/gi.test(window.navigator.userAgent)
  }

  function z(e, t, n, r) {
    let o = (0, O.useLatestValue)(n);
    (0, f.useEffect)(() => {
      if (e) return document.addEventListener(t, n, r), () => document.removeEventListener(t, n, r);

      function n(e) {
        o.current(e)
      }
    }, [e, t, r])
  }

  function V(e, t, n) {
    var r;
    let o, i = E(e, "outside-click"),
      l = (0, O.useLatestValue)(n),
      s = (0, f.useCallback)(function(e, n) {
        if (e.defaultPrevented) return;
        let r = n(e);
        if (null !== r && r.getRootNode().contains(r) && r.isConnected) {
          for (let n of function e(t) {
              return "function" == typeof t ? e(t()) : Array.isArray(t) || t instanceof Set ? t : [t]
            }(t))
            if (null !== n && (n.contains(r) || e.composed && e.composedPath().includes(n))) return;
          return N(r, D.Loose) || -1 === r.tabIndex || e.preventDefault(), l.current(e, r)
        }
      }, [l, t]),
      a = (0, f.useRef)(null);
    z(i, "pointerdown", e => {
      var t, n;
      a.current = (null == (n = null == (t = e.composedPath) ? void 0 : t.call(e)) ? void 0 : n[0]) || e.target
    }, !0), z(i, "mousedown", e => {
      var t, n;
      a.current = (null == (n = null == (t = e.composedPath) ? void 0 : t.call(e)) ? void 0 : n[0]) || e.target
    }, !0), z(i, "click", e => {
      $() || a.current && (s(e, () => a.current), a.current = null)
    }, !0);
    let u = (0, f.useRef)({
      x: 0,
      y: 0
    });
    z(i, "touchstart", e => {
      u.current.x = e.touches[0].clientX, u.current.y = e.touches[0].clientY
    }, !0), z(i, "touchend", e => {
      let t = {
        x: e.changedTouches[0].clientX,
        y: e.changedTouches[0].clientY
      };
      if (!(Math.abs(t.x - u.current.x) >= 30 || Math.abs(t.y - u.current.y) >= 30)) return s(e, () => e.target instanceof HTMLElement ? e.target : null)
    }, !0), r = "blur", o = (0, O.useLatestValue)(e => s(e, () => window.document.activeElement instanceof HTMLIFrameElement ? window.document.activeElement : null)), (0, f.useEffect)(() => {
      if (i) return window.addEventListener(r, e, !0), () => window.removeEventListener(r, e, !0);

      function e(e) {
        o.current(e)
      }
    }, [i, r, !0])
  }

  function K(...e) {
    return (0, f.useMemo)(() => (0, v.getOwnerDocument)(...e), [...e])
  }

  function U(e, t) {
    return (0, f.useMemo)(() => {
      var n;
      if (e.type) return e.type;
      let r = null != (n = e.as) ? n : "button";
      if ("string" == typeof r && "button" === r.toLowerCase() || (null == t ? void 0 : t.tagName) === "BUTTON" && !t.hasAttribute("type")) return "button"
    }, [e.type, e.as, t])
  }
  "u" > typeof window && "u" > typeof document && (document.addEventListener("keydown", e => {
    e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "")
  }, !0), document.addEventListener("click", e => {
    1 === e.detail ? delete document.documentElement.dataset.headlessuiFocusVisible : 0 === e.detail && (document.documentElement.dataset.headlessuiFocusVisible = "")
  }, !0)), e.s(["Focus", () => I, "FocusableMode", () => D, "focusFrom", () => W, "focusableSelector", () => k, "isFocusableElement", () => N, "restoreFocusIfNecessary", () => j, "sortByDomNode", () => H], 52265), e.s(["isIOS", () => B, "isMobile", () => $], 9507), e.s(["useOutsideClick", () => V], 52744), e.s(["useOwnerDocument", () => K], 5083), e.s(["useResolveButtonType", () => U], 44279);
  let q = x(() => new Map, {
    PUSH(e, t) {
      var n;
      let r = null != (n = this.get(e)) ? n : {
        doc: e,
        count: 0,
        d: (0, h.disposables)(),
        meta: new Set
      };
      return r.count++, r.meta.add(t), this.set(e, r), this
    },
    POP(e, t) {
      let n = this.get(e);
      return n && (n.count--, n.meta.delete(t)), this
    },
    SCROLL_PREVENT({
      doc: e,
      d: t,
      meta: n
    }) {
      let r, o = {
          doc: e,
          d: t,
          meta: function(e) {
            let t = {};
            for (let n of e) Object.assign(t, n(t));
            return t
          }(n)
        },
        i = [B() ? {
          before({
            doc: e,
            d: t,
            meta: n
          }) {
            function r(e) {
              return n.containers.flatMap(e => e()).some(t => t.contains(e))
            }
            t.microTask(() => {
              var n;
              if ("auto" !== window.getComputedStyle(e.documentElement).scrollBehavior) {
                let n = (0, h.disposables)();
                n.style(e.documentElement, "scrollBehavior", "auto"), t.add(() => t.microTask(() => n.dispose()))
              }
              let o = null != (n = window.scrollY) ? n : window.pageYOffset,
                i = null;
              t.addEventListener(e, "click", t => {
                if (t.target instanceof HTMLElement) try {
                  let n = t.target.closest("a");
                  if (!n) return;
                  let {
                    hash: o
                  } = new URL(n.href), l = e.querySelector(o);
                  l && !r(l) && (i = l)
                } catch {}
              }, !0), t.addEventListener(e, "touchstart", e => {
                if (e.target instanceof HTMLElement)
                  if (r(e.target)) {
                    let n = e.target;
                    for (; n.parentElement && r(n.parentElement);) n = n.parentElement;
                    t.style(n, "overscrollBehavior", "contain")
                  } else t.style(e.target, "touchAction", "none")
              }), t.addEventListener(e, "touchmove", e => {
                if (e.target instanceof HTMLElement && "INPUT" !== e.target.tagName)
                  if (r(e.target)) {
                    let t = e.target;
                    for (; t.parentElement && "" !== t.dataset.headlessuiPortal && !(t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth);) t = t.parentElement;
                    "" === t.dataset.headlessuiPortal && e.preventDefault()
                  } else e.preventDefault()
              }, {
                passive: !1
              }), t.add(() => {
                var e;
                o !== (null != (e = window.scrollY) ? e : window.pageYOffset) && window.scrollTo(0, o), i && i.isConnected && (i.scrollIntoView({
                  block: "nearest"
                }), i = null)
              })
            })
          }
        } : {}, {
          before({
            doc: e
          }) {
            var t;
            let n = e.documentElement;
            r = Math.max(0, (null != (t = e.defaultView) ? t : window).innerWidth - n.clientWidth)
          },
          after({
            doc: e,
            d: t
          }) {
            let n = e.documentElement,
              o = Math.max(0, n.clientWidth - n.offsetWidth),
              i = Math.max(0, r - o);
            t.style(n, "paddingRight", `${i}px`)
          }
        }, {
          before({
            doc: e,
            d: t
          }) {
            t.style(e.documentElement, "overflow", "hidden")
          }
        }];
      i.forEach(({
        before: e
      }) => null == e ? void 0 : e(o)), i.forEach(({
        after: e
      }) => null == e ? void 0 : e(o))
    },
    SCROLL_ALLOW({
      d: e
    }) {
      e.dispose()
    },
    TEARDOWN({
      doc: e
    }) {
      this.delete(e)
    }
  });

  function G(e, t, n = () => [document.body]) {
    ! function(e, t, n = () => ({
      containers: []
    })) {
      let r = b(q),
        o = t ? r.get(t) : void 0;
      o && o.count, (0, p.useIsoMorphicEffect)(() => {
        if (!(!t || !e)) return q.dispatch("PUSH", t, n), () => q.dispatch("POP", t, n)
      }, [e, t])
    }(E(e, "scroll-lock"), t, e => {
      var t;
      return {
        containers: [...null != (t = e.containers) ? t : [], n]
      }
    })
  }
  q.subscribe(() => {
    let e = q.getSnapshot(),
      t = new Map;
    for (let [n] of e) t.set(n, n.documentElement.style.overflow);
    for (let n of e.values()) {
      let e = "hidden" === t.get(n.doc),
        r = 0 !== n.count;
      (r && !e || !r && e) && q.dispatch(n.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", n), 0 === n.count && q.dispatch("TEARDOWN", n)
    }
  }), e.s(["useScrollLock", () => G], 1852);
  var Y = e.i(14189);
  let X = Symbol();

  function Q(e, t = !0) {
    return Object.assign(e, {
      [X]: t
    })
  }

  function Z(...e) {
    let t = (0, f.useRef)(e);
    (0, f.useEffect)(() => {
      t.current = e
    }, [e]);
    let n = (0, Y.useEvent)(e => {
      for (let n of t.current) null != n && ("function" == typeof n ? n(e) : n.current = e)
    });
    return e.every(e => null == e || (null == e ? void 0 : e[X])) ? void 0 : n
  }

  function J(e) {
    return [e.screenX, e.screenY]
  }

  function ee() {
    let e = (0, f.useRef)([-1, -1]);
    return {
      wasMoved(t) {
        let n = J(t);
        return (e.current[0] !== n[0] || e.current[1] !== n[1]) && (e.current = n, !0)
      },
      update(t) {
        e.current = J(t)
      }
    }
  }
  e.s(["optionalRef", () => Q, "useSyncRefs", () => Z], 94316), e.s(["useTrackedPointer", () => ee], 71616);
  var et = e.i(47167),
    en = e.i(46725);
  void 0 !== et.default && "u" > typeof globalThis && "u" > typeof Element && (null == (c = null == et.default ? void 0 : et.default.env) ? void 0 : c.NODE_ENV) === "test" && void 0 === (null == (d = null == Element ? void 0 : Element.prototype) ? void 0 : d.getAnimations) && (Element.prototype.getAnimations = function() {
    return console.warn(["Headless UI has polyfilled `Element.prototype.getAnimations` for your tests.", "Please install a proper polyfill e.g. `jsdom-testing-mocks`, to silence these warnings.", "", "Example usage:", "```js", "import { mockAnimationsApi } from 'jsdom-testing-mocks'", "mockAnimationsApi()", "```"].join(`
`)), []
  });
  var er = ((l = er || {})[l.None = 0] = "None", l[l.Closed = 1] = "Closed", l[l.Enter = 2] = "Enter", l[l.Leave = 4] = "Leave", l);

  function eo(e) {
    let t = {};
    for (let n in e) !0 === e[n] && (t[`data-${n}`] = "");
    return t
  }

  function ei(e, t, n, r) {
    let [o, i] = (0, f.useState)(n), {
      hasFlag: l,
      addFlag: s,
      removeFlag: a
    } = function(e = 0) {
      let [t, n] = (0, f.useState)(e), r = (0, f.useCallback)(e => n(e), [t]), o = (0, f.useCallback)(e => n(t => t | e), [t]), i = (0, f.useCallback)(e => (t & e) === e, [t]);
      return {
        flags: t,
        setFlag: r,
        addFlag: o,
        hasFlag: i,
        removeFlag: (0, f.useCallback)(e => n(t => t & ~e), [n]),
        toggleFlag: (0, f.useCallback)(e => n(t => t ^ e), [n])
      }
    }(e && o ? 3 : 0), u = (0, f.useRef)(!1), c = (0, f.useRef)(!1), d = (0, en.useDisposables)();
    return (0, p.useIsoMorphicEffect)(() => {
      var o;
      if (e) {
        if (n && i(!0), !t) {
          n && s(3);
          return
        }
        return null == (o = null == r ? void 0 : r.start) || o.call(r, n),
          function(e, {
            prepare: t,
            run: n,
            done: r,
            inFlight: o
          }) {
            let i = (0, h.disposables)();
            return function(e, {
              inFlight: t,
              prepare: n
            }) {
              if (null != t && t.current) return n();
              let r = e.style.transition;
              e.style.transition = "none", n(), e.offsetHeight, e.style.transition = r
            }(e, {
              prepare: t,
              inFlight: o
            }), i.nextFrame(() => {
              n(), i.requestAnimationFrame(() => {
                i.add(function(e, t) {
                  var n, r;
                  let o = (0, h.disposables)();
                  if (!e) return o.dispose;
                  let i = !1;
                  o.add(() => {
                    i = !0
                  });
                  let l = null != (r = null == (n = e.getAnimations) ? void 0 : n.call(e).filter(e => e instanceof CSSTransition)) ? r : [];
                  return 0 === l.length ? t() : Promise.allSettled(l.map(e => e.finished)).then(() => {
                    i || t()
                  }), o.dispose
                }(e, r))
              })
            }), i.dispose
          }(t, {
            inFlight: u,
            prepare() {
              c.current ? c.current = !1 : c.current = u.current, u.current = !0, c.current || (n ? (s(3), a(4)) : (s(4), a(2)))
            },
            run() {
              c.current ? n ? (a(3), s(4)) : (a(4), s(3)) : n ? a(1) : s(1)
            },
            done() {
              var e;
              c.current && "function" == typeof t.getAnimations && t.getAnimations().length > 0 || (u.current = !1, a(7), n || i(!1), null == (e = null == r ? void 0 : r.end) || e.call(r, n))
            }
          })
      }
    }, [e, n, t, d]), e ? [o, {
      closed: l(1),
      enter: l(2),
      leave: l(4),
      transition: l(2) || l(4)
    }] : [n, {
      closed: void 0,
      enter: void 0,
      leave: void 0,
      transition: void 0
    }]
  }
  e.s(["transitionDataAttributes", () => eo, "useTransition", () => ei], 83733);
  let el = Math.min,
    es = Math.max,
    ea = Math.round,
    eu = Math.floor,
    ec = e => ({
      x: e,
      y: e
    }),
    ed = {
      left: "right",
      right: "left",
      bottom: "top",
      top: "bottom"
    },
    ef = {
      start: "end",
      end: "start"
    };

  function ep(e, t) {
    return "function" == typeof e ? e(t) : e
  }

  function em(e) {
    return e.split("-")[0]
  }

  function eh(e) {
    return e.split("-")[1]
  }

  function ev(e) {
    return "x" === e ? "y" : "x"
  }

  function eg(e) {
    return "y" === e ? "height" : "width"
  }

  function ex(e) {
    return ["top", "bottom"].includes(em(e)) ? "y" : "x"
  }

  function eb(e) {
    return e.replace(/start|end/g, e => ef[e])
  }

  function ey(e) {
    return e.replace(/left|right|bottom|top/g, e => ed[e])
  }

  function eE(e) {
    let {
      x: t,
      y: n,
      width: r,
      height: o
    } = e;
    return {
      width: r,
      height: o,
      top: n,
      left: t,
      right: t + r,
      bottom: n + o,
      x: t,
      y: n
    }
  }

  function ew(e, t, n) {
    let r, {
        reference: o,
        floating: i
      } = e,
      l = ex(t),
      s = ev(ex(t)),
      a = eg(s),
      u = em(t),
      c = "y" === l,
      d = o.x + o.width / 2 - i.width / 2,
      f = o.y + o.height / 2 - i.height / 2,
      p = o[a] / 2 - i[a] / 2;
    switch (u) {
      case "top":
        r = {
          x: d,
          y: o.y - i.height
        };
        break;
      case "bottom":
        r = {
          x: d,
          y: o.y + o.height
        };
        break;
      case "right":
        r = {
          x: o.x + o.width,
          y: f
        };
        break;
      case "left":
        r = {
          x: o.x - i.width,
          y: f
        };
        break;
      default:
        r = {
          x: o.x,
          y: o.y
        }
    }
    switch (eh(t)) {
      case "start":
        r[s] -= p * (n && c ? -1 : 1);
        break;
      case "end":
        r[s] += p * (n && c ? -1 : 1)
    }
    return r
  }
  let eS = async (e, t, n) => {
    let {
      placement: r = "bottom",
      strategy: o = "absolute",
      middleware: i = [],
      platform: l
    } = n, s = i.filter(Boolean), a = await (null == l.isRTL ? void 0 : l.isRTL(t)), u = await l.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }), {
      x: c,
      y: d
    } = ew(u, r, a), f = r, p = {}, m = 0;
    for (let n = 0; n < s.length; n++) {
      let {
        name: i,
        fn: h
      } = s[n], {
        x: v,
        y: g,
        data: x,
        reset: b
      } = await h({
        x: c,
        y: d,
        initialPlacement: r,
        placement: f,
        strategy: o,
        middlewareData: p,
        rects: u,
        platform: l,
        elements: {
          reference: e,
          floating: t
        }
      });
      c = null != v ? v : c, d = null != g ? g : d, p = {
        ...p,
        [i]: {
          ...p[i],
          ...x
        }
      }, b && m <= 50 && (m++, "object" == typeof b && (b.placement && (f = b.placement), b.rects && (u = !0 === b.rects ? await l.getElementRects({
        reference: e,
        floating: t,
        strategy: o
      }) : b.rects), {
        x: c,
        y: d
      } = ew(u, f, a)), n = -1)
    }
    return {
      x: c,
      y: d,
      placement: f,
      strategy: o,
      middlewareData: p
    }
  };
  async function eC(e, t) {
    var n, r;
    void 0 === t && (t = {});
    let {
      x: o,
      y: i,
      platform: l,
      rects: s,
      elements: a,
      strategy: u
    } = e, {
      boundary: c = "clippingAncestors",
      rootBoundary: d = "viewport",
      elementContext: f = "floating",
      altBoundary: p = !1,
      padding: m = 0
    } = ep(t, e), h = "number" != typeof(r = m) ? {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...r
    } : {
      top: r,
      right: r,
      bottom: r,
      left: r
    }, v = a[p ? "floating" === f ? "reference" : "floating" : f], g = eE(await l.getClippingRect({
      element: null == (n = await (null == l.isElement ? void 0 : l.isElement(v))) || n ? v : v.contextElement || await (null == l.getDocumentElement ? void 0 : l.getDocumentElement(a.floating)),
      boundary: c,
      rootBoundary: d,
      strategy: u
    })), x = "floating" === f ? {
      x: o,
      y: i,
      width: s.floating.width,
      height: s.floating.height
    } : s.reference, b = await (null == l.getOffsetParent ? void 0 : l.getOffsetParent(a.floating)), y = await (null == l.isElement ? void 0 : l.isElement(b)) && await (null == l.getScale ? void 0 : l.getScale(b)) || {
      x: 1,
      y: 1
    }, E = eE(l.convertOffsetParentRelativeRectToViewportRelativeRect ? await l.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements: a,
      rect: x,
      offsetParent: b,
      strategy: u
    }) : x);
    return {
      top: (g.top - E.top + h.top) / y.y,
      bottom: (E.bottom - g.bottom + h.bottom) / y.y,
      left: (g.left - E.left + h.left) / y.x,
      right: (E.right - g.right + h.right) / y.x
    }
  }
  async function eT(e, t) {
    let {
      placement: n,
      platform: r,
      elements: o
    } = e, i = await (null == r.isRTL ? void 0 : r.isRTL(o.floating)), l = em(n), s = eh(n), a = "y" === ex(n), u = ["left", "top"].includes(l) ? -1 : 1, c = i && a ? -1 : 1, d = ep(t, e), {
      mainAxis: f,
      crossAxis: p,
      alignmentAxis: m
    } = "number" == typeof d ? {
      mainAxis: d,
      crossAxis: 0,
      alignmentAxis: null
    } : {
      mainAxis: d.mainAxis || 0,
      crossAxis: d.crossAxis || 0,
      alignmentAxis: d.alignmentAxis
    };
    return s && "number" == typeof m && (p = "end" === s ? -1 * m : m), a ? {
      x: p * c,
      y: f * u
    } : {
      x: f * u,
      y: p * c
    }
  }

  function eO() {
    return "u" > typeof window
  }

  function eR(e) {
    return eF(e) ? (e.nodeName || "").toLowerCase() : "#document"
  }

  function eM(e) {
    var t;
    return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window
  }

  function ek(e) {
    var t;
    return null == (t = (eF(e) ? e.ownerDocument : e.document) || window.document) ? void 0 : t.documentElement
  }

  function eF(e) {
    return !!eO() && (e instanceof Node || e instanceof eM(e).Node)
  }

  function eI(e) {
    return !!eO() && (e instanceof Element || e instanceof eM(e).Element)
  }

  function eP(e) {
    return !!eO() && (e instanceof HTMLElement || e instanceof eM(e).HTMLElement)
  }

  function eL(e) {
    return !(!eO() || "u" < typeof ShadowRoot) && (e instanceof ShadowRoot || e instanceof eM(e).ShadowRoot)
  }

  function eA(e) {
    let {
      overflow: t,
      overflowX: n,
      overflowY: r,
      display: o
    } = eH(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !["inline", "contents"].includes(o)
  }

  function eD(e) {
    return [":popover-open", ":modal"].some(t => {
      try {
        return e.matches(t)
      } catch (e) {
        return !1
      }
    })
  }

  function eN(e) {
    let t = ej(),
      n = eI(e) ? eH(e) : e;
    return ["transform", "translate", "scale", "rotate", "perspective"].some(e => !!n[e] && "none" !== n[e]) || !!n.containerType && "normal" !== n.containerType || !t && !!n.backdropFilter && "none" !== n.backdropFilter || !t && !!n.filter && "none" !== n.filter || ["transform", "translate", "scale", "rotate", "perspective", "filter"].some(e => (n.willChange || "").includes(e)) || ["paint", "layout", "strict", "content"].some(e => (n.contain || "").includes(e))
  }

  function ej() {
    return !("u" < typeof CSS) && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")
  }

  function e_(e) {
    return ["html", "body", "#document"].includes(eR(e))
  }

  function eH(e) {
    return eM(e).getComputedStyle(e)
  }

  function eW(e) {
    return eI(e) ? {
      scrollLeft: e.scrollLeft,
      scrollTop: e.scrollTop
    } : {
      scrollLeft: e.scrollX,
      scrollTop: e.scrollY
    }
  }

  function eB(e) {
    if ("html" === eR(e)) return e;
    let t = e.assignedSlot || e.parentNode || eL(e) && e.host || ek(e);
    return eL(t) ? t.host : t
  }

  function e$(e, t, n) {
    var r;
    void 0 === t && (t = []), void 0 === n && (n = !0);
    let o = function e(t) {
        let n = eB(t);
        return e_(n) ? t.ownerDocument ? t.ownerDocument.body : t.body : eP(n) && eA(n) ? n : e(n)
      }(e),
      i = o === (null == (r = e.ownerDocument) ? void 0 : r.body),
      l = eM(o);
    if (i) {
      let e = ez(l);
      return t.concat(l, l.visualViewport || [], eA(o) ? o : [], e && n ? e$(e) : [])
    }
    return t.concat(o, e$(o, [], n))
  }

  function ez(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
  }

  function eV(e) {
    let t = eH(e),
      n = parseFloat(t.width) || 0,
      r = parseFloat(t.height) || 0,
      o = eP(e),
      i = o ? e.offsetWidth : n,
      l = o ? e.offsetHeight : r,
      s = ea(n) !== i || ea(r) !== l;
    return s && (n = i, r = l), {
      width: n,
      height: r,
      $: s
    }
  }

  function eK(e) {
    return eI(e) ? e : e.contextElement
  }

  function eU(e) {
    let t = eK(e);
    if (!eP(t)) return ec(1);
    let n = t.getBoundingClientRect(),
      {
        width: r,
        height: o,
        $: i
      } = eV(t),
      l = (i ? ea(n.width) : n.width) / r,
      s = (i ? ea(n.height) : n.height) / o;
    return l && Number.isFinite(l) || (l = 1), s && Number.isFinite(s) || (s = 1), {
      x: l,
      y: s
    }
  }
  let eq = ec(0);

  function eG(e) {
    let t = eM(e);
    return ej() && t.visualViewport ? {
      x: t.visualViewport.offsetLeft,
      y: t.visualViewport.offsetTop
    } : eq
  }

  function eY(e, t, n, r) {
    var o;
    void 0 === t && (t = !1), void 0 === n && (n = !1);
    let i = e.getBoundingClientRect(),
      l = eK(e),
      s = ec(1);
    t && (r ? eI(r) && (s = eU(r)) : s = eU(e));
    let a = (void 0 === (o = n) && (o = !1), r && (!o || r === eM(l)) && o) ? eG(l) : ec(0),
      u = (i.left + a.x) / s.x,
      c = (i.top + a.y) / s.y,
      d = i.width / s.x,
      f = i.height / s.y;
    if (l) {
      let e = eM(l),
        t = r && eI(r) ? eM(r) : r,
        n = e,
        o = ez(n);
      for (; o && r && t !== n;) {
        let e = eU(o),
          t = o.getBoundingClientRect(),
          r = eH(o),
          i = t.left + (o.clientLeft + parseFloat(r.paddingLeft)) * e.x,
          l = t.top + (o.clientTop + parseFloat(r.paddingTop)) * e.y;
        u *= e.x, c *= e.y, d *= e.x, f *= e.y, u += i, c += l, o = ez(n = eM(o))
      }
    }
    return eE({
      width: d,
      height: f,
      x: u,
      y: c
    })
  }

  function eX(e, t) {
    let n = eW(e).scrollLeft;
    return t ? t.left + n : eY(ek(e)).left + n
  }

  function eQ(e, t, n) {
    void 0 === n && (n = !1);
    let r = e.getBoundingClientRect();
    return {
      x: r.left + t.scrollLeft - (n ? 0 : eX(e, r)),
      y: r.top + t.scrollTop
    }
  }

  function eZ(e, t, n) {
    var r;
    let o;
    if ("viewport" === t) o = function(e, t) {
      let n = eM(e),
        r = ek(e),
        o = n.visualViewport,
        i = r.clientWidth,
        l = r.clientHeight,
        s = 0,
        a = 0;
      if (o) {
        i = o.width, l = o.height;
        let e = ej();
        (!e || e && "fixed" === t) && (s = o.offsetLeft, a = o.offsetTop)
      }
      return {
        width: i,
        height: l,
        x: s,
        y: a
      }
    }(e, n);
    else if ("document" === t) {
      let t, n, i, l, s, a, u;
      r = ek(e), t = ek(r), n = eW(r), i = r.ownerDocument.body, l = es(t.scrollWidth, t.clientWidth, i.scrollWidth, i.clientWidth), s = es(t.scrollHeight, t.clientHeight, i.scrollHeight, i.clientHeight), a = -n.scrollLeft + eX(r), u = -n.scrollTop, "rtl" === eH(i).direction && (a += es(t.clientWidth, i.clientWidth) - l), o = {
        width: l,
        height: s,
        x: a,
        y: u
      }
    } else if (eI(t)) {
      let e, r, i, l, s, a;
      r = (e = eY(t, !0, "fixed" === n)).top + t.clientTop, i = e.left + t.clientLeft, l = eP(t) ? eU(t) : ec(1), s = t.clientWidth * l.x, a = t.clientHeight * l.y, o = {
        width: s,
        height: a,
        x: i * l.x,
        y: r * l.y
      }
    } else {
      let n = eG(e);
      o = {
        x: t.x - n.x,
        y: t.y - n.y,
        width: t.width,
        height: t.height
      }
    }
    return eE(o)
  }

  function eJ(e) {
    return "static" === eH(e).position
  }

  function e0(e, t) {
    if (!eP(e) || "fixed" === eH(e).position) return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return ek(e) === n && (n = n.ownerDocument.body), n
  }

  function e1(e, t) {
    let n = eM(e);
    if (eD(e)) return n;
    if (!eP(e)) {
      let t = eB(e);
      for (; t && !e_(t);) {
        if (eI(t) && !eJ(t)) return t;
        t = eB(t)
      }
      return n
    }
    let r = e0(e, t);
    for (; r && ["table", "td", "th"].includes(eR(r)) && eJ(r);) r = e0(r, t);
    return r && e_(r) && eJ(r) && !eN(r) ? n : r || function(e) {
      let t = eB(e);
      for (; eP(t) && !e_(t);) {
        if (eN(t)) return t;
        if (eD(t)) break;
        t = eB(t)
      }
      return null
    }(e) || n
  }
  let e2 = async function(e) {
    let t = this.getOffsetParent || e1,
      n = this.getDimensions,
      r = await n(e.floating);
    return {
      reference: function(e, t, n) {
        let r = eP(t),
          o = ek(t),
          i = "fixed" === n,
          l = eY(e, !0, i, t),
          s = {
            scrollLeft: 0,
            scrollTop: 0
          },
          a = ec(0);
        if (r || !r && !i)
          if (("body" !== eR(t) || eA(o)) && (s = eW(t)), r) {
            let e = eY(t, !0, i, t);
            a.x = e.x + t.clientLeft, a.y = e.y + t.clientTop
          } else o && (a.x = eX(o));
        let u = !o || r || i ? ec(0) : eQ(o, s);
        return {
          x: l.left + s.scrollLeft - a.x - u.x,
          y: l.top + s.scrollTop - a.y - u.y,
          width: l.width,
          height: l.height
        }
      }(e.reference, await t(e.floating), e.strategy),
      floating: {
        x: 0,
        y: 0,
        width: r.width,
        height: r.height
      }
    }
  }, e4 = {
    convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
      let {
        elements: t,
        rect: n,
        offsetParent: r,
        strategy: o
      } = e, i = "fixed" === o, l = ek(r), s = !!t && eD(t.floating);
      if (r === l || s && i) return n;
      let a = {
          scrollLeft: 0,
          scrollTop: 0
        },
        u = ec(1),
        c = ec(0),
        d = eP(r);
      if ((d || !d && !i) && (("body" !== eR(r) || eA(l)) && (a = eW(r)), eP(r))) {
        let e = eY(r);
        u = eU(r), c.x = e.x + r.clientLeft, c.y = e.y + r.clientTop
      }
      let f = !l || d || i ? ec(0) : eQ(l, a, !0);
      return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - a.scrollLeft * u.x + c.x + f.x,
        y: n.y * u.y - a.scrollTop * u.y + c.y + f.y
      }
    },
    getDocumentElement: ek,
    getClippingRect: function(e) {
      let {
        element: t,
        boundary: n,
        rootBoundary: r,
        strategy: o
      } = e, i = [..."clippingAncestors" === n ? eD(t) ? [] : function(e, t) {
        let n = t.get(e);
        if (n) return n;
        let r = e$(e, [], !1).filter(e => eI(e) && "body" !== eR(e)),
          o = null,
          i = "fixed" === eH(e).position,
          l = i ? eB(e) : e;
        for (; eI(l) && !e_(l);) {
          let t = eH(l),
            n = eN(l);
          n || "fixed" !== t.position || (o = null), (i ? !n && !o : !n && "static" === t.position && !!o && ["absolute", "fixed"].includes(o.position) || eA(l) && !n && function e(t, n) {
            let r = eB(t);
            return !(r === n || !eI(r) || e_(r)) && ("fixed" === eH(r).position || e(r, n))
          }(e, l)) ? r = r.filter(e => e !== l) : o = t, l = eB(l)
        }
        return t.set(e, r), r
      }(t, this._c) : [].concat(n), r], l = i[0], s = i.reduce((e, n) => {
        let r = eZ(t, n, o);
        return e.top = es(r.top, e.top), e.right = el(r.right, e.right), e.bottom = el(r.bottom, e.bottom), e.left = es(r.left, e.left), e
      }, eZ(t, l, o));
      return {
        width: s.right - s.left,
        height: s.bottom - s.top,
        x: s.left,
        y: s.top
      }
    },
    getOffsetParent: e1,
    getElementRects: e2,
    getClientRects: function(e) {
      return Array.from(e.getClientRects())
    },
    getDimensions: function(e) {
      let {
        width: t,
        height: n
      } = eV(e);
      return {
        width: t,
        height: n
      }
    },
    getScale: eU,
    isElement: eI,
    isRTL: function(e) {
      return "rtl" === eH(e).direction
    }
  };

  function e3(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
  }

  function e5(e, t, n, r) {
    let o;
    void 0 === r && (r = {});
    let {
      ancestorScroll: i = !0,
      ancestorResize: l = !0,
      elementResize: s = "function" == typeof ResizeObserver,
      layoutShift: a = "function" == typeof IntersectionObserver,
      animationFrame: u = !1
    } = r, c = eK(e), d = i || l ? [...c ? e$(c) : [], ...e$(t)] : [];
    d.forEach(e => {
      i && e.addEventListener("scroll", n, {
        passive: !0
      }), l && e.addEventListener("resize", n)
    });
    let f = c && a ? function(e, t) {
        let n, r = null,
          o = ek(e);

        function i() {
          var e;
          clearTimeout(n), null == (e = r) || e.disconnect(), r = null
        }
        return ! function l(s, a) {
          void 0 === s && (s = !1), void 0 === a && (a = 1), i();
          let u = e.getBoundingClientRect(),
            {
              left: c,
              top: d,
              width: f,
              height: p
            } = u;
          if (s || t(), !f || !p) return;
          let m = {
              rootMargin: -eu(d) + "px " + -eu(o.clientWidth - (c + f)) + "px " + -eu(o.clientHeight - (d + p)) + "px " + -eu(c) + "px",
              threshold: es(0, el(1, a)) || 1
            },
            h = !0;

          function v(t) {
            let r = t[0].intersectionRatio;
            if (r !== a) {
              if (!h) return l();
              r ? l(!1, r) : n = setTimeout(() => {
                l(!1, 1e-7)
              }, 1e3)
            }
            1 !== r || e3(u, e.getBoundingClientRect()) || l(), h = !1
          }
          try {
            r = new IntersectionObserver(v, {
              ...m,
              root: o.ownerDocument
            })
          } catch (e) {
            r = new IntersectionObserver(v, m)
          }
          r.observe(e)
        }(!0), i
      }(c, n) : null,
      p = -1,
      m = null;
    s && (m = new ResizeObserver(e => {
      let [r] = e;
      r && r.target === c && m && (m.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
        var e;
        null == (e = m) || e.observe(t)
      })), n()
    }), c && !u && m.observe(c), m.observe(t));
    let h = u ? eY(e) : null;
    return u && function t() {
      let r = eY(e);
      h && !e3(h, r) && n(), h = r, o = requestAnimationFrame(t)
    }(), n(), () => {
      var e;
      d.forEach(e => {
        i && e.removeEventListener("scroll", n), l && e.removeEventListener("resize", n)
      }), null == f || f(), null == (e = m) || e.disconnect(), m = null, u && cancelAnimationFrame(o)
    }
  }
  var e7 = e.i(74080),
    e6 = "u" > typeof document ? f.useLayoutEffect : f.useEffect;

  function e8(e, t) {
    let n, r, o;
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if ("function" == typeof e && e.toString() === t.toString()) return !0;
    if (e && t && "object" == typeof e) {
      if (Array.isArray(e)) {
        if ((n = e.length) !== t.length) return !1;
        for (r = n; 0 != r--;)
          if (!e8(e[r], t[r])) return !1;
        return !0
      }
      if ((n = (o = Object.keys(e)).length) !== Object.keys(t).length) return !1;
      for (r = n; 0 != r--;)
        if (!({}).hasOwnProperty.call(t, o[r])) return !1;
      for (r = n; 0 != r--;) {
        let n = o[r];
        if (("_owner" !== n || !e.$$typeof) && !e8(e[n], t[n])) return !1
      }
      return !0
    }
    return e != e && t != t
  }

  function e9(e) {
    return "u" < typeof window ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
  }

  function te(e, t) {
    let n = e9(e);
    return Math.round(t * n) / n
  }

  function tt(e) {
    let t = f.useRef(e);
    return e6(() => {
      t.current = e
    }), t
  }
  let tn = (e, t) => {
    var n;
    return {
      ...(void 0 === (n = e) && (n = 0), {
        name: "offset",
        options: n,
        async fn(e) {
          var t, r;
          let {
            x: o,
            y: i,
            placement: l,
            middlewareData: s
          } = e, a = await eT(e, n);
          return l === (null == (t = s.offset) ? void 0 : t.placement) && null != (r = s.arrow) && r.alignmentOffset ? {} : {
            x: o + a.x,
            y: i + a.y,
            data: {
              ...a,
              placement: l
            }
          }
        }
      }),
      options: [e, t]
    }
  };
  var tr = "u" < typeof Element;
  tr || Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector, tr || Element.prototype.getRootNode;
  let to = {
      ...f
    },
    ti = to.useInsertionEffect || (e => e());

  function tl(e) {
    let t = f.useRef(() => {});
    return ti(() => {
      t.current = e
    }), f.useCallback(function() {
      for (var e = arguments.length, n = Array(e), r = 0; r < e; r++) n[r] = arguments[r];
      return null == t.current ? void 0 : t.current(...n)
    }, [])
  }
  var ts = "u" > typeof document ? f.useLayoutEffect : f.useEffect;
  let ta = !1,
    tu = 0,
    tc = () => "floating-ui-" + Math.random().toString(36).slice(2, 6) + tu++,
    td = to.useId || function() {
      let [e, t] = f.useState(() => ta ? tc() : void 0);
      return ts(() => {
        null == e && t(tc())
      }, []), f.useEffect(() => {
        ta = !0
      }, []), e
    },
    tf = f.createContext(null),
    tp = f.createContext(null),
    tm = "active",
    th = "selected";

  function tv(e, t, n) {
    let r = new Map,
      o = "item" === n,
      i = e;
    if (o && e) {
      let {
        [tm]: t, [th]: n, ...r
      } = e;
      i = r
    }
    return {
      ..."floating" === n && {
        tabIndex: -1,
        "data-floating-ui-focusable": ""
      },
      ...i,
      ...t.map(t => {
        let r = t ? t[n] : null;
        return "function" == typeof r ? e ? r(e) : null : r
      }).concat(e).reduce((e, t) => (t && Object.entries(t).forEach(t => {
        let [n, i] = t;
        if (!(o && [tm, th].includes(n)))
          if (0 === n.indexOf("on")) {
            if (r.has(n) || r.set(n, []), "function" == typeof i) {
              var l;
              null == (l = r.get(n)) || l.push(i), e[n] = function() {
                for (var e, t = arguments.length, o = Array(t), i = 0; i < t; i++) o[i] = arguments[i];
                return null == (e = r.get(n)) ? void 0 : e.map(e => e(...o)).find(e => void 0 !== e)
              }
            }
          } else e[n] = i
      }), e), {})
    }
  }

  function tg(e, t) {
    return {
      ...e,
      rects: {
        ...e.rects,
        floating: {
          ...e.rects.floating,
          height: t
        }
      }
    }
  }
  let tx = (0, f.createContext)({
    styles: void 0,
    setReference: () => {},
    setFloating: () => {},
    getReferenceProps: () => ({}),
    getFloatingProps: () => ({}),
    slot: {}
  });
  tx.displayName = "FloatingContext";
  let tb = (0, f.createContext)(null);

  function ty(e) {
    return (0, f.useMemo)(() => e ? "string" == typeof e ? {
      to: e
    } : e : null, [e])
  }

  function tE() {
    return (0, f.useContext)(tx).setReference
  }

  function tw() {
    return (0, f.useContext)(tx).getReferenceProps
  }

  function tS() {
    let {
      getFloatingProps: e,
      slot: t
    } = (0, f.useContext)(tx);
    return (0, f.useCallback)((...n) => Object.assign({}, e(...n), {
      "data-anchor": t.anchor
    }), [e, t])
  }

  function tC(e = null) {
    !1 === e && (e = null), "string" == typeof e && (e = {
      to: e
    });
    let t = (0, f.useContext)(tb),
      n = (0, f.useMemo)(() => e, [JSON.stringify(e, (e, t) => {
        var n;
        return null != (n = null == t ? void 0 : t.outerHTML) ? n : t
      })]);
    (0, p.useIsoMorphicEffect)(() => {
      null == t || t(null != n ? n : null)
    }, [t, n]);
    let r = (0, f.useContext)(tx);
    return (0, f.useMemo)(() => [r.setFloating, e ? r.styles : {}], [r.setFloating, e, r.styles])
  }

  function tT({
    children: e,
    enabled: t = !0
  }) {
    var n, r, o, i, l, s, a, u, c, d, m, h, v, g, x, b;
    let y, E, w, S, C, T, O, R, M, k, [F, I] = (0, f.useState)(null),
      [P, L] = (0, f.useState)(0),
      A = (0, f.useRef)(null),
      [D, N] = (0, f.useState)(null);
    m = D, (0, p.useIsoMorphicEffect)(() => {
      if (!m) return;
      let e = new MutationObserver(() => {
        let e = window.getComputedStyle(m).maxHeight,
          t = parseFloat(e);
        if (isNaN(t)) return;
        let n = parseInt(e);
        isNaN(n) || t !== n && (m.style.maxHeight = `${Math.ceil(t)}px`)
      });
      return e.observe(m, {
        attributes: !0,
        attributeFilter: ["style"]
      }), () => {
        e.disconnect()
      }
    }, [m]);
    let j = t && null !== F && null !== D,
      {
        to: _ = "bottom",
        gap: H = 0,
        offset: W = 0,
        padding: B = 0,
        inner: $
      } = (h = F, v = D, y = tO(null != (g = null == h ? void 0 : h.gap) ? g : "var(--anchor-gap, 0)", v), E = tO(null != (x = null == h ? void 0 : h.offset) ? x : "var(--anchor-offset, 0)", v), w = tO(null != (b = null == h ? void 0 : h.padding) ? b : "var(--anchor-padding, 0)", v), {
        ...h,
        gap: y,
        offset: E,
        padding: w
      }),
      [z, V = "center"] = _.split(" ");
    (0, p.useIsoMorphicEffect)(() => {
      j && L(0)
    }, [j]);
    let {
      refs: K,
      floatingStyles: U,
      context: q
    } = function(e) {
      void 0 === e && (e = {});
      let {
        nodeId: t
      } = e, n = function(e) {
        var t;
        let {
          open: n = !1,
          onOpenChange: r,
          elements: o
        } = e, i = td(), l = f.useRef({}), [s] = f.useState(() => {
          let e;
          return e = new Map, {
            emit(t, n) {
              var r;
              null == (r = e.get(t)) || r.forEach(e => e(n))
            },
            on(t, n) {
              e.set(t, [...e.get(t) || [], n])
            },
            off(t, n) {
              var r;
              e.set(t, (null == (r = e.get(t)) ? void 0 : r.filter(e => e !== n)) || [])
            }
          }
        }), a = null != ((null == (t = f.useContext(tf)) ? void 0 : t.id) || null), [u, c] = f.useState(o.reference), d = tl((e, t, n) => {
          l.current.openEvent = e ? t : void 0, s.emit("openchange", {
            open: e,
            event: t,
            reason: n,
            nested: a
          }), null == r || r(e, t, n)
        }), p = f.useMemo(() => ({
          setPositionReference: c
        }), []), m = f.useMemo(() => ({
          reference: u || o.reference || null,
          floating: o.floating || null,
          domReference: o.reference
        }), [u, o.reference, o.floating]);
        return f.useMemo(() => ({
          dataRef: l,
          open: n,
          onOpenChange: d,
          elements: m,
          events: s,
          floatingId: i,
          refs: p
        }), [n, d, m, s, i, p])
      }({
        ...e,
        elements: {
          reference: null,
          floating: null,
          ...e.elements
        }
      }), r = e.rootContext || n, o = r.elements, [i, l] = f.useState(null), [s, a] = f.useState(null), u = (null == o ? void 0 : o.domReference) || i, c = f.useRef(null), d = f.useContext(tp);
      ts(() => {
        u && (c.current = u)
      }, [u]);
      let p = function(e) {
          void 0 === e && (e = {});
          let {
            placement: t = "bottom",
            strategy: n = "absolute",
            middleware: r = [],
            platform: o,
            elements: {
              reference: i,
              floating: l
            } = {},
            transform: s = !0,
            whileElementsMounted: a,
            open: u
          } = e, [c, d] = f.useState({
            x: 0,
            y: 0,
            strategy: n,
            placement: t,
            middlewareData: {},
            isPositioned: !1
          }), [p, m] = f.useState(r);
          e8(p, r) || m(r);
          let [h, v] = f.useState(null), [g, x] = f.useState(null), b = f.useCallback(e => {
            e !== S.current && (S.current = e, v(e))
          }, []), y = f.useCallback(e => {
            e !== C.current && (C.current = e, x(e))
          }, []), E = i || h, w = l || g, S = f.useRef(null), C = f.useRef(null), T = f.useRef(c), O = null != a, R = tt(a), M = tt(o), k = tt(u), F = f.useCallback(() => {
            var e, r;
            let o, i, l;
            if (!S.current || !C.current) return;
            let s = {
              placement: t,
              strategy: n,
              middleware: p
            };
            M.current && (s.platform = M.current), (e = S.current, r = C.current, o = new Map, l = {
              ...(i = {
                platform: e4,
                ...s
              }).platform,
              _c: o
            }, eS(e, r, {
              ...i,
              platform: l
            })).then(e => {
              let t = {
                ...e,
                isPositioned: !1 !== k.current
              };
              I.current && !e8(T.current, t) && (T.current = t, e7.flushSync(() => {
                d(t)
              }))
            })
          }, [p, t, n, M, k]);
          e6(() => {
            !1 === u && T.current.isPositioned && (T.current.isPositioned = !1, d(e => ({
              ...e,
              isPositioned: !1
            })))
          }, [u]);
          let I = f.useRef(!1);
          e6(() => (I.current = !0, () => {
            I.current = !1
          }), []), e6(() => {
            if (E && (S.current = E), w && (C.current = w), E && w) {
              if (R.current) return R.current(E, w, F);
              F()
            }
          }, [E, w, F, R, O]);
          let P = f.useMemo(() => ({
              reference: S,
              floating: C,
              setReference: b,
              setFloating: y
            }), [b, y]),
            L = f.useMemo(() => ({
              reference: E,
              floating: w
            }), [E, w]),
            A = f.useMemo(() => {
              let e = {
                position: n,
                left: 0,
                top: 0
              };
              if (!L.floating) return e;
              let t = te(L.floating, c.x),
                r = te(L.floating, c.y);
              return s ? {
                ...e,
                transform: "translate(" + t + "px, " + r + "px)",
                ...e9(L.floating) >= 1.5 && {
                  willChange: "transform"
                }
              } : {
                position: n,
                left: t,
                top: r
              }
            }, [n, s, L.floating, c.x, c.y]);
          return f.useMemo(() => ({
            ...c,
            update: F,
            refs: P,
            elements: L,
            floatingStyles: A
          }), [c, F, P, L, A])
        }({
          ...e,
          elements: {
            ...o,
            ...s && {
              reference: s
            }
          }
        }),
        m = f.useCallback(e => {
          let t = eI(e) ? {
            getBoundingClientRect: () => e.getBoundingClientRect(),
            contextElement: e
          } : e;
          a(t), p.refs.setReference(t)
        }, [p.refs]),
        h = f.useCallback(e => {
          (eI(e) || null === e) && (c.current = e, l(e)), (eI(p.refs.reference.current) || null === p.refs.reference.current || null !== e && !eI(e)) && p.refs.setReference(e)
        }, [p.refs]),
        v = f.useMemo(() => ({
          ...p.refs,
          setReference: h,
          setPositionReference: m,
          domReference: c
        }), [p.refs, h, m]),
        g = f.useMemo(() => ({
          ...p.elements,
          domReference: u
        }), [p.elements, u]),
        x = f.useMemo(() => ({
          ...p,
          ...r,
          refs: v,
          elements: g,
          nodeId: t
        }), [p, v, g, t, r]);
      return ts(() => {
        r.dataRef.current.floatingContext = x;
        let e = null == d ? void 0 : d.nodesRef.current.find(e => e.id === t);
        e && (e.context = x)
      }), f.useMemo(() => ({
        ...p,
        context: x,
        refs: v,
        elements: g
      }), [p, v, g, x])
    }({
      open: j,
      placement: "selection" === z ? "center" === V ? "bottom" : `bottom-${V}` : "center" === V ? `${z}` : `${z}-${V}`,
      strategy: "absolute",
      transform: !1,
      middleware: [tn({
        mainAxis: "selection" === z ? 0 : H,
        crossAxis: W
      }), {
        ...{
          name: "shift",
          options: o = n = {
            padding: B
          },
          async fn(e) {
            let {
              x: t,
              y: n,
              placement: r
            } = e, {
              mainAxis: i = !0,
              crossAxis: l = !1,
              limiter: s = {
                fn: e => {
                  let {
                    x: t,
                    y: n
                  } = e;
                  return {
                    x: t,
                    y: n
                  }
                }
              },
              ...a
            } = ep(o, e), u = {
              x: t,
              y: n
            }, c = await eC(e, a), d = ex(em(r)), f = ev(d), p = u[f], m = u[d];
            if (i) {
              let e = "y" === f ? "top" : "left",
                t = "y" === f ? "bottom" : "right",
                n = p + c[e],
                r = p - c[t];
              p = es(n, el(p, r))
            }
            if (l) {
              let e = "y" === d ? "top" : "left",
                t = "y" === d ? "bottom" : "right",
                n = m + c[e],
                r = m - c[t];
              m = es(n, el(m, r))
            }
            let h = s.fn({
              ...e,
              [f]: p,
              [d]: m
            });
            return {
              ...h,
              data: {
                x: h.x - t,
                y: h.y - n,
                enabled: {
                  [f]: i,
                  [d]: l
                }
              }
            }
          }
        },
        options: [n, r]
      }, "selection" !== z && {
        ...{
          name: "flip",
          options: s = i = {
            padding: B
          },
          async fn(e) {
            var t, n, r, o, i, l, a, u;
            let c, d, f, {
                placement: p,
                middlewareData: m,
                rects: h,
                initialPlacement: v,
                platform: g,
                elements: x
              } = e,
              {
                mainAxis: b = !0,
                crossAxis: y = !0,
                fallbackPlacements: E,
                fallbackStrategy: w = "bestFit",
                fallbackAxisSideDirection: S = "none",
                flipAlignment: C = !0,
                ...T
              } = ep(s, e);
            if (null != (t = m.arrow) && t.alignmentOffset) return {};
            let O = em(p),
              R = ex(v),
              M = em(v) === v,
              k = await (null == g.isRTL ? void 0 : g.isRTL(x.floating)),
              F = E || (M || !C ? [ey(v)] : (c = ey(v), [eb(v), c, eb(c)])),
              I = "none" !== S;
            !E && I && F.push(...(d = eh(v), f = function(e, t, n) {
              let r = ["left", "right"],
                o = ["right", "left"];
              switch (e) {
                case "top":
                case "bottom":
                  if (n) return t ? o : r;
                  return t ? r : o;
                case "left":
                case "right":
                  return t ? ["top", "bottom"] : ["bottom", "top"];
                default:
                  return []
              }
            }(em(v), "start" === S, k), d && (f = f.map(e => e + "-" + d), C && (f = f.concat(f.map(eb)))), f));
            let P = [v, ...F],
              L = await eC(e, T),
              A = [],
              D = (null == (n = m.flip) ? void 0 : n.overflows) || [];
            if (b && A.push(L[O]), y) {
              let e, t, n, r, o = (l = p, a = h, void 0 === (u = k) && (u = !1), e = eh(l), n = eg(t = ev(ex(l))), r = "x" === t ? e === (u ? "end" : "start") ? "right" : "left" : "start" === e ? "bottom" : "top", a.reference[n] > a.floating[n] && (r = ey(r)), [r, ey(r)]);
              A.push(L[o[0]], L[o[1]])
            }
            if (D = [...D, {
                placement: p,
                overflows: A
              }], !A.every(e => e <= 0)) {
              let e = ((null == (r = m.flip) ? void 0 : r.index) || 0) + 1,
                t = P[e];
              if (t) return {
                data: {
                  index: e,
                  overflows: D
                },
                reset: {
                  placement: t
                }
              };
              let n = null == (o = D.filter(e => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]) ? void 0 : o.placement;
              if (!n) switch (w) {
                case "bestFit": {
                  let e = null == (i = D.filter(e => {
                    if (I) {
                      let t = ex(e.placement);
                      return t === R || "y" === t
                    }
                    return !0
                  }).map(e => [e.placement, e.overflows.filter(e => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]) ? void 0 : i[0];
                  e && (n = e);
                  break
                }
                case "initialPlacement":
                  n = v
              }
              if (p !== n) return {
                reset: {
                  placement: n
                }
              }
            }
            return {}
          }
        },
        options: [i, l]
      }, "selection" === z && $ ? {
        name: "inner",
        options: S = {
          ...$,
          padding: B,
          overflowRef: A,
          offset: P,
          minItemsVisible: 4,
          referenceOverflowThreshold: B,
          onFallbackChange(e) {
            var t, n;
            if (!e) return;
            let r = q.elements.floating;
            if (!r) return;
            let o = parseFloat(getComputedStyle(r).scrollPaddingBottom) || 0,
              i = Math.min(4, r.childElementCount),
              l = 0,
              s = 0;
            for (let e of null != (n = null == (t = q.elements.floating) ? void 0 : t.childNodes) ? n : [])
              if (e instanceof HTMLElement) {
                let t = e.offsetTop,
                  n = t + e.clientHeight + o,
                  a = r.scrollTop,
                  u = a + r.clientHeight;
                if (t >= a && n <= u) i--;
                else {
                  s = Math.max(0, Math.min(n, u) - Math.max(t, a)), l = e.clientHeight;
                  break
                }
              } i >= 1 && L(e => {
              let t = l * i - s + o;
              return e >= t ? e : t
            })
          }
        },
        async fn(e) {
          let {
            listRef: t,
            overflowRef: n,
            onFallbackChange: r,
            offset: o = 0,
            index: i = 0,
            minItemsVisible: l = 4,
            referenceOverflowThreshold: s = 0,
            scrollRef: a,
            ...u
          } = ep(S, e), {
            rects: c,
            elements: {
              floating: d
            }
          } = e, f = t.current[i], p = (null == a ? void 0 : a.current) || d, m = d.clientTop || p.clientTop, h = 0 !== d.clientTop, v = 0 !== p.clientTop, g = d === p;
          if (!f) return {};
          let x = {
              ...e,
              ...await tn(-f.offsetTop - d.clientTop - c.reference.height / 2 - f.offsetHeight / 2 - o).fn(e)
            },
            b = await eC(tg(x, p.scrollHeight + m + d.clientTop), u),
            y = await eC(x, {
              ...u,
              elementContext: "reference"
            }),
            E = es(0, b.top),
            w = x.y + E,
            C = (p.scrollHeight > p.clientHeight ? e => e : ea)(es(0, p.scrollHeight + (h && g || v ? 2 * m : 0) - E - es(0, b.bottom)));
          if (p.style.maxHeight = C + "px", p.scrollTop = E, r) {
            let e = p.offsetHeight < f.offsetHeight * el(l, t.current.length) - 1 || y.top >= -s || y.bottom >= -s;
            e7.flushSync(() => r(e))
          }
          return n && (n.current = await eC(tg({
            ...x,
            y: w
          }, p.offsetHeight + m + d.clientTop), u)), {
            y: w
          }
        }
      } : null, {
        ...{
          name: "size",
          options: c = a = {
            padding: B,
            apply({
              availableWidth: e,
              availableHeight: t,
              elements: n
            }) {
              Object.assign(n.floating.style, {
                overflow: "auto",
                maxWidth: `${e}px`,
                maxHeight: `min(var(--anchor-max-height, 100vh), ${t}px)`
              })
            }
          },
          async fn(e) {
            var t, n;
            let r, o, {
                placement: i,
                rects: l,
                platform: s,
                elements: a
              } = e,
              {
                apply: u = () => {},
                ...d
              } = ep(c, e),
              f = await eC(e, d),
              p = em(i),
              m = eh(i),
              h = "y" === ex(i),
              {
                width: v,
                height: g
              } = l.floating;
            "top" === p || "bottom" === p ? (r = p, o = m === (await (null == s.isRTL ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (o = p, r = "end" === m ? "top" : "bottom");
            let x = g - f.top - f.bottom,
              b = v - f.left - f.right,
              y = el(g - f[r], x),
              E = el(v - f[o], b),
              w = !e.middlewareData.shift,
              S = y,
              C = E;
            if (null != (t = e.middlewareData.shift) && t.enabled.x && (C = b), null != (n = e.middlewareData.shift) && n.enabled.y && (S = x), w && !m) {
              let e = es(f.left, 0),
                t = es(f.right, 0),
                n = es(f.top, 0),
                r = es(f.bottom, 0);
              h ? C = v - 2 * (0 !== e || 0 !== t ? e + t : es(f.left, f.right)) : S = g - 2 * (0 !== n || 0 !== r ? n + r : es(f.top, f.bottom))
            }
            await u({
              ...e,
              availableWidth: C,
              availableHeight: S
            });
            let T = await s.getDimensions(a.floating);
            return v !== T.width || g !== T.height ? {
              reset: {
                rects: !0
              }
            } : {}
          }
        },
        options: [a, u]
      }].filter(Boolean),
      whileElementsMounted: e5
    }), [G = z, X = V] = q.placement.split("-");
    "selection" === z && (G = "selection");
    let Q = (0, f.useMemo)(() => ({
        anchor: [G, X].filter(Boolean).join(" ")
      }), [G, X]),
      {
        getReferenceProps: Z,
        getFloatingProps: J
      } = (C = (d = [function(e, t) {
        let {
          open: n,
          elements: r
        } = e, {
          enabled: o = !0,
          overflowRef: i,
          scrollRef: l,
          onChange: s
        } = t, a = tl(s), u = f.useRef(!1), c = f.useRef(null), d = f.useRef(null);
        f.useEffect(() => {
          if (!o) return;

          function e(e) {
            if (e.ctrlKey || !t || null == i.current) return;
            let n = e.deltaY,
              r = i.current.top >= -.5,
              o = i.current.bottom >= -.5,
              l = t.scrollHeight - t.clientHeight,
              s = n < 0 ? -1 : 1,
              u = n < 0 ? "max" : "min";
            if (!(t.scrollHeight <= t.clientHeight))
              if (!r && n > 0 || !o && n < 0) e.preventDefault(), e7.flushSync(() => {
                a(e => e + Math[u](n, l * s))
              });
              else {
                let e;
                /firefox/i.test((e = navigator.userAgentData) && Array.isArray(e.brands) ? e.brands.map(e => {
                  let {
                    brand: t,
                    version: n
                  } = e;
                  return t + "/" + n
                }).join(" ") : navigator.userAgent) && (t.scrollTop += n)
              }
          }
          let t = (null == l ? void 0 : l.current) || r.floating;
          if (n && t) return t.addEventListener("wheel", e), requestAnimationFrame(() => {
            c.current = t.scrollTop, null != i.current && (d.current = {
              ...i.current
            })
          }), () => {
            c.current = null, d.current = null, t.removeEventListener("wheel", e)
          }
        }, [o, n, r.floating, i, l, a]);
        let p = f.useMemo(() => ({
          onKeyDown() {
            u.current = !0
          },
          onWheel() {
            u.current = !1
          },
          onPointerMove() {
            u.current = !1
          },
          onScroll() {
            let e = (null == l ? void 0 : l.current) || r.floating;
            if (i.current && e && u.current) {
              if (null !== c.current) {
                let t = e.scrollTop - c.current;
                (i.current.bottom < -.5 && t < -1 || i.current.top < -.5 && t > 1) && e7.flushSync(() => a(e => e + t))
              }
              requestAnimationFrame(() => {
                c.current = e.scrollTop
              })
            }
          }
        }), [r.floating, a, i, l]);
        return f.useMemo(() => o ? {
          floating: p
        } : {}, [o, p])
      }(q, {
        overflowRef: A,
        onChange: L
      })]).map(e => null == e ? void 0 : e.reference), T = d.map(e => null == e ? void 0 : e.floating), O = d.map(e => null == e ? void 0 : e.item), R = f.useCallback(e => tv(e, d, "reference"), C), M = f.useCallback(e => tv(e, d, "floating"), T), k = f.useCallback(e => tv(e, d, "item"), O), f.useMemo(() => ({
        getReferenceProps: R,
        getFloatingProps: M,
        getItemProps: k
      }), [R, M, k])),
      ee = (0, Y.useEvent)(e => {
        N(e), K.setFloating(e)
      });
    return f.createElement(tb.Provider, {
      value: I
    }, f.createElement(tx.Provider, {
      value: {
        setFloating: ee,
        setReference: K.setReference,
        styles: U,
        getReferenceProps: Z,
        getFloatingProps: J,
        slot: Q
      }
    }, e))
  }

  function tO(e, t, n) {
    let r = (0, en.useDisposables)(),
      o = (0, Y.useEvent)((e, t) => {
        if (null == e) return [n, null];
        if ("number" == typeof e) return [e, null];
        if ("string" == typeof e) {
          if (!t) return [n, null];
          let o = tR(e, t);
          return [o, n => {
            let i = function e(t) {
              let n = /var\((.*)\)/.exec(t);
              if (n) {
                let t = n[1].indexOf(",");
                if (-1 === t) return [n[1]];
                let r = n[1].slice(0, t).trim(),
                  o = n[1].slice(t + 1).trim();
                return o ? [r, ...e(o)] : [r]
              }
              return []
            }(e);
            {
              let l = i.map(e => window.getComputedStyle(t).getPropertyValue(e));
              r.requestAnimationFrame(function s() {
                r.nextFrame(s);
                let a = !1;
                for (let [e, n] of i.entries()) {
                  let r = window.getComputedStyle(t).getPropertyValue(n);
                  if (l[e] !== r) {
                    l[e] = r, a = !0;
                    break
                  }
                }
                if (!a) return;
                let u = tR(e, t);
                o !== u && (n(u), o = u)
              })
            }
            return r.dispose
          }]
        }
        return [n, null]
      }),
      i = (0, f.useMemo)(() => o(e, t)[0], [e, t]),
      [l = i, s] = (0, f.useState)();
    return (0, p.useIsoMorphicEffect)(() => {
      let [n, r] = o(e, t);
      if (s(n), r) return r(s)
    }, [e, t]), l
  }

  function tR(e, t) {
    let n = document.createElement("div");
    t.appendChild(n), n.style.setProperty("margin-top", "0px", "important"), n.style.setProperty("margin-top", e, "important");
    let r = parseFloat(window.getComputedStyle(n).marginTop) || 0;
    return t.removeChild(n), r
  }
  tb.displayName = "PlacementContext", e.s(["FloatingProvider", () => tT, "useFloatingPanel", () => tC, "useFloatingPanelProps", () => tS, "useFloatingReference", () => tE, "useFloatingReferenceProps", () => tw, "useResolvedAnchor", () => ty], 19751);
  let tM = (0, f.createContext)(void 0);

  function tk() {
    return (0, f.useContext)(tM)
  }
  e.s(["useProvidedId", () => tk], 42803);
  let tF = (0, f.createContext)(null);
  tF.displayName = "OpenClosedContext";
  var tI = ((s = tI || {})[s.Open = 1] = "Open", s[s.Closed = 2] = "Closed", s[s.Closing = 4] = "Closing", s[s.Opening = 8] = "Opening", s);

  function tP() {
    return (0, f.useContext)(tF)
  }

  function tL({
    value: e,
    children: t
  }) {
    return f.default.createElement(tF.Provider, {
      value: e
    }, t)
  }

  function tA(e) {
    let t = e.parentElement,
      n = null;
    for (; t && !(t instanceof HTMLFieldSetElement);) t instanceof HTMLLegendElement && (n = t), t = t.parentElement;
    let r = (null == t ? void 0 : t.getAttribute("disabled")) === "";
    return !(r && function(e) {
      if (!e) return !1;
      let t = e.previousElementSibling;
      for (; null !== t;) {
        if (t instanceof HTMLLegendElement) return !1;
        t = t.previousElementSibling
      }
      return !0
    }(n)) && r
  }
  e.s(["OpenClosedProvider", () => tL, "State", () => tI, "useOpenClosed", () => tP], 33137), e.s(["isDisabledReactIssue7711", () => tA], 33538);
  var tD = ((a = tD || {})[a.First = 0] = "First", a[a.Previous = 1] = "Previous", a[a.Next = 2] = "Next", a[a.Last = 3] = "Last", a[a.Specific = 4] = "Specific", a[a.Nothing = 5] = "Nothing", a);

  function tN(e, t) {
    let n = t.resolveItems();
    if (n.length <= 0) return null;
    let r = t.resolveActiveIndex(),
      o = null != r ? r : -1;
    switch (e.focus) {
      case 0:
        for (let e = 0; e < n.length; ++e)
          if (!t.resolveDisabled(n[e], e, n)) return e;
        return r;
      case 1:
        -1 === o && (o = n.length);
        for (let e = o - 1; e >= 0; --e)
          if (!t.resolveDisabled(n[e], e, n)) return e;
        return r;
      case 2:
        for (let e = o + 1; e < n.length; ++e)
          if (!t.resolveDisabled(n[e], e, n)) return e;
        return r;
      case 3:
        for (let e = n.length - 1; e >= 0; --e)
          if (!t.resolveDisabled(n[e], e, n)) return e;
        return r;
      case 4:
        for (let r = 0; r < n.length; ++r)
          if (t.resolveId(n[r], r, n) === e.id) return r;
        return r;
      case 5:
        return null;
      default:
        throw Error("Unexpected object: " + e)
    }
  }
  e.s(["Focus", () => tD, "calculateActiveIndex", () => tN], 65659);
  var tj = e.i(1893),
    t_ = e.i(20);
  let tH = (0, f.createContext)(null);

  function tW() {
    var e, t;
    return null != (t = null == (e = (0, f.useContext)(tH)) ? void 0 : e.value) ? t : void 0
  }

  function tB() {
    let [e, t] = (0, f.useState)([]);
    return [e.length > 0 ? e.join(" ") : void 0, (0, f.useMemo)(() => function(e) {
      let n = (0, Y.useEvent)(e => (t(t => [...t, e]), () => t(t => {
          let n = t.slice(),
            r = n.indexOf(e);
          return -1 !== r && n.splice(r, 1), n
        }))),
        r = (0, f.useMemo)(() => ({
          register: n,
          slot: e.slot,
          name: e.name,
          props: e.props,
          value: e.value
        }), [n, e.slot, e.name, e.props, e.value]);
      return f.default.createElement(tH.Provider, {
        value: r
      }, e.children)
    }, [t])]
  }
  tH.displayName = "DescriptionContext", Object.assign((0, t_.forwardRefWithAs)(function(e, t) {
    let n = (0, f.useId)(),
      r = (0, tj.useDisabled)(),
      {
        id: o = `headlessui-description-${n}`,
        ...i
      } = e,
      l = function e() {
        let t = (0, f.useContext)(tH);
        if (null === t) {
          let t = Error("You used a <Description /> component, but it is not inside a relevant parent.");
          throw Error.captureStackTrace && Error.captureStackTrace(t, e), t
        }
        return t
      }(),
      s = Z(t);
    (0, p.useIsoMorphicEffect)(() => l.register(o), [o, l.register]);
    let a = r || !1,
      u = (0, f.useMemo)(() => ({
        ...l.slot,
        disabled: a
      }), [l.slot, a]),
      c = {
        ref: s,
        ...l.props,
        id: o
      };
    return (0, t_.useRender)()({
      ourProps: c,
      theirProps: i,
      slot: u,
      defaultTag: "p",
      name: l.name || "Description"
    })
  }), {}), e.s(["useDescribedBy", () => tW, "useDescriptions", () => tB], 35889);
  var t$ = ((u = t$ || {}).Space = " ", u.Enter = "Enter", u.Escape = "Escape", u.Backspace = "Backspace", u.Delete = "Delete", u.ArrowLeft = "ArrowLeft", u.ArrowUp = "ArrowUp", u.ArrowRight = "ArrowRight", u.ArrowDown = "ArrowDown", u.Home = "Home", u.End = "End", u.PageUp = "PageUp", u.PageDown = "PageDown", u.Tab = "Tab", u);
  e.s(["Keys", () => t$], 98348);
  let tz = (0, f.createContext)(null);

  function tV() {
    let e = (0, f.useContext)(tz);
    if (null === e) {
      let e = Error("You used a <Label /> component, but it is not inside a relevant parent.");
      throw Error.captureStackTrace && Error.captureStackTrace(e, tV), e
    }
    return e
  }

  function tK(e) {
    var t, n, r;
    let o = null != (n = null == (t = (0, f.useContext)(tz)) ? void 0 : t.value) ? n : void 0;
    return (null != (r = null == e ? void 0 : e.length) ? r : 0) > 0 ? [o, ...e].filter(Boolean).join(" ") : o
  }

  function tU({
    inherit: e = !1
  } = {}) {
    let t = tK(),
      [n, r] = (0, f.useState)([]),
      o = e ? [t, ...n].filter(Boolean) : n;
    return [o.length > 0 ? o.join(" ") : void 0, (0, f.useMemo)(() => function(e) {
      let t = (0, Y.useEvent)(e => (r(t => [...t, e]), () => r(t => {
          let n = t.slice(),
            r = n.indexOf(e);
          return -1 !== r && n.splice(r, 1), n
        }))),
        n = (0, f.useMemo)(() => ({
          register: t,
          slot: e.slot,
          name: e.name,
          props: e.props,
          value: e.value
        }), [t, e.slot, e.name, e.props, e.value]);
      return f.default.createElement(tz.Provider, {
        value: n
      }, e.children)
    }, [r])]
  }
  tz.displayName = "LabelContext";
  let tq = Object.assign((0, t_.forwardRefWithAs)(function(e, t) {
    var n;
    let r = (0, f.useId)(),
      o = tV(),
      i = tk(),
      l = (0, tj.useDisabled)(),
      {
        id: s = `headlessui-label-${r}`,
        htmlFor: a = null != i ? i : null == (n = o.props) ? void 0 : n.htmlFor,
        passive: u = !1,
        ...c
      } = e,
      d = Z(t);
    (0, p.useIsoMorphicEffect)(() => o.register(s), [s, o.register]);
    let m = (0, Y.useEvent)(e => {
        let t = e.currentTarget;
        if (t instanceof HTMLLabelElement && e.preventDefault(), o.props && "onClick" in o.props && "function" == typeof o.props.onClick && o.props.onClick(e), t instanceof HTMLLabelElement) {
          let e = document.getElementById(t.htmlFor);
          if (e) {
            let t = e.getAttribute("disabled");
            if ("true" === t || "" === t) return;
            let n = e.getAttribute("aria-disabled");
            if ("true" === n || "" === n) return;
            (e instanceof HTMLInputElement && ("radio" === e.type || "checkbox" === e.type) || "radio" === e.role || "checkbox" === e.role || "switch" === e.role) && e.click(), e.focus({
              preventScroll: !0
            })
          }
        }
      }),
      h = l || !1,
      v = (0, f.useMemo)(() => ({
        ...o.slot,
        disabled: h
      }), [o.slot, h]),
      g = {
        ref: d,
        ...o.props,
        id: s,
        htmlFor: a,
        onClick: m
      };
    return u && ("onClick" in g && (delete g.htmlFor, delete g.onClick), "onClick" in c && delete c.onClick), (0, t_.useRender)()({
      ourProps: g,
      theirProps: c,
      slot: v,
      defaultTag: a ? "label" : "div",
      name: o.name || "Label"
    })
  }), {});
  e.s(["Label", () => tq, "useLabelContext", () => tV, "useLabelledBy", () => tK, "useLabels", () => tU], 22678);
  var tG = e.i(68578),
    tY = e.i(80758);
  let tX = (0, f.createContext)(!1),
    tQ = f.Fragment,
    tZ = (0, t_.forwardRefWithAs)(function(e, t) {
      let n, r, o = (0, f.useRef)(null),
        i = Z(Q(e => {
          o.current = e
        }), t),
        l = K(o),
        s = function(e) {
          let t = (0, f.useContext)(tX),
            n = (0, f.useContext)(t0),
            r = K(e),
            [o, i] = (0, f.useState)(() => {
              var e;
              if (!t && null !== n) return null != (e = n.current) ? e : null;
              if (tY.env.isServer) return null;
              let o = null == r ? void 0 : r.getElementById("headlessui-portal-root");
              if (o) return o;
              if (null === r) return null;
              let i = r.createElement("div");
              return i.setAttribute("id", "headlessui-portal-root"), r.body.appendChild(i)
            });
          return (0, f.useEffect)(() => {
            null !== o && (null != r && r.body.contains(o) || null == r || r.body.appendChild(o))
          }, [o, r]), (0, f.useEffect)(() => {
            t || null !== n && i(n.current)
          }, [n, i, t]), o
        }(o),
        [a] = (0, f.useState)(() => {
          var e;
          return tY.env.isServer ? null : null != (e = null == l ? void 0 : l.createElement("div")) ? e : null
        }),
        u = (0, f.useContext)(t1),
        c = function() {
          let e, t = (e = "u" < typeof document, "useSyncExternalStore" in f && (0, f.useSyncExternalStore)(() => () => {}, () => !1, () => !e)),
            [n, r] = f.useState(tY.env.isHandoffComplete);
          return n && !1 === tY.env.isHandoffComplete && r(!1), f.useEffect(() => {
            !0 !== n && r(!0)
          }, [n]), f.useEffect(() => tY.env.handoff(), []), !t && n
        }();
      (0, p.useIsoMorphicEffect)(() => {
        !s || !a || s.contains(a) || (a.setAttribute("data-headlessui-portal", ""), s.appendChild(a))
      }, [s, a]), (0, p.useIsoMorphicEffect)(() => {
        if (a && u) return u.register(a)
      }, [u, a]), n = (0, Y.useEvent)(() => {
        var e;
        s && a && (a instanceof Node && s.contains(a) && s.removeChild(a), s.childNodes.length <= 0 && (null == (e = s.parentElement) || e.removeChild(s)))
      }), r = (0, f.useRef)(!1), (0, f.useEffect)(() => (r.current = !1, () => {
        r.current = !0, (0, tG.microTask)(() => {
          r.current && n()
        })
      }), [n]);
      let d = (0, t_.useRender)();
      return c && s && a ? (0, e7.createPortal)(d({
        ourProps: {
          ref: i
        },
        theirProps: e,
        slot: {},
        defaultTag: tQ,
        name: "Portal"
      }), a) : null
    }),
    tJ = f.Fragment,
    t0 = (0, f.createContext)(null),
    t1 = (0, f.createContext)(null),
    t2 = Object.assign((0, t_.forwardRefWithAs)(function(e, t) {
      let n = Z(t),
        {
          enabled: r = !0,
          ...o
        } = e,
        i = (0, t_.useRender)();
      return r ? f.default.createElement(tZ, {
        ...o,
        ref: n
      }) : i({
        ourProps: {
          ref: n
        },
        theirProps: o,
        slot: {},
        defaultTag: tQ,
        name: "Portal"
      })
    }), {
      Group: (0, t_.forwardRefWithAs)(function(e, t) {
        let {
          target: n,
          ...r
        } = e, o = {
          ref: Z(t)
        }, i = (0, t_.useRender)();
        return f.default.createElement(t0.Provider, {
          value: n
        }, i({
          ourProps: o,
          theirProps: r,
          defaultTag: tJ,
          name: "Popover.Group"
        }))
      })
    });
  e.s(["Portal", () => t2], 35307)
}, 91909, 9531, e => {
  "use strict";
  let t, n, r, o, i = e => "object" == typeof e && null != e && 1 === e.nodeType,
    l = (e, t) => (!t || "hidden" !== e) && "visible" !== e && "clip" !== e,
    s = (e, t) => {
      if (e.clientHeight < e.scrollHeight || e.clientWidth < e.scrollWidth) {
        let n, r = getComputedStyle(e, null);
        return l(r.overflowY, t) || l(r.overflowX, t) || !!(n = (e => {
          if (!e.ownerDocument || !e.ownerDocument.defaultView) return null;
          try {
            return e.ownerDocument.defaultView.frameElement
          } catch (e) {
            return null
          }
        })(e)) && (n.clientHeight < e.scrollHeight || n.clientWidth < e.scrollWidth)
      }
      return !1
    },
    a = (e, t, n, r, o, i, l, s) => i < e && l > t || i > e && l < t ? 0 : i <= e && s <= n || l >= t && s >= n ? i - e - r : l > t && s < n || i < e && s > n ? l - t + o : 0,
    u = e => {
      let t = e.parentElement;
      return null == t ? e.getRootNode().host || null : t
    },
    c = (e, t) => {
      var n, r, o, l;
      let c;
      if ("u" < typeof document) return [];
      let {
        scrollMode: d,
        block: f,
        inline: p,
        boundary: m,
        skipOverflowHiddenElements: h
      } = t, v = "function" == typeof m ? m : e => e !== m;
      if (!i(e)) throw TypeError("Invalid target");
      let g = document.scrollingElement || document.documentElement,
        x = [],
        b = e;
      for (; i(b) && v(b);) {
        if ((b = u(b)) === g) {
          x.push(b);
          break
        }
        null != b && b === document.body && s(b) && !s(document.documentElement) || null != b && s(b, h) && x.push(b)
      }
      let y = null != (r = null == (n = window.visualViewport) ? void 0 : n.width) ? r : innerWidth,
        E = null != (l = null == (o = window.visualViewport) ? void 0 : o.height) ? l : innerHeight,
        {
          scrollX: w,
          scrollY: S
        } = window,
        {
          height: C,
          width: T,
          top: O,
          right: R,
          bottom: M,
          left: k
        } = e.getBoundingClientRect(),
        {
          top: F,
          right: I,
          bottom: P,
          left: L
        } = {
          top: parseFloat((c = window.getComputedStyle(e)).scrollMarginTop) || 0,
          right: parseFloat(c.scrollMarginRight) || 0,
          bottom: parseFloat(c.scrollMarginBottom) || 0,
          left: parseFloat(c.scrollMarginLeft) || 0
        },
        A = "start" === f || "nearest" === f ? O - F : "end" === f ? M + P : O + C / 2 - F + P,
        D = "center" === p ? k + T / 2 - L + I : "end" === p ? R + I : k - L,
        N = [];
      for (let e = 0; e < x.length; e++) {
        let t = x[e],
          {
            height: n,
            width: r,
            top: o,
            right: i,
            bottom: l,
            left: u
          } = t.getBoundingClientRect();
        if ("if-needed" === d && O >= 0 && k >= 0 && M <= E && R <= y && (t === g && !s(t) || O >= o && M <= l && k >= u && R <= i)) break;
        let c = getComputedStyle(t),
          m = parseInt(c.borderLeftWidth, 10),
          h = parseInt(c.borderTopWidth, 10),
          v = parseInt(c.borderRightWidth, 10),
          b = parseInt(c.borderBottomWidth, 10),
          F = 0,
          I = 0,
          P = "offsetWidth" in t ? t.offsetWidth - t.clientWidth - m - v : 0,
          L = "offsetHeight" in t ? t.offsetHeight - t.clientHeight - h - b : 0,
          j = "offsetWidth" in t ? 0 === t.offsetWidth ? 0 : r / t.offsetWidth : 0,
          _ = "offsetHeight" in t ? 0 === t.offsetHeight ? 0 : n / t.offsetHeight : 0;
        if (g === t) F = "start" === f ? A : "end" === f ? A - E : "nearest" === f ? a(S, S + E, E, h, b, S + A, S + A + C, C) : A - E / 2, I = "start" === p ? D : "center" === p ? D - y / 2 : "end" === p ? D - y : a(w, w + y, y, m, v, w + D, w + D + T, T), F = Math.max(0, F + S), I = Math.max(0, I + w);
        else {
          F = "start" === f ? A - o - h : "end" === f ? A - l + b + L : "nearest" === f ? a(o, l, n, h, b + L, A, A + C, C) : A - (o + n / 2) + L / 2, I = "start" === p ? D - u - m : "center" === p ? D - (u + r / 2) + P / 2 : "end" === p ? D - i + v + P : a(u, i, r, m, v + P, D, D + T, T);
          let {
            scrollLeft: e,
            scrollTop: s
          } = t;
          F = 0 === _ ? 0 : Math.max(0, Math.min(s + F / _, t.scrollHeight - n / _ + L)), I = 0 === j ? 0 : Math.max(0, Math.min(e + I / j, t.scrollWidth - r / j + P)), A += s - F, D += e - I
        }
        N.push({
          el: t,
          top: F,
          left: I
        })
      }
      return N
    };

  function d(e, t) {
    let n;
    if (!e.isConnected || !(e => {
        let t = e;
        for (; t && t.parentNode;) {
          if (t.parentNode === document) return !0;
          t = t.parentNode instanceof ShadowRoot ? t.parentNode.host : t.parentNode
        }
        return !1
      })(e)) return;
    let r = {
      top: parseFloat((n = window.getComputedStyle(e)).scrollMarginTop) || 0,
      right: parseFloat(n.scrollMarginRight) || 0,
      bottom: parseFloat(n.scrollMarginBottom) || 0,
      left: parseFloat(n.scrollMarginLeft) || 0
    };
    if ("object" == typeof t && "function" == typeof t.behavior) return t.behavior(c(e, t));
    let o = "boolean" == typeof t || null == t ? void 0 : t.behavior;
    for (let {
        el: n,
        top: i,
        left: l
      }
      of c(e, !1 === t ? {
        block: "end",
        inline: "nearest"
      } : t === Object(t) && 0 !== Object.keys(t).length ? t : {
        block: "start",
        inline: "nearest"
      })) {
      let e = i - r.top + r.bottom,
        t = l - r.left + r.right;
      n.scroll({
        top: e,
        left: t,
        behavior: o
      })
    }
  }
  e.s(["default", () => d], 91909);
  var f = e.i(43476),
    p = e.i(81933),
    m = e.i(29427),
    h = e.i(71330),
    v = e.i(71645),
    g = e.i(74080),
    x = e.i(94487),
    b = e.i(36289),
    y = e.i(3269),
    E = e.i(14520),
    w = e.i(14379),
    S = e.i(46725),
    C = e.i(92704),
    T = e.i(14189),
    O = e.i(84653),
    R = e.i(35696),
    M = e.i(41444),
    k = e.i(77891),
    F = e.i(52744),
    I = e.i(5083),
    P = e.i(44279),
    L = e.i(1852),
    A = e.i(94316),
    D = e.i(49578),
    N = e.i(71616),
    j = e.i(83733),
    _ = e.i(1893),
    H = e.i(19751),
    W = e.i(40721),
    B = e.i(4016),
    $ = e.i(42803),
    z = e.i(33137),
    V = e.i(33538),
    K = e.i(65659),
    U = e.i(44508),
    q = e.i(52265),
    G = e.i(94421),
    Y = e.i(97701),
    X = e.i(2155),
    Q = e.i(20),
    Z = e.i(35889),
    J = e.i(98348),
    ee = e.i(22678),
    et = e.i(35307),
    en = ((t = en || {})[t.Open = 0] = "Open", t[t.Closed = 1] = "Closed", t),
    er = ((n = er || {})[n.Single = 0] = "Single", n[n.Multi = 1] = "Multi", n),
    eo = ((r = eo || {})[r.Pointer = 0] = "Pointer", r[r.Other = 1] = "Other", r),
    ei = ((o = ei || {})[o.OpenListbox = 0] = "OpenListbox", o[o.CloseListbox = 1] = "CloseListbox", o[o.GoToOption = 2] = "GoToOption", o[o.Search = 3] = "Search", o[o.ClearSearch = 4] = "ClearSearch", o[o.RegisterOption = 5] = "RegisterOption", o[o.UnregisterOption = 6] = "UnregisterOption", o[o.SetButtonElement = 7] = "SetButtonElement", o[o.SetOptionsElement = 8] = "SetOptionsElement", o);

  function el(e, t = e => e) {
    let n = null !== e.activeOptionIndex ? e.options[e.activeOptionIndex] : null,
      r = (0, q.sortByDomNode)(t(e.options.slice()), e => e.dataRef.current.domRef.current),
      o = n ? r.indexOf(n) : null;
    return -1 === o && (o = null), {
      options: r,
      activeOptionIndex: o
    }
  }
  let es = {
      1: e => e.dataRef.current.disabled || 1 === e.listboxState ? e : {
        ...e,
        activeOptionIndex: null,
        listboxState: 1,
        __demoMode: !1
      },
      0(e) {
        if (e.dataRef.current.disabled || 0 === e.listboxState) return e;
        let t = e.activeOptionIndex,
          {
            isSelected: n
          } = e.dataRef.current,
          r = e.options.findIndex(e => n(e.dataRef.current.value));
        return -1 !== r && (t = r), {
          ...e,
          listboxState: 0,
          activeOptionIndex: t,
          __demoMode: !1
        }
      },
      2(e, t) {
        var n, r, o, i, l;
        if (e.dataRef.current.disabled || 1 === e.listboxState) return e;
        let s = {
          ...e,
          searchQuery: "",
          activationTrigger: null != (n = t.trigger) ? n : 1,
          __demoMode: !1
        };
        if (t.focus === K.Focus.Nothing) return {
          ...s,
          activeOptionIndex: null
        };
        if (t.focus === K.Focus.Specific) return {
          ...s,
          activeOptionIndex: e.options.findIndex(e => e.id === t.id)
        };
        if (t.focus === K.Focus.Previous) {
          let n = e.activeOptionIndex;
          if (null !== n) {
            let i = e.options[n].dataRef.current.domRef,
              l = (0, K.calculateActiveIndex)(t, {
                resolveItems: () => e.options,
                resolveActiveIndex: () => e.activeOptionIndex,
                resolveId: e => e.id,
                resolveDisabled: e => e.dataRef.current.disabled
              });
            if (null !== l) {
              let t = e.options[l].dataRef.current.domRef;
              if ((null == (r = i.current) ? void 0 : r.previousElementSibling) === t.current || (null == (o = t.current) ? void 0 : o.previousElementSibling) === null) return {
                ...s,
                activeOptionIndex: l
              }
            }
          }
        } else if (t.focus === K.Focus.Next) {
          let n = e.activeOptionIndex;
          if (null !== n) {
            let r = e.options[n].dataRef.current.domRef,
              o = (0, K.calculateActiveIndex)(t, {
                resolveItems: () => e.options,
                resolveActiveIndex: () => e.activeOptionIndex,
                resolveId: e => e.id,
                resolveDisabled: e => e.dataRef.current.disabled
              });
            if (null !== o) {
              let t = e.options[o].dataRef.current.domRef;
              if ((null == (i = r.current) ? void 0 : i.nextElementSibling) === t.current || (null == (l = t.current) ? void 0 : l.nextElementSibling) === null) return {
                ...s,
                activeOptionIndex: o
              }
            }
          }
        }
        let a = el(e),
          u = (0, K.calculateActiveIndex)(t, {
            resolveItems: () => a.options,
            resolveActiveIndex: () => a.activeOptionIndex,
            resolveId: e => e.id,
            resolveDisabled: e => e.dataRef.current.disabled
          });
        return {
          ...s,
          ...a,
          activeOptionIndex: u
        }
      },
      3: (e, t) => {
        if (e.dataRef.current.disabled || 1 === e.listboxState) return e;
        let n = +("" === e.searchQuery),
          r = e.searchQuery + t.value.toLowerCase(),
          o = (null !== e.activeOptionIndex ? e.options.slice(e.activeOptionIndex + n).concat(e.options.slice(0, e.activeOptionIndex + n)) : e.options).find(e => {
            var t;
            return !e.dataRef.current.disabled && (null == (t = e.dataRef.current.textValue) ? void 0 : t.startsWith(r))
          }),
          i = o ? e.options.indexOf(o) : -1;
        return -1 === i || i === e.activeOptionIndex ? {
          ...e,
          searchQuery: r
        } : {
          ...e,
          searchQuery: r,
          activeOptionIndex: i,
          activationTrigger: 1
        }
      },
      4: e => e.dataRef.current.disabled || 1 === e.listboxState || "" === e.searchQuery ? e : {
        ...e,
        searchQuery: ""
      },
      5: (e, t) => {
        let n = {
            id: t.id,
            dataRef: t.dataRef
          },
          r = el(e, e => [...e, n]);
        return null === e.activeOptionIndex && e.dataRef.current.isSelected(t.dataRef.current.value) && (r.activeOptionIndex = r.options.indexOf(n)), {
          ...e,
          ...r
        }
      },
      6: (e, t) => {
        let n = el(e, e => {
          let n = e.findIndex(e => e.id === t.id);
          return -1 !== n && e.splice(n, 1), e
        });
        return {
          ...e,
          ...n,
          activationTrigger: 1
        }
      },
      7: (e, t) => e.buttonElement === t.element ? e : {
        ...e,
        buttonElement: t.element
      },
      8: (e, t) => e.optionsElement === t.element ? e : {
        ...e,
        optionsElement: t.element
      }
    },
    ea = (0, v.createContext)(null);

  function eu(e) {
    let t = (0, v.useContext)(ea);
    if (null === t) {
      let t = Error(`<${e} /> is missing a parent <Listbox /> component.`);
      throw Error.captureStackTrace && Error.captureStackTrace(t, eu), t
    }
    return t
  }
  ea.displayName = "ListboxActionsContext";
  let ec = (0, v.createContext)(null);

  function ed(e) {
    let t = (0, v.useContext)(ec);
    if (null === t) {
      let t = Error(`<${e} /> is missing a parent <Listbox /> component.`);
      throw Error.captureStackTrace && Error.captureStackTrace(t, ed), t
    }
    return t
  }

  function ef(e, t) {
    return (0, Y.match)(t.type, es, e, t)
  }
  ec.displayName = "ListboxDataContext";
  let ep = v.Fragment,
    em = (0, v.createContext)(!1),
    eh = Q.RenderFeatures.RenderStrategy | Q.RenderFeatures.Static,
    ev = v.Fragment,
    eg = (0, Q.forwardRefWithAs)(function(e, t) {
      var n;
      let r = (0, _.useDisabled)(),
        {
          value: o,
          defaultValue: i,
          form: l,
          name: s,
          onChange: a,
          by: u,
          invalid: c = !1,
          disabled: d = r || !1,
          horizontal: f = !1,
          multiple: p = !1,
          __demoMode: m = !1,
          ...h
        } = e,
        g = f ? "horizontal" : "vertical",
        x = (0, A.useSyncRefs)(t),
        w = (0, E.useDefaultValue)(i),
        [C = p ? [] : void 0, O] = (0, y.useControllable)(o, a, w),
        [M, k] = (0, v.useReducer)(ef, {
          dataRef: (0, v.createRef)(),
          listboxState: +!m,
          options: [],
          searchQuery: "",
          activeOptionIndex: null,
          activationTrigger: 1,
          optionsVisible: !1,
          buttonElement: null,
          optionsElement: null,
          __demoMode: m
        }),
        I = (0, v.useRef)({
          static: !1,
          hold: !1
        }),
        P = (0, v.useRef)(new Map),
        L = (0, b.useByComparator)(u),
        D = (0, v.useCallback)(e => (0, Y.match)(N.mode, {
          1: () => C.some(t => L(t, e)),
          0: () => L(C, e)
        }), [C]),
        N = (0, v.useMemo)(() => ({
          ...M,
          value: C,
          disabled: d,
          invalid: c,
          mode: +!!p,
          orientation: g,
          compare: L,
          isSelected: D,
          optionsPropsRef: I,
          listRef: P
        }), [C, d, c, p, M, P]);
      (0, R.useIsoMorphicEffect)(() => {
        M.dataRef.current = N
      }, [N]);
      let j = 0 === N.listboxState;
      (0, F.useOutsideClick)(j, [N.buttonElement, N.optionsElement], (e, t) => {
        var n;
        k({
          type: 1
        }), (0, q.isFocusableElement)(t, q.FocusableMode.Loose) || (e.preventDefault(), null == (n = N.buttonElement) || n.focus())
      });
      let B = (0, v.useMemo)(() => ({
          open: 0 === N.listboxState,
          disabled: d,
          invalid: c,
          value: C
        }), [N, d, C, c]),
        $ = (0, T.useEvent)(e => {
          let t = N.options.find(t => t.id === e);
          t && et(t.dataRef.current.value)
        }),
        V = (0, T.useEvent)(() => {
          if (null !== N.activeOptionIndex) {
            let {
              dataRef: e,
              id: t
            } = N.options[N.activeOptionIndex];
            et(e.current.value), k({
              type: 2,
              focus: K.Focus.Specific,
              id: t
            })
          }
        }),
        U = (0, T.useEvent)(() => k({
          type: 0
        })),
        G = (0, T.useEvent)(() => k({
          type: 1
        })),
        X = (0, S.useDisposables)(),
        Z = (0, T.useEvent)((e, t, n) => {
          X.dispose(), X.microTask(() => e === K.Focus.Specific ? k({
            type: 2,
            focus: K.Focus.Specific,
            id: t,
            trigger: n
          }) : k({
            type: 2,
            focus: e,
            trigger: n
          }))
        }),
        J = (0, T.useEvent)((e, t) => (k({
          type: 5,
          id: e,
          dataRef: t
        }), () => k({
          type: 6,
          id: e
        }))),
        et = (0, T.useEvent)(e => (0, Y.match)(N.mode, {
          0: () => null == O ? void 0 : O(e),
          1() {
            let t = N.value.slice(),
              n = t.findIndex(t => L(t, e));
            return -1 === n ? t.push(e) : t.splice(n, 1), null == O ? void 0 : O(t)
          }
        })),
        en = (0, T.useEvent)(e => k({
          type: 3,
          value: e
        })),
        er = (0, T.useEvent)(() => k({
          type: 4
        })),
        eo = (0, T.useEvent)(e => {
          k({
            type: 7,
            element: e
          })
        }),
        ei = (0, T.useEvent)(e => {
          k({
            type: 8,
            element: e
          })
        }),
        el = (0, v.useMemo)(() => ({
          onChange: et,
          registerOption: J,
          goToOption: Z,
          closeListbox: G,
          openListbox: U,
          selectActiveOption: V,
          selectOption: $,
          search: en,
          clearSearch: er,
          setButtonElement: eo,
          setOptionsElement: ei
        }), []),
        [es, eu] = (0, ee.useLabels)({
          inherit: !0
        }),
        ed = (0, v.useCallback)(() => {
          if (void 0 !== w) return null == O ? void 0 : O(w)
        }, [O, w]),
        em = (0, Q.useRender)();
      return v.default.createElement(eu, {
        value: es,
        props: {
          htmlFor: null == (n = N.buttonElement) ? void 0 : n.id
        },
        slot: {
          open: 0 === N.listboxState,
          disabled: d
        }
      }, v.default.createElement(H.FloatingProvider, null, v.default.createElement(ea.Provider, {
        value: el
      }, v.default.createElement(ec.Provider, {
        value: N
      }, v.default.createElement(z.OpenClosedProvider, {
        value: (0, Y.match)(N.listboxState, {
          0: z.State.Open,
          1: z.State.Closed
        })
      }, null != s && null != C && v.default.createElement(W.FormFields, {
        disabled: d,
        data: {
          [s]: C
        },
        form: l,
        onReset: ed
      }), em({
        ourProps: {
          ref: x
        },
        theirProps: h,
        slot: B,
        defaultTag: ep,
        name: "Listbox"
      }))))))
    }),
    ex = (0, Q.forwardRefWithAs)(function(e, t) {
      var n;
      let r = ed("Listbox.Button"),
        o = eu("Listbox.Button"),
        i = (0, v.useId)(),
        l = (0, $.useProvidedId)(),
        {
          id: s = l || `headlessui-listbox-button-${i}`,
          disabled: a = r.disabled || !1,
          autoFocus: u = !1,
          ...c
        } = e,
        d = (0, A.useSyncRefs)(t, (0, H.useFloatingReference)(), o.setButtonElement),
        f = (0, H.useFloatingReferenceProps)(),
        p = (0, T.useEvent)(e => {
          switch (e.key) {
            case J.Keys.Enter:
              (0, G.attemptSubmit)(e.currentTarget);
              break;
            case J.Keys.Space:
            case J.Keys.ArrowDown:
              e.preventDefault(), (0, g.flushSync)(() => o.openListbox()), r.value || o.goToOption(K.Focus.First);
              break;
            case J.Keys.ArrowUp:
              e.preventDefault(), (0, g.flushSync)(() => o.openListbox()), r.value || o.goToOption(K.Focus.Last)
          }
        }),
        b = (0, T.useEvent)(e => {
          e.key === J.Keys.Space && e.preventDefault()
        }),
        y = (0, T.useEvent)(e => {
          var t;
          if ((0, V.isDisabledReactIssue7711)(e.currentTarget)) return e.preventDefault();
          0 === r.listboxState ? ((0, g.flushSync)(() => o.closeListbox()), null == (t = r.buttonElement) || t.focus({
            preventScroll: !0
          })) : (e.preventDefault(), o.openListbox())
        }),
        E = (0, T.useEvent)(e => e.preventDefault()),
        w = (0, ee.useLabelledBy)([s]),
        S = (0, Z.useDescribedBy)(),
        {
          isFocusVisible: C,
          focusProps: O
        } = (0, m.useFocusRing)({
          autoFocus: u
        }),
        {
          isHovered: R,
          hoverProps: M
        } = (0, h.useHover)({
          isDisabled: a
        }),
        {
          pressed: k,
          pressProps: F
        } = (0, x.useActivePress)({
          disabled: a
        }),
        I = (0, v.useMemo)(() => ({
          open: 0 === r.listboxState,
          active: k || 0 === r.listboxState,
          disabled: a,
          invalid: r.invalid,
          value: r.value,
          hover: R,
          focus: C,
          autofocus: u
        }), [r.listboxState, r.value, a, R, C, k, r.invalid, u]),
        L = (0, Q.mergeProps)(f(), {
          ref: d,
          id: s,
          type: (0, P.useResolveButtonType)(e, r.buttonElement),
          "aria-haspopup": "listbox",
          "aria-controls": null == (n = r.optionsElement) ? void 0 : n.id,
          "aria-expanded": 0 === r.listboxState,
          "aria-labelledby": w,
          "aria-describedby": S,
          disabled: a || void 0,
          autoFocus: u,
          onKeyDown: p,
          onKeyUp: b,
          onKeyPress: E,
          onClick: y
        }, O, M, F);
      return (0, Q.useRender)()({
        ourProps: L,
        theirProps: c,
        slot: I,
        defaultTag: "button",
        name: "Listbox.Button"
      })
    }),
    eb = ee.Label,
    ey = (0, Q.forwardRefWithAs)(function(e, t) {
      var n, r;
      let o = (0, v.useId)(),
        {
          id: i = `headlessui-listbox-options-${o}`,
          anchor: l,
          portal: s = !1,
          modal: a = !0,
          transition: u = !1,
          ...c
        } = e,
        d = (0, H.useResolvedAnchor)(l),
        [f, p] = (0, v.useState)(null);
      d && (s = !0);
      let m = ed("Listbox.Options"),
        h = eu("Listbox.Options"),
        x = (0, I.useOwnerDocument)(m.optionsElement),
        b = (0, z.useOpenClosed)(),
        [y, E] = (0, j.useTransition)(u, f, null !== b ? (b & z.State.Open) === z.State.Open : 0 === m.listboxState);
      (0, k.useOnDisappear)(y, m.buttonElement, h.closeListbox);
      let R = !m.__demoMode && a && 0 === m.listboxState;
      (0, L.useScrollLock)(R, x);
      let M = !m.__demoMode && a && 0 === m.listboxState;
      (0, O.useInertOthers)(M, {
        allowed: (0, v.useCallback)(() => [m.buttonElement, m.optionsElement], [m.buttonElement, m.optionsElement])
      });
      let F = 0 !== m.listboxState,
        P = !(0, w.useDidElementMove)(F, m.buttonElement) && y,
        D = y && 1 === m.listboxState,
        N = (0, B.useFrozenData)(D, m.value),
        _ = (0, T.useEvent)(e => m.compare(N, e)),
        W = (0, v.useMemo)(() => {
          var e;
          if (null == d || !(null != (e = null == d ? void 0 : d.to) && e.includes("selection"))) return null;
          let t = m.options.findIndex(e => _(e.dataRef.current.value));
          return -1 === t && (t = 0), t
        }, [d, m.options]),
        $ = (() => {
          if (null == d) return;
          if (null === W) return {
            ...d,
            inner: void 0
          };
          let e = Array.from(m.listRef.current.values());
          return {
            ...d,
            inner: {
              listRef: {
                current: e
              },
              index: W
            }
          }
        })(),
        [V, U] = (0, H.useFloatingPanel)($),
        G = (0, H.useFloatingPanelProps)(),
        Z = (0, A.useSyncRefs)(t, d ? V : null, h.setOptionsElement, p),
        ee = (0, S.useDisposables)();
      (0, v.useEffect)(() => {
        var e;
        let t = m.optionsElement;
        t && 0 === m.listboxState && t !== (null == (e = (0, X.getOwnerDocument)(t)) ? void 0 : e.activeElement) && (null == t || t.focus({
          preventScroll: !0
        }))
      }, [m.listboxState, m.optionsElement]);
      let en = (0, T.useEvent)(e => {
          var t, n;
          switch (ee.dispose(), e.key) {
            case J.Keys.Space:
              if ("" !== m.searchQuery) return e.preventDefault(), e.stopPropagation(), h.search(e.key);
            case J.Keys.Enter:
              if (e.preventDefault(), e.stopPropagation(), null !== m.activeOptionIndex) {
                let {
                  dataRef: e
                } = m.options[m.activeOptionIndex];
                h.onChange(e.current.value)
              }
              0 === m.mode && ((0, g.flushSync)(() => h.closeListbox()), null == (t = m.buttonElement) || t.focus({
                preventScroll: !0
              }));
              break;
            case (0, Y.match)(m.orientation, {
              vertical: J.Keys.ArrowDown,
              horizontal: J.Keys.ArrowRight
            }):
              return e.preventDefault(), e.stopPropagation(), h.goToOption(K.Focus.Next);
            case (0, Y.match)(m.orientation, {
              vertical: J.Keys.ArrowUp,
              horizontal: J.Keys.ArrowLeft
            }):
              return e.preventDefault(), e.stopPropagation(), h.goToOption(K.Focus.Previous);
            case J.Keys.Home:
            case J.Keys.PageUp:
              return e.preventDefault(), e.stopPropagation(), h.goToOption(K.Focus.First);
            case J.Keys.End:
            case J.Keys.PageDown:
              return e.preventDefault(), e.stopPropagation(), h.goToOption(K.Focus.Last);
            case J.Keys.Escape:
              e.preventDefault(), e.stopPropagation(), (0, g.flushSync)(() => h.closeListbox()), null == (n = m.buttonElement) || n.focus({
                preventScroll: !0
              });
              return;
            case J.Keys.Tab:
              e.preventDefault(), e.stopPropagation(), (0, g.flushSync)(() => h.closeListbox()), (0, q.focusFrom)(m.buttonElement, e.shiftKey ? q.Focus.Previous : q.Focus.Next);
              break;
            default:
              1 === e.key.length && (h.search(e.key), ee.setTimeout(() => h.clearSearch(), 350))
          }
        }),
        er = null == (n = m.buttonElement) ? void 0 : n.id,
        eo = (0, v.useMemo)(() => ({
          open: 0 === m.listboxState
        }), [m.listboxState]),
        ei = (0, Q.mergeProps)(d ? G() : {}, {
          id: i,
          ref: Z,
          "aria-activedescendant": null === m.activeOptionIndex || null == (r = m.options[m.activeOptionIndex]) ? void 0 : r.id,
          "aria-multiselectable": 1 === m.mode || void 0,
          "aria-labelledby": er,
          "aria-orientation": m.orientation,
          onKeyDown: en,
          role: "listbox",
          tabIndex: 0 === m.listboxState ? 0 : void 0,
          style: {
            ...c.style,
            ...U,
            "--button-width": (0, C.useElementSize)(m.buttonElement, !0).width
          },
          ...(0, j.transitionDataAttributes)(E)
        }),
        el = (0, Q.useRender)();
      return v.default.createElement(et.Portal, {
        enabled: !!s && (e.static || y)
      }, v.default.createElement(ec.Provider, {
        value: 1 === m.mode ? m : {
          ...m,
          isSelected: _
        }
      }, el({
        ourProps: ei,
        theirProps: c,
        slot: eo,
        defaultTag: "div",
        features: eh,
        visible: P,
        name: "Listbox.Options"
      })))
    }),
    eE = (0, Q.forwardRefWithAs)(function(e, t) {
      let n = (0, v.useId)(),
        {
          id: r = `headlessui-listbox-option-${n}`,
          disabled: o = !1,
          value: i,
          ...l
        } = e,
        s = !0 === (0, v.useContext)(em),
        a = ed("Listbox.Option"),
        u = eu("Listbox.Option"),
        c = null !== a.activeOptionIndex && a.options[a.activeOptionIndex].id === r,
        d = a.isSelected(i),
        f = (0, v.useRef)(null),
        p = (0, D.useTextValue)(f),
        m = (0, M.useLatestValue)({
          disabled: o,
          value: i,
          domRef: f,
          get textValue() {
            return p()
          }
        }),
        h = (0, A.useSyncRefs)(t, f, e => {
          e ? a.listRef.current.set(r, e) : a.listRef.current.delete(r)
        });
      (0, R.useIsoMorphicEffect)(() => {
        if (!a.__demoMode && 0 === a.listboxState && c && 0 !== a.activationTrigger) return (0, U.disposables)().requestAnimationFrame(() => {
          var e, t;
          null == (t = null == (e = f.current) ? void 0 : e.scrollIntoView) || t.call(e, {
            block: "nearest"
          })
        })
      }, [f, c, a.__demoMode, a.listboxState, a.activationTrigger, a.activeOptionIndex]), (0, R.useIsoMorphicEffect)(() => {
        if (!s) return u.registerOption(r, m)
      }, [m, r, s]);
      let x = (0, T.useEvent)(e => {
          var t;
          if (o) return e.preventDefault();
          u.onChange(i), 0 === a.mode && ((0, g.flushSync)(() => u.closeListbox()), null == (t = a.buttonElement) || t.focus({
            preventScroll: !0
          }))
        }),
        b = (0, T.useEvent)(() => {
          if (o) return u.goToOption(K.Focus.Nothing);
          u.goToOption(K.Focus.Specific, r)
        }),
        y = (0, N.useTrackedPointer)(),
        E = (0, T.useEvent)(e => {
          y.update(e), !o && (c || u.goToOption(K.Focus.Specific, r, 0))
        }),
        w = (0, T.useEvent)(e => {
          y.wasMoved(e) && (o || c || u.goToOption(K.Focus.Specific, r, 0))
        }),
        S = (0, T.useEvent)(e => {
          y.wasMoved(e) && (o || c && u.goToOption(K.Focus.Nothing))
        }),
        C = (0, v.useMemo)(() => ({
          active: c,
          focus: c,
          selected: d,
          disabled: o,
          selectedOption: d && s
        }), [c, d, o, s]),
        O = s ? {} : {
          id: r,
          ref: h,
          role: "option",
          tabIndex: !0 === o ? void 0 : -1,
          "aria-disabled": !0 === o || void 0,
          "aria-selected": d,
          disabled: void 0,
          onClick: x,
          onFocus: b,
          onPointerEnter: E,
          onMouseEnter: E,
          onPointerMove: w,
          onMouseMove: w,
          onPointerLeave: S,
          onMouseLeave: S
        },
        k = (0, Q.useRender)();
      return !d && s ? null : k({
        ourProps: O,
        theirProps: l,
        slot: C,
        defaultTag: "div",
        name: "Listbox.Option"
      })
    }),
    ew = Object.assign(eg, {
      Button: ex,
      Label: eb,
      Options: ey,
      Option: eE,
      SelectedOption: (0, Q.forwardRefWithAs)(function(e, t) {
        let {
          options: n,
          placeholder: r,
          ...o
        } = e, i = {
          ref: (0, A.useSyncRefs)(t)
        }, l = ed("ListboxSelectedOption"), s = (0, v.useMemo)(() => ({}), []), a = void 0 === l.value || null === l.value || 1 === l.mode && Array.isArray(l.value) && 0 === l.value.length, u = (0, Q.useRender)();
        return v.default.createElement(em.Provider, {
          value: !0
        }, u({
          ourProps: i,
          theirProps: {
            ...o,
            children: v.default.createElement(v.default.Fragment, null, r && a ? r : n)
          },
          slot: s,
          defaultTag: ev,
          name: "ListboxSelectedOption"
        }))
      })
    });
  var eS = e.i(7670),
    eC = e.i(38824);
  let eT = e => {
    let t, n, r, o, i, l, s = (0, p.c)(18),
      {
        options: a,
        onChange: u,
        selectedOption: c,
        value: d,
        title: m,
        className: h,
        anchor: v
      } = e;
    s[0] !== v ? (t = void 0 === v ? {
      to: "top start",
      gap: 10
    } : v, s[0] = v, s[1] = t) : t = s[1];
    let g = t;
    return s[2] !== h ? (n = e => {
      let {
        hover: t,
        open: n,
        focus: r
      } = e;
      return (0, eS.default)("x:cursor-pointer", "x:h-7 x:rounded-md x:px-2 x:text-xs x:font-medium x:transition-colors", n ? "x:bg-gray-200 x:text-gray-900 x:dark:bg-primary-100/10 x:dark:text-gray-50" : t ? "x:bg-gray-200 x:text-gray-900 x:dark:bg-primary-100/5 x:dark:text-gray-50" : "x:text-gray-600 x:dark:text-gray-400", r && "x:nextra-focus", h)
    }, s[2] = h, s[3] = n) : n = s[3], s[4] !== c || s[5] !== n || s[6] !== m ? (r = (0, f.jsx)(ex, {
      title: m,
      className: n,
      children: c
    }), s[4] = c, s[5] = n, s[6] = m, s[7] = r) : r = s[7], s[8] !== a ? (o = a.map(eR), s[8] = a, s[9] = o) : o = s[9], s[10] !== g || s[11] !== o ? (i = (0, f.jsx)(ey, {
      as: "ul",
      transition: !0,
      anchor: g,
      className: eO,
      children: o
    }), s[10] = g, s[11] = o, s[12] = i) : i = s[12], s[13] !== u || s[14] !== r || s[15] !== i || s[16] !== d ? (l = (0, f.jsxs)(ew, {
      value: d,
      onChange: u,
      children: [r, i]
    }), s[13] = u, s[14] = r, s[15] = i, s[16] = d, s[17] = l) : l = s[17], l
  };

  function eO(e) {
    let {
      open: t
    } = e;
    return (0, eS.default)("x:focus-visible:nextra-focus", t ? "x:opacity-100" : "x:opacity-0", "x:motion-reduce:transition-none x:transition-opacity x:min-w-(--button-width) x:z-30 x:max-h-64 x:rounded-md x:border x:border-black/5 x:backdrop-blur-md x:bg-nextra-bg/70 x:py-1 x:text-sm x:shadow-lg x:dark:border-white/20")
  }

  function eR(e) {
    return (0, f.jsx)(eE, {
      value: e.id,
      as: v.Fragment,
      children: t => {
        let {
          selected: n,
          focus: r
        } = t;
        return (0, f.jsxs)("li", {
          className: (0, eS.default)(r ? "x:bg-primary-100 x:text-primary-800 x:dark:text-primary-500 x:dark:bg-primary-500/10" : "x:text-gray-800 x:dark:text-gray-100", "x:cursor-pointer x:whitespace-nowrap x:py-1.5 x:px-3", "x:transition-colors", n && "x:flex x:items-center x:justify-between x:gap-3"),
          children: [e.name, n && (0, f.jsx)(eC.CheckIcon, {
            height: "1em"
          })]
        })
      }
    }, e.id)
  }
  e.s(["Select", () => eT], 9531)
}, 14329, e => {
  "use strict";
  var t = e.i(71645);

  function n() {
    let [e, n] = (0, t.useState)(!1);
    return (0, t.useEffect)(() => {
      n(!0)
    }, []), e
  }
  e.s(["useMounted", () => n])
}, 769, e => {
  "use strict";
  var t = e.i(43476),
    n = e.i(81933),
    r = e.i(7670),
    o = e.i(18566),
    i = e.i(47355),
    l = e.i(40587),
    s = e.i(37643),
    a = e.i(37709),
    u = e.i(50231),
    c = e.i(5580);
  let d = e => {
    let r, o, i, l = (0, n.c)(4);
    return l[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (0, t.jsx)("path", {
      d: "M4.177 7.823l2.396-2.396A.25.25 0 017 5.604v4.792a.25.25 0 01-.427.177L4.177 8.177a.25.25 0 010-.354z"
    }), o = (0, t.jsx)("path", {
      fillRule: "evenodd",
      d: "M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0114.25 16H1.75A1.75 1.75 0 010 14.25V1.75zm1.75-.25a.25.25 0 00-.25.25v12.5c0 .138.112.25.25.25H9.5v-13H1.75zm12.5 13H11v-13h3.25a.25.25 0 01.25.25v12.5a.25.25 0 01-.25.25z"
    }), l[0] = r, l[1] = o) : (r = l[0], o = l[1]), l[2] !== e ? (i = (0, t.jsxs)("svg", {
      viewBox: "0 0 16 16",
      fill: "currentColor",
      ...e,
      children: [r, o]
    }), l[2] = e, l[3] = i) : i = l[3], i
  };
  var f = e.i(71645),
    p = e.i(91909);
  let m = (0, e.i(68834).create)(() => ({
    focused: ""
  }));
  var h = e.i(69556),
    v = e.i(71175),
    g = e.i(37985),
    x = e.i(68386),
    b = e.i(55169),
    y = e.i(5550),
    E = e.i(9531);
  let w = e => {
      let r, o, i = (0, n.c)(3);
      return i[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (0, t.jsx)("path", {
        fillRule: "evenodd",
        d: "M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z"
      }), i[0] = r) : r = i[0], i[1] !== e ? (o = (0, t.jsx)("svg", {
        viewBox: "2 2 16 16",
        fill: "currentColor",
        ...e,
        children: r
      }), i[1] = e, i[2] = o) : o = i[2], o
    },
    S = e => {
      let i, l, s, a, u, c, d, f, p = (0, n.c)(22),
        {
          lite: m,
          className: h
        } = e,
        {
          i18n: v
        } = (0, x.useThemeConfig)(),
        g = (0, o.usePathname)();
      if (!v.length) return null;
      p[0] !== g ? (i = g.split("/", 2), p[0] = g, p[1] = i) : i = p[1];
      let [, b] = i;
      return p[2] !== h ? (l = (0, r.default)("x:flex x:items-center x:gap-2", h), p[2] = h, p[3] = l) : l = p[3], p[4] !== b || p[5] !== g ? (s = e => {
        let t = new Date(Date.now() + 31536e6);
        document.cookie = `NEXT_LOCALE=${e}; expires=${t.toUTCString()}; path=/`, location.href = (0, y.addBasePath)(g.replace(`/${b}`, `/${e}`))
      }, p[4] = b, p[5] = g, p[6] = s) : s = p[6], p[7] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, t.jsx)(w, {
        height: "12"
      }), p[7] = a) : a = p[7], p[8] !== v || p[9] !== m || p[10] !== b ? (u = !m && v.find(e => b === e.locale)?.name, p[8] = v, p[9] = m, p[10] = b, p[11] = u) : u = p[11], p[12] !== u ? (c = (0, t.jsxs)(t.Fragment, {
        children: [a, u]
      }), p[12] = u, p[13] = c) : c = p[13], p[14] !== v ? (d = v.map(C), p[14] = v, p[15] = d) : d = p[15], p[16] !== b || p[17] !== l || p[18] !== s || p[19] !== c || p[20] !== d ? (f = (0, t.jsx)(E.Select, {
        title: "Change language",
        className: l,
        onChange: s,
        value: b,
        selectedOption: c,
        options: d
      }), p[16] = b, p[17] = l, p[18] = s, p[19] = c, p[20] = d, p[21] = f) : f = p[21], f
    };

  function C(e) {
    return {
      id: e.locale,
      name: e.name
    }
  }
  var T = e.i(63178),
    O = e.i(14329);
  let R = e => {
      let r, o, i = (0, n.c)(3);
      return i[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (0, t.jsx)("path", {
        strokeLinejoin: "round",
        strokeWidth: 2,
        d: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      }), i[0] = r) : r = i[0], i[1] !== e ? (o = (0, t.jsx)("svg", {
        fill: "currentColor",
        viewBox: "2 2 20 20",
        stroke: "currentColor",
        ...e,
        children: r
      }), i[1] = e, i[2] = o) : o = i[2], o
    },
    M = e => {
      let r, o, i = (0, n.c)(3);
      return i[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (0, t.jsx)("path", {
        strokeLinecap: "round",
        strokeWidth: 2,
        d: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      }), i[0] = r) : r = i[0], i[1] !== e ? (o = (0, t.jsx)("svg", {
        fill: "currentColor",
        viewBox: "2 2 20 20",
        stroke: "currentColor",
        ...e,
        children: r
      }), i[1] = e, i[2] = o) : o = i[2], o
    },
    k = e => {
      let o, i, l, s, a, u, c, d, f = (0, n.c)(23),
        {
          lite: p,
          className: m
        } = e,
        {
          setTheme: h,
          resolvedTheme: v,
          theme: g
        } = (0, T.useTheme)(),
        b = (0, O.useMounted)(),
        {
          darkMode: y,
          themeSwitch: w
        } = (0, x.useThemeConfig)();
      if (!y) return null;
      let S = b && "dark" === v ? R : M,
        C = b ? g : "light";
      f[0] !== m ? (o = (0, r.default)("x:flex x:items-center x:gap-2", m), f[0] = m, f[1] = o) : o = f[1], f[2] !== w.light ? (i = {
        id: "light",
        name: w.light
      }, f[2] = w.light, f[3] = i) : i = f[3], f[4] !== w.dark ? (l = {
        id: "dark",
        name: w.dark
      }, f[4] = w.dark, f[5] = l) : l = f[5], f[6] !== w.system ? (s = {
        id: "system",
        name: w.system
      }, f[6] = w.system, f[7] = s) : s = f[7], f[8] !== i || f[9] !== l || f[10] !== s ? (a = [i, l, s], f[8] = i, f[9] = l, f[10] = s, f[11] = a) : a = f[11], f[12] !== S ? (u = (0, t.jsx)(S, {
        height: "12"
      }), f[12] = S, f[13] = u) : u = f[13];
      let k = !p && w[C];
      return f[14] !== u || f[15] !== k ? (c = (0, t.jsxs)(t.Fragment, {
        children: [u, k]
      }), f[14] = u, f[15] = k, f[16] = c) : c = f[16], f[17] !== C || f[18] !== h || f[19] !== o || f[20] !== a || f[21] !== c ? (d = (0, t.jsx)(E.Select, {
        className: o,
        title: "Change theme",
        options: a,
        onChange: h,
        value: C,
        selectedOption: c
      }), f[17] = C, f[18] = h, f[19] = o, f[20] = a, f[21] = c, f[22] = d) : d = f[22], d
    },
    F = Object.create(null),
    I = {
      link: (0, r.default)("x:flex x:rounded x:px-2 x:py-1.5 x:text-sm x:transition-colors x:[word-break:break-word]", "x:cursor-pointer x:contrast-more:border"),
      inactive: (0, r.default)("x:text-gray-600 x:hover:bg-gray-100 x:hover:text-gray-900", "x:dark:text-neutral-400 x:dark:hover:bg-primary-100/5 x:dark:hover:text-gray-50", "x:contrast-more:text-gray-900 x:contrast-more:dark:text-gray-50", "x:contrast-more:border-transparent x:contrast-more:hover:border-gray-900 x:contrast-more:dark:hover:border-gray-50"),
      active: (0, r.default)("x:bg-primary-100 x:font-semibold x:text-primary-800 x:dark:bg-primary-400/10 x:dark:text-primary-600", "x:contrast-more:border-primary-500!"),
      list: (0, r.default)("x:grid x:gap-1"),
      border: (0, r.default)("x:relative x:before:absolute x:before:inset-y-1", 'x:before:w-px x:before:bg-gray-200 x:before:content-[""] x:dark:before:bg-neutral-800', "x:ps-3 x:before:start-0 x:pt-1 x:ms-3"),
      wrapper: (0, r.default)("x:p-4 x:overflow-y-auto nextra-scrollbar nextra-mask"),
      footer: (0, r.default)("nextra-sidebar-footer x:border-t nextra-border x:flex x:items-center x:gap-2 x:py-4 x:mx-4")
    },
    P = e => {
      var o;
      let u, d, p, h, v, g = (0, n.c)(10),
        {
          item: b,
          anchors: y,
          onFocus: E,
          level: w
        } = e,
        S = (0, a.useFSRoute)();
      g[0] !== S ? (d = S.split("#", 1), g[0] = S, g[1] = d) : d = g[1];
      let C = d[0];
      g[2] !== b ? (p = "menu" === b.type ? (u = Object.fromEntries(((o = b).children || []).map(e => [e.name, e])), Object.entries(o.items || {}).map(([e, t]) => ({
        ...u[e] || {
          name: e
        },
        ...t
      }))) : b.children, g[2] = b, g[3] = p) : p = g[3];
      let T = {
          ...b,
          children: p
        },
        O = !!T.route,
        R = O && [C, C + "/"].includes(T.route + "/"),
        M = R || O && C.startsWith(T.route + "/"),
        k = m(e => e.focused).startsWith(T.route + "/"),
        {
          theme: P
        } = T,
        {
          defaultMenuCollapseLevel: L,
          autoCollapse: A
        } = (0, x.useThemeConfig)().sidebar,
        D = void 0 === F[T.route] ? R || M || k || (P && "collapsed" in P ? !P.collapsed : w < L) : F[T.route] || k,
        [, N] = (0, f.useState)();
      (0, f.useEffect)(() => {
        A ? M && k ? F[T.route] = !0 : delete F[T.route] : (M || k) && (F[T.route] = !0)
      }, [M, k, T.route, A]);
      let _ = "frontMatter" in T,
        H = _ ? i.Anchor : l.Button,
        W = (0, r.default)({
          open: D,
          active: R
        }),
        B = !_ && "x:text-start x:w-full",
        $ = R ? I.active : I.inactive;
      g[4] !== B || g[5] !== $ ? (h = (0, r.default)("x:items-center x:justify-between x:gap-2", B, I.link, $), g[4] = B, g[5] = $, g[6] = h) : h = g[6];
      let z = T.title,
        V = c.ArrowRightIcon,
        K = (0, r.default)("x:shrink-0", "x:rounded-sm x:p-0.5 x:hover:bg-gray-800/5 x:dark:hover:bg-gray-100/5", "x:motion-reduce:transition-none x:origin-center x:transition-all x:rtl:-rotate-180", D && "x:ltr:rotate-90 x:rtl:-rotate-270");
      return g[7] !== V || g[8] !== K ? (v = (0, t.jsx)(V, {
        height: "18",
        className: K
      }), g[7] = V, g[8] = K, g[9] = v) : v = g[9], (0, t.jsxs)("li", {
        className: W,
        children: [(0, t.jsxs)(H, {
          ..._ ? {
            href: T.route,
            prefetch: !1
          } : {
            "data-href": T.route
          },
          className: h,
          onClick: e => {
            let t = e.currentTarget,
              n = t !== e.target;
            n && e.preventDefault();
            let r = t.parentElement.classList.contains("open");
            F[T.route] = _ && !n && !R || !r, N({})
          },
          onFocus: E,
          children: [z, v]
        }), T.children && (0, t.jsx)(s.Collapse, {
          isOpen: D,
          children: (0, t.jsx)(j, {
            className: I.border,
            directories: T.children,
            anchors: y,
            level: w
          })
        })]
      })
    },
    L = e => {
      let o, i, l, s = (0, n.c)(7),
        {
          title: a
        } = e,
        u = a ? "x:not-first:mt-5 x:mb-2 x:px-2 x:py-1.5 x:text-sm x:font-semibold x:text-gray-900 x:dark:text-gray-100" : "x:my-4";
      return s[0] !== u ? (o = (0, r.default)("[word-break:break-word]", u), s[0] = u, s[1] = o) : o = s[1], s[2] !== a ? (i = a || (0, t.jsx)("hr", {
        className: "x:mx-2 x:border-t nextra-border"
      }), s[2] = a, s[3] = i) : i = s[3], s[4] !== o || s[5] !== i ? (l = (0, t.jsx)("li", {
        className: o,
        children: i
      }), s[4] = o, s[5] = i, s[6] = l) : l = s[6], l
    },
    A = () => {
      (0, h.setMenu)(!1)
    },
    D = e => {
      let o, l, s, u, c, d, f = (0, n.c)(22),
        {
          item: p,
          anchors: m,
          onFocus: h
        } = e,
        g = (0, a.useFSRoute)();
      f[0] !== p.route || f[1] !== g ? (o = p.route && [g, g + "/"].includes(p.route + "/"), f[0] = p.route, f[1] = g, f[2] = o) : o = f[2];
      let x = o,
        b = (0, v.useActiveAnchor)();
      if ("separator" === p.type) {
        let e;
        return f[3] !== p.title ? (e = (0, t.jsx)(L, {
          title: p.title
        }), f[3] = p.title, f[4] = e) : e = f[4], e
      }
      let y = p.href || p.route;
      f[5] !== x ? (l = (0, r.default)({
        active: x
      }), f[5] = x, f[6] = l) : l = f[6];
      let E = x ? I.active : I.inactive;
      return f[7] !== E ? (s = (0, r.default)(I.link, E), f[7] = E, f[8] = s) : s = f[8], f[9] !== y || f[10] !== p.title || f[11] !== h || f[12] !== s ? (u = (0, t.jsx)(i.Anchor, {
        href: y,
        className: s,
        onFocus: h,
        prefetch: !1,
        children: p.title
      }), f[9] = y, f[10] = p.title, f[11] = h, f[12] = s, f[13] = u) : u = f[13], f[14] !== x || f[15] !== b || f[16] !== m ? (c = x && m.length > 0 && (0, t.jsx)("ul", {
        className: (0, r.default)(I.list, I.border),
        children: m.map(e => {
          let {
            id: n,
            value: o
          } = e;
          return (0, t.jsx)("li", {
            children: (0, t.jsx)("a", {
              href: `#${n}`,
              className: (0, r.default)(I.link, 'x:focus-visible:nextra-focus x:flex x:gap-2 x:before:opacity-25 x:before:content-["#"]', n === b ? I.active : I.inactive),
              onClick: A,
              children: o
            })
          }, n)
        })
      }), f[14] = x, f[15] = b, f[16] = m, f[17] = c) : c = f[17], f[18] !== l || f[19] !== u || f[20] !== c ? (d = (0, t.jsxs)("li", {
        className: l,
        children: [u, c]
      }), f[18] = l, f[19] = u, f[20] = c, f[21] = d) : d = f[21], d
    },
    N = e => {
      var t;
      t = e.target.getAttribute("href") || e.target.dataset.href || "", m.setState({
        focused: t
      })
    },
    j = (0, f.forwardRef)((e, o) => {
      let i, l, s, a = (0, n.c)(13),
        {
          directories: u,
          anchors: c,
          className: d,
          level: f
        } = e;
      if (a[0] !== d ? (i = (0, r.default)(I.list, d), a[0] = d, a[1] = i) : i = a[1], a[2] !== c || a[3] !== u || a[4] !== f) {
        let e;
        a[6] !== c || a[7] !== f ? (e = e => {
          let n = "menu" === e.type || e.children?.length ? P : D;
          return (0, t.jsx)(n, {
            item: e,
            anchors: c,
            onFocus: N,
            level: f + 1
          }, e.name)
        }, a[6] = c, a[7] = f, a[8] = e) : e = a[8], l = u.map(e), a[2] = c, a[3] = u, a[4] = f, a[5] = l
      } else l = a[5];
      return a[9] !== o || a[10] !== i || a[11] !== l ? (s = (0, t.jsx)("ul", {
        className: i,
        ref: o,
        children: l
      }), a[9] = o, a[10] = i, a[11] = l, a[12] = s) : s = a[12], s
    });
  j.displayName = "Menu";
  let _ = () => {
      let e, i, l, s, a, c, d, m, v, y = (0, n.c)(22),
        {
          directories: E
        } = (0, g.useConfig)().normalizePagesResult,
        w = (0, b.useTOC)(),
        C = (0, h.useMenu)(),
        T = (0, o.usePathname)(),
        O = (0, u.useHash)();
      y[0] !== O || y[1] !== T ? (e = [T, O], y[0] = O, y[1] = T, y[2] = e) : e = y[2], (0, f.useEffect)($, e), y[3] !== w ? (i = w.filter(z), y[3] = w, y[4] = i) : i = y[4];
      let R = i,
        M = (0, f.useRef)(null);
      y[5] !== C ? (l = () => {
        let e = M.current,
          t = e.querySelector("li.active");
        t && C && (0, p.default)(t, {
          block: "center",
          inline: "center",
          scrollMode: "always",
          boundary: e.parentNode
        })
      }, s = [C], y[5] = C, y[6] = l, y[7] = s) : (l = y[6], s = y[7]), (0, f.useEffect)(l, s);
      let F = (0, x.useThemeConfig)(),
        P = F.i18n.length > 0,
        L = F.darkMode || P,
        A = C ? "x:[transform:translate3d(0,0,0)]" : "x:[transform:translate3d(0,-100%,0)]";
      return y[8] !== A ? (a = (0, r.default)("nextra-mobile-nav", "x:flex x:flex-col", "x:fixed x:inset-0 x:pt-(--nextra-navbar-height) x:z-20 x:overscroll-contain", "x:[contain:layout_style]", "x:md:hidden", "x:[.nextra-banner:not([class$=hidden])~&]:pt-[calc(var(--nextra-banner-height)+var(--nextra-navbar-height))]", "x:bg-nextra-bg", A), y[8] = A, y[9] = a) : a = y[9], y[10] !== F.search ? (c = F.search && (0, t.jsx)("div", {
        className: "x:px-4 x:pt-4",
        children: F.search
      }), y[10] = F.search, y[11] = c) : c = y[11], y[12] !== R || y[13] !== E ? (d = (0, t.jsx)(j, {
        ref: M,
        className: I.wrapper,
        directories: E,
        anchors: R,
        level: 0
      }), y[12] = R, y[13] = E, y[14] = d) : d = y[14], y[15] !== L ? (m = L && (0, t.jsxs)("div", {
        className: (0, r.default)(I.footer, "x:mt-auto"),
        children: [(0, t.jsx)(k, {
          className: "x:grow"
        }), (0, t.jsx)(S, {
          className: "x:grow x:justify-end"
        })]
      }), y[15] = L, y[16] = m) : m = y[16], y[17] !== a || y[18] !== c || y[19] !== d || y[20] !== m ? (v = (0, t.jsxs)("aside", {
        className: a,
        children: [c, d, m]
      }), y[17] = a, y[18] = c, y[19] = d, y[20] = m, y[21] = v) : v = y[21], v
    },
    H = 0,
    W = e => {
      H = e.currentTarget.scrollTop
    },
    B = () => {
      let e, o, i, a, u, c, m, h, v, y, E, w = (0, n.c)(36),
        C = (0, b.useTOC)(),
        {
          normalizePagesResult: T,
          hideSidebar: O
        } = (0, g.useConfig)(),
        R = (0, x.useThemeConfig)(),
        [M, F] = (0, f.useState)(R.sidebar.defaultOpen),
        [P, L] = (0, f.useState)(!1),
        A = (0, f.useRef)(null),
        D = (0, f.useId)(),
        {
          docsDirectories: N,
          activeThemeContext: _
        } = T,
        B = "default" === _.layout;
      w[0] === Symbol.for("react.memo_cache_sentinel") ? (e = () => {
        if (window.innerWidth < 768) return;
        let e = A.current;
        if (H) {
          e.scrollTop = H;
          return
        }
        let t = e.querySelector("li.active");
        t && (0, p.default)(t, {
          block: "center",
          inline: "center",
          scrollMode: "always",
          boundary: e.parentNode
        })
      }, o = [], w[0] = e, w[1] = o) : (e = w[0], o = w[1]), (0, f.useEffect)(e, o), w[2] !== R.toc.float || w[3] !== C ? (i = R.toc.float ? [] : C.filter(V), w[2] = R.toc.float, w[3] = C, w[4] = i) : i = w[4];
      let $ = i,
        z = R.i18n.length > 0,
        q = R.darkMode || z || R.sidebar.toggleButton;
      w[5] !== O || w[6] !== B ? (a = B && O && (0, t.jsx)("div", {
        className: "x:max-xl:hidden x:h-0 x:w-64 x:shrink-0"
      }), w[5] = O, w[6] = B, w[7] = a) : a = w[7];
      let G = M ? "x:w-64" : "x:w-20",
        Y = O ? "x:hidden" : "x:sticky";
      w[8] !== G || w[9] !== Y ? (u = (0, r.default)("nextra-sidebar x:print:hidden", "x:transition-all x:ease-in-out", "x:max-md:hidden x:flex x:flex-col", "x:h-[calc(100dvh-var(--nextra-navbar-height))]", "x:top-(--nextra-navbar-height) x:shrink-0", G, Y), w[8] = G, w[9] = Y, w[10] = u) : u = w[10];
      let X = !M && "no-scrollbar";
      return w[11] !== X ? (c = (0, r.default)(I.wrapper, "x:grow", X), w[11] = X, w[12] = c) : c = w[12], w[13] !== $ || w[14] !== N || w[15] !== O || w[16] !== M ? (m = (!O || !M) && (0, t.jsx)(s.Collapse, {
        isOpen: M,
        horizontal: !0,
        children: (0, t.jsx)(j, {
          directories: N,
          anchors: $,
          level: 0
        })
      }), w[13] = $, w[14] = N, w[15] = O, w[16] = M, w[17] = m) : m = w[17], w[18] !== c || w[19] !== m ? (h = (0, t.jsx)("div", {
        className: c,
        ref: A,
        onScrollEnd: W,
        children: m
      }), w[18] = c, w[19] = m, w[20] = h) : h = w[20], w[21] !== z || w[22] !== q || w[23] !== M || w[24] !== P || w[25] !== D || w[26] !== R.sidebar.toggleButton ? (v = q && (0, t.jsxs)("div", {
        className: (0, r.default)("x:sticky x:bottom-0 x:bg-nextra-bg", I.footer, !M && "x:flex-wrap x:justify-center", P && ["x:*:opacity-0", M ? "x:*:animate-[fade-in_1s_ease_.2s_forwards]" : "x:*:animate-[fade-in2_1s_ease_.2s_forwards]"]),
        children: [(0, t.jsx)(S, {
          lite: !M,
          className: M ? "x:grow" : ""
        }), (0, t.jsx)(k, {
          lite: !M || z,
          className: !M || z ? "" : "x:grow"
        }), R.sidebar.toggleButton && (0, t.jsx)(l.Button, {
          "aria-expanded": M,
          "aria-controls": D,
          title: M ? "Collapse sidebar" : "Expand sidebar",
          className: K,
          onClick: () => {
            F(U), L(!0)
          },
          children: (0, t.jsx)(d, {
            height: "12",
            className: (0, r.default)(!M && "x:*:first:origin-[35%] x:*:first:rotate-180")
          })
        })]
      }), w[21] = z, w[22] = q, w[23] = M, w[24] = P, w[25] = D, w[26] = R.sidebar.toggleButton, w[27] = v) : v = w[27], w[28] !== D || w[29] !== h || w[30] !== v || w[31] !== u ? (y = (0, t.jsxs)("aside", {
        id: D,
        className: u,
        children: [h, v]
      }), w[28] = D, w[29] = h, w[30] = v, w[31] = u, w[32] = y) : y = w[32], w[33] !== y || w[34] !== a ? (E = (0, t.jsxs)(t.Fragment, {
        children: [a, y]
      }), w[33] = y, w[34] = a, w[35] = E) : E = w[35], E
    };

  function $() {
    (0, h.setMenu)(!1)
  }

  function z(e) {
    return 2 === e.depth
  }

  function V(e) {
    return 2 === e.depth
  }

  function K(e) {
    let {
      hover: t
    } = e;
    return (0, r.default)("x:rounded-md x:p-2", t ? "x:bg-gray-200 x:text-gray-900 x:dark:bg-primary-100/5 x:dark:text-gray-50" : "x:text-gray-600 x:dark:text-gray-400")
  }

  function U(e) {
    return !e
  }
  e.s(["MobileNav", () => _, "Sidebar", () => B], 769)
}, 40143, e => {
  "use strict";
  var t = e.i(71645),
    n = e.i(2155),
    r = e.i(35696);

  function o(e, {
    container: o,
    accept: i,
    walk: l
  }) {
    let s = (0, t.useRef)(i),
      a = (0, t.useRef)(l);
    (0, t.useEffect)(() => {
      s.current = i, a.current = l
    }, [i, l]), (0, r.useIsoMorphicEffect)(() => {
      if (!o || !e) return;
      let t = (0, n.getOwnerDocument)(o);
      if (!t) return;
      let r = s.current,
        i = a.current,
        l = Object.assign(e => r(e), {
          acceptNode: r
        }),
        u = t.createTreeWalker(o, NodeFilter.SHOW_ELEMENT, l, !1);
      for (; u.nextNode();) i(u.currentNode)
    }, [o, e, s, a])
  }
  e.s(["useTreeWalker", () => o])
}, 98091, e => {
  "use strict";
  let t, n, r, o, i;
  e.i(47167);
  var l = e.i(43476),
    s = e.i(81933),
    a = e.i(29427),
    u = e.i(71330),
    c = e.i(71645),
    d = e.i(74080);

  function f(e, t, n) {
    let r, o = n.initialDeps ?? [];

    function i() {
      var i, l, s, a;
      let u, c;
      n.key && (null == (i = n.debug) ? void 0 : i.call(n)) && (u = Date.now());
      let d = e();
      if (!(d.length !== o.length || d.some((e, t) => o[t] !== e))) return r;
      if (o = d, n.key && (null == (l = n.debug) ? void 0 : l.call(n)) && (c = Date.now()), r = t(...d), n.key && (null == (s = n.debug) ? void 0 : s.call(n))) {
        let e = Math.round((Date.now() - u) * 100) / 100,
          t = Math.round((Date.now() - c) * 100) / 100,
          r = t / 16,
          o = (e, t) => {
            for (e = String(e); e.length < t;) e = " " + e;
            return e
          };
        console.info(`%c⏱ ${o(t,5)} /${o(e,5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0,Math.min(120-120*r,120))}deg 100% 31%);`, null == n ? void 0 : n.key)
      }
      return null == (a = null == n ? void 0 : n.onChange) || a.call(n, r), r
    }
    return i.updateDeps = e => {
      o = e
    }, i
  }

  function p(e, t) {
    if (void 0 !== e) return e;
    throw Error(`Unexpected undefined${t?`: ${t}`:""}`)
  }
  let m = e => e,
    h = e => {
      let t = Math.max(e.startIndex - e.overscan, 0),
        n = Math.min(e.endIndex + e.overscan, e.count - 1),
        r = [];
      for (let e = t; e <= n; e++) r.push(e);
      return r
    },
    v = (e, t) => {
      let n = e.scrollElement;
      if (!n) return;
      let r = e.targetWindow;
      if (!r) return;
      let o = e => {
        let {
          width: n,
          height: r
        } = e;
        t({
          width: Math.round(n),
          height: Math.round(r)
        })
      };
      if (o(n.getBoundingClientRect()), !r.ResizeObserver) return () => {};
      let i = new r.ResizeObserver(t => {
        let r = () => {
          let e = t[0];
          if (null == e ? void 0 : e.borderBoxSize) {
            let t = e.borderBoxSize[0];
            if (t) return void o({
              width: t.inlineSize,
              height: t.blockSize
            })
          }
          o(n.getBoundingClientRect())
        };
        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(r) : r()
      });
      return i.observe(n, {
        box: "border-box"
      }), () => {
        i.unobserve(n)
      }
    },
    g = {
      passive: !0
    },
    x = "u" < typeof window || "onscrollend" in window,
    b = (e, t) => {
      var n, r;
      let o, i = e.scrollElement;
      if (!i) return;
      let l = e.targetWindow;
      if (!l) return;
      let s = 0,
        a = e.options.useScrollendEvent && x ? () => void 0 : (n = () => {
          t(s, !1)
        }, r = e.options.isScrollingResetDelay, function(...e) {
          l.clearTimeout(o), o = l.setTimeout(() => n.apply(this, e), r)
        }),
        u = n => () => {
          let {
            horizontal: r,
            isRtl: o
          } = e.options;
          s = r ? i.scrollLeft * (o && -1 || 1) : i.scrollTop, a(), t(s, n)
        },
        c = u(!0),
        d = u(!1);
      d(), i.addEventListener("scroll", c, g);
      let f = e.options.useScrollendEvent && x;
      return f && i.addEventListener("scrollend", d, g), () => {
        i.removeEventListener("scroll", c), f && i.removeEventListener("scrollend", d)
      }
    },
    y = (e, t, n) => {
      if (null == t ? void 0 : t.borderBoxSize) {
        let e = t.borderBoxSize[0];
        if (e) return Math.round(e[n.options.horizontal ? "inlineSize" : "blockSize"])
      }
      return Math.round(e.getBoundingClientRect()[n.options.horizontal ? "width" : "height"])
    },
    E = (e, {
      adjustments: t = 0,
      behavior: n
    }, r) => {
      var o, i;
      null == (i = null == (o = r.scrollElement) ? void 0 : o.scrollTo) || i.call(o, {
        [r.options.horizontal ? "left" : "top"]: e + t,
        behavior: n
      })
    };
  class w {
    constructor(e) {
      this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollToIndexTimeoutId = null, this.measurementsCache = [], this.itemSizeCache = new Map, this.pendingMeasuredCacheIndexes = [], this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this.elementsCache = new Map, this.observer = (() => {
        let e = null,
          t = () => e || (this.targetWindow && this.targetWindow.ResizeObserver ? e = new this.targetWindow.ResizeObserver(e => {
            e.forEach(e => {
              let t = () => {
                this._measureElement(e.target, e)
              };
              this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t()
            })
          }) : null);
        return {
          disconnect: () => {
            var n;
            null == (n = t()) || n.disconnect(), e = null
          },
          observe: e => {
            var n;
            return null == (n = t()) ? void 0 : n.observe(e, {
              box: "border-box"
            })
          },
          unobserve: e => {
            var n;
            return null == (n = t()) ? void 0 : n.unobserve(e)
          }
        }
      })(), this.range = null, this.setOptions = e => {
        Object.entries(e).forEach(([t, n]) => {
          void 0 === n && delete e[t]
        }), this.options = {
          debug: !1,
          initialOffset: 0,
          overscan: 1,
          paddingStart: 0,
          paddingEnd: 0,
          scrollPaddingStart: 0,
          scrollPaddingEnd: 0,
          horizontal: !1,
          getItemKey: m,
          rangeExtractor: h,
          onChange: () => {},
          measureElement: y,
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
          ...e
        }
      }, this.notify = e => {
        var t, n;
        null == (n = (t = this.options).onChange) || n.call(t, this, e)
      }, this.maybeNotify = f(() => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]), e => {
        this.notify(e)
      }, {
        key: !1,
        debug: () => this.options.debug,
        initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]
      }), this.cleanup = () => {
        this.unsubs.filter(Boolean).forEach(e => e()), this.unsubs = [], this.observer.disconnect(), this.scrollElement = null, this.targetWindow = null
      }, this._didMount = () => () => {
        this.cleanup()
      }, this._willUpdate = () => {
        var e;
        let t = this.options.enabled ? this.options.getScrollElement() : null;
        if (this.scrollElement !== t) {
          if (this.cleanup(), !t) return void this.maybeNotify();
          this.scrollElement = t, this.scrollElement && "ownerDocument" in this.scrollElement ? this.targetWindow = this.scrollElement.ownerDocument.defaultView : this.targetWindow = (null == (e = this.scrollElement) ? void 0 : e.window) ?? null, this.elementsCache.forEach(e => {
            this.observer.observe(e)
          }), this._scrollToOffset(this.getScrollOffset(), {
            adjustments: void 0,
            behavior: void 0
          }), this.unsubs.push(this.options.observeElementRect(this, e => {
            this.scrollRect = e, this.maybeNotify()
          })), this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
            this.scrollAdjustments = 0, this.scrollDirection = t ? this.getScrollOffset() < e ? "forward" : "backward" : null, this.scrollOffset = e, this.isScrolling = t, this.maybeNotify()
          }))
        }
      }, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? ("function" == typeof this.options.initialOffset ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (e, t) => {
        let n = new Map,
          r = new Map;
        for (let o = t - 1; o >= 0; o--) {
          let t = e[o];
          if (n.has(t.lane)) continue;
          let i = r.get(t.lane);
          if (null == i || t.end > i.end ? r.set(t.lane, t) : t.end < i.end && n.set(t.lane, !0), n.size === this.options.lanes) break
        }
        return r.size === this.options.lanes ? Array.from(r.values()).sort((e, t) => e.end === t.end ? e.index - t.index : e.end - t.end)[0] : void 0
      }, this.getMeasurementOptions = f(() => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled], (e, t, n, r, o) => (this.pendingMeasuredCacheIndexes = [], {
        count: e,
        paddingStart: t,
        scrollMargin: n,
        getItemKey: r,
        enabled: o
      }), {
        key: !1
      }), this.getMeasurements = f(() => [this.getMeasurementOptions(), this.itemSizeCache], ({
        count: e,
        paddingStart: t,
        scrollMargin: n,
        getItemKey: r,
        enabled: o
      }, i) => {
        if (!o) return this.measurementsCache = [], this.itemSizeCache.clear(), [];
        0 === this.measurementsCache.length && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach(e => {
          this.itemSizeCache.set(e.key, e.size)
        }));
        let l = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
        this.pendingMeasuredCacheIndexes = [];
        let s = this.measurementsCache.slice(0, l);
        for (let o = l; o < e; o++) {
          let e = r(o),
            l = 1 === this.options.lanes ? s[o - 1] : this.getFurthestMeasurement(s, o),
            a = l ? l.end + this.options.gap : t + n,
            u = i.get(e),
            c = "number" == typeof u ? u : this.options.estimateSize(o),
            d = a + c,
            f = l ? l.lane : o % this.options.lanes;
          s[o] = {
            index: o,
            start: a,
            size: c,
            end: d,
            key: e,
            lane: f
          }
        }
        return this.measurementsCache = s, s
      }, {
        key: !1,
        debug: () => this.options.debug
      }), this.calculateRange = f(() => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes], (e, t, n, r) => this.range = e.length > 0 && t > 0 ? function({
        measurements: e,
        outerSize: t,
        scrollOffset: n,
        lanes: r
      }) {
        let o = e.length - 1;
        if (e.length <= r) return {
          startIndex: 0,
          endIndex: o
        };
        let i = S(0, o, t => e[t].start, n),
          l = i;
        if (1 === r)
          for (; l < o && e[l].end < n + t;) l++;
        else if (r > 1) {
          let s = Array(r).fill(0);
          for (; l < o && s.some(e => e < n + t);) {
            let t = e[l];
            s[t.lane] = t.end, l++
          }
          let a = Array(r).fill(n + t);
          for (; i > 0 && a.some(e => e >= n);) {
            let t = e[i];
            a[t.lane] = t.start, i--
          }
          i = Math.max(0, i - i % r), l = Math.min(o, l + (r - 1 - l % r))
        }
        return {
          startIndex: i,
          endIndex: l
        }
      }({
        measurements: e,
        outerSize: t,
        scrollOffset: n,
        lanes: r
      }) : null, {
        key: !1,
        debug: () => this.options.debug
      }), this.getVirtualIndexes = f(() => {
        let e = null,
          t = null,
          n = this.calculateRange();
        return n && (e = n.startIndex, t = n.endIndex), this.maybeNotify.updateDeps([this.isScrolling, e, t]), [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
      }, (e, t, n, r, o) => null === r || null === o ? [] : e({
        startIndex: r,
        endIndex: o,
        overscan: t,
        count: n
      }), {
        key: !1,
        debug: () => this.options.debug
      }), this.indexFromElement = e => {
        let t = this.options.indexAttribute,
          n = e.getAttribute(t);
        return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1)
      }, this._measureElement = (e, t) => {
        let n = this.indexFromElement(e),
          r = this.measurementsCache[n];
        if (!r) return;
        let o = r.key,
          i = this.elementsCache.get(o);
        i !== e && (i && this.observer.unobserve(i), this.observer.observe(e), this.elementsCache.set(o, e)), e.isConnected && this.resizeItem(n, this.options.measureElement(e, t, this))
      }, this.resizeItem = (e, t) => {
        let n = this.measurementsCache[e];
        if (!n) return;
        let r = t - (this.itemSizeCache.get(n.key) ?? n.size);
        0 !== r && ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange ? this.shouldAdjustScrollPositionOnItemSizeChange(n, r, this) : n.start < this.getScrollOffset() + this.scrollAdjustments) && this._scrollToOffset(this.getScrollOffset(), {
          adjustments: this.scrollAdjustments += r,
          behavior: void 0
        }), this.pendingMeasuredCacheIndexes.push(n.index), this.itemSizeCache = new Map(this.itemSizeCache.set(n.key, t)), this.notify(!1))
      }, this.measureElement = e => {
        e ? this._measureElement(e, void 0) : this.elementsCache.forEach((e, t) => {
          e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t))
        })
      }, this.getVirtualItems = f(() => [this.getVirtualIndexes(), this.getMeasurements()], (e, t) => {
        let n = [];
        for (let r = 0, o = e.length; r < o; r++) {
          let o = t[e[r]];
          n.push(o)
        }
        return n
      }, {
        key: !1,
        debug: () => this.options.debug
      }), this.getVirtualItemForOffset = e => {
        let t = this.getMeasurements();
        if (0 !== t.length) return p(t[S(0, t.length - 1, e => p(t[e]).start, e)])
      }, this.getOffsetForAlignment = (e, t, n = 0) => {
        let r = this.getSize(),
          o = this.getScrollOffset();
        "auto" === t && (t = e >= o + r ? "end" : "start"), "center" === t ? e += (n - r) / 2 : "end" === t && (e -= r);
        let i = this.options.horizontal ? "scrollWidth" : "scrollHeight";
        return Math.max(Math.min((this.scrollElement ? "document" in this.scrollElement ? this.scrollElement.document.documentElement[i] : this.scrollElement[i] : 0) - r, e), 0)
      }, this.getOffsetForIndex = (e, t = "auto") => {
        e = Math.max(0, Math.min(e, this.options.count - 1));
        let n = this.measurementsCache[e];
        if (!n) return;
        let r = this.getSize(),
          o = this.getScrollOffset();
        if ("auto" === t)
          if (n.end >= o + r - this.options.scrollPaddingEnd) t = "end";
          else {
            if (!(n.start <= o + this.options.scrollPaddingStart)) return [o, t];
            t = "start"
          } let i = "end" === t ? n.end + this.options.scrollPaddingEnd : n.start - this.options.scrollPaddingStart;
        return [this.getOffsetForAlignment(i, t, n.size), t]
      }, this.isDynamicMode = () => this.elementsCache.size > 0, this.cancelScrollToIndex = () => {
        null !== this.scrollToIndexTimeoutId && this.targetWindow && (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), this.scrollToIndexTimeoutId = null)
      }, this.scrollToOffset = (e, {
        align: t = "start",
        behavior: n
      } = {}) => {
        this.cancelScrollToIndex(), "smooth" === n && this.isDynamicMode() && console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."), this._scrollToOffset(this.getOffsetForAlignment(e, t), {
          adjustments: void 0,
          behavior: n
        })
      }, this.scrollToIndex = (e, {
        align: t = "auto",
        behavior: n
      } = {}) => {
        e = Math.max(0, Math.min(e, this.options.count - 1)), this.cancelScrollToIndex(), "smooth" === n && this.isDynamicMode() && console.warn("The `smooth` scroll behavior is not fully supported with dynamic size.");
        let r = this.getOffsetForIndex(e, t);
        if (!r) return;
        let [o, i] = r;
        this._scrollToOffset(o, {
          adjustments: void 0,
          behavior: n
        }), "smooth" !== n && this.isDynamicMode() && this.targetWindow && (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
          if (this.scrollToIndexTimeoutId = null, this.elementsCache.has(this.options.getItemKey(e))) {
            let [t] = p(this.getOffsetForIndex(e, i));
            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, {
              align: i,
              behavior: n
            })
          } else this.scrollToIndex(e, {
            align: i,
            behavior: n
          })
        }))
      }, this.scrollBy = (e, {
        behavior: t
      } = {}) => {
        this.cancelScrollToIndex(), "smooth" === t && this.isDynamicMode() && console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."), this._scrollToOffset(this.getScrollOffset() + e, {
          adjustments: void 0,
          behavior: t
        })
      }, this.getTotalSize = () => {
        var e;
        let t, n = this.getMeasurements();
        if (0 === n.length) t = this.options.paddingStart;
        else if (1 === this.options.lanes) t = (null == (e = n[n.length - 1]) ? void 0 : e.end) ?? 0;
        else {
          let e = Array(this.options.lanes).fill(null),
            r = n.length - 1;
          for (; r > 0 && e.some(e => null === e);) {
            let t = n[r];
            null === e[t.lane] && (e[t.lane] = t.end), r--
          }
          t = Math.max(...e.filter(e => null !== e))
        }
        return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0)
      }, this._scrollToOffset = (e, {
        adjustments: t,
        behavior: n
      }) => {
        this.options.scrollToFn(e, {
          behavior: n,
          adjustments: t
        }, this)
      }, this.measure = () => {
        this.itemSizeCache = new Map, this.notify(!1)
      }, this.setOptions(e)
    }
  }
  let S = (e, t, n, r) => {
      for (; e <= t;) {
        let o = (e + t) / 2 | 0,
          i = n(o);
        if (i < r) e = o + 1;
        else {
          if (!(i > r)) return o;
          t = o - 1
        }
      }
      return e > 0 ? e - 1 : 0
    },
    C = "u" > typeof document ? c.useLayoutEffect : c.useEffect;
  var T = e.i(94487),
    O = e.i(36289),
    R = e.i(3269),
    M = e.i(14520),
    k = e.i(46725),
    F = e.i(92704),
    I = e.i(14189),
    P = e.i(84653),
    L = e.i(35696),
    A = e.i(41444),
    D = e.i(77891),
    N = e.i(52744),
    j = e.i(5083);

  function _(e) {
    var t, n, r;
    let o, i = (0, c.useRef)({
      value: "",
      selectionStart: null,
      selectionEnd: null
    });
    return t = e, n = "blur", r = e => {
      let t = e.target;
      t instanceof HTMLInputElement && (i.current = {
        value: t.value,
        selectionStart: t.selectionStart,
        selectionEnd: t.selectionEnd
      })
    }, o = (0, A.useLatestValue)(r), (0, c.useEffect)(() => {
      function e(e) {
        o.current(e)
      }
      return (t = null != t ? t : window).addEventListener(n, e, void 0), () => t.removeEventListener(n, e, void 0)
    }, [t, n, void 0]), (0, I.useEvent)(() => {
      if (document.activeElement !== e && e instanceof HTMLInputElement && e.isConnected) {
        if (e.focus({
            preventScroll: !0
          }), e.value !== i.current.value) e.setSelectionRange(e.value.length, e.value.length);
        else {
          let {
            selectionStart: t,
            selectionEnd: n
          } = i.current;
          null !== t && null !== n && e.setSelectionRange(t, n)
        }
        i.current = {
          value: "",
          selectionStart: null,
          selectionEnd: null
        }
      }
    })
  }
  var H = e.i(44279),
    W = e.i(1852),
    B = e.i(94316),
    $ = e.i(71616),
    z = e.i(83733),
    V = e.i(40143);

  function K(e, t) {
    let n = (0, c.useRef)([]),
      r = (0, I.useEvent)(e);
    (0, c.useEffect)(() => {
      let e = [...n.current];
      for (let [o, i] of t.entries())
        if (n.current[o] !== i) {
          let o = r(t, e);
          return n.current = t, o
        }
    }, [r, ...t])
  }
  var U = e.i(1893),
    q = e.i(19751),
    G = e.i(40721),
    Y = e.i(4016),
    X = e.i(42803),
    Q = e.i(33137),
    Z = e.i(52265);
  let J = [];

  function ee() {
    "loading" !== document.readyState && ((() => {
      function e(e) {
        if (!(e.target instanceof HTMLElement) || e.target === document.body || J[0] === e.target) return;
        let t = e.target;
        t = t.closest(Z.focusableSelector), J.unshift(null != t ? t : e.target), (J = J.filter(e => null != e && e.isConnected)).splice(10)
      }
      window.addEventListener("click", e, {
        capture: !0
      }), window.addEventListener("mousedown", e, {
        capture: !0
      }), window.addEventListener("focus", e, {
        capture: !0
      }), document.body.addEventListener("click", e, {
        capture: !0
      }), document.body.addEventListener("mousedown", e, {
        capture: !0
      }), document.body.addEventListener("focus", e, {
        capture: !0
      })
    })(), document.removeEventListener("DOMContentLoaded", ee))
  }
  "u" > typeof window && "u" > typeof document && (document.addEventListener("DOMContentLoaded", ee), ee());
  var et = e.i(33538),
    en = e.i(65659),
    er = e.i(44508),
    eo = e.i(97701),
    ei = e.i(9507),
    el = e.i(20),
    es = e.i(35889),
    ea = e.i(98348),
    eu = e.i(22678),
    ec = ((t = ec || {})[t.Left = 0] = "Left", t[t.Right = 2] = "Right", t),
    ed = e.i(35307),
    ef = ((n = ef || {})[n.Open = 0] = "Open", n[n.Closed = 1] = "Closed", n),
    ep = ((r = ep || {})[r.Single = 0] = "Single", r[r.Multi = 1] = "Multi", r),
    em = ((o = em || {})[o.Pointer = 0] = "Pointer", o[o.Focus = 1] = "Focus", o[o.Other = 2] = "Other", o),
    eh = ((i = eh || {})[i.OpenCombobox = 0] = "OpenCombobox", i[i.CloseCombobox = 1] = "CloseCombobox", i[i.GoToOption = 2] = "GoToOption", i[i.SetTyping = 3] = "SetTyping", i[i.RegisterOption = 4] = "RegisterOption", i[i.UnregisterOption = 5] = "UnregisterOption", i[i.SetActivationTrigger = 6] = "SetActivationTrigger", i[i.UpdateVirtualConfiguration = 7] = "UpdateVirtualConfiguration", i[i.SetInputElement = 8] = "SetInputElement", i[i.SetButtonElement = 9] = "SetButtonElement", i[i.SetOptionsElement = 10] = "SetOptionsElement", i);

  function ev(e, t = e => e) {
    let n = null !== e.activeOptionIndex ? e.options[e.activeOptionIndex] : null,
      r = t(e.options.slice()),
      o = r.length > 0 && null !== r[0].dataRef.current.order ? r.sort((e, t) => e.dataRef.current.order - t.dataRef.current.order) : (0, Z.sortByDomNode)(r, e => e.dataRef.current.domRef.current),
      i = n ? o.indexOf(n) : null;
    return -1 === i && (i = null), {
      options: o,
      activeOptionIndex: i
    }
  }
  let eg = {
      1(e) {
        var t;
        return null != (t = e.dataRef.current) && t.disabled || 1 === e.comboboxState ? e : {
          ...e,
          activeOptionIndex: null,
          comboboxState: 1,
          isTyping: !1,
          activationTrigger: 2,
          __demoMode: !1
        }
      },
      0(e) {
        var t, n;
        if (null != (t = e.dataRef.current) && t.disabled || 0 === e.comboboxState) return e;
        if (null != (n = e.dataRef.current) && n.value) {
          let t = e.dataRef.current.calculateIndex(e.dataRef.current.value);
          if (-1 !== t) return {
            ...e,
            activeOptionIndex: t,
            comboboxState: 0,
            __demoMode: !1
          }
        }
        return {
          ...e,
          comboboxState: 0,
          __demoMode: !1
        }
      },
      3: (e, t) => e.isTyping === t.isTyping ? e : {
        ...e,
        isTyping: t.isTyping
      },
      2(e, t) {
        var n, r, o, i;
        if (null != (n = e.dataRef.current) && n.disabled || e.optionsElement && !(null != (r = e.dataRef.current) && r.optionsPropsRef.current.static) && 1 === e.comboboxState) return e;
        if (e.virtual) {
          let {
            options: n,
            disabled: r
          } = e.virtual, i = t.focus === en.Focus.Specific ? t.idx : (0, en.calculateActiveIndex)(t, {
            resolveItems: () => n,
            resolveActiveIndex: () => {
              var t, o;
              return null != (o = null != (t = e.activeOptionIndex) ? t : n.findIndex(e => !r(e))) ? o : null
            },
            resolveDisabled: r,
            resolveId() {
              throw Error("Function not implemented.")
            }
          }), l = null != (o = t.trigger) ? o : 2;
          return e.activeOptionIndex === i && e.activationTrigger === l ? e : {
            ...e,
            activeOptionIndex: i,
            activationTrigger: l,
            isTyping: !1,
            __demoMode: !1
          }
        }
        let l = ev(e);
        if (null === l.activeOptionIndex) {
          let e = l.options.findIndex(e => !e.dataRef.current.disabled); - 1 !== e && (l.activeOptionIndex = e)
        }
        let s = t.focus === en.Focus.Specific ? t.idx : (0, en.calculateActiveIndex)(t, {
            resolveItems: () => l.options,
            resolveActiveIndex: () => l.activeOptionIndex,
            resolveId: e => e.id,
            resolveDisabled: e => e.dataRef.current.disabled
          }),
          a = null != (i = t.trigger) ? i : 2;
        return e.activeOptionIndex === s && e.activationTrigger === a ? e : {
          ...e,
          ...l,
          isTyping: !1,
          activeOptionIndex: s,
          activationTrigger: a,
          __demoMode: !1
        }
      },
      4: (e, t) => {
        var n, r, o;
        if (null != (n = e.dataRef.current) && n.virtual) return {
          ...e,
          options: [...e.options, t.payload]
        };
        let i = t.payload,
          l = ev(e, e => (e.push(i), e));
        null === e.activeOptionIndex && null != (r = e.dataRef.current) && r.isSelected(t.payload.dataRef.current.value) && (l.activeOptionIndex = l.options.indexOf(i));
        let s = {
          ...e,
          ...l,
          activationTrigger: 2
        };
        return null != (o = e.dataRef.current) && o.__demoMode && void 0 === e.dataRef.current.value && (s.activeOptionIndex = 0), s
      },
      5: (e, t) => {
        var n;
        if (null != (n = e.dataRef.current) && n.virtual) return {
          ...e,
          options: e.options.filter(e => e.id !== t.id)
        };
        let r = ev(e, e => {
          let n = e.findIndex(e => e.id === t.id);
          return -1 !== n && e.splice(n, 1), e
        });
        return {
          ...e,
          ...r,
          activationTrigger: 2
        }
      },
      6: (e, t) => e.activationTrigger === t.trigger ? e : {
        ...e,
        activationTrigger: t.trigger
      },
      7: (e, t) => {
        var n, r;
        if (null === e.virtual) return {
          ...e,
          virtual: {
            options: t.options,
            disabled: null != (n = t.disabled) ? n : () => !1
          }
        };
        if (e.virtual.options === t.options && e.virtual.disabled === t.disabled) return e;
        let o = e.activeOptionIndex;
        if (null !== e.activeOptionIndex) {
          let n = t.options.indexOf(e.virtual.options[e.activeOptionIndex]);
          o = -1 !== n ? n : null
        }
        return {
          ...e,
          activeOptionIndex: o,
          virtual: {
            options: t.options,
            disabled: null != (r = t.disabled) ? r : () => !1
          }
        }
      },
      8: (e, t) => e.inputElement === t.element ? e : {
        ...e,
        inputElement: t.element
      },
      9: (e, t) => e.buttonElement === t.element ? e : {
        ...e,
        buttonElement: t.element
      },
      10: (e, t) => e.optionsElement === t.element ? e : {
        ...e,
        optionsElement: t.element
      }
    },
    ex = (0, c.createContext)(null);

  function eb(e) {
    let t = (0, c.useContext)(ex);
    if (null === t) {
      let t = Error(`<${e} /> is missing a parent <Combobox /> component.`);
      throw Error.captureStackTrace && Error.captureStackTrace(t, eb), t
    }
    return t
  }
  ex.displayName = "ComboboxActionsContext";
  let ey = (0, c.createContext)(null);

  function eE(e) {
    let t = eS("VirtualProvider"),
      {
        options: n
      } = t.virtual,
      [r, o] = (0, c.useMemo)(() => {
        let e = t.optionsElement;
        if (!e) return [0, 0];
        let n = window.getComputedStyle(e);
        return [parseFloat(n.paddingBlockStart || n.paddingTop), parseFloat(n.paddingBlockEnd || n.paddingBottom)]
      }, [t.optionsElement]),
      i = function(e) {
        let t = c.useReducer(() => ({}), {})[1],
          n = {
            ...e,
            onChange: (n, r) => {
              var o;
              r ? (0, d.flushSync)(t) : t(), null == (o = e.onChange) || o.call(e, n, r)
            }
          },
          [r] = c.useState(() => new w(n));
        return r.setOptions(n), C(() => r._didMount(), []), C(() => r._willUpdate()), r
      }({
        observeElementRect: v,
        observeElementOffset: b,
        scrollToFn: E,
        ...{
          enabled: 0 !== n.length,
          scrollPaddingStart: r,
          scrollPaddingEnd: o,
          count: n.length,
          estimateSize: () => 40,
          getScrollElement: () => t.optionsElement,
          overscan: 12
        }
      }),
      [l, s] = (0, c.useState)(0);
    (0, L.useIsoMorphicEffect)(() => {
      s(e => e + 1)
    }, [n]);
    let a = i.getVirtualItems();
    return 0 === a.length ? null : c.default.createElement(ey.Provider, {
      value: i
    }, c.default.createElement("div", {
      style: {
        position: "relative",
        width: "100%",
        height: `${i.getTotalSize()}px`
      },
      ref: e => {
        e && 0 !== t.activationTrigger && null !== t.activeOptionIndex && n.length > t.activeOptionIndex && i.scrollToIndex(t.activeOptionIndex)
      }
    }, a.map(t => {
      var r;
      return c.default.createElement(c.Fragment, {
        key: t.key
      }, c.default.cloneElement(null == (r = e.children) ? void 0 : r.call(e, {
        ...e.slot,
        option: n[t.index]
      }), {
        key: `${l}-${t.key}`,
        "data-index": t.index,
        "aria-setsize": n.length,
        "aria-posinset": t.index + 1,
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          transform: `translateY(${t.start}px)`,
          overflowAnchor: "none"
        }
      }))
    })))
  }
  let ew = (0, c.createContext)(null);

  function eS(e) {
    let t = (0, c.useContext)(ew);
    if (null === t) {
      let t = Error(`<${e} /> is missing a parent <Combobox /> component.`);
      throw Error.captureStackTrace && Error.captureStackTrace(t, eS), t
    }
    return t
  }

  function eC(e, t) {
    return (0, eo.match)(t.type, eg, e, t)
  }
  ew.displayName = "ComboboxDataContext";
  let eT = c.Fragment,
    eO = el.RenderFeatures.RenderStrategy | el.RenderFeatures.Static,
    eR = (0, el.forwardRefWithAs)(function(e, t) {
      var n, r;
      let o = (0, U.useDisabled)(),
        {
          value: i,
          defaultValue: l,
          onChange: s,
          form: a,
          name: u,
          by: d,
          disabled: f = o || !1,
          onClose: p,
          __demoMode: m = !1,
          multiple: h = !1,
          immediate: v = !1,
          virtual: g = null,
          nullable: x,
          ...b
        } = e,
        y = (0, M.useDefaultValue)(l),
        [E = h ? [] : void 0, w] = (0, R.useControllable)(i, s, y),
        [S, C] = (0, c.useReducer)(eC, {
          dataRef: (0, c.createRef)(),
          comboboxState: +!m,
          isTyping: !1,
          options: [],
          virtual: g ? {
            options: g.options,
            disabled: null != (n = g.disabled) ? n : () => !1
          } : null,
          activeOptionIndex: null,
          activationTrigger: 2,
          inputElement: null,
          buttonElement: null,
          optionsElement: null,
          __demoMode: m
        }),
        T = (0, c.useRef)(!1),
        k = (0, c.useRef)({
          static: !1,
          hold: !1
        }),
        F = (0, O.useByComparator)(d),
        P = (0, I.useEvent)(e => g ? null === d ? g.options.indexOf(e) : g.options.findIndex(t => F(t, e)) : S.options.findIndex(t => F(t.dataRef.current.value, e))),
        A = (0, c.useCallback)(e => (0, eo.match)(j.mode, {
          1: () => E.some(t => F(t, e)),
          0: () => F(E, e)
        }), [E]),
        D = (0, I.useEvent)(e => S.activeOptionIndex === P(e)),
        j = (0, c.useMemo)(() => ({
          ...S,
          immediate: v,
          optionsPropsRef: k,
          value: E,
          defaultValue: y,
          disabled: f,
          mode: +!!h,
          virtual: g ? S.virtual : null,
          get activeOptionIndex() {
            if (T.current && null === S.activeOptionIndex && (g ? g.options.length > 0 : S.options.length > 0)) {
              if (g) {
                let e = g.options.findIndex(e => {
                  var t, n;
                  return !(null != (n = null == (t = g.disabled) ? void 0 : t.call(g, e)) && n)
                });
                if (-1 !== e) return e
              }
              let e = S.options.findIndex(e => !e.dataRef.current.disabled);
              if (-1 !== e) return e
            }
            return S.activeOptionIndex
          },
          calculateIndex: P,
          compare: F,
          isSelected: A,
          isActive: D
        }), [E, y, f, h, m, S, g]);
      (0, L.useIsoMorphicEffect)(() => {
        var e;
        g && C({
          type: 7,
          options: g.options,
          disabled: null != (e = g.disabled) ? e : null
        })
      }, [g, null == g ? void 0 : g.options, null == g ? void 0 : g.disabled]), (0, L.useIsoMorphicEffect)(() => {
        S.dataRef.current = j
      }, [j]);
      let _ = 0 === j.comboboxState;
      (0, N.useOutsideClick)(_, [j.buttonElement, j.inputElement, j.optionsElement], () => et.closeCombobox());
      let H = (0, c.useMemo)(() => {
          var e, t, n;
          return {
            open: 0 === j.comboboxState,
            disabled: f,
            activeIndex: j.activeOptionIndex,
            activeOption: null === j.activeOptionIndex ? null : j.virtual ? j.virtual.options[null != (e = j.activeOptionIndex) ? e : 0] : null != (n = null == (t = j.options[j.activeOptionIndex]) ? void 0 : t.dataRef.current.value) ? n : null,
            value: E
          }
        }, [j, f, E]),
        W = (0, I.useEvent)(() => {
          if (null !== j.activeOptionIndex) {
            if (et.setIsTyping(!1), j.virtual) Y(j.virtual.options[j.activeOptionIndex]);
            else {
              let {
                dataRef: e
              } = j.options[j.activeOptionIndex];
              Y(e.current.value)
            }
            et.goToOption(en.Focus.Specific, j.activeOptionIndex)
          }
        }),
        B = (0, I.useEvent)(() => {
          C({
            type: 0
          }), T.current = !0
        }),
        $ = (0, I.useEvent)(() => {
          C({
            type: 1
          }), T.current = !1, null == p || p()
        }),
        z = (0, I.useEvent)(e => {
          C({
            type: 3,
            isTyping: e
          })
        }),
        V = (0, I.useEvent)((e, t, n) => (T.current = !1, e === en.Focus.Specific ? C({
          type: 2,
          focus: en.Focus.Specific,
          idx: t,
          trigger: n
        }) : C({
          type: 2,
          focus: e,
          trigger: n
        }))),
        K = (0, I.useEvent)((e, t) => (C({
          type: 4,
          payload: {
            id: e,
            dataRef: t
          }
        }), () => {
          j.isActive(t.current.value) && (T.current = !0), C({
            type: 5,
            id: e
          })
        })),
        Y = (0, I.useEvent)(e => (0, eo.match)(j.mode, {
          0: () => null == w ? void 0 : w(e),
          1() {
            let t = j.value.slice(),
              n = t.findIndex(t => F(t, e));
            return -1 === n ? t.push(e) : t.splice(n, 1), null == w ? void 0 : w(t)
          }
        })),
        X = (0, I.useEvent)(e => {
          C({
            type: 6,
            trigger: e
          })
        }),
        Z = (0, I.useEvent)(e => {
          C({
            type: 8,
            element: e
          })
        }),
        J = (0, I.useEvent)(e => {
          C({
            type: 9,
            element: e
          })
        }),
        ee = (0, I.useEvent)(e => {
          C({
            type: 10,
            element: e
          })
        }),
        et = (0, c.useMemo)(() => ({
          onChange: Y,
          registerOption: K,
          goToOption: V,
          setIsTyping: z,
          closeCombobox: $,
          openCombobox: B,
          setActivationTrigger: X,
          selectActiveOption: W,
          setInputElement: Z,
          setButtonElement: J,
          setOptionsElement: ee
        }), []),
        [er, ei] = (0, eu.useLabels)(),
        es = (0, c.useCallback)(() => {
          if (void 0 !== y) return null == w ? void 0 : w(y)
        }, [w, y]),
        ea = (0, el.useRender)();
      return c.default.createElement(ei, {
        value: er,
        props: {
          htmlFor: null == (r = j.inputElement) ? void 0 : r.id
        },
        slot: {
          open: 0 === j.comboboxState,
          disabled: f
        }
      }, c.default.createElement(q.FloatingProvider, null, c.default.createElement(ex.Provider, {
        value: et
      }, c.default.createElement(ew.Provider, {
        value: j
      }, c.default.createElement(Q.OpenClosedProvider, {
        value: (0, eo.match)(j.comboboxState, {
          0: Q.State.Open,
          1: Q.State.Closed
        })
      }, null != u && c.default.createElement(G.FormFields, {
        disabled: f,
        data: null != E ? {
          [u]: E
        } : {},
        form: a,
        onReset: es
      }), ea({
        ourProps: null === t ? {} : {
          ref: t
        },
        theirProps: b,
        slot: H,
        defaultTag: eT,
        name: "Combobox"
      }))))))
    }),
    eM = (0, el.forwardRefWithAs)(function(e, t) {
      var n;
      let r = eS("Combobox.Button"),
        o = eb("Combobox.Button"),
        i = (0, B.useSyncRefs)(t, o.setButtonElement),
        l = (0, c.useId)(),
        {
          id: s = `headlessui-combobox-button-${l}`,
          disabled: f = r.disabled || !1,
          autoFocus: p = !1,
          ...m
        } = e,
        h = _(r.inputElement),
        v = (0, I.useEvent)(e => {
          switch (e.key) {
            case ea.Keys.Space:
            case ea.Keys.Enter:
              e.preventDefault(), e.stopPropagation(), 1 === r.comboboxState && (0, d.flushSync)(() => o.openCombobox()), h();
              return;
            case ea.Keys.ArrowDown:
              e.preventDefault(), e.stopPropagation(), 1 === r.comboboxState && ((0, d.flushSync)(() => o.openCombobox()), r.value || o.goToOption(en.Focus.First)), h();
              return;
            case ea.Keys.ArrowUp:
              e.preventDefault(), e.stopPropagation(), 1 === r.comboboxState && ((0, d.flushSync)(() => o.openCombobox()), r.value || o.goToOption(en.Focus.Last)), h();
              return;
            case ea.Keys.Escape:
              if (0 !== r.comboboxState) return;
              e.preventDefault(), r.optionsElement && !r.optionsPropsRef.current.static && e.stopPropagation(), (0, d.flushSync)(() => o.closeCombobox()), h();
              return;
            default:
              return
          }
        }),
        g = (0, I.useEvent)(e => {
          e.preventDefault(), (0, et.isDisabledReactIssue7711)(e.currentTarget) || (e.button === ec.Left && (0 === r.comboboxState ? o.closeCombobox() : o.openCombobox()), h())
        }),
        x = (0, eu.useLabelledBy)([s]),
        {
          isFocusVisible: b,
          focusProps: y
        } = (0, a.useFocusRing)({
          autoFocus: p
        }),
        {
          isHovered: E,
          hoverProps: w
        } = (0, u.useHover)({
          isDisabled: f
        }),
        {
          pressed: S,
          pressProps: C
        } = (0, T.useActivePress)({
          disabled: f
        }),
        O = (0, c.useMemo)(() => ({
          open: 0 === r.comboboxState,
          active: S || 0 === r.comboboxState,
          disabled: f,
          value: r.value,
          hover: E,
          focus: b
        }), [r, E, b, S, f]),
        R = (0, el.mergeProps)({
          ref: i,
          id: s,
          type: (0, H.useResolveButtonType)(e, r.buttonElement),
          tabIndex: -1,
          "aria-haspopup": "listbox",
          "aria-controls": null == (n = r.optionsElement) ? void 0 : n.id,
          "aria-expanded": 0 === r.comboboxState,
          "aria-labelledby": x,
          disabled: f || void 0,
          autoFocus: p,
          onMouseDown: g,
          onKeyDown: v
        }, y, w, C);
      return (0, el.useRender)()({
        ourProps: R,
        theirProps: m,
        slot: O,
        defaultTag: "button",
        name: "Combobox.Button"
      })
    }),
    ek = (0, el.forwardRefWithAs)(function(e, t) {
      var n, r, o, i, l;
      let s = eS("Combobox.Input"),
        f = eb("Combobox.Input"),
        p = (0, c.useId)(),
        m = (0, X.useProvidedId)(),
        {
          id: h = m || `headlessui-combobox-input-${p}`,
          onChange: v,
          displayValue: g,
          disabled: x = s.disabled || !1,
          autoFocus: b = !1,
          type: y = "text",
          ...E
        } = e,
        w = (0, c.useRef)(null),
        S = (0, B.useSyncRefs)(w, t, (0, q.useFloatingReference)(), f.setInputElement),
        C = (0, j.useOwnerDocument)(s.inputElement),
        T = (0, k.useDisposables)(),
        O = (0, I.useEvent)(() => {
          f.onChange(null), s.optionsElement && (s.optionsElement.scrollTop = 0), f.goToOption(en.Focus.Nothing)
        });
      K(([e, t], [n, r]) => {
        if (s.isTyping) return;
        let o = w.current;
        o && ((0 === r && 1 === t || e !== n) && (o.value = e), requestAnimationFrame(() => {
          if (s.isTyping || !o || (null == C ? void 0 : C.activeElement) !== o) return;
          let {
            selectionStart: e,
            selectionEnd: t
          } = o;
          0 === Math.abs((null != t ? t : 0) - (null != e ? e : 0)) && 0 === e && o.setSelectionRange(o.value.length, o.value.length)
        }))
      }, [(0, c.useMemo)(() => {
        var e;
        return "function" == typeof g && void 0 !== s.value ? null != (e = g(s.value)) ? e : "" : "string" == typeof s.value ? s.value : ""
      }, [s.value, g]), s.comboboxState, C, s.isTyping]), K(([e], [t]) => {
        if (0 === e && 1 === t) {
          if (s.isTyping) return;
          let e = w.current;
          if (!e) return;
          let t = e.value,
            {
              selectionStart: n,
              selectionEnd: r,
              selectionDirection: o
            } = e;
          e.value = "", e.value = t, null !== o ? e.setSelectionRange(n, r, o) : e.setSelectionRange(n, r)
        }
      }, [s.comboboxState]);
      let R = (0, c.useRef)(!1),
        M = (0, I.useEvent)(() => {
          R.current = !0
        }),
        F = (0, I.useEvent)(() => {
          T.nextFrame(() => {
            R.current = !1
          })
        }),
        P = (0, I.useEvent)(e => {
          switch (f.setIsTyping(!0), e.key) {
            case ea.Keys.Enter:
              if (0 !== s.comboboxState || R.current) return;
              if (e.preventDefault(), e.stopPropagation(), null === s.activeOptionIndex) return void f.closeCombobox();
              f.selectActiveOption(), 0 === s.mode && f.closeCombobox();
              break;
            case ea.Keys.ArrowDown:
              return e.preventDefault(), e.stopPropagation(), (0, eo.match)(s.comboboxState, {
                0: () => f.goToOption(en.Focus.Next),
                1: () => f.openCombobox()
              });
            case ea.Keys.ArrowUp:
              return e.preventDefault(), e.stopPropagation(), (0, eo.match)(s.comboboxState, {
                0: () => f.goToOption(en.Focus.Previous),
                1: () => {
                  (0, d.flushSync)(() => f.openCombobox()), s.value || f.goToOption(en.Focus.Last)
                }
              });
            case ea.Keys.Home:
              if (e.shiftKey) break;
              return e.preventDefault(), e.stopPropagation(), f.goToOption(en.Focus.First);
            case ea.Keys.PageUp:
              return e.preventDefault(), e.stopPropagation(), f.goToOption(en.Focus.First);
            case ea.Keys.End:
              if (e.shiftKey) break;
              return e.preventDefault(), e.stopPropagation(), f.goToOption(en.Focus.Last);
            case ea.Keys.PageDown:
              return e.preventDefault(), e.stopPropagation(), f.goToOption(en.Focus.Last);
            case ea.Keys.Escape:
              return 0 !== s.comboboxState ? void 0 : (e.preventDefault(), s.optionsElement && !s.optionsPropsRef.current.static && e.stopPropagation(), 0 === s.mode && null === s.value && O(), f.closeCombobox());
            case ea.Keys.Tab:
              if (0 !== s.comboboxState) return;
              0 === s.mode && 1 !== s.activationTrigger && f.selectActiveOption(), f.closeCombobox()
          }
        }),
        L = (0, I.useEvent)(e => {
          null == v || v(e), 0 === s.mode && "" === e.target.value && O(), f.openCombobox()
        }),
        A = (0, I.useEvent)(e => {
          var t, n, r;
          let o = null != (t = e.relatedTarget) ? t : J.find(t => t !== e.currentTarget);
          if (!(null != (n = s.optionsElement) && n.contains(o)) && !(null != (r = s.buttonElement) && r.contains(o)) && 0 === s.comboboxState) return e.preventDefault(), 0 === s.mode && null === s.value && O(), f.closeCombobox()
        }),
        D = (0, I.useEvent)(e => {
          var t, n, r;
          let o = null != (t = e.relatedTarget) ? t : J.find(t => t !== e.currentTarget);
          null != (n = s.buttonElement) && n.contains(o) || null != (r = s.optionsElement) && r.contains(o) || s.disabled || s.immediate && 0 !== s.comboboxState && T.microTask(() => {
            (0, d.flushSync)(() => f.openCombobox()), f.setActivationTrigger(1)
          })
        }),
        N = (0, eu.useLabelledBy)(),
        _ = (0, es.useDescribedBy)(),
        {
          isFocused: H,
          focusProps: W
        } = (0, a.useFocusRing)({
          autoFocus: b
        }),
        {
          isHovered: $,
          hoverProps: z
        } = (0, u.useHover)({
          isDisabled: x
        }),
        V = (0, c.useMemo)(() => ({
          open: 0 === s.comboboxState,
          disabled: x,
          hover: $,
          focus: H,
          autofocus: b
        }), [s, $, H, b, x]),
        U = (0, el.mergeProps)({
          ref: S,
          id: h,
          role: "combobox",
          type: y,
          "aria-controls": null == (n = s.optionsElement) ? void 0 : n.id,
          "aria-expanded": 0 === s.comboboxState,
          "aria-activedescendant": null === s.activeOptionIndex ? void 0 : s.virtual ? null == (r = s.options.find(e => !e.dataRef.current.disabled && s.compare(e.dataRef.current.value, s.virtual.options[s.activeOptionIndex]))) ? void 0 : r.id : null == (o = s.options[s.activeOptionIndex]) ? void 0 : o.id,
          "aria-labelledby": N,
          "aria-describedby": _,
          "aria-autocomplete": "list",
          defaultValue: null != (l = null != (i = e.defaultValue) ? i : void 0 !== s.defaultValue ? null == g ? void 0 : g(s.defaultValue) : null) ? l : s.defaultValue,
          disabled: x || void 0,
          autoFocus: b,
          onCompositionStart: M,
          onCompositionEnd: F,
          onKeyDown: P,
          onChange: L,
          onFocus: D,
          onBlur: A
        }, W, z);
      return (0, el.useRender)()({
        ourProps: U,
        theirProps: E,
        slot: V,
        defaultTag: "input",
        name: "Combobox.Input"
      })
    }),
    eF = eu.Label,
    eI = (0, el.forwardRefWithAs)(function(e, t) {
      var n, r, o;
      let i = (0, c.useId)(),
        {
          id: l = `headlessui-combobox-options-${i}`,
          hold: s = !1,
          anchor: a,
          portal: u = !1,
          modal: d = !0,
          transition: f = !1,
          ...p
        } = e,
        m = eS("Combobox.Options"),
        h = eb("Combobox.Options"),
        v = (0, q.useResolvedAnchor)(a);
      v && (u = !0);
      let [g, x] = (0, q.useFloatingPanel)(v), [b, y] = (0, c.useState)(null), E = (0, q.useFloatingPanelProps)(), w = (0, B.useSyncRefs)(t, v ? g : null, h.setOptionsElement, y), S = (0, j.useOwnerDocument)(m.optionsElement), C = (0, Q.useOpenClosed)(), [T, O] = (0, z.useTransition)(f, b, null !== C ? (C & Q.State.Open) === Q.State.Open : 0 === m.comboboxState);
      (0, D.useOnDisappear)(T, m.inputElement, h.closeCombobox);
      let R = !m.__demoMode && d && 0 === m.comboboxState;
      (0, W.useScrollLock)(R, S);
      let M = !m.__demoMode && d && 0 === m.comboboxState;
      (0, P.useInertOthers)(M, {
        allowed: (0, c.useCallback)(() => [m.inputElement, m.buttonElement, m.optionsElement], [m.inputElement, m.buttonElement, m.optionsElement])
      }), (0, L.useIsoMorphicEffect)(() => {
        var t;
        m.optionsPropsRef.current.static = null != (t = e.static) && t
      }, [m.optionsPropsRef, e.static]), (0, L.useIsoMorphicEffect)(() => {
        m.optionsPropsRef.current.hold = s
      }, [m.optionsPropsRef, s]), (0, V.useTreeWalker)(0 === m.comboboxState, {
        container: m.optionsElement,
        accept: e => "option" === e.getAttribute("role") ? NodeFilter.FILTER_REJECT : e.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT,
        walk(e) {
          e.setAttribute("role", "none")
        }
      });
      let k = (0, eu.useLabelledBy)([null == (n = m.buttonElement) ? void 0 : n.id]),
        A = (0, c.useMemo)(() => ({
          open: 0 === m.comboboxState,
          option: void 0
        }), [m.comboboxState]),
        N = (0, I.useEvent)(() => {
          h.setActivationTrigger(0)
        }),
        _ = (0, I.useEvent)(e => {
          e.preventDefault(), h.setActivationTrigger(0)
        }),
        H = (0, el.mergeProps)(v ? E() : {}, {
          "aria-labelledby": k,
          role: "listbox",
          "aria-multiselectable": 1 === m.mode || void 0,
          id: l,
          ref: w,
          style: {
            ...p.style,
            ...x,
            "--input-width": (0, F.useElementSize)(m.inputElement, !0).width,
            "--button-width": (0, F.useElementSize)(m.buttonElement, !0).width
          },
          onWheel: 0 === m.activationTrigger ? void 0 : N,
          onMouseDown: _,
          ...(0, z.transitionDataAttributes)(O)
        }),
        $ = T && 1 === m.comboboxState,
        K = (0, Y.useFrozenData)($, null == (r = m.virtual) ? void 0 : r.options),
        U = (0, Y.useFrozenData)($, m.value),
        G = (0, I.useEvent)(e => m.compare(U, e));
      if (m.virtual) {
        if (void 0 === K) throw Error("Missing `options` in virtual mode");
        Object.assign(p, {
          children: c.default.createElement(ew.Provider, {
            value: K !== m.virtual.options ? {
              ...m,
              virtual: {
                ...m.virtual,
                options: K
              }
            } : m
          }, c.default.createElement(eE, {
            slot: A
          }, p.children))
        })
      }
      let X = (0, el.useRender)();
      return c.default.createElement(ed.Portal, {
        enabled: !!u && (e.static || T)
      }, c.default.createElement(ew.Provider, {
        value: 1 === m.mode ? m : {
          ...m,
          isSelected: G
        }
      }, X({
        ourProps: H,
        theirProps: {
          ...p,
          children: c.default.createElement(Y.Frozen, {
            freeze: $
          }, "function" == typeof p.children ? null == (o = p.children) ? void 0 : o.call(p, A) : p.children)
        },
        slot: A,
        defaultTag: "div",
        features: eO,
        visible: T,
        name: "Combobox.Options"
      })))
    }),
    eP = (0, el.forwardRefWithAs)(function(e, t) {
      var n, r, o, i;
      let l = eS("Combobox.Option"),
        s = eb("Combobox.Option"),
        a = (0, c.useId)(),
        {
          id: u = `headlessui-combobox-option-${a}`,
          value: d,
          disabled: f = null != (o = null == (r = null == (n = l.virtual) ? void 0 : n.disabled) ? void 0 : r.call(n, d)) && o,
          order: p = null,
          ...m
        } = e,
        h = _(l.inputElement),
        v = l.virtual ? l.activeOptionIndex === l.calculateIndex(d) : null !== l.activeOptionIndex && (null == (i = l.options[l.activeOptionIndex]) ? void 0 : i.id) === u,
        g = l.isSelected(d),
        x = (0, c.useRef)(null),
        b = (0, A.useLatestValue)({
          disabled: f,
          value: d,
          domRef: x,
          order: p
        }),
        y = (0, c.useContext)(ey),
        E = (0, B.useSyncRefs)(t, x, y ? y.measureElement : null),
        w = (0, I.useEvent)(() => {
          s.setIsTyping(!1), s.onChange(d)
        });
      (0, L.useIsoMorphicEffect)(() => s.registerOption(u, b), [b, u]);
      let S = (0, c.useRef)(!(l.virtual || l.__demoMode));
      (0, L.useIsoMorphicEffect)(() => {
        if (!l.virtual && !l.__demoMode) return (0, er.disposables)().requestAnimationFrame(() => {
          S.current = !0
        })
      }, [l.virtual, l.__demoMode]), (0, L.useIsoMorphicEffect)(() => {
        if (S.current && 0 === l.comboboxState && v && 0 !== l.activationTrigger) return (0, er.disposables)().requestAnimationFrame(() => {
          var e, t;
          null == (t = null == (e = x.current) ? void 0 : e.scrollIntoView) || t.call(e, {
            block: "nearest"
          })
        })
      }, [x, v, l.comboboxState, l.activationTrigger, l.activeOptionIndex]);
      let C = (0, I.useEvent)(e => {
          e.preventDefault(), e.button === ec.Left && (f || (w(), (0, ei.isMobile)() || requestAnimationFrame(() => h()), 0 === l.mode && s.closeCombobox()))
        }),
        T = (0, I.useEvent)(() => {
          if (f) return s.goToOption(en.Focus.Nothing);
          let e = l.calculateIndex(d);
          s.goToOption(en.Focus.Specific, e)
        }),
        O = (0, $.useTrackedPointer)(),
        R = (0, I.useEvent)(e => O.update(e)),
        M = (0, I.useEvent)(e => {
          if (!O.wasMoved(e) || f || v) return;
          let t = l.calculateIndex(d);
          s.goToOption(en.Focus.Specific, t, 0)
        }),
        k = (0, I.useEvent)(e => {
          O.wasMoved(e) && (f || v && (l.optionsPropsRef.current.hold || s.goToOption(en.Focus.Nothing)))
        }),
        F = (0, c.useMemo)(() => ({
          active: v,
          focus: v,
          selected: g,
          disabled: f
        }), [v, g, f]);
      return (0, el.useRender)()({
        ourProps: {
          id: u,
          ref: E,
          role: "option",
          tabIndex: !0 === f ? void 0 : -1,
          "aria-disabled": !0 === f || void 0,
          "aria-selected": g,
          disabled: void 0,
          onMouseDown: C,
          onFocus: T,
          onPointerEnter: R,
          onMouseEnter: R,
          onPointerMove: M,
          onMouseMove: M,
          onPointerLeave: k,
          onMouseLeave: k
        },
        theirProps: m,
        slot: F,
        defaultTag: "div",
        name: "Combobox.Option"
      })
    }),
    eL = Object.assign(eR, {
      Input: ek,
      Button: eM,
      Label: eF,
      Options: eI,
      Option: eP
    });
  var eA = e.i(7670),
    eD = e.i(5550),
    eN = e.i(22016),
    ej = e.i(18566),
    e_ = e.i(14329);
  let eH = e => {
      let t, n, r = (0, s.c)(3);
      return r[0] === Symbol.for("react.memo_cache_sentinel") ? (t = (0, l.jsx)("path", {
        d: "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
      }), r[0] = t) : t = r[0], r[1] !== e ? (n = (0, l.jsx)("svg", {
        viewBox: "0 0 16 16",
        fill: "currentColor",
        ...e,
        children: t
      }), r[1] = e, r[2] = n) : n = r[2], n
    },
    eW = e => {
      let t, n, r, o = (0, s.c)(4);
      return o[0] === Symbol.for("react.memo_cache_sentinel") ? (t = (0, l.jsx)("circle", {
        className: "x:opacity-25",
        cx: 12,
        cy: 12,
        r: 10,
        strokeWidth: 4
      }), n = (0, l.jsx)("path", {
        className: "x:opacity-75",
        fill: "currentColor",
        stroke: "none",
        d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      }), o[0] = t, o[1] = n) : (t = o[0], n = o[1]), o[2] !== e ? (r = (0, l.jsxs)("svg", {
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
        ...e,
        children: [t, n]
      }), o[2] = e, o[3] = r) : r = o[3], r
    };
  async function eB() {
    window.pagefind = await import((0, eD.addBasePath)("/_pagefind/pagefind.js")), await window.pagefind.options({
      baseUrl: "/"
    })
  }
  let e$ = new Set(["INPUT", "SELECT", "BUTTON", "TEXTAREA"]);
  l.Fragment;
  let ez = e => {
      let t, n, r, o, i, a, u, d, f, p, m, h, v, g, x, b, y, E, w, S, C, T, O, R, M, k, F, I = (0, s.c)(60);
      I[0] !== e ? ({
        className: t,
        emptyResult: i,
        errorText: a,
        loading: u,
        placeholder: d,
        searchOptions: o,
        onSearch: n,
        ...r
      } = e, I[0] = e, I[1] = t, I[2] = n, I[3] = r, I[4] = o, I[5] = i, I[6] = a, I[7] = u, I[8] = d) : (t = I[1], n = I[2], r = I[3], o = I[4], i = I[5], a = I[6], u = I[7], d = I[8]);
      let P = void 0 === i ? "No results found." : i,
        L = void 0 === a ? "Failed to load search index." : a,
        A = void 0 === u ? "Loading…" : u,
        D = void 0 === d ? "Search documentation…" : d,
        [N, j] = (0, c.useState)(!0),
        [_, H] = (0, c.useState)("");
      I[9] === Symbol.for("react.memo_cache_sentinel") ? (f = [], I[9] = f) : f = I[9];
      let [W, B] = (0, c.useState)(f), [$, z] = (0, c.useState)(""), V = (0, c.useDeferredValue)($);
      I[10] !== V || I[11] !== o ? (p = () => {
        (async e => {
          if (!e) {
            B([]), H("");
            return
          }
          if (j(!0), !window.pagefind) try {
            await eB()
          } catch (e) {
            H(e instanceof Error ? `${e.constructor.name}: ${e.message}` : String(e)), j(!1);
            return
          }
          let t = await window.pagefind.debouncedSearch(e, o);
          if (!t) return;
          let n = await Promise.all(t.results.map(eK));
          j(!1), H(""), B(n.map(eq))
        })(V)
      }, I[10] = V, I[11] = o, I[12] = p) : p = I[12], I[13] !== V ? (m = [V], I[13] = V, I[14] = m) : m = I[14], (0, c.useEffect)(p, m);
      let K = (0, ej.useRouter)(),
        [U, q] = (0, c.useState)(!1),
        G = (0, e_.useMounted)(),
        Y = (0, c.useRef)(null);
      I[15] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
        let e = function(e) {
          let t = document.activeElement;
          !t || e$.has(t.tagName) || t.isContentEditable || ("/" === e.key || "k" === e.key && !e.shiftKey && (navigator.userAgent.includes("Mac") ? e.metaKey : e.ctrlKey)) && (e.preventDefault(), Y.current.focus({
            preventScroll: !0
          }))
        };
        return window.addEventListener("keydown", e), () => {
          window.removeEventListener("keydown", e)
        }
      }, v = [], I[15] = h, I[16] = v) : (h = I[15], v = I[16]), (0, c.useEffect)(h, v);
      let X = (!G || U) && "x:invisible x:opacity-0";
      I[17] !== X ? (g = (0, eA.default)("x:absolute x:my-1.5 x:select-none x:pointer-events-none x:end-1.5 x:transition-all", "x:h-5 x:rounded x:bg-nextra-bg x:px-1.5 x:font-mono x:text-[11px] x:font-medium x:text-gray-600 x:dark:text-gray-400", "x:border nextra-border", "x:contrast-more:text-current", "x:items-center x:gap-1 x:flex", "x:max-sm:hidden not-prose", X), I[17] = X, I[18] = g) : g = I[18], I[19] !== G ? (x = G && navigator.userAgent.includes("Mac") ? (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsx)("span", {
          className: "x:text-xs",
          children: "⌘"
        }), "K"]
      }) : "CTRL K", I[19] = G, I[20] = x) : x = I[20], I[21] !== g || I[22] !== x ? (b = (0, l.jsx)("kbd", {
        className: g,
        children: x
      }), I[21] = g, I[22] = x, I[23] = b) : b = I[23];
      let Q = b;
      I[24] === Symbol.for("react.memo_cache_sentinel") ? (y = e => {
        q("focus" === e.type)
      }, I[24] = y) : y = I[24];
      let Z = y;
      I[25] !== n ? (E = e => {
        let {
          value: t
        } = e.currentTarget;
        z(t), n?.(t)
      }, I[25] = n, I[26] = E) : E = I[26];
      let J = E;
      I[27] !== K ? (w = e => {
        if (!e) return;
        Y.current.blur();
        let [t, n] = e.url.split("#");
        location.pathname === t ? location.href = `#${n}` : K.push(e.url), z("")
      }, I[27] = K, I[28] = w) : w = I[28];
      let ee = w;
      return I[29] !== t ? (S = (0, eA.default)("nextra-search", "x:relative x:flex x:items-center", "x:text-gray-900 x:dark:text-gray-300", "x:contrast-more:text-gray-800 x:contrast-more:dark:text-gray-300", t), I[29] = t, I[30] = S) : S = I[30], I[31] !== J || I[32] !== D || I[33] !== r || I[34] !== $ ? (C = (0, l.jsx)(ek, {
        spellCheck: !1,
        autoComplete: "off",
        type: "search",
        ...r,
        ref: Y,
        className: eG,
        onChange: J,
        onFocus: Z,
        onBlur: Z,
        value: $,
        placeholder: D
      }), I[31] = J, I[32] = D, I[33] = r, I[34] = $, I[35] = C) : C = I[35], I[36] !== Q || I[37] !== S || I[38] !== C ? (T = (0, l.jsxs)("div", {
        className: S,
        children: [C, Q]
      }), I[36] = Q, I[37] = S, I[38] = C, I[39] = T) : T = I[39], I[40] === Symbol.for("react.memo_cache_sentinel") ? (O = {
        to: "top end",
        gap: 10,
        padding: 16
      }, I[40] = O) : O = I[40], I[41] !== _ || I[42] !== N || I[43] !== W ? (R = (0, eA.default)("nextra-search-results", "nextra-scrollbar x:max-md:h-full", "x:border x:border-gray-200 x:text-gray-100 x:dark:border-neutral-800", "x:z-30 x:rounded-xl x:py-2.5 x:shadow-xl", "x:contrast-more:border x:contrast-more:border-gray-900 x:contrast-more:dark:border-gray-50", "x:backdrop-blur-md x:bg-nextra-bg/70", "x:motion-reduce:transition-none", "x:origin-top x:transition x:duration-200 x:ease-out x:data-closed:scale-95 x:data-closed:opacity-0 x:empty:invisible", _ || N || !W.length ? ["x:md:min-h-28 x:grow x:flex x:justify-center x:text-sm x:gap-2 x:px-8", _ ? "x:text-red-500 x:items-start" : "x:text-gray-400 x:items-center"] : "x:md:max-h-[min(calc(100vh-5rem),400px)]!", "x:w-full x:md:w-[576px]"), I[41] = _, I[42] = N, I[43] = W, I[44] = R) : R = I[44], I[45] !== V || I[46] !== P || I[47] !== _ || I[48] !== L || I[49] !== N || I[50] !== A || I[51] !== W ? (M = _ ? (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsx)(eH, {
          height: "1.25em",
          className: "x:shrink-0"
        }), (0, l.jsxs)("div", {
          className: "x:grid",
          children: [(0, l.jsx)("b", {
            className: "x:mb-2",
            children: L
          }), _]
        })]
      }) : N ? (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsx)(eW, {
          height: "20",
          className: "x:shrink-0 x:animate-spin"
        }), A]
      }) : W.length ? W.map(eY) : V && P, I[45] = V, I[46] = P, I[47] = _, I[48] = L, I[49] = N, I[50] = A, I[51] = W, I[52] = M) : M = I[52], I[53] !== R || I[54] !== M ? (k = (0, l.jsx)(eI, {
        transition: !0,
        anchor: O,
        className: R,
        children: M
      }), I[53] = R, I[54] = M, I[55] = k) : k = I[55], I[56] !== ee || I[57] !== T || I[58] !== k ? (F = (0, l.jsxs)(eL, {
        onChange: ee,
        children: [T, k]
      }), I[56] = ee, I[57] = T, I[58] = k, I[59] = F) : F = I[59], F
    },
    eV = e => {
      let t, n, r, o, i = (0, s.c)(8),
        {
          data: a
        } = e;
      return i[0] === Symbol.for("react.memo_cache_sentinel") ? (t = (0, eA.default)("x:mx-2.5 x:mb-2 x:not-first:mt-6 x:select-none x:border-b x:border-black/10 x:px-2.5 x:pb-1.5 x:text-xs x:font-semibold x:uppercase x:text-gray-600 x:dark:border-white/20 x:dark:text-gray-300", "x:contrast-more:border-gray-600 x:contrast-more:text-gray-900 x:contrast-more:dark:border-gray-50 x:contrast-more:dark:text-gray-50"), i[0] = t) : t = i[0], i[1] !== a.meta.title ? (n = (0, l.jsx)("div", {
        className: t,
        children: a.meta.title
      }), i[1] = a.meta.title, i[2] = n) : n = i[2], i[3] !== a.sub_results ? (r = a.sub_results.map(eQ), i[3] = a.sub_results, i[4] = r) : r = i[4], i[5] !== n || i[6] !== r ? (o = (0, l.jsxs)(l.Fragment, {
        children: [n, r]
      }), i[5] = n, i[6] = r, i[7] = o) : o = i[7], o
    };

  function eK(e) {
    return e.data()
  }

  function eU(e) {
    let t = e.url.replace(/\.html$/, "").replace(/\.html#/, "#");
    return {
      ...e,
      url: t
    }
  }

  function eq(e) {
    return {
      ...e,
      sub_results: e.sub_results.map(eU)
    }
  }

  function eG(e) {
    let {
      focus: t
    } = e;
    return (0, eA.default)("x:rounded-lg x:px-3 x:py-2 x:transition-all", "x:w-full x:md:w-64", "x:text-base x:leading-tight x:md:text-sm", t ? "x:bg-transparent x:nextra-focus" : "x:bg-black/[.05] x:dark:bg-gray-50/10", "x:placeholder:text-gray-600 x:dark:placeholder:text-gray-400", "x:contrast-more:border x:contrast-more:border-current", "x:[&::-webkit-search-cancel-button]:appearance-none")
  }

  function eY(e) {
    return (0, l.jsx)(eV, {
      data: e
    }, e.url)
  }

  function eX(e) {
    let {
      focus: t
    } = e;
    return (0, eA.default)("x:mx-2.5 x:break-words x:rounded-md", "x:contrast-more:border", t ? "x:text-primary-600 x:contrast-more:border-current x:bg-primary-500/10" : "x:text-gray-800 x:dark:text-gray-300 x:contrast-more:border-transparent", "x:block x:scroll-m-12 x:px-2.5 x:py-2")
  }

  function eQ(e) {
    return (0, l.jsxs)(eP, {
      as: eN.default,
      value: e,
      href: e.url,
      className: eX,
      children: [(0, l.jsx)("div", {
        className: "x:text-base x:font-semibold x:leading-5",
        children: e.title
      }), (0, l.jsx)("div", {
        className: (0, eA.default)("x:mt-1 x:text-sm x:leading-[1.35rem] x:text-gray-600 x:dark:text-gray-400 x:contrast-more:dark:text-gray-50", "x:[&_mark]:bg-primary-600/80 x:[&_mark]:text-white"),
        dangerouslySetInnerHTML: {
          __html: e.excerpt
        }
      })]
    }, e.url)
  }
  e.s(["Search", () => ez, "importPagefind", () => eB], 98091)
}]);
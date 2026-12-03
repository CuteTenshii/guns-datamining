(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 33525, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "warnOnce", {
    enumerable: !0,
    get: function() {
      return n
    }
  });
  let n = e => {}
}, 98183, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    assign: function() {
      return s
    },
    searchParamsToUrlQuery: function() {
      return a
    },
    urlQueryToSearchParams: function() {
      return u
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });

  function a(e) {
    let t = {};
    for (let [r, n] of e.entries()) {
      let e = t[r];
      void 0 === e ? t[r] = n : Array.isArray(e) ? e.push(n) : t[r] = [e, n]
    }
    return t
  }

  function i(e) {
    return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
  }

  function u(e) {
    let t = new URLSearchParams;
    for (let [r, n] of Object.entries(e))
      if (Array.isArray(n))
        for (let e of n) t.append(r, i(e));
      else t.set(r, i(n));
    return t
  }

  function s(e, ...t) {
    for (let r of t) {
      for (let t of r.keys()) e.delete(t);
      for (let [t, n] of r.entries()) e.append(t, n)
    }
    return e
  }
}, 95057, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    formatUrl: function() {
      return u
    },
    formatWithValidation: function() {
      return l
    },
    urlObjectKeys: function() {
      return s
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  let a = e.r(90809)._(e.r(98183)),
    i = /https?|ftp|gopher|file/;

  function u(e) {
    let {
      auth: t,
      hostname: r
    } = e, n = e.protocol || "", o = e.pathname || "", u = e.hash || "", s = e.query || "", l = !1;
    t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? l = t + e.host : r && (l = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (l += ":" + e.port)), s && "object" == typeof s && (s = String(a.urlQueryToSearchParams(s)));
    let c = e.search || s && `?${s}` || "";
    return n && !n.endsWith(":") && (n += ":"), e.slashes || (!n || i.test(n)) && !1 !== l ? (l = "//" + (l || ""), o && "/" !== o[0] && (o = "/" + o)) : l || (l = ""), u && "#" !== u[0] && (u = "#" + u), c && "?" !== c[0] && (c = "?" + c), o = o.replace(/[?#]/g, encodeURIComponent), c = c.replace("#", "%23"), `${n}${l}${o}${c}${u}`
  }
  let s = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

  function l(e) {
    return u(e)
  }
}, 18581, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "useMergedRef", {
    enumerable: !0,
    get: function() {
      return o
    }
  });
  let n = e.r(71645);

  function o(e, t) {
    let r = (0, n.useRef)(null),
      o = (0, n.useRef)(null);
    return (0, n.useCallback)(n => {
      if (null === n) {
        let e = r.current;
        e && (r.current = null, e());
        let t = o.current;
        t && (o.current = null, t())
      } else e && (r.current = a(e, n)), t && (o.current = a(t, n))
    }, [e, t])
  }

  function a(e, t) {
    if ("function" != typeof e) return e.current = t, () => {
      e.current = null
    };
    {
      let r = e(t);
      return "function" == typeof r ? r : () => e(null)
    }
  }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default)
}, 18967, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    DecodeError: function() {
      return v
    },
    MiddlewareNotFoundError: function() {
      return I
    },
    MissingStaticPage: function() {
      return b
    },
    NormalizeError: function() {
      return g
    },
    PageNotFoundError: function() {
      return x
    },
    SP: function() {
      return h
    },
    ST: function() {
      return y
    },
    WEB_VITALS: function() {
      return a
    },
    execOnce: function() {
      return i
    },
    getDisplayName: function() {
      return d
    },
    getLocationOrigin: function() {
      return l
    },
    getURL: function() {
      return c
    },
    isAbsoluteUrl: function() {
      return s
    },
    isResSent: function() {
      return f
    },
    loadGetInitialProps: function() {
      return m
    },
    normalizeRepeatedSlashes: function() {
      return p
    },
    stringifyError: function() {
      return E
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  let a = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];

  function i(e) {
    let t, r = !1;
    return (...n) => (r || (r = !0, t = e(...n)), t)
  }
  let u = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
    s = e => u.test(e);

  function l() {
    let {
      protocol: e,
      hostname: t,
      port: r
    } = window.location;
    return `${e}//${t}${r?":"+r:""}`
  }

  function c() {
    let {
      href: e
    } = window.location, t = l();
    return e.substring(t.length)
  }

  function d(e) {
    return "string" == typeof e ? e : e.displayName || e.name || "Unknown"
  }

  function f(e) {
    return e.finished || e.headersSent
  }

  function p(e) {
    let t = e.split("?");
    return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
  }
  async function m(e, t) {
    let r = t.res || t.ctx && t.ctx.res;
    if (!e.getInitialProps) return t.ctx && t.Component ? {
      pageProps: await m(t.Component, t.ctx)
    } : {};
    let n = await e.getInitialProps(t);
    if (r && f(r)) return n;
    if (!n) throw Object.defineProperty(Error(`"${d(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`), "__NEXT_ERROR_CODE", {
      value: "E394",
      enumerable: !1,
      configurable: !0
    });
    return n
  }
  let h = "u" > typeof performance,
    y = h && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
  class v extends Error {}
  class g extends Error {}
  class x extends Error {
    constructor(e) {
      super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e}`
    }
  }
  class b extends Error {
    constructor(e, t) {
      super(), this.message = `Failed to load static file for page: ${e} ${t}`
    }
  }
  class I extends Error {
    constructor() {
      super(), this.code = "ENOENT", this.message = "Cannot find the middleware module"
    }
  }

  function E(e) {
    return JSON.stringify({
      message: e.message,
      stack: e.stack
    })
  }
}, 73668, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "isLocalURL", {
    enumerable: !0,
    get: function() {
      return a
    }
  });
  let n = e.r(18967),
    o = e.r(52817);

  function a(e) {
    if (!(0, n.isAbsoluteUrl)(e)) return !0;
    try {
      let t = (0, n.getLocationOrigin)(),
        r = new URL(e, t);
      return r.origin === t && (0, o.hasBasePath)(r.pathname)
    } catch (e) {
      return !1
    }
  }
}, 84508, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "errorOnce", {
    enumerable: !0,
    get: function() {
      return n
    }
  });
  let n = e => {}
}, 22016, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    default: function() {
      return v
    },
    useLinkStatus: function() {
      return x
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  let a = e.r(90809),
    i = e.r(43476),
    u = a._(e.r(71645)),
    s = e.r(95057),
    l = e.r(8372),
    c = e.r(18581),
    d = e.r(18967),
    f = e.r(5550);
  e.r(33525);
  let p = e.r(91949),
    m = e.r(73668),
    h = e.r(9396);

  function y(e) {
    return "string" == typeof e ? e : (0, s.formatUrl)(e)
  }

  function v(t) {
    var r;
    let n, o, a, [s, v] = (0, u.useOptimistic)(p.IDLE_LINK_STATUS),
      x = (0, u.useRef)(null),
      {
        href: b,
        as: I,
        children: E,
        prefetch: S = null,
        passHref: P,
        replace: _,
        shallow: R,
        scroll: M,
        onClick: O,
        onMouseEnter: w,
        onTouchStart: T,
        legacyBehavior: j = !1,
        onNavigate: C,
        ref: k,
        unstable_dynamicOnHover: F,
        ...A
      } = t;
    n = E, j && ("string" == typeof n || "number" == typeof n) && (n = (0, i.jsx)("a", {
      children: n
    }));
    let L = u.default.useContext(l.AppRouterContext),
      N = !1 !== S,
      D = !1 !== S ? null === (r = S) || "auto" === r ? h.FetchStrategy.PPR : h.FetchStrategy.Full : h.FetchStrategy.PPR,
      {
        href: K,
        as: U
      } = u.default.useMemo(() => {
        let e = y(b);
        return {
          href: e,
          as: I ? y(I) : e
        }
      }, [b, I]);
    if (j) {
      if (n?.$$typeof === Symbol.for("react.lazy")) throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
        value: "E863",
        enumerable: !1,
        configurable: !0
      });
      o = u.default.Children.only(n)
    }
    let $ = j ? o && "object" == typeof o && o.ref : k,
      B = u.default.useCallback(e => (null !== L && (x.current = (0, p.mountLinkInstance)(e, K, L, D, N, v)), () => {
        x.current && ((0, p.unmountLinkForCurrentNavigation)(x.current), x.current = null), (0, p.unmountPrefetchableInstance)(e)
      }), [N, K, L, D, v]),
      W = {
        ref: (0, c.useMergedRef)(B, $),
        onClick(t) {
          j || "function" != typeof O || O(t), j && o.props && "function" == typeof o.props.onClick && o.props.onClick(t), !L || t.defaultPrevented || function(t, r, n, o, a, i, s) {
            if ("u" > typeof window) {
              let l, {
                nodeName: c
              } = t.currentTarget;
              if ("A" === c.toUpperCase() && ((l = t.currentTarget.getAttribute("target")) && "_self" !== l || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download")) return;
              if (!(0, m.isLocalURL)(r)) {
                a && (t.preventDefault(), location.replace(r));
                return
              }
              if (t.preventDefault(), s) {
                let e = !1;
                if (s({
                    preventDefault: () => {
                      e = !0
                    }
                  }), e) return
              }
              let {
                dispatchNavigateAction: d
              } = e.r(99781);
              u.default.startTransition(() => {
                d(n || r, a ? "replace" : "push", i ?? !0, o.current)
              })
            }
          }(t, K, U, x, _, M, C)
        },
        onMouseEnter(e) {
          j || "function" != typeof w || w(e), j && o.props && "function" == typeof o.props.onMouseEnter && o.props.onMouseEnter(e), L && N && (0, p.onNavigationIntent)(e.currentTarget, !0 === F)
        },
        onTouchStart: function(e) {
          j || "function" != typeof T || T(e), j && o.props && "function" == typeof o.props.onTouchStart && o.props.onTouchStart(e), L && N && (0, p.onNavigationIntent)(e.currentTarget, !0 === F)
        }
      };
    return (0, d.isAbsoluteUrl)(U) ? W.href = U : j && !P && ("a" !== o.type || "href" in o.props) || (W.href = (0, f.addBasePath)(U)), a = j ? u.default.cloneElement(o, W) : (0, i.jsx)("a", {
      ...A,
      ...W,
      children: n
    }), (0, i.jsx)(g.Provider, {
      value: s,
      children: a
    })
  }
  e.r(84508);
  let g = (0, u.createContext)(p.IDLE_LINK_STATUS),
    x = () => (0, u.useContext)(g);
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default)
}, 6344, e => {
  "use strict";
  var t = e.i(43476),
    r = e.i(81933),
    n = e.i(18566),
    o = e.i(68386);
  let a = e => {
    let a, i, u, s, l, c = (0, r.c)(15),
      {
        date: d,
        children: f,
        locale: p
      } = e,
      m = void 0 === f ? "Last updated on" : f,
      h = void 0 === p ? "en" : p,
      {
        i18n: y
      } = (0, o.useThemeConfig)(),
      v = (0, n.usePathname)();
    if (!d) return null;
    c[0] !== y.length || c[1] !== h || c[2] !== v ? (a = y.length ? v.split("/", 2)[1] : h, c[0] = y.length, c[1] = h, c[2] = v, c[3] = a) : a = c[3];
    let g = a;
    return c[4] !== d ? (i = d.toISOString(), c[4] = d, c[5] = i) : i = c[5], c[6] !== d || c[7] !== g ? (u = d.toLocaleDateString(g, {
      day: "numeric",
      month: "long",
      year: "numeric"
    }), c[6] = d, c[7] = g, c[8] = u) : u = c[8], c[9] !== i || c[10] !== u ? (s = (0, t.jsx)("time", {
      dateTime: i,
      suppressHydrationWarning: !0,
      children: u
    }), c[9] = i, c[10] = u, c[11] = s) : s = c[11], c[12] !== m || c[13] !== s ? (l = (0, t.jsxs)(t.Fragment, {
      children: [m, " ", s]
    }), c[12] = m, c[13] = s, c[14] = l) : l = c[14], l
  };
  e.s(["LastUpdated", () => a])
}, 43634, e => {
  "use strict";
  let t, r, n;
  var o = e.i(43476),
    a = e.i(81933),
    i = e.i(29427),
    u = e.i(71330),
    s = e.i(71645),
    l = e.i(74080),
    c = e.i(94487),
    d = e.i(14379),
    f = e.i(46725),
    p = e.i(92704),
    m = e.i(14189),
    h = e.i(84653),
    y = e.i(35696),
    v = e.i(77891),
    g = e.i(52744),
    x = e.i(5083),
    b = e.i(44279),
    I = e.i(1852),
    E = e.i(94316),
    S = e.i(49578),
    P = e.i(71616),
    _ = e.i(83733),
    R = e.i(40143),
    M = e.i(19751),
    O = e.i(33137),
    w = e.i(33538),
    T = e.i(65659),
    j = e.i(44508),
    C = e.i(52265),
    k = e.i(97701),
    F = e.i(20),
    A = e.i(35889),
    L = e.i(98348),
    N = e.i(22678),
    D = e.i(35307),
    K = ((t = K || {})[t.Open = 0] = "Open", t[t.Closed = 1] = "Closed", t),
    U = ((r = U || {})[r.Pointer = 0] = "Pointer", r[r.Other = 1] = "Other", r),
    $ = ((n = $ || {})[n.OpenMenu = 0] = "OpenMenu", n[n.CloseMenu = 1] = "CloseMenu", n[n.GoToItem = 2] = "GoToItem", n[n.Search = 3] = "Search", n[n.ClearSearch = 4] = "ClearSearch", n[n.RegisterItem = 5] = "RegisterItem", n[n.UnregisterItem = 6] = "UnregisterItem", n[n.SetButtonElement = 7] = "SetButtonElement", n[n.SetItemsElement = 8] = "SetItemsElement", n);

  function B(e, t = e => e) {
    let r = null !== e.activeItemIndex ? e.items[e.activeItemIndex] : null,
      n = (0, C.sortByDomNode)(t(e.items.slice()), e => e.dataRef.current.domRef.current),
      o = r ? n.indexOf(r) : null;
    return -1 === o && (o = null), {
      items: n,
      activeItemIndex: o
    }
  }
  let W = {
      1: e => 1 === e.menuState ? e : {
        ...e,
        activeItemIndex: null,
        menuState: 1
      },
      0: e => 0 === e.menuState ? e : {
        ...e,
        __demoMode: !1,
        menuState: 0
      },
      2: (e, t) => {
        var r, n, o, a, i;
        if (1 === e.menuState) return e;
        let u = {
          ...e,
          searchQuery: "",
          activationTrigger: null != (r = t.trigger) ? r : 1,
          __demoMode: !1
        };
        if (t.focus === T.Focus.Nothing) return {
          ...u,
          activeItemIndex: null
        };
        if (t.focus === T.Focus.Specific) return {
          ...u,
          activeItemIndex: e.items.findIndex(e => e.id === t.id)
        };
        if (t.focus === T.Focus.Previous) {
          let r = e.activeItemIndex;
          if (null !== r) {
            let a = e.items[r].dataRef.current.domRef,
              i = (0, T.calculateActiveIndex)(t, {
                resolveItems: () => e.items,
                resolveActiveIndex: () => e.activeItemIndex,
                resolveId: e => e.id,
                resolveDisabled: e => e.dataRef.current.disabled
              });
            if (null !== i) {
              let t = e.items[i].dataRef.current.domRef;
              if ((null == (n = a.current) ? void 0 : n.previousElementSibling) === t.current || (null == (o = t.current) ? void 0 : o.previousElementSibling) === null) return {
                ...u,
                activeItemIndex: i
              }
            }
          }
        } else if (t.focus === T.Focus.Next) {
          let r = e.activeItemIndex;
          if (null !== r) {
            let n = e.items[r].dataRef.current.domRef,
              o = (0, T.calculateActiveIndex)(t, {
                resolveItems: () => e.items,
                resolveActiveIndex: () => e.activeItemIndex,
                resolveId: e => e.id,
                resolveDisabled: e => e.dataRef.current.disabled
              });
            if (null !== o) {
              let t = e.items[o].dataRef.current.domRef;
              if ((null == (a = n.current) ? void 0 : a.nextElementSibling) === t.current || (null == (i = t.current) ? void 0 : i.nextElementSibling) === null) return {
                ...u,
                activeItemIndex: o
              }
            }
          }
        }
        let s = B(e),
          l = (0, T.calculateActiveIndex)(t, {
            resolveItems: () => s.items,
            resolveActiveIndex: () => s.activeItemIndex,
            resolveId: e => e.id,
            resolveDisabled: e => e.dataRef.current.disabled
          });
        return {
          ...u,
          ...s,
          activeItemIndex: l
        }
      },
      3: (e, t) => {
        let r = +("" === e.searchQuery),
          n = e.searchQuery + t.value.toLowerCase(),
          o = (null !== e.activeItemIndex ? e.items.slice(e.activeItemIndex + r).concat(e.items.slice(0, e.activeItemIndex + r)) : e.items).find(e => {
            var t;
            return (null == (t = e.dataRef.current.textValue) ? void 0 : t.startsWith(n)) && !e.dataRef.current.disabled
          }),
          a = o ? e.items.indexOf(o) : -1;
        return -1 === a || a === e.activeItemIndex ? {
          ...e,
          searchQuery: n
        } : {
          ...e,
          searchQuery: n,
          activeItemIndex: a,
          activationTrigger: 1
        }
      },
      4: e => "" === e.searchQuery ? e : {
        ...e,
        searchQuery: "",
        searchActiveItemIndex: null
      },
      5: (e, t) => {
        let r = B(e, e => [...e, {
          id: t.id,
          dataRef: t.dataRef
        }]);
        return {
          ...e,
          ...r
        }
      },
      6: (e, t) => {
        let r = B(e, e => {
          let r = e.findIndex(e => e.id === t.id);
          return -1 !== r && e.splice(r, 1), e
        });
        return {
          ...e,
          ...r,
          activationTrigger: 1
        }
      },
      7: (e, t) => e.buttonElement === t.element ? e : {
        ...e,
        buttonElement: t.element
      },
      8: (e, t) => e.itemsElement === t.element ? e : {
        ...e,
        itemsElement: t.element
      }
    },
    H = (0, s.createContext)(null);

  function Q(e) {
    let t = (0, s.useContext)(H);
    if (null === t) {
      let t = Error(`<${e} /> is missing a parent <Menu /> component.`);
      throw Error.captureStackTrace && Error.captureStackTrace(t, Q), t
    }
    return t
  }

  function q(e, t) {
    return (0, k.match)(t.type, W, e, t)
  }
  H.displayName = "MenuContext";
  let z = s.Fragment,
    V = F.RenderFeatures.RenderStrategy | F.RenderFeatures.Static,
    J = s.Fragment,
    G = (0, F.forwardRefWithAs)(function(e, t) {
      let {
        __demoMode: r = !1,
        ...n
      } = e, o = (0, s.useReducer)(q, {
        __demoMode: r,
        menuState: +!r,
        buttonElement: null,
        itemsElement: null,
        items: [],
        searchQuery: "",
        activeItemIndex: null,
        activationTrigger: 1
      }), [{
        menuState: a,
        itemsElement: i,
        buttonElement: u
      }, l] = o, c = (0, E.useSyncRefs)(t);
      (0, g.useOutsideClick)(0 === a, [u, i], (e, t) => {
        l({
          type: 1
        }), (0, C.isFocusableElement)(t, C.FocusableMode.Loose) || (e.preventDefault(), null == u || u.focus())
      });
      let d = (0, m.useEvent)(() => {
          l({
            type: 1
          })
        }),
        f = (0, s.useMemo)(() => ({
          open: 0 === a,
          close: d
        }), [a, d]),
        p = (0, F.useRender)();
      return s.default.createElement(M.FloatingProvider, null, s.default.createElement(H.Provider, {
        value: o
      }, s.default.createElement(O.OpenClosedProvider, {
        value: (0, k.match)(a, {
          0: O.State.Open,
          1: O.State.Closed
        })
      }, p({
        ourProps: {
          ref: c
        },
        theirProps: n,
        slot: f,
        defaultTag: z,
        name: "Menu"
      }))))
    }),
    X = (0, F.forwardRefWithAs)(function(e, t) {
      var r;
      let n = (0, s.useId)(),
        {
          id: o = `headlessui-menu-button-${n}`,
          disabled: a = !1,
          autoFocus: d = !1,
          ...f
        } = e,
        [p, h] = Q("Menu.Button"),
        y = (0, M.useFloatingReferenceProps)(),
        v = (0, E.useSyncRefs)(t, (0, M.useFloatingReference)(), (0, m.useEvent)(e => h({
          type: 7,
          element: e
        }))),
        g = (0, m.useEvent)(e => {
          switch (e.key) {
            case L.Keys.Space:
            case L.Keys.Enter:
            case L.Keys.ArrowDown:
              e.preventDefault(), e.stopPropagation(), (0, l.flushSync)(() => h({
                type: 0
              })), h({
                type: 2,
                focus: T.Focus.First
              });
              break;
            case L.Keys.ArrowUp:
              e.preventDefault(), e.stopPropagation(), (0, l.flushSync)(() => h({
                type: 0
              })), h({
                type: 2,
                focus: T.Focus.Last
              })
          }
        }),
        x = (0, m.useEvent)(e => {
          e.key === L.Keys.Space && e.preventDefault()
        }),
        I = (0, m.useEvent)(e => {
          var t;
          if ((0, w.isDisabledReactIssue7711)(e.currentTarget)) return e.preventDefault();
          a || (0 === p.menuState ? ((0, l.flushSync)(() => h({
            type: 1
          })), null == (t = p.buttonElement) || t.focus({
            preventScroll: !0
          })) : (e.preventDefault(), h({
            type: 0
          })))
        }),
        {
          isFocusVisible: S,
          focusProps: P
        } = (0, i.useFocusRing)({
          autoFocus: d
        }),
        {
          isHovered: _,
          hoverProps: R
        } = (0, u.useHover)({
          isDisabled: a
        }),
        {
          pressed: O,
          pressProps: j
        } = (0, c.useActivePress)({
          disabled: a
        }),
        C = (0, s.useMemo)(() => ({
          open: 0 === p.menuState,
          active: O || 0 === p.menuState,
          disabled: a,
          hover: _,
          focus: S,
          autofocus: d
        }), [p, _, S, O, a, d]),
        k = (0, F.mergeProps)(y(), {
          ref: v,
          id: o,
          type: (0, b.useResolveButtonType)(e, p.buttonElement),
          "aria-haspopup": "menu",
          "aria-controls": null == (r = p.itemsElement) ? void 0 : r.id,
          "aria-expanded": 0 === p.menuState,
          disabled: a || void 0,
          autoFocus: d,
          onKeyDown: g,
          onKeyUp: x,
          onClick: I
        }, P, R, j);
      return (0, F.useRender)()({
        ourProps: k,
        theirProps: f,
        slot: C,
        defaultTag: "button",
        name: "Menu.Button"
      })
    }),
    Z = (0, F.forwardRefWithAs)(function(e, t) {
      var r, n;
      let o = (0, s.useId)(),
        {
          id: a = `headlessui-menu-items-${o}`,
          anchor: i,
          portal: u = !1,
          modal: c = !0,
          transition: y = !1,
          ...g
        } = e,
        b = (0, M.useResolvedAnchor)(i),
        [S, P] = Q("Menu.Items"),
        [w, j] = (0, M.useFloatingPanel)(b),
        k = (0, M.useFloatingPanelProps)(),
        [A, N] = (0, s.useState)(null),
        K = (0, E.useSyncRefs)(t, b ? w : null, (0, m.useEvent)(e => P({
          type: 8,
          element: e
        })), N),
        U = (0, x.useOwnerDocument)(S.itemsElement);
      b && (u = !0);
      let $ = (0, O.useOpenClosed)(),
        [B, W] = (0, _.useTransition)(y, A, null !== $ ? ($ & O.State.Open) === O.State.Open : 0 === S.menuState);
      (0, v.useOnDisappear)(B, S.buttonElement, () => {
        P({
          type: 1
        })
      });
      let H = !S.__demoMode && c && 0 === S.menuState;
      (0, I.useScrollLock)(H, U);
      let q = !S.__demoMode && c && 0 === S.menuState;
      (0, h.useInertOthers)(q, {
        allowed: (0, s.useCallback)(() => [S.buttonElement, S.itemsElement], [S.buttonElement, S.itemsElement])
      });
      let z = 0 !== S.menuState,
        J = !(0, d.useDidElementMove)(z, S.buttonElement) && B;
      (0, s.useEffect)(() => {
        let e = S.itemsElement;
        e && 0 === S.menuState && e !== (null == U ? void 0 : U.activeElement) && e.focus({
          preventScroll: !0
        })
      }, [S.menuState, S.itemsElement, U]), (0, R.useTreeWalker)(0 === S.menuState, {
        container: S.itemsElement,
        accept: e => "menuitem" === e.getAttribute("role") ? NodeFilter.FILTER_REJECT : e.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT,
        walk(e) {
          e.setAttribute("role", "none")
        }
      });
      let G = (0, f.useDisposables)(),
        X = (0, m.useEvent)(e => {
          var t, r, n;
          switch (G.dispose(), e.key) {
            case L.Keys.Space:
              if ("" !== S.searchQuery) return e.preventDefault(), e.stopPropagation(), P({
                type: 3,
                value: e.key
              });
            case L.Keys.Enter:
              if (e.preventDefault(), e.stopPropagation(), P({
                  type: 1
                }), null !== S.activeItemIndex) {
                let {
                  dataRef: e
                } = S.items[S.activeItemIndex];
                null == (r = null == (t = e.current) ? void 0 : t.domRef.current) || r.click()
              }(0, C.restoreFocusIfNecessary)(S.buttonElement);
              break;
            case L.Keys.ArrowDown:
              return e.preventDefault(), e.stopPropagation(), P({
                type: 2,
                focus: T.Focus.Next
              });
            case L.Keys.ArrowUp:
              return e.preventDefault(), e.stopPropagation(), P({
                type: 2,
                focus: T.Focus.Previous
              });
            case L.Keys.Home:
            case L.Keys.PageUp:
              return e.preventDefault(), e.stopPropagation(), P({
                type: 2,
                focus: T.Focus.First
              });
            case L.Keys.End:
            case L.Keys.PageDown:
              return e.preventDefault(), e.stopPropagation(), P({
                type: 2,
                focus: T.Focus.Last
              });
            case L.Keys.Escape:
              e.preventDefault(), e.stopPropagation(), (0, l.flushSync)(() => P({
                type: 1
              })), null == (n = S.buttonElement) || n.focus({
                preventScroll: !0
              });
              break;
            case L.Keys.Tab:
              e.preventDefault(), e.stopPropagation(), (0, l.flushSync)(() => P({
                type: 1
              })), (0, C.focusFrom)(S.buttonElement, e.shiftKey ? C.Focus.Previous : C.Focus.Next);
              break;
            default:
              1 === e.key.length && (P({
                type: 3,
                value: e.key
              }), G.setTimeout(() => P({
                type: 4
              }), 350))
          }
        }),
        Z = (0, m.useEvent)(e => {
          e.key === L.Keys.Space && e.preventDefault()
        }),
        Y = (0, s.useMemo)(() => ({
          open: 0 === S.menuState
        }), [S.menuState]),
        ee = (0, F.mergeProps)(b ? k() : {}, {
          "aria-activedescendant": null === S.activeItemIndex || null == (r = S.items[S.activeItemIndex]) ? void 0 : r.id,
          "aria-labelledby": null == (n = S.buttonElement) ? void 0 : n.id,
          id: a,
          onKeyDown: X,
          onKeyUp: Z,
          role: "menu",
          tabIndex: 0 === S.menuState ? 0 : void 0,
          ref: K,
          style: {
            ...g.style,
            ...j,
            "--button-width": (0, p.useElementSize)(S.buttonElement, !0).width
          },
          ...(0, _.transitionDataAttributes)(W)
        }),
        et = (0, F.useRender)();
      return s.default.createElement(D.Portal, {
        enabled: !!u && (e.static || B)
      }, et({
        ourProps: ee,
        theirProps: g,
        slot: Y,
        defaultTag: "div",
        features: V,
        visible: J,
        name: "Menu.Items"
      }))
    }),
    Y = (0, F.forwardRefWithAs)(function(e, t) {
      let r = (0, s.useId)(),
        {
          id: n = `headlessui-menu-item-${r}`,
          disabled: o = !1,
          ...a
        } = e,
        [i, u] = Q("Menu.Item"),
        l = null !== i.activeItemIndex && i.items[i.activeItemIndex].id === n,
        c = (0, s.useRef)(null),
        d = (0, E.useSyncRefs)(t, c);
      (0, y.useIsoMorphicEffect)(() => {
        if (!i.__demoMode && 0 === i.menuState && l && 0 !== i.activationTrigger) return (0, j.disposables)().requestAnimationFrame(() => {
          var e, t;
          null == (t = null == (e = c.current) ? void 0 : e.scrollIntoView) || t.call(e, {
            block: "nearest"
          })
        })
      }, [i.__demoMode, c, l, i.menuState, i.activationTrigger, i.activeItemIndex]);
      let f = (0, S.useTextValue)(c),
        p = (0, s.useRef)({
          disabled: o,
          domRef: c,
          get textValue() {
            return f()
          }
        });
      (0, y.useIsoMorphicEffect)(() => {
        p.current.disabled = o
      }, [p, o]), (0, y.useIsoMorphicEffect)(() => (u({
        type: 5,
        id: n,
        dataRef: p
      }), () => u({
        type: 6,
        id: n
      })), [p, n]);
      let h = (0, m.useEvent)(() => {
          u({
            type: 1
          })
        }),
        v = (0, m.useEvent)(e => {
          if (o) return e.preventDefault();
          u({
            type: 1
          }), (0, C.restoreFocusIfNecessary)(i.buttonElement)
        }),
        g = (0, m.useEvent)(() => {
          if (o) return u({
            type: 2,
            focus: T.Focus.Nothing
          });
          u({
            type: 2,
            focus: T.Focus.Specific,
            id: n
          })
        }),
        x = (0, P.useTrackedPointer)(),
        b = (0, m.useEvent)(e => {
          x.update(e), !o && (l || u({
            type: 2,
            focus: T.Focus.Specific,
            id: n,
            trigger: 0
          }))
        }),
        I = (0, m.useEvent)(e => {
          x.wasMoved(e) && (o || l || u({
            type: 2,
            focus: T.Focus.Specific,
            id: n,
            trigger: 0
          }))
        }),
        _ = (0, m.useEvent)(e => {
          x.wasMoved(e) && (o || l && u({
            type: 2,
            focus: T.Focus.Nothing
          }))
        }),
        [R, M] = (0, N.useLabels)(),
        [O, w] = (0, A.useDescriptions)(),
        k = (0, s.useMemo)(() => ({
          active: l,
          focus: l,
          disabled: o,
          close: h
        }), [l, o, h]),
        L = (0, F.useRender)();
      return s.default.createElement(M, null, s.default.createElement(w, null, L({
        ourProps: {
          id: n,
          ref: d,
          role: "menuitem",
          tabIndex: !0 === o ? void 0 : -1,
          "aria-disabled": !0 === o || void 0,
          "aria-labelledby": R,
          "aria-describedby": O,
          disabled: void 0,
          onClick: v,
          onFocus: g,
          onPointerEnter: b,
          onMouseEnter: b,
          onPointerMove: I,
          onMouseMove: I,
          onPointerLeave: _,
          onMouseLeave: _
        },
        theirProps: a,
        slot: k,
        defaultTag: J,
        name: "Menu.Item"
      })))
    }),
    ee = Object.assign(G, {
      Button: X,
      Items: Z,
      Item: Y,
      Section: (0, F.forwardRefWithAs)(function(e, t) {
        let [r, n] = (0, N.useLabels)(), o = (0, F.useRender)();
        return s.default.createElement(n, null, o({
          ourProps: {
            ref: t,
            "aria-labelledby": r,
            role: "group"
          },
          theirProps: e,
          slot: {},
          defaultTag: "div",
          name: "Menu.Section"
        }))
      }),
      Heading: (0, F.forwardRefWithAs)(function(e, t) {
        let r = (0, s.useId)(),
          {
            id: n = `headlessui-menu-heading-${r}`,
            ...o
          } = e,
          a = (0, N.useLabelContext)();
        (0, y.useIsoMorphicEffect)(() => a.register(n), [n, a.register]);
        let i = {
          id: n,
          ref: t,
          role: "presentation",
          ...a.props
        };
        return (0, F.useRender)()({
          ourProps: i,
          theirProps: o,
          slot: {},
          defaultTag: "header",
          name: "Menu.Heading"
        })
      }),
      Separator: (0, F.forwardRefWithAs)(function(e, t) {
        return (0, F.useRender)()({
          ourProps: {
            ref: t,
            role: "separator"
          },
          theirProps: e,
          slot: {},
          defaultTag: "div",
          name: "Menu.Separator"
        })
      })
    });
  var et = e.i(7670),
    er = e.i(47355),
    en = e.i(40587),
    eo = e.i(37709),
    ea = e.i(5580);
  let ei = e => {
    let t, r, n, i, u = (0, a.c)(5);
    return u[0] === Symbol.for("react.memo_cache_sentinel") ? (t = (0, o.jsx)("g", {
      children: (0, o.jsx)("path", {
        d: "M4 6h16"
      })
    }), r = (0, o.jsx)("path", {
      d: "M4 12h16"
    }), n = (0, o.jsx)("g", {
      children: (0, o.jsx)("path", {
        d: "M4 18h16"
      })
    }), u[0] = t, u[1] = r, u[2] = n) : (t = u[0], r = u[1], n = u[2]), u[3] !== e ? (i = (0, o.jsxs)("svg", {
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      ...e,
      children: [t, r, n]
    }), u[3] = e, u[4] = i) : i = u[4], i
  };
  var eu = e.i(69556),
    es = e.i(37985),
    el = e.i(68386);
  let ec = {
      link: (0, et.default)("x:text-sm x:contrast-more:text-gray-700 x:contrast-more:dark:text-gray-100 x:whitespace-nowrap", "x:text-gray-600 x:hover:text-black x:dark:text-gray-400 x:dark:hover:text-gray-200", "x:ring-inset x:transition-colors")
    },
    ed = e => {
      let t, r, n, i, u, s, l, c, d = (0, a.c)(19),
        {
          menu: f,
          children: p
        } = e;
      d[0] !== f.children ? (t = Object.fromEntries((f.children || []).map(ep)), d[0] = f.children, d[1] = t) : t = d[1];
      let m = t;
      if (d[2] === Symbol.for("react.memo_cache_sentinel") ? (r = (0, o.jsx)(ea.ArrowRightIcon, {
          height: "14",
          className: "x:*:origin-center x:*:transition-transform x:*:rotate-90"
        }), d[2] = r) : r = d[2], d[3] !== p ? (n = (0, o.jsxs)(X, {
          className: em,
          children: [p, r]
        }), d[3] = p, d[4] = n) : n = d[4], d[5] === Symbol.for("react.memo_cache_sentinel") ? (i = (0, et.default)("x:focus-visible:nextra-focus", "nextra-scrollbar x:motion-reduce:transition-none", "x:origin-top x:transition x:duration-200 x:ease-out x:data-closed:scale-95 x:data-closed:opacity-0", "x:border x:border-black/5 x:dark:border-white/20", "x:z-30 x:rounded-md x:py-1 x:text-sm x:shadow-lg", "x:backdrop-blur-md x:bg-nextra-bg/70", "x:max-h-[min(calc(100vh-5rem),256px)]!"), u = {
          to: "bottom",
          gap: 10,
          padding: 16
        }, d[5] = i, d[6] = u) : (i = d[5], u = d[6]), d[7] !== f.items || d[8] !== m) {
        let e, t;
        d[10] !== f.items ? (e = f.items || {}, d[10] = f.items, d[11] = e) : e = d[11], d[12] !== m ? (t = e => {
          let [t, r] = e;
          return (0, o.jsx)(Y, {
            as: er.Anchor,
            href: r.href || m[t]?.route,
            className: eh,
            children: r.title
          }, t)
        }, d[12] = m, d[13] = t) : t = d[13], s = Object.entries(e).map(t), d[7] = f.items, d[8] = m, d[9] = s
      } else s = d[9];
      return d[14] !== s ? (l = (0, o.jsx)(Z, {
        transition: !0,
        className: i,
        anchor: u,
        children: s
      }), d[14] = s, d[15] = l) : l = d[15], d[16] !== n || d[17] !== l ? (c = (0, o.jsxs)(ee, {
        children: [n, l]
      }), d[16] = n, d[17] = l, d[18] = c) : c = d[18], c
    },
    ef = e => {
      let t, r, n, i, u, s, l, c = (0, a.c)(21),
        {
          children: d,
          className: f
        } = e,
        p = (0, es.useConfig)().normalizePagesResult.topLevelNavbarItems,
        m = (0, el.useThemeConfig)(),
        h = (0, eo.useFSRoute)(),
        y = (0, eu.useMenu)();
      if (c[0] !== f ? (t = (0, et.default)("x:flex x:gap-4 x:overflow-x-auto nextra-scrollbar x:py-1.5 x:max-md:hidden", f), c[0] = f, c[1] = t) : t = c[1], c[2] !== p || c[3] !== h) {
        let e;
        c[5] !== h ? (e = (e, t, r) => {
          if ("display" in e && "hidden" === e.display) return;
          if ("menu" === e.type) return (0, o.jsx)(ed, {
            menu: e,
            children: e.title
          }, e.name);
          let n = ("frontMatter" in e ? e.route : e.firstChildRoute) || e.href || e.route,
            a = n === h || h.startsWith(e.route + "/") && r.every(e => !("href" in e) || e.href !== h) || void 0;
          return (0, o.jsx)(er.Anchor, {
            href: n,
            className: (0, et.default)(ec.link, "x:aria-[current]:font-medium x:aria-[current]:subpixel-antialiased x:aria-[current]:text-current"),
            "aria-current": a,
            children: e.title
          }, e.name)
        }, c[5] = h, c[6] = e) : e = c[6], r = p.map(e), c[2] = p, c[3] = h, c[4] = r
      } else r = c[4];
      return c[7] !== t || c[8] !== r ? (n = (0, o.jsx)("div", {
        className: t,
        children: r
      }), c[7] = t, c[8] = r, c[9] = n) : n = c[9], c[10] !== m.search ? (i = m.search && (0, o.jsx)("div", {
        className: "x:max-md:hidden",
        children: m.search
      }), c[10] = m.search, c[11] = i) : i = c[11], c[12] !== y ? (u = (0, et.default)({
        open: y
      }), c[12] = y, c[13] = u) : u = c[13], c[14] !== u ? (s = (0, o.jsx)(en.Button, {
        "aria-label": "Menu",
        className: ey,
        onClick: eg,
        children: (0, o.jsx)(ei, {
          height: "24",
          className: u
        })
      }), c[14] = u, c[15] = s) : s = c[15], c[16] !== d || c[17] !== n || c[18] !== i || c[19] !== s ? (l = (0, o.jsxs)(o.Fragment, {
        children: [n, i, d, s]
      }), c[16] = d, c[17] = n, c[18] = i, c[19] = s, c[20] = l) : l = c[20], l
    };

  function ep(e) {
    return [e.name, e]
  }

  function em(e) {
    let {
      focus: t
    } = e;
    return (0, et.default)(ec.link, "x:items-center x:flex x:gap-1.5 x:cursor-pointer", t && "x:nextra-focus")
  }

  function eh(e) {
    let {
      focus: t
    } = e;
    return (0, et.default)("x:block x:py-1.5 x:transition-colors x:ps-3 x:pe-9", t ? "x:text-gray-900 x:dark:text-gray-100" : "x:text-gray-600 x:dark:text-gray-400")
  }

  function ey(e) {
    let {
      active: t
    } = e;
    return (0, et.default)("nextra-hamburger x:md:hidden", t && "x:bg-gray-400/20")
  }

  function ev(e) {
    return !e
  }

  function eg() {
    return (0, eu.setMenu)(ev)
  }
  e.s(["ClientNavbar", () => ef], 43634)
}, 8341, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    cancelIdleCallback: function() {
      return i
    },
    requestIdleCallback: function() {
      return a
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  let a = "u" > typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window) || function(e) {
      let t = Date.now();
      return self.setTimeout(function() {
        e({
          didTimeout: !1,
          timeRemaining: function() {
            return Math.max(0, 50 - (Date.now() - t))
          }
        })
      }, 1)
    },
    i = "u" > typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(e) {
      return clearTimeout(e)
    };
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default)
}, 79520, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    default: function() {
      return x
    },
    handleClientScriptLoad: function() {
      return y
    },
    initScriptLoader: function() {
      return v
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  let a = e.r(55682),
    i = e.r(90809),
    u = e.r(43476),
    s = a._(e.r(74080)),
    l = i._(e.r(71645)),
    c = e.r(42732),
    d = e.r(22737),
    f = e.r(8341),
    p = new Map,
    m = new Set,
    h = e => {
      let {
        src: t,
        id: r,
        onLoad: n = () => {},
        onReady: o = null,
        dangerouslySetInnerHTML: a,
        children: i = "",
        strategy: u = "afterInteractive",
        onError: l,
        stylesheets: c
      } = e, f = r || t;
      if (f && m.has(f)) return;
      if (p.has(t)) {
        m.add(f), p.get(t).then(n, l);
        return
      }
      let h = () => {
          o && o(), m.add(f)
        },
        y = document.createElement("script"),
        v = new Promise((e, t) => {
          y.addEventListener("load", function(t) {
            e(), n && n.call(this, t), h()
          }), y.addEventListener("error", function(e) {
            t(e)
          })
        }).catch(function(e) {
          l && l(e)
        });
      a ? (y.innerHTML = a.__html || "", h()) : i ? (y.textContent = "string" == typeof i ? i : Array.isArray(i) ? i.join("") : "", h()) : t && (y.src = t, p.set(t, v)), (0, d.setAttributesFromProps)(y, e), "worker" === u && y.setAttribute("type", "text/partytown"), y.setAttribute("data-nscript", u), c && (e => {
        if (s.default.preinit) return e.forEach(e => {
          s.default.preinit(e, {
            as: "style"
          })
        });
        if ("u" > typeof window) {
          let t = document.head;
          e.forEach(e => {
            let r = document.createElement("link");
            r.type = "text/css", r.rel = "stylesheet", r.href = e, t.appendChild(r)
          })
        }
      })(c), document.body.appendChild(y)
    };

  function y(e) {
    let {
      strategy: t = "afterInteractive"
    } = e;
    "lazyOnload" === t ? window.addEventListener("load", () => {
      (0, f.requestIdleCallback)(() => h(e))
    }) : h(e)
  }

  function v(e) {
    e.forEach(y), [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(e => {
      let t = e.id || e.getAttribute("src");
      m.add(t)
    })
  }

  function g(e) {
    let {
      id: t,
      src: r = "",
      onLoad: n = () => {},
      onReady: o = null,
      strategy: a = "afterInteractive",
      onError: i,
      stylesheets: d,
      ...p
    } = e, {
      updateScripts: y,
      scripts: v,
      getIsSsr: g,
      appDir: x,
      nonce: b
    } = (0, l.useContext)(c.HeadManagerContext);
    b = p.nonce || b;
    let I = (0, l.useRef)(!1);
    (0, l.useEffect)(() => {
      let e = t || r;
      I.current || (o && e && m.has(e) && o(), I.current = !0)
    }, [o, t, r]);
    let E = (0, l.useRef)(!1);
    if ((0, l.useEffect)(() => {
        if (!E.current) {
          if ("afterInteractive" === a) h(e);
          else "lazyOnload" === a && ("complete" === document.readyState ? (0, f.requestIdleCallback)(() => h(e)) : window.addEventListener("load", () => {
            (0, f.requestIdleCallback)(() => h(e))
          }));
          E.current = !0
        }
      }, [e, a]), ("beforeInteractive" === a || "worker" === a) && (y ? (v[a] = (v[a] || []).concat([{
        id: t,
        src: r,
        onLoad: n,
        onReady: o,
        onError: i,
        ...p,
        nonce: b
      }]), y(v)) : g && g() ? m.add(t || r) : g && !g() && h({
        ...e,
        nonce: b
      })), x) {
      if (d && d.forEach(e => {
          s.default.preinit(e, {
            as: "style"
          })
        }), "beforeInteractive" === a)
        if (!r) return p.dangerouslySetInnerHTML && (p.children = p.dangerouslySetInnerHTML.__html, delete p.dangerouslySetInnerHTML), (0, u.jsx)("script", {
          nonce: b,
          dangerouslySetInnerHTML: {
            __html: `(self.__next_s=self.__next_s||[]).push(${JSON.stringify([0,{...p,id:t}])})`
          }
        });
        else return s.default.preload(r, p.integrity ? {
          as: "script",
          integrity: p.integrity,
          nonce: b,
          crossOrigin: p.crossOrigin
        } : {
          as: "script",
          nonce: b,
          crossOrigin: p.crossOrigin
        }), (0, u.jsx)("script", {
          nonce: b,
          dangerouslySetInnerHTML: {
            __html: `(self.__next_s=self.__next_s||[]).push(${JSON.stringify([r,{...p,id:t}])})`
          }
        });
      "afterInteractive" === a && r && s.default.preload(r, p.integrity ? {
        as: "script",
        integrity: p.integrity,
        nonce: b,
        crossOrigin: p.crossOrigin
      } : {
        as: "script",
        nonce: b,
        crossOrigin: p.crossOrigin
      })
    }
    return null
  }
  Object.defineProperty(g, "__nextScript", {
    value: !0
  });
  let x = g;
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default)
}]);
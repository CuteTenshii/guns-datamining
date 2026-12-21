(() => {
  "use strict";
  (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 22016, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: !0
    });
    var d = {
      default: function() {
        return r
      },
      useLinkStatus: function() {
        return t
      }
    };
    for (var e in d) Object.defineProperty(c, e, {
      enumerable: !0,
      get: d[e]
    });
    let f = a.r(90809),
      g = a.r(43476),
      h = f._(a.r(71645)),
      i = a.r(95057),
      j = a.r(8372),
      k = a.r(18581),
      l = a.r(18967),
      m = a.r(5550),
      n = a.r(88540),
      o = a.r(91949),
      p = a.r(73668),
      q = a.r(9396);

    function r(b) {
      var c;
      let d, e, f, r, [t, u] = (0, h.useOptimistic)(o.IDLE_LINK_STATUS),
        v = (0, h.useRef)(null),
        {
          href: w,
          as: x,
          children: y,
          prefetch: z = null,
          passHref: A,
          replace: B,
          shallow: C,
          scroll: D,
          onClick: E,
          onMouseEnter: F,
          onTouchStart: G,
          legacyBehavior: H = !1,
          onNavigate: I,
          transitionTypes: J,
          ref: K,
          unstable_dynamicOnHover: L,
          ...M
        } = b;
      d = y, H && ("string" == typeof d || "number" == typeof d) && (d = (0, g.jsx)("a", {
        children: d
      }));
      let N = h.default.useContext(j.AppRouterContext),
        O = !1 !== z;
      switch (z) {
        case !0:
        case "prefetch":
          e = q.AppStage.Prefetch;
          break;
        case "navigation":
          e = q.AppStage.Navigation;
          break;
        default:
          e = q.AppStage.Shell
      }
      let P = "string" == typeof(c = x || w) ? c : (0, i.formatUrl)(c);
      if (H) {
        if (d?.$$typeof === Symbol.for("react.lazy")) throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");
        f = h.default.Children.only(d)
      }
      let Q = H ? f && "object" == typeof f && f.ref : K,
        R, S = h.default.useCallback(a => (null !== N && (v.current = (0, o.mountLinkInstance)(a, P, N, e, O, u, R)), () => {
          v.current && ((0, o.unmountLinkForCurrentNavigation)(v.current), v.current = null), (0, o.unmountPrefetchableInstance)(a)
        }), [O, P, N, e, u, R]),
        T = {
          ref: (0, k.useMergedRef)(S, Q),
          onClick(b) {
            H || "function" != typeof E || E(b), H && f.props && "function" == typeof f.props.onClick && f.props.onClick(b), !N || b.defaultPrevented || function(b, c, d, e, f, g, h, i = "none") {
              if ("u" > typeof window) {
                let j, {
                  nodeName: k
                } = b.currentTarget;
                if ("A" === k.toUpperCase() && ((j = b.currentTarget.getAttribute("target")) && "_self" !== j || b.metaKey || b.ctrlKey || b.shiftKey || b.altKey || b.nativeEvent && 2 === b.nativeEvent.which) || b.currentTarget.hasAttribute("download")) return;
                if (!(0, p.isLocalURL)(c)) {
                  e && (b.preventDefault(), location.replace(c));
                  return
                }
                if (b.preventDefault(), g) {
                  let a = !1;
                  if (g({
                      preventDefault: () => {
                        a = !0
                      }
                    }), a) return
                }
                let {
                  navigate: l
                } = a.r(32916);
                l(c, e ? "replace" : "push", !1 === f ? n.ScrollBehavior.NoScroll : n.ScrollBehavior.Default, d.current, h, i)
              }
            }(b, P, v, B, D, I, J, !1 === z ? "none" : !0 === z || "prefetch" === z || "navigation" === z ? "full" : "auto")
          },
          onMouseEnter(a) {
            H || "function" != typeof F || F(a), H && f.props && "function" == typeof f.props.onMouseEnter && f.props.onMouseEnter(a), N && O && (0, o.onNavigationIntent)(a.currentTarget, !0 === L)
          },
          onTouchStart: function(a) {
            H || "function" != typeof G || G(a), H && f.props && "function" == typeof f.props.onTouchStart && f.props.onTouchStart(a), N && O && (0, o.onNavigationIntent)(a.currentTarget, !0 === L)
          }
        };
      return (0, l.isAbsoluteUrl)(P) ? T.href = P : H && !A && ("a" !== f.type || "href" in f.props) || (T.href = (0, m.addBasePath)(P)), r = H ? h.default.cloneElement(f, T) : (0, g.jsx)("a", {
        ...M,
        ...T,
        children: d
      }), (0, g.jsx)(s.Provider, {
        value: t,
        children: r
      })
    }
    let s = (0, h.createContext)(o.IDLE_LINK_STATUS),
      t = () => (0, h.useContext)(s);
    ("function" == typeof c.default || "object" == typeof c.default && null !== c.default) && void 0 === c.default.__esModule && (Object.defineProperty(c.default, "__esModule", {
      value: !0
    }), Object.assign(c.default, c), b.exports = c.default)
  }, 8341, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: !0
    });
    var d = {
      cancelIdleCallback: function() {
        return g
      },
      requestIdleCallback: function() {
        return f
      }
    };
    for (var e in d) Object.defineProperty(c, e, {
      enumerable: !0,
      get: d[e]
    });
    let f = "u" > typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window) || function(a) {
        let b = Date.now();
        return self.setTimeout(function() {
          a({
            didTimeout: !1,
            timeRemaining: function() {
              return Math.max(0, 50 - (Date.now() - b))
            }
          })
        }, 1)
      },
      g = "u" > typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(a) {
        return clearTimeout(a)
      };
    ("function" == typeof c.default || "object" == typeof c.default && null !== c.default) && void 0 === c.default.__esModule && (Object.defineProperty(c.default, "__esModule", {
      value: !0
    }), Object.assign(c.default, c), b.exports = c.default)
  }, 79520, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: !0
    });
    var d = {
      default: function() {
        return u
      },
      handleClientScriptLoad: function() {
        return r
      },
      initScriptLoader: function() {
        return s
      }
    };
    for (var e in d) Object.defineProperty(c, e, {
      enumerable: !0,
      get: d[e]
    });
    let f = a.r(55682),
      g = a.r(90809),
      h = a.r(43476),
      i = f._(a.r(74080)),
      j = g._(a.r(71645)),
      k = a.r(42732),
      l = a.r(22737),
      m = a.r(8341),
      n = a.r(19083),
      o = new Map,
      p = new Set,
      q = a => {
        let {
          src: b,
          id: c,
          onLoad: d = () => {},
          onReady: e = null,
          dangerouslySetInnerHTML: f,
          children: g = "",
          strategy: h = "afterInteractive",
          onError: j,
          stylesheets: k
        } = a, m = c || b;
        if (m && p.has(m)) return;
        if (o.has(b)) {
          p.add(m), o.get(b).then(d, j);
          return
        }
        let n = () => {
            e && e(), p.add(m)
          },
          q = document.createElement("script"),
          r = new Promise((a, b) => {
            q.addEventListener("load", function(b) {
              a(), d && d.call(this, b), n()
            }), q.addEventListener("error", function(a) {
              b(a)
            })
          }).catch(function(a) {
            j && j(a)
          });
        f ? (q.innerHTML = f.__html || "", n()) : g ? (q.textContent = "string" == typeof g ? g : Array.isArray(g) ? g.join("") : "", n()) : b && (q.src = b, o.set(b, r)), (0, l.setAttributesFromProps)(q, a), "worker" === h && q.setAttribute("type", "text/partytown"), q.setAttribute("data-nscript", h), k && (a => {
          if (i.default.preinit) return a.forEach(a => {
            i.default.preinit(a, {
              as: "style"
            })
          });
          if ("u" > typeof window) {
            let b = document.head;
            a.forEach(a => {
              let c = document.createElement("link");
              c.type = "text/css", c.rel = "stylesheet", c.href = a, b.appendChild(c)
            })
          }
        })(k), document.body.appendChild(q)
      };

    function r(a) {
      let {
        strategy: b = "afterInteractive"
      } = a;
      "lazyOnload" === b ? window.addEventListener("load", () => {
        (0, m.requestIdleCallback)(() => q(a))
      }) : q(a)
    }

    function s(a) {
      a.forEach(r), [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(a => {
        let b = a.id || a.getAttribute("src");
        p.add(b)
      })
    }

    function t(a) {
      let {
        id: b,
        src: c = "",
        onLoad: d = () => {},
        onReady: e = null,
        strategy: f = "afterInteractive",
        onError: g,
        stylesheets: l,
        ...o
      } = a, {
        updateScripts: r,
        scripts: s,
        getIsSsr: t,
        appDir: u,
        nonce: v
      } = (0, j.useContext)(k.HeadManagerContext);
      v = o.nonce || v;
      let w = (0, j.useRef)(!1);
      (0, j.useEffect)(() => {
        let a = b || c;
        w.current || (e && a && p.has(a) && e(), w.current = !0)
      }, [e, b, c]);
      let x = (0, j.useRef)(!1);
      if ((0, j.useEffect)(() => {
          if (!x.current) {
            if ("afterInteractive" === f) q(a);
            else "lazyOnload" === f && ("complete" === document.readyState ? (0, m.requestIdleCallback)(() => q(a)) : window.addEventListener("load", () => {
              (0, m.requestIdleCallback)(() => q(a))
            }));
            x.current = !0
          }
        }, [a, f]), ("beforeInteractive" === f || "worker" === f) && (r ? (s[f] = (s[f] || []).concat([{
          id: b,
          src: c,
          onLoad: d,
          onReady: e,
          onError: g,
          ...o,
          nonce: v
        }]), r(s)) : t && t() ? p.add(b || c) : t && !t() && q({
          ...a,
          nonce: v
        })), u) {
        if (l && l.forEach(a => {
            i.default.preinit(a, {
              as: "style"
            })
          }), "beforeInteractive" === f)
          if (!c) return o.dangerouslySetInnerHTML && (o.children = o.dangerouslySetInnerHTML.__html, delete o.dangerouslySetInnerHTML), (0, h.jsx)("script", {
            nonce: v,
            dangerouslySetInnerHTML: {
              __html: `(self.__next_s=self.__next_s||[]).push(${(0,n.htmlEscapeJsonString)(JSON.stringify([0,{...o,id:b}]))})`
            }
          });
          else return i.default.preload(c, o.integrity ? {
            as: "script",
            integrity: o.integrity,
            nonce: v,
            crossOrigin: o.crossOrigin
          } : {
            as: "script",
            nonce: v,
            crossOrigin: o.crossOrigin
          }), (0, h.jsx)("script", {
            nonce: v,
            dangerouslySetInnerHTML: {
              __html: `(self.__next_s=self.__next_s||[]).push(${(0,n.htmlEscapeJsonString)(JSON.stringify([c,{...o,id:b}]))})`
            }
          });
        "afterInteractive" === f && c && i.default.preload(c, o.integrity ? {
          as: "script",
          integrity: o.integrity,
          nonce: v,
          crossOrigin: o.crossOrigin
        } : {
          as: "script",
          nonce: v,
          crossOrigin: o.crossOrigin
        })
      }
      return null
    }
    Object.defineProperty(t, "__nextScript", {
      value: !0
    });
    let u = t;
    ("function" == typeof c.default || "object" == typeof c.default && null !== c.default) && void 0 === c.default.__esModule && (Object.defineProperty(c.default, "__esModule", {
      value: !0
    }), Object.assign(c.default, c), b.exports = c.default)
  }, 18581, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: !0
    }), Object.defineProperty(c, "useMergedRef", {
      enumerable: !0,
      get: function() {
        return e
      }
    });
    let d = a.r(71645);

    function e(a, b) {
      let c = (0, d.useRef)(null),
        e = (0, d.useRef)(null);
      return (0, d.useCallback)(d => {
        if (null === d) {
          let a = c.current;
          a && (c.current = null, a());
          let b = e.current;
          b && (e.current = null, b())
        } else a && (c.current = f(a, d)), b && (e.current = f(b, d))
      }, [a, b])
    }

    function f(a, b) {
      if ("function" != typeof a) return a.current = b, () => {
        a.current = null
      };
      {
        let c = a(b);
        return "function" == typeof c ? c : () => a(null)
      }
    }("function" == typeof c.default || "object" == typeof c.default && null !== c.default) && void 0 === c.default.__esModule && (Object.defineProperty(c.default, "__esModule", {
      value: !0
    }), Object.assign(c.default, c), b.exports = c.default)
  }, 19083, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: !0
    });
    var d = {
      ESCAPE_REGEX: function() {
        return g
      },
      htmlEscapeAttributeString: function() {
        return k
      },
      htmlEscapeJsonString: function() {
        return j
      }
    };
    for (var e in d) Object.defineProperty(c, e, {
      enumerable: !0,
      get: d[e]
    });
    let f = {
        "&": "\\u0026",
        ">": "\\u003e",
        "<": "\\u003c",
        "\u2028": "\\u2028",
        "\u2029": "\\u2029"
      },
      g = /[&><\u2028\u2029]/g,
      h = {
        "&": "&amp;",
        '"': "&quot;",
        "'": "&#39;",
        "<": "&lt;",
        ">": "&gt;"
      },
      i = /[&"'<>]/g;

    function j(a) {
      return a.replace(g, a => f[a])
    }

    function k(a) {
      return a.replace(i, a => h[a])
    }
  }, 95057, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: !0
    });
    var d = {
      formatUrl: function() {
        return h
      },
      formatWithValidation: function() {
        return j
      },
      urlObjectKeys: function() {
        return i
      }
    };
    for (var e in d) Object.defineProperty(c, e, {
      enumerable: !0,
      get: d[e]
    });
    let f = a.r(90809)._(a.r(98183)),
      g = /https?|ftp|gopher|file/;

    function h(a) {
      let {
        auth: b,
        hostname: c
      } = a, d = a.protocol || "", e = a.pathname || "", h = a.hash || "", i = a.query || "", j = !1;
      b = b ? encodeURIComponent(b).replace(/%3A/i, ":") + "@" : "", a.host ? j = b + a.host : c && (j = b + (~c.indexOf(":") ? `[${c}]` : c), a.port && (j += ":" + a.port)), i && "object" == typeof i && (i = String(f.urlQueryToSearchParams(i)));
      let k = a.search || i && `?${i}` || "";
      return d && !d.endsWith(":") && (d += ":"), a.slashes || (!d || g.test(d)) && !1 !== j ? (j = "//" + (j || ""), e && "/" !== e[0] && (e = "/" + e)) : j || (j = ""), h && "#" !== h[0] && (h = "#" + h), k && "?" !== k[0] && (k = "?" + k), e = e.replace(/[?#]/g, encodeURIComponent), k = k.replace("#", "%23"), `${d}${j}${e}${k}${h}`
    }
    let i = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

    function j(a) {
      return h(a)
    }
  }, 73668, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: !0
    }), Object.defineProperty(c, "isLocalURL", {
      enumerable: !0,
      get: function() {
        return f
      }
    });
    let d = a.r(18967),
      e = a.r(52817);

    function f(a) {
      if (!(0, d.isAbsoluteUrl)(a)) return !0;
      try {
        let b = (0, d.getLocationOrigin)(),
          c = new URL(a, b);
        return c.origin === b && (0, e.hasBasePath)(c.pathname)
      } catch (a) {
        return !1
      }
    }
  }, 18967, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: !0
    });
    var d = {
      DecodeError: function() {
        return q
      },
      MiddlewareNotFoundError: function() {
        return u
      },
      MissingStaticPage: function() {
        return t
      },
      NormalizeError: function() {
        return r
      },
      PageNotFoundError: function() {
        return s
      },
      SP: function() {
        return o
      },
      ST: function() {
        return p
      },
      WEB_VITALS: function() {
        return f
      },
      execOnce: function() {
        return g
      },
      getDisplayName: function() {
        return l
      },
      getLocationOrigin: function() {
        return j
      },
      getURL: function() {
        return k
      },
      isAbsoluteUrl: function() {
        return i
      },
      isResSent: function() {
        return m
      },
      loadGetInitialProps: function() {
        return async function a(b, c) {
          let d = c.res || c.ctx && c.ctx.res;
          if (!b.getInitialProps) return c.ctx && c.Component ? {
            pageProps: await a(c.Component, c.ctx)
          } : {};
          let e = await b.getInitialProps(c);
          if (d && m(d)) return e;
          if (!e) throw Error(`"${l(b)}.getInitialProps()" should resolve to an object. But found "${e}" instead.`);
          return e
        }
      },
      normalizeRepeatedSlashes: function() {
        return n
      },
      stringifyError: function() {
        return v
      }
    };
    for (var e in d) Object.defineProperty(c, e, {
      enumerable: !0,
      get: d[e]
    });
    let f = ["CLS", "FCP", "INP", "LCP", "TTFB"];

    function g(a) {
      let b, c = !1;
      return (...d) => (c || (c = !0, b = a(...d)), b)
    }
    let h = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
      i = a => {
        let b = a.charCodeAt(0);
        return !!(b >= 65 && b <= 90 || b >= 97 && b <= 122) && h.test(a)
      };

    function j() {
      let {
        protocol: a,
        hostname: b,
        port: c
      } = window.location;
      return `${a}//${b}${c?":"+c:""}`
    }

    function k() {
      let {
        href: a
      } = window.location, b = j();
      return a.substring(b.length)
    }

    function l(a) {
      return "string" == typeof a ? a : a.displayName || a.name || "Unknown"
    }

    function m(a) {
      return a.finished || a.headersSent
    }

    function n(a) {
      let b = a.split("?");
      return b[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (b[1] ? `?${b.slice(1).join("?")}` : "")
    }
    let o = "u" > typeof performance,
      p = o && ["mark", "measure", "getEntriesByName"].every(a => "function" == typeof performance[a]);
    class q extends Error {}
    class r extends Error {}
    class s extends Error {
      constructor(a) {
        super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${a}`
      }
    }
    class t extends Error {
      constructor(a, b) {
        super(), this.message = `Failed to load static file for page: ${a} ${b}`
      }
    }
    class u extends Error {
      constructor() {
        super(), this.code = "ENOENT", this.message = "Cannot find the middleware module"
      }
    }

    function v(a) {
      return JSON.stringify({
        message: a.message,
        stack: a.stack
      })
    }
  }, 6344, a => {
    var b = a.i(43476),
      c = a.i(81933),
      d = a.i(18566),
      e = a.i(68386);
    a.s(["LastUpdated", 0, a => {
      let f, g, h, i, j, k = (0, c.c)(15),
        {
          date: l,
          children: m,
          locale: n
        } = a,
        o = void 0 === m ? "Last updated on" : m,
        p = void 0 === n ? "en" : n,
        {
          i18n: q
        } = (0, e.useThemeConfig)(),
        r = (0, d.usePathname)();
      if (!l) return null;
      k[0] !== q.length || k[1] !== p || k[2] !== r ? (f = q.length ? r.split("/", 2)[1] : p, k[0] = q.length, k[1] = p, k[2] = r, k[3] = f) : f = k[3];
      let s = f;
      return k[4] !== l ? (g = l.toISOString(), k[4] = l, k[5] = g) : g = k[5], k[6] !== l || k[7] !== s ? (h = l.toLocaleDateString(s, {
        day: "numeric",
        month: "long",
        year: "numeric"
      }), k[6] = l, k[7] = s, k[8] = h) : h = k[8], k[9] !== g || k[10] !== h ? (i = (0, b.jsx)("time", {
        dateTime: g,
        suppressHydrationWarning: !0,
        children: h
      }), k[9] = g, k[10] = h, k[11] = i) : i = k[11], k[12] !== o || k[13] !== i ? (j = (0, b.jsxs)(b.Fragment, {
        children: [o, " ", i]
      }), k[12] = o, k[13] = i, k[14] = j) : j = k[14], j
    }])
  }, 43634, a => {
    let b, c, d;
    var e = a.i(43476),
      f = a.i(81933),
      g = a.i(29427),
      h = a.i(71330),
      i = a.i(71645),
      j = a.i(74080),
      k = a.i(94487),
      l = a.i(14379),
      m = a.i(46725),
      n = a.i(92704),
      o = a.i(14189),
      p = a.i(84653),
      q = a.i(35696),
      r = a.i(77891),
      s = a.i(52744),
      t = a.i(5083),
      u = a.i(44279),
      v = a.i(1852),
      w = a.i(94316),
      x = a.i(49578),
      y = a.i(71616),
      z = a.i(83733),
      A = a.i(40143),
      B = a.i(19751),
      C = a.i(33137),
      D = a.i(33538),
      E = a.i(65659),
      F = a.i(44508),
      G = a.i(52265),
      H = a.i(97701),
      I = a.i(20),
      J = a.i(35889),
      K = a.i(98348),
      L = a.i(22678),
      M = a.i(35307),
      N = ((b = N || {})[b.Open = 0] = "Open", b[b.Closed = 1] = "Closed", b),
      O = ((c = O || {})[c.Pointer = 0] = "Pointer", c[c.Other = 1] = "Other", c),
      P = ((d = P || {})[d.OpenMenu = 0] = "OpenMenu", d[d.CloseMenu = 1] = "CloseMenu", d[d.GoToItem = 2] = "GoToItem", d[d.Search = 3] = "Search", d[d.ClearSearch = 4] = "ClearSearch", d[d.RegisterItem = 5] = "RegisterItem", d[d.UnregisterItem = 6] = "UnregisterItem", d[d.SetButtonElement = 7] = "SetButtonElement", d[d.SetItemsElement = 8] = "SetItemsElement", d);

    function Q(a, b = a => a) {
      let c = null !== a.activeItemIndex ? a.items[a.activeItemIndex] : null,
        d = (0, G.T)(b(a.items.slice()), a => a.dataRef.current.domRef.current),
        e = c ? d.indexOf(c) : null;
      return -1 === e && (e = null), {
        items: d,
        activeItemIndex: e
      }
    }
    let R = {
        1: a => 1 === a.menuState ? a : {
          ...a,
          activeItemIndex: null,
          menuState: 1
        },
        0: a => 0 === a.menuState ? a : {
          ...a,
          __demoMode: !1,
          menuState: 0
        },
        2: (a, b) => {
          var c, d, e, f, g;
          if (1 === a.menuState) return a;
          let h = {
            ...a,
            searchQuery: "",
            activationTrigger: null != (c = b.trigger) ? c : 1,
            __demoMode: !1
          };
          if (b.focus === E.b.Nothing) return {
            ...h,
            activeItemIndex: null
          };
          if (b.focus === E.b.Specific) return {
            ...h,
            activeItemIndex: a.items.findIndex(a => a.id === b.id)
          };
          if (b.focus === E.b.Previous) {
            let c = a.activeItemIndex;
            if (null !== c) {
              let f = a.items[c].dataRef.current.domRef,
                g = (0, E.j)(b, {
                  resolveItems: () => a.items,
                  resolveActiveIndex: () => a.activeItemIndex,
                  resolveId: a => a.id,
                  resolveDisabled: a => a.dataRef.current.disabled
                });
              if (null !== g) {
                let b = a.items[g].dataRef.current.domRef;
                if ((null == (d = f.current) ? void 0 : d.previousElementSibling) === b.current || (null == (e = b.current) ? void 0 : e.previousElementSibling) === null) return {
                  ...h,
                  activeItemIndex: g
                }
              }
            }
          } else if (b.focus === E.b.Next) {
            let c = a.activeItemIndex;
            if (null !== c) {
              let d = a.items[c].dataRef.current.domRef,
                e = (0, E.j)(b, {
                  resolveItems: () => a.items,
                  resolveActiveIndex: () => a.activeItemIndex,
                  resolveId: a => a.id,
                  resolveDisabled: a => a.dataRef.current.disabled
                });
              if (null !== e) {
                let b = a.items[e].dataRef.current.domRef;
                if ((null == (f = d.current) ? void 0 : f.nextElementSibling) === b.current || (null == (g = b.current) ? void 0 : g.nextElementSibling) === null) return {
                  ...h,
                  activeItemIndex: e
                }
              }
            }
          }
          let i = Q(a),
            j = (0, E.j)(b, {
              resolveItems: () => i.items,
              resolveActiveIndex: () => i.activeItemIndex,
              resolveId: a => a.id,
              resolveDisabled: a => a.dataRef.current.disabled
            });
          return {
            ...h,
            ...i,
            activeItemIndex: j
          }
        },
        3: (a, b) => {
          let c = +("" === a.searchQuery),
            d = a.searchQuery + b.value.toLowerCase(),
            e = (null !== a.activeItemIndex ? a.items.slice(a.activeItemIndex + c).concat(a.items.slice(0, a.activeItemIndex + c)) : a.items).find(a => {
              var b;
              return (null == (b = a.dataRef.current.textValue) ? void 0 : b.startsWith(d)) && !a.dataRef.current.disabled
            }),
            f = e ? a.items.indexOf(e) : -1;
          return -1 === f || f === a.activeItemIndex ? {
            ...a,
            searchQuery: d
          } : {
            ...a,
            searchQuery: d,
            activeItemIndex: f,
            activationTrigger: 1
          }
        },
        4: a => "" === a.searchQuery ? a : {
          ...a,
          searchQuery: "",
          searchActiveItemIndex: null
        },
        5: (a, b) => {
          let c = Q(a, a => [...a, {
            id: b.id,
            dataRef: b.dataRef
          }]);
          return {
            ...a,
            ...c
          }
        },
        6: (a, b) => {
          let c = Q(a, a => {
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
        8: (a, b) => a.itemsElement === b.element ? a : {
          ...a,
          itemsElement: b.element
        }
      },
      S = (0, i.createContext)(null);

    function T(a) {
      let b = (0, i.useContext)(S);
      if (null === b) {
        let b = Error(`<${a} /> is missing a parent <Menu /> component.`);
        throw Error.captureStackTrace && Error.captureStackTrace(b, T), b
      }
      return b
    }

    function U(a, b) {
      return (0, H.f)(b.type, R, a, b)
    }
    S.displayName = "MenuContext";
    let V = i.Fragment,
      W = I.J.RenderStrategy | I.J.Static,
      X = i.Fragment,
      Y = (0, I.t)(function(a, b) {
        let {
          __demoMode: c = !1,
          ...d
        } = a, e = (0, i.useReducer)(U, {
          __demoMode: c,
          menuState: +!c,
          buttonElement: null,
          itemsElement: null,
          items: [],
          searchQuery: "",
          activeItemIndex: null,
          activationTrigger: 1
        }), [{
          menuState: f,
          itemsElement: g,
          buttonElement: h
        }, j] = e, k = (0, w.V)(b);
        (0, s.f)(0 === f, [h, g], (a, b) => {
          j({
            type: 1
          }), (0, G.d)(b, G.m.Loose) || (a.preventDefault(), null == h || h.focus())
        });
        let l = (0, o.f)(() => {
            j({
              type: 1
            })
          }),
          m = (0, i.useMemo)(() => ({
            open: 0 === f,
            close: l
          }), [f, l]),
          n = (0, I.n)();
        return i.default.createElement(B.j, null, i.default.createElement(S.Provider, {
          value: e
        }, i.default.createElement(C.z, {
          value: (0, H.f)(f, {
            0: C.A.Open,
            1: C.A.Closed
          })
        }, n({
          ourProps: {
            ref: k
          },
          theirProps: d,
          slot: m,
          defaultTag: V,
          name: "Menu"
        }))))
      }),
      Z = (0, I.t)(function(a, b) {
        var c;
        let d = (0, i.useId)(),
          {
            id: e = `headlessui-menu-button-${d}`,
            disabled: f = !1,
            autoFocus: l = !1,
            ...m
          } = a,
          [n, p] = T("Menu.Button"),
          q = (0, B.f)(),
          r = (0, w.V)(b, (0, B.$)(), (0, o.f)(a => p({
            type: 7,
            element: a
          }))),
          s = (0, o.f)(a => {
            switch (a.key) {
              case K.f.Space:
              case K.f.Enter:
              case K.f.ArrowDown:
                a.preventDefault(), a.stopPropagation(), (0, j.flushSync)(() => p({
                  type: 0
                })), p({
                  type: 2,
                  focus: E.b.First
                });
                break;
              case K.f.ArrowUp:
                a.preventDefault(), a.stopPropagation(), (0, j.flushSync)(() => p({
                  type: 0
                })), p({
                  type: 2,
                  focus: E.b.Last
                })
            }
          }),
          t = (0, o.f)(a => {
            a.key === K.f.Space && a.preventDefault()
          }),
          v = (0, o.f)(a => {
            var b;
            if ((0, D.f)(a.currentTarget)) return a.preventDefault();
            f || (0 === n.menuState ? ((0, j.flushSync)(() => p({
              type: 1
            })), null == (b = n.buttonElement) || b.focus({
              preventScroll: !0
            })) : (a.preventDefault(), p({
              type: 0
            })))
          }),
          {
            isFocusVisible: x,
            focusProps: y
          } = (0, g.f)({
            autoFocus: l
          }),
          {
            isHovered: z,
            hoverProps: A
          } = (0, h.f)({
            isDisabled: f
          }),
          {
            pressed: C,
            pressProps: F
          } = (0, k.f)({
            disabled: f
          }),
          G = (0, i.useMemo)(() => ({
            open: 0 === n.menuState,
            active: C || 0 === n.menuState,
            disabled: f,
            hover: z,
            focus: x,
            autofocus: l
          }), [n, z, x, C, f, l]),
          H = (0, I.w)(q(), {
            ref: r,
            id: e,
            type: (0, u.f)(a, n.buttonElement),
            "aria-haspopup": "menu",
            "aria-controls": null == (c = n.itemsElement) ? void 0 : c.id,
            "aria-expanded": 0 === n.menuState,
            disabled: f || void 0,
            autoFocus: l,
            onKeyDown: s,
            onKeyUp: t,
            onClick: v
          }, y, A, F);
        return (0, I.n)()({
          ourProps: H,
          theirProps: m,
          slot: G,
          defaultTag: "button",
          name: "Menu.Button"
        })
      }),
      $ = (0, I.t)(function(a, b) {
        var c, d;
        let e = (0, i.useId)(),
          {
            id: f = `headlessui-menu-items-${e}`,
            anchor: g,
            portal: h = !1,
            modal: k = !0,
            transition: q = !1,
            ...s
          } = a,
          u = (0, B.L)(g),
          [x, y] = T("Menu.Items"),
          [D, F] = (0, B.X)(u),
          H = (0, B.S)(),
          [J, L] = (0, i.useState)(null),
          N = (0, w.V)(b, u ? D : null, (0, o.f)(a => y({
            type: 8,
            element: a
          })), L),
          O = (0, t.f)(x.itemsElement);
        u && (h = !0);
        let P = (0, C.N)(),
          [Q, R] = (0, z.S)(q, J, null !== P ? (P & C.A.Open) === C.A.Open : 0 === x.menuState);
        (0, r.f)(Q, x.buttonElement, () => {
          y({
            type: 1
          })
        });
        let S = !x.__demoMode && k && 0 === x.menuState;
        (0, v.f)(S, O);
        let U = !x.__demoMode && k && 0 === x.menuState;
        (0, p.f)(U, {
          allowed: (0, i.useCallback)(() => [x.buttonElement, x.itemsElement], [x.buttonElement, x.itemsElement])
        });
        let V = 0 !== x.menuState,
          X = !(0, l.f)(V, x.buttonElement) && Q;
        (0, i.useEffect)(() => {
          let a = x.itemsElement;
          a && 0 === x.menuState && a !== (null == O ? void 0 : O.activeElement) && a.focus({
            preventScroll: !0
          })
        }, [x.menuState, x.itemsElement, O]), (0, A.f)(0 === x.menuState, {
          container: x.itemsElement,
          accept: a => "menuitem" === a.getAttribute("role") ? NodeFilter.FILTER_REJECT : a.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT,
          walk(a) {
            a.setAttribute("role", "none")
          }
        });
        let Y = (0, m.f)(),
          Z = (0, o.f)(a => {
            var b, c, d;
            switch (Y.dispose(), a.key) {
              case K.f.Space:
                if ("" !== x.searchQuery) return a.preventDefault(), a.stopPropagation(), y({
                  type: 3,
                  value: a.key
                });
              case K.f.Enter:
                if (a.preventDefault(), a.stopPropagation(), y({
                    type: 1
                  }), null !== x.activeItemIndex) {
                  let {
                    dataRef: a
                  } = x.items[x.activeItemIndex];
                  null == (c = null == (b = a.current) ? void 0 : b.domRef.current) || c.click()
                }(0, G.W)(x.buttonElement);
                break;
              case K.f.ArrowDown:
                return a.preventDefault(), a.stopPropagation(), y({
                  type: 2,
                  focus: E.b.Next
                });
              case K.f.ArrowUp:
                return a.preventDefault(), a.stopPropagation(), y({
                  type: 2,
                  focus: E.b.Previous
                });
              case K.f.Home:
              case K.f.PageUp:
                return a.preventDefault(), a.stopPropagation(), y({
                  type: 2,
                  focus: E.b.First
                });
              case K.f.End:
              case K.f.PageDown:
                return a.preventDefault(), a.stopPropagation(), y({
                  type: 2,
                  focus: E.b.Last
                });
              case K.f.Escape:
                a.preventDefault(), a.stopPropagation(), (0, j.flushSync)(() => y({
                  type: 1
                })), null == (d = x.buttonElement) || d.focus({
                  preventScroll: !0
                });
                break;
              case K.f.Tab:
                a.preventDefault(), a.stopPropagation(), (0, j.flushSync)(() => y({
                  type: 1
                })), (0, G.e)(x.buttonElement, a.shiftKey ? G.b.Previous : G.b.Next);
                break;
              default:
                1 === a.key.length && (y({
                  type: 3,
                  value: a.key
                }), Y.setTimeout(() => y({
                  type: 4
                }), 350))
            }
          }),
          $ = (0, o.f)(a => {
            a.key === K.f.Space && a.preventDefault()
          }),
          _ = (0, i.useMemo)(() => ({
            open: 0 === x.menuState
          }), [x.menuState]),
          aa = (0, I.w)(u ? H() : {}, {
            "aria-activedescendant": null === x.activeItemIndex || null == (c = x.items[x.activeItemIndex]) ? void 0 : c.id,
            "aria-labelledby": null == (d = x.buttonElement) ? void 0 : d.id,
            id: f,
            onKeyDown: Z,
            onKeyUp: $,
            role: "menu",
            tabIndex: 0 === x.menuState ? 0 : void 0,
            ref: N,
            style: {
              ...s.style,
              ...F,
              "--button-width": (0, n.f)(x.buttonElement, !0).width
            },
            ...(0, z.p)(R)
          }),
          ab = (0, I.n)();
        return i.default.createElement(M.f, {
          enabled: !!h && (a.static || Q)
        }, ab({
          ourProps: aa,
          theirProps: s,
          slot: _,
          defaultTag: "div",
          features: W,
          visible: X,
          name: "Menu.Items"
        }))
      }),
      _ = (0, I.t)(function(a, b) {
        let c = (0, i.useId)(),
          {
            id: d = `headlessui-menu-item-${c}`,
            disabled: e = !1,
            ...f
          } = a,
          [g, h] = T("Menu.Item"),
          j = null !== g.activeItemIndex && g.items[g.activeItemIndex].id === d,
          k = (0, i.useRef)(null),
          l = (0, w.V)(b, k);
        (0, q.f)(() => {
          if (!g.__demoMode && 0 === g.menuState && j && 0 !== g.activationTrigger) return (0, F.f)().requestAnimationFrame(() => {
            var a, b;
            null == (b = null == (a = k.current) ? void 0 : a.scrollIntoView) || b.call(a, {
              block: "nearest"
            })
          })
        }, [g.__demoMode, k, j, g.menuState, g.activationTrigger, g.activeItemIndex]);
        let m = (0, x.f)(k),
          n = (0, i.useRef)({
            disabled: e,
            domRef: k,
            get textValue() {
              return m()
            }
          });
        (0, q.f)(() => {
          n.current.disabled = e
        }, [n, e]), (0, q.f)(() => (h({
          type: 5,
          id: d,
          dataRef: n
        }), () => h({
          type: 6,
          id: d
        })), [n, d]);
        let p = (0, o.f)(() => {
            h({
              type: 1
            })
          }),
          r = (0, o.f)(a => {
            if (e) return a.preventDefault();
            h({
              type: 1
            }), (0, G.W)(g.buttonElement)
          }),
          s = (0, o.f)(() => {
            if (e) return h({
              type: 2,
              focus: E.b.Nothing
            });
            h({
              type: 2,
              focus: E.b.Specific,
              id: d
            })
          }),
          t = (0, y.f)(),
          u = (0, o.f)(a => {
            t.update(a), !e && (j || h({
              type: 2,
              focus: E.b.Specific,
              id: d,
              trigger: 0
            }))
          }),
          v = (0, o.f)(a => {
            t.wasMoved(a) && (e || j || h({
              type: 2,
              focus: E.b.Specific,
              id: d,
              trigger: 0
            }))
          }),
          z = (0, o.f)(a => {
            t.wasMoved(a) && (e || j && h({
              type: 2,
              focus: E.b.Nothing
            }))
          }),
          [A, B] = (0, L.m)(),
          [C, D] = (0, J.s)(),
          H = (0, i.useMemo)(() => ({
            active: j,
            focus: j,
            disabled: e,
            close: p
          }), [j, e, p]),
          K = (0, I.n)();
        return i.default.createElement(B, null, i.default.createElement(D, null, K({
          ourProps: {
            id: d,
            ref: l,
            role: "menuitem",
            tabIndex: !0 === e ? void 0 : -1,
            "aria-disabled": !0 === e || void 0,
            "aria-labelledby": A,
            "aria-describedby": C,
            disabled: void 0,
            onClick: r,
            onFocus: s,
            onPointerEnter: u,
            onMouseEnter: u,
            onPointerMove: v,
            onMouseMove: v,
            onPointerLeave: z,
            onMouseLeave: z
          },
          theirProps: f,
          slot: H,
          defaultTag: X,
          name: "Menu.Item"
        })))
      }),
      aa = Object.assign(Y, {
        Button: Z,
        Items: $,
        Item: _,
        Section: (0, I.t)(function(a, b) {
          let [c, d] = (0, L.m)(), e = (0, I.n)();
          return i.default.createElement(d, null, e({
            ourProps: {
              ref: b,
              "aria-labelledby": c,
              role: "group"
            },
            theirProps: a,
            slot: {},
            defaultTag: "div",
            name: "Menu.Section"
          }))
        }),
        Heading: (0, I.t)(function(a, b) {
          let c = (0, i.useId)(),
            {
              id: d = `headlessui-menu-heading-${c}`,
              ...e
            } = a,
            f = (0, L.e)();
          (0, q.f)(() => f.register(d), [d, f.register]);
          let g = {
            id: d,
            ref: b,
            role: "presentation",
            ...f.props
          };
          return (0, I.n)()({
            ourProps: g,
            theirProps: e,
            slot: {},
            defaultTag: "header",
            name: "Menu.Heading"
          })
        }),
        Separator: (0, I.t)(function(a, b) {
          return (0, I.n)()({
            ourProps: {
              ref: b,
              role: "separator"
            },
            theirProps: a,
            slot: {},
            defaultTag: "div",
            name: "Menu.Separator"
          })
        })
      });
    var ab = a.i(7670),
      ac = a.i(47355),
      ad = a.i(40587),
      ae = a.i(37709),
      af = a.i(5580);
    let ag = a => {
      let b, c, d, g, h = (0, f.c)(5);
      return h[0] === Symbol.for("react.memo_cache_sentinel") ? (b = (0, e.jsx)("g", {
        children: (0, e.jsx)("path", {
          d: "M4 6h16"
        })
      }), c = (0, e.jsx)("path", {
        d: "M4 12h16"
      }), d = (0, e.jsx)("g", {
        children: (0, e.jsx)("path", {
          d: "M4 18h16"
        })
      }), h[0] = b, h[1] = c, h[2] = d) : (b = h[0], c = h[1], d = h[2]), h[3] !== a ? (g = (0, e.jsxs)("svg", {
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        ...a,
        children: [b, c, d]
      }), h[3] = a, h[4] = g) : g = h[4], g
    };
    var ah = a.i(69556),
      ai = a.i(37985),
      aj = a.i(68386);
    let ak = {
        link: (0, ab.f)("x:text-sm x:contrast-more:text-gray-700 x:contrast-more:dark:text-gray-100 x:whitespace-nowrap", "x:text-gray-600 x:hover:text-black x:dark:text-gray-400 x:dark:hover:text-gray-200", "x:ring-inset x:transition-colors")
      },
      al = a => {
        let b, c, d, g, h, i, j, k, l = (0, f.c)(19),
          {
            menu: m,
            children: n
          } = a;
        l[0] !== m.children ? (b = Object.fromEntries((m.children || []).map(am)), l[0] = m.children, l[1] = b) : b = l[1];
        let o = b;
        if (l[2] === Symbol.for("react.memo_cache_sentinel") ? (c = (0, e.jsx)(af.f, {
            height: "14",
            className: "x:*:origin-center x:*:transition-transform x:*:rotate-90"
          }), l[2] = c) : c = l[2], l[3] !== n ? (d = (0, e.jsxs)(Z, {
            className: an,
            children: [n, c]
          }), l[3] = n, l[4] = d) : d = l[4], l[5] === Symbol.for("react.memo_cache_sentinel") ? (g = (0, ab.f)("x:focus-visible:nextra-focus", "nextra-scrollbar x:motion-reduce:transition-none", "x:origin-top x:transition x:duration-200 x:ease-out x:data-closed:scale-95 x:data-closed:opacity-0", "x:border x:border-black/5 x:dark:border-white/20", "x:z-30 x:rounded-md x:py-1 x:text-sm x:shadow-lg", "x:backdrop-blur-md x:bg-nextra-bg/70", "x:max-h-[min(calc(100vh-5rem),256px)]!"), h = {
            to: "bottom",
            gap: 10,
            padding: 16
          }, l[5] = g, l[6] = h) : (g = l[5], h = l[6]), l[7] !== m.items || l[8] !== o) {
          let a, b;
          l[10] !== m.items ? (a = m.items || {}, l[10] = m.items, l[11] = a) : a = l[11], l[12] !== o ? (b = a => {
            let [b, c] = a;
            return (0, e.jsx)(_, {
              as: ac.f,
              href: c.href || o[b]?.route,
              className: ao,
              children: c.title
            }, b)
          }, l[12] = o, l[13] = b) : b = l[13], i = Object.entries(a).map(b), l[7] = m.items, l[8] = o, l[9] = i
        } else i = l[9];
        return l[14] !== i ? (j = (0, e.jsx)($, {
          transition: !0,
          className: g,
          anchor: h,
          children: i
        }), l[14] = i, l[15] = j) : j = l[15], l[16] !== d || l[17] !== j ? (k = (0, e.jsxs)(aa, {
          children: [d, j]
        }), l[16] = d, l[17] = j, l[18] = k) : k = l[18], k
      };

    function am(a) {
      return [a.name, a]
    }

    function an(a) {
      let {
        focus: b
      } = a;
      return (0, ab.f)(ak.link, "x:items-center x:flex x:gap-1.5 x:cursor-pointer", b && "x:nextra-focus")
    }

    function ao(a) {
      let {
        focus: b
      } = a;
      return (0, ab.f)("x:block x:py-1.5 x:transition-colors x:ps-3 x:pe-9", b ? "x:text-gray-900 x:dark:text-gray-100" : "x:text-gray-600 x:dark:text-gray-400")
    }

    function ap(a) {
      let {
        active: b
      } = a;
      return (0, ab.f)("nextra-hamburger x:md:hidden", b && "x:bg-gray-400/20")
    }

    function aq(a) {
      return !a
    }

    function ar() {
      return (0, ah.T)(aq)
    }
    a.s(["ClientNavbar", 0, a => {
      let b, c, d, g, h, i, j, k = (0, f.c)(21),
        {
          children: l,
          className: m
        } = a,
        n = (0, ai.useConfig)().normalizePagesResult.topLevelNavbarItems,
        o = (0, aj.useThemeConfig)(),
        p = (0, ae.f)(),
        q = (0, ah.F)();
      if (k[0] !== m ? (b = (0, ab.f)("x:flex x:gap-4 x:overflow-x-auto nextra-scrollbar x:py-1.5 x:max-md:hidden", m), k[0] = m, k[1] = b) : b = k[1], k[2] !== n || k[3] !== p) {
        let a;
        k[5] !== p ? (a = (a, b, c) => {
          if ("display" in a && "hidden" === a.display) return;
          if ("menu" === a.type) return (0, e.jsx)(al, {
            menu: a,
            children: a.title
          }, a.name);
          let d = ("frontMatter" in a ? a.route : a.firstChildRoute) || a.href || a.route,
            f = d === p || p.startsWith(a.route + "/") && c.every(a => !("href" in a) || a.href !== p) || void 0;
          return (0, e.jsx)(ac.f, {
            href: d,
            className: (0, ab.f)(ak.link, "x:aria-[current]:font-medium x:aria-[current]:subpixel-antialiased x:aria-[current]:text-current"),
            "aria-current": f,
            children: a.title
          }, a.name)
        }, k[5] = p, k[6] = a) : a = k[6], c = n.map(a), k[2] = n, k[3] = p, k[4] = c
      } else c = k[4];
      return k[7] !== b || k[8] !== c ? (d = (0, e.jsx)("div", {
        className: b,
        children: c
      }), k[7] = b, k[8] = c, k[9] = d) : d = k[9], k[10] !== o.search ? (g = o.search && (0, e.jsx)("div", {
        className: "x:max-md:hidden",
        children: o.search
      }), k[10] = o.search, k[11] = g) : g = k[11], k[12] !== q ? (h = (0, ab.f)({
        open: q
      }), k[12] = q, k[13] = h) : h = k[13], k[14] !== h ? (i = (0, e.jsx)(ad.f, {
        "aria-label": "Menu",
        className: ap,
        onClick: ar,
        children: (0, e.jsx)(ag, {
          height: "24",
          className: h
        })
      }), k[14] = h, k[15] = i) : i = k[15], k[16] !== l || k[17] !== d || k[18] !== g || k[19] !== i ? (j = (0, e.jsxs)(e.Fragment, {
        children: [d, g, l, i]
      }), k[16] = l, k[17] = d, k[18] = g, k[19] = i, k[20] = j) : j = k[20], j
    }], 43634)
  }]);
})()
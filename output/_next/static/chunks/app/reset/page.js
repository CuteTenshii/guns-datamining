(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7174], {
    5585: e => {
      e.exports = {
        overlay: "GUNS__2a-ec424462-e2d1ad6f-42d31c98",
        modal: "GUNS__c9-9f956df0-2aa75d71-7434650d",
        "overlay-fade-in": "GUNS__28-fac3e645-eb45c253-1613aaec",
        "overlay-fade-out": "GUNS__08-a43818b0-b02ed44f-26fc9b5d",
        "modal-scale-in": "GUNS__f8-f3bfe6a6-ed71fab1-6cb58cec",
        "modal-scale-out": "GUNS__d9-8be0fc70-7c7db8fc-95d242f5",
        header: "GUNS__c6-de21a81f-58192bf7-b172e0ea",
        title: "GUNS__2a-e1e76140-19cae230-28ef5727",
        closeButton: "GUNS__8f-a6cb3991-90ec747f-4d7f9d93",
        body: "GUNS__28-d82a957e-1d95260e-e1b07846",
        drawer: "GUNS__1e-a2cb22f3-a6b37ef1-2fe16456",
        drawerHandleRow: "GUNS__60-2921f6d3-fbed4139-e99dd41a",
        drawerHandle: "GUNS__90-f4bdf061-c1f315b9-62244f64",
        visuallyHidden: "GUNS__9f-457904b5-64ff6868-ee8e9a39"
      }
    },
    13782: (e, t, r) => {
      "use strict";
      r.d(t, {
        A: () => v
      });
      var n = r(95155),
        a = r(12115),
        l = r(47650),
        s = r(5677),
        i = r(5585),
        c = r.n(i);
      let o = "(max-width: 768px)",
        u = e => {
          if ("function" != typeof window.matchMedia) return () => void 0;
          let t = window.matchMedia(o);
          return "function" == typeof t.addEventListener ? (t.addEventListener("change", e), () => t.removeEventListener("change", e)) : (t.addListener(e), () => t.removeListener(e))
        },
        d = () => "function" == typeof window.matchMedia && window.matchMedia(o).matches,
        f = () => !1,
        p = e => {
          if (!e) return !1;
          let t = window.getComputedStyle(e).overflowY;
          return e.scrollHeight > e.clientHeight + 1 && ("auto" === t || "scroll" === t)
        },
        h = (e, t) => t < 0 ? e.scrollTop > 0 : !(t > 0) || e.scrollTop + e.clientHeight < e.scrollHeight,
        m = (0, n.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "7.43 7.45 9.15 9.15",
          children: (0, n.jsx)("path", {
            fill: "currentColor",
            d: "m12 13.4l-2.9 2.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l2.9-2.9l-2.9-2.875q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l2.9 2.9l2.875-2.9q.275-.275.7-.275t.7.275q.3.3.3.713t-.3.687L13.375 12l2.9 2.9q.275.275.275.7t-.275.7q-.3.3-.712.3t-.688-.3z"
          })
        });

      function v({
        opened: e,
        onClose: t,
        onOverlayClose: r,
        onCloseButtonClick: i,
        onEscapeClose: o,
        title: b,
        centered: y = !0,
        size: _ = "auto",
        closeOnOverlayClick: w = !0,
        withCloseButton: g = !0,
        centerTitle: x = !1,
        className: j,
        bodyClassName: N,
        overlayClassName: S,
        mobileVariant: E = "drawer",
        children: C
      }) {
        let [k, L] = (0, a.useState)(e), [I, O] = (0, a.useState)(!1), [A, M] = (0, a.useState)(null), G = (0, a.useRef)(null), P = (0, a.useRef)(null), T = (0, a.useRef)(null), U = (0, a.useRef)(null), $ = (0, a.useRef)(!1), H = (0, a.useSyncExternalStore)(u, d, f) && "drawer" === E, R = (0, a.useCallback)(e => {
          let t = P.current;
          if (!t || !e) return null;
          let r = e;
          for (; r && t.contains(r);) {
            if (p(r)) return r;
            r = r.parentElement
          }
          return null
        }, []), D = (0, a.useCallback)(e => {
          "overlay" === e ? (r ?? t)() : "escape" === e ? (o ?? t)() : "button" === e ? (i ?? t)() : t()
        }, [t, i, o, r]), q = (0, a.useRef)(D);
        q.current = D, (0, a.useEffect)(() => {
          if (e) {
            L(!0), O(!1);
            return
          }
          return O(!0), G.current = setTimeout(() => {
            L(!1), O(!1)
          }, H ? 320 : 250), () => {
            G.current && (clearTimeout(G.current), G.current = null)
          }
        }, [H, e]), (0, a.useEffect)(() => {
          if ("u" < typeof document) return;
          let e = document.createElement("div");
          return document.body.appendChild(e), M(e), () => {
            document.body.removeChild(e), M(null)
          }
        }, []), (0, a.useEffect)(() => {
          if (!k) return;
          let e = e => {
              if ("Escape" === e.key) {
                if (H) return;
                q.current("escape");
                return
              } ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key) && !P.current?.contains(e.target) && e.preventDefault()
            },
            t = e => {
              let t = P.current;
              if (!t) return void e.preventDefault();
              let r = e.target;
              if (!(r && t.contains(r))) return void e.preventDefault();
              if (!H) {
                if (e instanceof WheelEvent) {
                  let t = R(r);
                  t && h(t, e.deltaY) || e.preventDefault();
                  return
                }
                if (e instanceof TouchEvent) {
                  let t = e.touches[0]?.clientY ?? null,
                    n = U.current;
                  U.current = t;
                  let a = R(r);
                  a && h(a, null !== n && null !== t ? n - t : 0) || e.preventDefault()
                }
              }
            },
            r = {
              passive: !1
            };
          return window.addEventListener("keydown", e, {
            passive: !1
          }), window.addEventListener("wheel", t, r), window.addEventListener("touchmove", t, r), () => {
            window.removeEventListener("keydown", e), window.removeEventListener("wheel", t, r), window.removeEventListener("touchmove", t, r)
          }
        }, [H, R, k]), (0, a.useEffect)(() => {
          if (!k) return;
          let e = e => {
            if (!P.current?.contains(e.target)) {
              U.current = null;
              return
            }
            U.current = e.touches[0]?.clientY ?? null
          };
          return window.addEventListener("touchstart", e, {
            passive: !0
          }), () => window.removeEventListener("touchstart", e)
        }, [k]), (0, a.useEffect)(() => {
          if (!H || !e || "u" < typeof document) return;
          let t = document.body,
            r = () => {
              "none" === t.style.pointerEvents && t.style.removeProperty("pointer-events")
            };
          r();
          let n = new MutationObserver(r);
          return n.observe(t, {
            attributes: !0,
            attributeFilter: ["style"]
          }), () => {
            n.disconnect(), r()
          }
        }, [H, e]);
        let W = I ? "closing" : "open",
          B = x ? {
            textAlign: "center",
            width: "100%"
          } : {},
          J = b || g ? (0, n.jsxs)("div", {
            className: c().header,
            children: [b && (0, n.jsx)("h2", {
              className: c().title,
              style: B,
              children: b
            }), g && (0, n.jsx)("button", {
              type: "button",
              className: c().closeButton,
              onClick: H ? () => D("button") : i ?? t,
              children: m
            })]
          }) : null,
          z = (0, a.useCallback)((e, t) => {
            let r = Math.max(0, Math.min(1, t)),
              n = T.current;
            n && (n.style.transition = "none", n.style.opacity = `${1-r}`)
          }, []),
          Y = (0, a.useCallback)((e, t) => {
            let r = T.current;
            r && (r.style.transition = `opacity ${t?.5:.3}s cubic-bezier(0.32, 0.72, 0, 1)`, r.style.opacity = t ? "1" : "0")
          }, []);
        if (H) return (0, n.jsx)(s._s.Root, {
          open: e,
          onOpenChange: e => {
            e || D("drag")
          },
          modal: !1,
          noBodyStyles: !0,
          repositionInputs: !1,
          onDrag: z,
          onRelease: Y,
          children: (0, n.jsxs)(s._s.Portal, {
            children: [(0, n.jsx)("div", {
              ref: T,
              className: `${c().overlay} ${S??""}`,
              "data-variant": "drawer",
              "data-state": e ? "open" : "closing",
              onClick: () => {
                w && D("overlay")
              }
            }), (0, n.jsxs)(s._s.Content, {
              ref: P,
              className: `${c().drawer} ${j??""}`,
              onClick: e => e.stopPropagation(),
              onEscapeKeyDown: e => {
                e.preventDefault(), D("escape")
              },
              onInteractOutside: e => e.preventDefault(),
              children: [(0, n.jsx)("div", {
                className: c().drawerHandleRow,
                children: (0, n.jsx)(s._s.Handle, {
                  className: c().drawerHandle
                })
              }), !b && (0, n.jsx)(s._s.Title, {
                className: c().visuallyHidden,
                children: "Dialog"
              }), (b || g) && (0, n.jsxs)("div", {
                className: c().header,
                children: [b && (0, n.jsx)(s._s.Title, {
                  asChild: !0,
                  children: (0, n.jsx)("h2", {
                    className: c().title,
                    style: B,
                    children: b
                  })
                }), g && (0, n.jsx)("button", {
                  type: "button",
                  className: c().closeButton,
                  onClick: () => D("button"),
                  children: m
                })]
              }), (0, n.jsx)("div", {
                className: `${c().body} ${N??""}`,
                children: C
              })]
            })]
          })
        });
        if (!k || !A) return null;
        let F = "number" == typeof _ ? `${_}px` : _,
          K = {};
        F && "auto" !== F ? K.maxWidth = F : (K.width = "fit-content", K.maxWidth = "clamp(100%, 100%, 850px)", K.boxSizing = "border-box");
        let V = (0, n.jsx)("div", {
          className: `${c().overlay} ${S??""}`,
          "data-centered": y,
          "data-state": W,
          onMouseDown: e => {
            $.current = e.target === e.currentTarget
          },
          onClick: e => {
            let t = e.target === e.currentTarget,
              r = w && t && $.current;
            $.current = !1, r && D("overlay")
          },
          children: (0, n.jsxs)("div", {
            className: `${c().modal} ${j??""}`,
            "data-state": W,
            style: K,
            ref: P,
            onClick: e => e.stopPropagation(),
            children: [J, (0, n.jsx)("div", {
              className: `${c().body} ${N??""}`,
              children: C
            })]
          })
        });
        return (0, l.createPortal)(V, A)
      }
    },
    28356: (e, t) => {
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      var r = {
        cancelIdleCallback: function() {
          return l
        },
        requestIdleCallback: function() {
          return a
        }
      };
      for (var n in r) Object.defineProperty(t, n, {
        enumerable: !0,
        get: r[n]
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
        l = "u" > typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(e) {
          return clearTimeout(e)
        };
      ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
        value: !0
      }), Object.assign(t.default, t), e.exports = t.default)
    },
    36321: e => {
      e.exports = {
        containerWrapper: "GUNS__2d-fc4d7f33-97c9e6f2-2dbaa40b",
        container: "GUNS__af-d5284ea4-8478140e-84d3ba2d",
        emailGap: "GUNS__49-c99ec0a0-9fa2db3f-89ea2104",
        containerButtons: "GUNS__c6-ce568b28-6ae1dc8a-d08c7d46",
        submitButton: "GUNS__95-2322eb3d-769bc203-766b4197",
        captchaWrapper: "GUNS__15-788219d7-e3bdaaf7-4d183137"
      }
    },
    37897: (e, t, r) => {
      "use strict";
      r.d(t, {
        A: () => c
      });
      var n = r(95155),
        a = r(12115),
        l = r(98241),
        s = r.n(l),
        i = r(54834);

      function c({
        featureName: e,
        onChangeFunction: t,
        value: r,
        placeholder: l,
        icon: o,
        prefix: u,
        prefixLength: d,
        viewPassword: f,
        onKeyPress: p,
        isImageUrl: h,
        iconInside: m,
        type: v = "text",
        ...b
      }) {
        let [y, _] = (0, a.useState)(!!f), {
          onInput: w,
          onChange: g,
          maxLength: x,
          ...j
        } = b, N = x ?? (f || "password" === v ? 72 : void 0);
        return (0, a.useEffect)(() => {
          _(!!f)
        }, [f]), (0, n.jsxs)("div", {
          className: s().inputContainerWrapper,
          "data-dashboard-feature-label": "string" == typeof e ? e : void 0,
          children: [e && (0, n.jsx)("h1", {
            className: s().featureName,
            children: e
          }), (0, n.jsxs)("div", {
            className: `${s().inputWrapperDiv} ${u&&s().inputWrapperURL} ${m&&s().inputWrapperIconInside}`,
            children: [(0, n.jsxs)("span", {
              className: s().inputWrapperSpan,
              style: {
                position: u || m ? "absolute" : "static"
              },
              children: [h ? (0, n.jsx)("img", {
                src: o,
                alt: "icon",
                className: s().inputWrapperIconImage
              }) : o, u && (0, n.jsx)("h1", {
                children: u
              })]
            }), f && (0, n.jsx)("p", {
              onClick: () => {
                _(!y)
              },
              children: y ? i.A.hidePassword : i.A.views
            }), (0, n.jsx)("input", {
              autoCorrect: "off",
              type: f ? y ? "password" : "text" : v,
              onKeyDown: p,
              value: r,
              style: {
                paddingLeft: u ? d : "",
                paddingRight: f ? 47 : ""
              },
              placeholder: l,
              className: s().inputWrapperInput,
              onInput: e => {
                w?.(e), g?.(e), t?.(e)
              },
              maxLength: N,
              ...j
            })]
          })]
        })
      }
    },
    42593: (e, t, r) => {
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      var n = {
        default: function() {
          return w
        },
        handleClientScriptLoad: function() {
          return b
        },
        initScriptLoader: function() {
          return y
        }
      };
      for (var a in n) Object.defineProperty(t, a, {
        enumerable: !0,
        get: n[a]
      });
      let l = r(73623),
        s = r(66388),
        i = r(95155),
        c = l._(r(47650)),
        o = s._(r(12115)),
        u = r(75368),
        d = r(3584),
        f = r(28356),
        p = r(71922),
        h = new Map,
        m = new Set,
        v = e => {
          let {
            src: t,
            id: r,
            onLoad: n = () => {},
            onReady: a = null,
            dangerouslySetInnerHTML: l,
            children: s = "",
            strategy: i = "afterInteractive",
            onError: o,
            stylesheets: u
          } = e, f = r || t;
          if (f && m.has(f)) return;
          if (h.has(t)) {
            m.add(f), h.get(t).then(n, o);
            return
          }
          let p = () => {
              a && a(), m.add(f)
            },
            v = document.createElement("script"),
            b = new Promise((e, t) => {
              v.addEventListener("load", function(t) {
                e(), n && n.call(this, t), p()
              }), v.addEventListener("error", function(e) {
                t(e)
              })
            }).catch(function(e) {
              o && o(e)
            });
          l ? (v.innerHTML = l.__html || "", p()) : s ? (v.textContent = "string" == typeof s ? s : Array.isArray(s) ? s.join("") : "", p()) : t && (v.src = t, h.set(t, b)), (0, d.setAttributesFromProps)(v, e), "worker" === i && v.setAttribute("type", "text/partytown"), v.setAttribute("data-nscript", i), u && (e => {
            if (c.default.preinit) return e.forEach(e => {
              c.default.preinit(e, {
                as: "style"
              })
            });
            {
              let t = document.head;
              e.forEach(e => {
                let r = document.createElement("link");
                r.type = "text/css", r.rel = "stylesheet", r.href = e, t.appendChild(r)
              })
            }
          })(u), document.body.appendChild(v)
        };

      function b(e) {
        let {
          strategy: t = "afterInteractive"
        } = e;
        "lazyOnload" === t ? window.addEventListener("load", () => {
          (0, f.requestIdleCallback)(() => v(e))
        }) : v(e)
      }

      function y(e) {
        e.forEach(b), [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(e => {
          let t = e.id || e.getAttribute("src");
          m.add(t)
        })
      }

      function _(e) {
        let {
          id: t,
          src: r = "",
          onLoad: n = () => {},
          onReady: a = null,
          strategy: l = "afterInteractive",
          onError: s,
          stylesheets: d,
          ...h
        } = e, {
          updateScripts: b,
          scripts: y,
          getIsSsr: _,
          appDir: w,
          nonce: g
        } = (0, o.useContext)(u.HeadManagerContext);
        g = h.nonce || g;
        let x = (0, o.useRef)(!1);
        (0, o.useEffect)(() => {
          let e = t || r;
          x.current || (a && e && m.has(e) && a(), x.current = !0)
        }, [a, t, r]);
        let j = (0, o.useRef)(!1);
        if ((0, o.useEffect)(() => {
            if (!j.current) {
              if ("afterInteractive" === l) v(e);
              else "lazyOnload" === l && ("complete" === document.readyState ? (0, f.requestIdleCallback)(() => v(e)) : window.addEventListener("load", () => {
                (0, f.requestIdleCallback)(() => v(e))
              }));
              j.current = !0
            }
          }, [e, l]), ("beforeInteractive" === l || "worker" === l) && (b ? (y[l] = (y[l] || []).concat([{
            id: t,
            src: r,
            onLoad: n,
            onReady: a,
            onError: s,
            ...h,
            nonce: g
          }]), b(y)) : _ && _() ? m.add(t || r) : _ && !_() && v({
            ...e,
            nonce: g
          })), w) {
          if (d && d.forEach(e => {
              c.default.preinit(e, {
                as: "style"
              })
            }), "beforeInteractive" === l)
            if (!r) return h.dangerouslySetInnerHTML && (h.children = h.dangerouslySetInnerHTML.__html, delete h.dangerouslySetInnerHTML), (0, i.jsx)("script", {
              nonce: g,
              dangerouslySetInnerHTML: {
                __html: `(self.__next_s=self.__next_s||[]).push(${(0,p.htmlEscapeJsonString)(JSON.stringify([0,{...h,id:t}]))})`
              }
            });
            else return c.default.preload(r, h.integrity ? {
              as: "script",
              integrity: h.integrity,
              nonce: g,
              crossOrigin: h.crossOrigin
            } : {
              as: "script",
              nonce: g,
              crossOrigin: h.crossOrigin
            }), (0, i.jsx)("script", {
              nonce: g,
              dangerouslySetInnerHTML: {
                __html: `(self.__next_s=self.__next_s||[]).push(${(0,p.htmlEscapeJsonString)(JSON.stringify([r,{...h,id:t}]))})`
              }
            });
          "afterInteractive" === l && r && c.default.preload(r, h.integrity ? {
            as: "script",
            integrity: h.integrity,
            nonce: g,
            crossOrigin: h.crossOrigin
          } : {
            as: "script",
            nonce: g,
            crossOrigin: h.crossOrigin
          })
        }
        return null
      }
      Object.defineProperty(_, "__nextScript", {
        value: !0
      });
      let w = _;
      ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
        value: !0
      }), Object.assign(t.default, t), e.exports = t.default)
    },
    63855: (e, t, r) => {
      Promise.resolve().then(r.bind(r, 75245))
    },
    65596: (e, t, r) => {
      "use strict";
      r.d(t, {
        default: () => a.a
      });
      var n = r(42593),
        a = r.n(n)
    },
    71922: (e, t) => {
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      var r = {
        ESCAPE_REGEX: function() {
          return l
        },
        htmlEscapeAttributeString: function() {
          return o
        },
        htmlEscapeJsonString: function() {
          return c
        }
      };
      for (var n in r) Object.defineProperty(t, n, {
        enumerable: !0,
        get: r[n]
      });
      let a = {
          "&": "\\u0026",
          ">": "\\u003e",
          "<": "\\u003c",
          "\u2028": "\\u2028",
          "\u2029": "\\u2029"
        },
        l = /[&><\u2028\u2029]/g,
        s = {
          "&": "&amp;",
          '"': "&quot;",
          "'": "&#39;",
          "<": "&lt;",
          ">": "&gt;"
        },
        i = /[&"'<>]/g;

      function c(e) {
        return e.replace(l, e => a[e])
      }

      function o(e) {
        return e.replace(i, e => s[e])
      }
    },
    75245: (e, t, r) => {
      "use strict";
      r.d(t, {
        default: () => m
      });
      var n = r(95155),
        a = r(12115),
        l = r(36321),
        s = r.n(l),
        i = r(98241),
        c = r.n(i),
        o = r(54834),
        u = r(37897),
        d = r(73321),
        f = r(65596),
        p = r(86891),
        h = r(13782);
      let m = function() {
        let e = (0, p.kj)(),
          t = (0, p.VJ)(),
          r = (0, d.useRouter)(),
          l = e("auth.reset.submit"),
          [i, m] = (0, a.useState)(""),
          [v, b] = (0, a.useState)(""),
          [y, _] = (0, a.useState)(l),
          [w, g] = (0, a.useState)(!1),
          x = e => {
            g(!1), (async e => {
              try {
                _(o.A.loading), b("");
                let n = JSON.stringify({
                    email: i,
                    captcha: e
                  }),
                  a = await fetch("/api/reset/password/request", {
                    method: "POST",
                    body: n
                  }),
                  s = await a.json();
                a.ok ? r.push(t(`/sent?e=${btoa(i)}&d=pass&token=${s.resendToken}`)) : (b(s.error), _(l))
              } catch (e) {
                return console.error(e.message), !1
              } finally {
                _(l)
              }
            })(e)
          },
          j = () => {
            b(e("auth.reset.error_captcha")), _(l)
          };
        return (0, a.useEffect)(() => {
          Object.assign(window, {
            getToken: x,
            handleError: j
          })
        }, []), (0, n.jsxs)(n.Fragment, {
          children: [(0, n.jsx)(f.default, {
            strategy: "afterInteractive",
            src: "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",
            id: "_turnstilereset"
          }), (0, n.jsx)(h.A, {
            opened: w,
            centered: !0,
            withCloseButton: !1,
            onClose: () => g(!1),
            title: e("auth.reset.modal_title"),
            centerTitle: !0,
            children: (0, n.jsx)("div", {
              className: s().captchaWrapper,
              children: (0, n.jsx)("div", {
                className: "cf-turnstile"
              })
            })
          }), (0, n.jsx)("div", {
            className: s().containerWrapper,
            children: (0, n.jsxs)("div", {
              className: s().container,
              children: [(0, n.jsx)("h1", {
                children: e("auth.reset.title")
              }), (0, n.jsx)("h3", {
                children: e("auth.reset.description")
              }), (0, n.jsx)("div", {
                className: s().emailGap,
                children: (0, n.jsx)(u.A, {
                  featureName: e("auth.reset.email_label"),
                  value: i,
                  onChangeFunction: e => {
                    m(e.target.value)
                  },
                  icon: o.A.email,
                  placeholder: e("auth.reset.email_placeholder")
                })
              }), (0, n.jsxs)("div", {
                className: s().containerButtons,
                children: ["" !== v && (0, n.jsx)("div", {
                  className: c().errorContainer,
                  children: (0, n.jsx)("span", {
                    children: v
                  })
                }), (0, n.jsx)("span", {
                  className: s().submitButton,
                  onClick: () => {
                    i ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(i).toLowerCase()) ? (g(!0), setTimeout(() => {
                      "turnstile" in window && window.turnstile.render(".cf-turnstile", {
                        sitekey: "0x4AAAAAACA_HYxWrLW67aLT",
                        "error-callback": j,
                        callback: x
                      })
                    }, 100)) : b(e("auth.reset.error_invalid_email")) : b(e("auth.reset.error_missing_email"))
                  },
                  children: y
                })]
              })]
            })
          })]
        })
      }
    }
  },
  e => {
    e.O(0, [6794, 1901, 4293, 6891, 5886, 8441, 3794, 7358], () => e(e.s = 63855)), _N_E = e.O()
  }
]);